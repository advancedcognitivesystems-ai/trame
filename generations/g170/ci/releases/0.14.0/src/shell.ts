/** Continuous integration · Shell */

import { syntax } from "#trame/kinds/syntax"
import type { RunPlan } from "#trame/kernel"
import { OneWriterPerPlace } from "./product"
import { BashScripts, BashScriptsRead } from "#std/languages"
import { Npm } from "./npm"

// A shipment run on another machine by a script of Bash: the person who ships gives their name; the script goes to the
// repository's root from where it is, installs the packages of each directory of the plan, installs the generation's own
// packages when it has its own, runs what the packages ask once installed, then ships from the project. It stops at the
// first command that fails.

/**
 * A script of Bash
 * The script that runs a shipment on another machine: the person who ships is its first argument, and it stops without
 * one; it goes from its own directory to the repository's root, installs the packages of each directory of the plan,
 * installs the generation's own packages when it has its own, runs what the packages ask once installed, each in its
 * directory, then ships from the project with the person's name.
 */
export const ShellScript = syntax({
  owner: "trame",
  standard: BashScripts,
  // What it writes is read back in Bash (std 0.36.0): each example must follow the grammar.
  language: BashScriptsRead,
  section: "§ 3.2.5 Compound Commands; § 3.5.3 Shell Parameter Expansion; § 4.3.1 The Set Builtin",
  url: "https://www.gnu.org/software/bash/manual/bash.html#Shell-Parameter-Expansion",
  constants: {
    person: { value: "by", meaning: "The variable that holds the name of the person who ships" },
    usage: { value: "give the name of the person who ships", meaning: "What the script says when it is run without a name" },
    written: { value: "Written by trame ship from the graph, for the shipment", meaning: "What the script's first comment says" },
    of: { value: "of", meaning: "Between the shipment and its project, in that comment" },
    fromArtefact: { value: "From the artefact", meaning: "Opens the comment that names the nodes the file comes from (ci 0.7.0)" },
    andSettings: { value: "and its settings", meaning: "Before the decision of its settings, in that comment" },
    declaredIn: { value: "declared in", meaning: "Before the file that declares them, in that comment" },
    edit: { value: "Do not edit: change those nodes, then ship.", meaning: "The comment that says where to change it" },
  },
  deps: { npm: Npm },
  write: ({ standard: sh, person, usage, written, of, fromArtefact, andSettings, declaredIn, edit, npm }) => (plan: RunPlan): string => {
    const quoted = (w: string) => sh.quote + w + sh.quote
    const words = (ws: readonly string[]) => ws.join(sh.space)
    const inside = (dir: string, command: string) => sh.open + words([sh.cd, quoted(dir), sh.and, command]) + sh.close
    return [
      sh.interpreter,
      words([sh.comment, written, JSON.stringify(plan.title), of, plan.project]),
      words([
        sh.comment, fromArtefact, plan.from.artefact, ...(plan.from.settings ? [andSettings, plan.from.settings] : []),
        ...(plan.from.declared ? [declaredIn, plan.from.declared] : []),
      ]),
      words([sh.comment, edit]),
      sh.strict,
      person + sh.assign + quoted(sh.required + usage + sh.closeBrace),
      words([sh.cd, quoted(sh.here + sh.separator + plan.toRoot)]),
      ...plan.installs.map((dir) => inside(dir, npm.install)),
      ...(plan.restore ? [inside(plan.project, words(plan.restore))] : []),
      ...plan.prepares.map((p) => inside(p.dir, p.run)),
      words([sh.cd, quoted(plan.project)]),
      words([...plan.command, quoted(sh.dollar + person)]),
    ].join(sh.endOfLine) + sh.endOfLine
  },
  examples: [
    // The packages restored, the file's origin without its settings nor where they are declared (ci 0.14.0).
    {
      input: [
        {
          shipment: "Check", title: "A check", project: ".", command: ["./trame.sh", "ship", "Check", "--by"],
          file: "scripts/check.sh", toRoot: "..", installs: ["."], restore: ["npm", "run", "restore"], prepares: [], delivers: [], evidence: "evidence",
          deployed: { command: ["./trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
          review: { command: ["./trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
          from: { artefact: "sdlc.TheScript" },
        },
      ],
      output: "#!/usr/bin/env bash\n# Written by trame ship from the graph, for the shipment \"A check\" of .\n# From the artefact sdlc.TheScript\n# Do not edit: change those nodes, then ship.\nset -euo pipefail\nby=\"${1:?give the name of the person who ships}\"\ncd \"$(dirname \"$0\")/..\"\n(cd \".\" && npm ci)\n(cd \".\" && npm run restore)\ncd \".\"\n./trame.sh ship Check --by \"$by\"\n",
    },
    {
      input: [
        {
          shipment: "Preview", title: "A preview", project: "apps/poselia", command: ["../../trame.sh", "ship", "Preview", "--by"],
          file: "apps/poselia/scripts/ship-preview.sh", toRoot: "../../..", installs: [".", "std", "apps/poselia"],
          prepares: [{ dir: "std", run: "npx playwright install --with-deps chromium" }],
          delivers: [{ artifact: "PageFile", path: "apps/poselia/dist/poselia.html" }], evidence: "apps/poselia/evidence",
          deployed: { command: ["../../trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
          review: { command: ["../../trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
          from: { artefact: "sdlc.TheFile", settings: "sdlc.TheSettings", declared: "apps/poselia/src/sdlc.ts" },
        },
      ],
      output: [
        "#!/usr/bin/env bash",
        "# Written by trame ship from the graph, for the shipment \"A preview\" of apps/poselia",
        "# From the artefact sdlc.TheFile and its settings sdlc.TheSettings declared in apps/poselia/src/sdlc.ts",
        "# Do not edit: change those nodes, then ship.",
        "set -euo pipefail",
        "by=\"${1:?give the name of the person who ships}\"",
        "cd \"$(dirname \"$0\")/../../..\"",
        "(cd \".\" && npm ci)",
        "(cd \"std\" && npm ci)",
        "(cd \"apps/poselia\" && npm ci)",
        "(cd \"std\" && npx playwright install --with-deps chromium)",
        "cd \"apps/poselia\"",
        "../../trame.sh ship Preview --by \"$by\"",
        "",
      ].join("\n"),
    },
  ],
})
