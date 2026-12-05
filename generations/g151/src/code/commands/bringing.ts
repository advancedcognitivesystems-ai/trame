// Evidence brought back from a run elsewhere (D2, since g149): the records a runner of GitHub made and sealed, which a
// command of std downloaded and whose attestation it verified, added to the project's evidence, with the dossiers of
// its shipments: the files of the evidence the run kept, which the engine reads by its own layout. A record whose seal
// does not match what it says refuses the whole, as a dossier whose path leaves its directory does; a record the project
// already holds (the same seal) is left as it is, and so is a dossier already there. It writes nothing: the command
// that asks records what it gives.

import type { BroughtBack, ProvidedBy } from "../../../trame/kernel"
import type { FileReading, Paths } from "../../architecture"
import type { CommandMessages } from "../../messages"
import type { Signatures } from "#judgment/seals"
import type { NodeEncodings } from "#std/system"
import type { ValueTypes } from "#std/algebra"
import type { Api as SdlcApi, Entry } from "./sdlc-evidence"

export interface Deps {
  sdlc: SdlcApi
  reading: FileReading
  paths: Paths
  encodings: ProvidedBy<typeof NodeEncodings>
  signatures: Signatures
  values: ProvidedBy<typeof ValueTypes>
  messages: ProvidedBy<typeof CommandMessages>
}

/** What bringing evidence back gives: why it is refused, or the records to add and the dossiers to write. */
export type Brings =
  | { refused: string[]; entries?: undefined; dossiers?: undefined }
  | { refused?: undefined; entries: Entry[]; dossiers: { file: string; text: string }[] }

const body = (deps: Deps) => {
  const { sdlc, reading, paths, encodings, signatures, values, messages } = deps

  function bring(root: string, brought: BroughtBack): Brings {
    const evidence = paths.basename(sdlc.file(root))
    const dossiers = paths.basename(sdlc.dossiers(root))
    const [kept] = brought.files.filter((f) => f.path === evidence)
    const found = kept === undefined ? [] : (JSON.parse(kept.text) as unknown)
    const records = (Array.isArray(found) ? found : []) as (Entry & { seal?: string })[]
    const broken = records.filter((e) => !values.isText(e.seal) || signatures.seal({ ...e }) !== e.seal)
    if (broken.length) return { refused: broken.map((e) => messages.broughtSealBroken(e.node, e.at)) }
    const file = sdlc.file(root)
    const held = reading.existsSync(file) ? (JSON.parse(reading.readFileSync(file, encodings.utf8)) as { seal?: string }[]) : []
    const seals = new Set(held.map((e) => e.seal))
    // A record the project holds stays as it is; a new one is sealed again by the same seal, which says the same.
    const entries = records.filter((e) => !seals.has(e.seal)).map(({ seal: _, ...e }) => e as Entry)
    // The dossiers, one directory down: a path any deeper, or that leaves it, refuses the whole.
    const shipped = brought.files.filter((f) => f.path.startsWith(dossiers + paths.sep))
    const misnamed = shipped.filter((f) => paths.join(dossiers, paths.basename(f.path)) !== f.path)
    if (misnamed.length) return { refused: misnamed.map((f) => messages.broughtDossierMisnamed(f.path)) }
    const written = shipped
      .map((f) => ({ file: paths.join(sdlc.dossiers(root), paths.basename(f.path)), text: f.text }))
      .filter((d) => !reading.existsSync(d.file))
    return { entries, dossiers: written }
  }

  return { bring }
}

export type Api = ReturnType<typeof body>
export default body
