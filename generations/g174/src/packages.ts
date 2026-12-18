/** Trame · Packages */

import { pkg } from "../kinds/package"
import { decision } from "../kinds/decision"
import { fn } from "../kinds/function"
import { standard } from "../kinds/standard"
import { SemanticVersioning } from "#std/measures"
import { Counts } from "#std/algebra"
import { SingleSource } from "./product"

// The packages Trame's code depends on, at the versions the project installs: the graph decides them, trame manifest
// writes them in package.json, npm installs them, and each one is checked against the lockfile; the registry's reports
// (trame audit) reach it as evidence. The implementations that import a package, and the languages whose grammar it
// is, name it.

/**
 * TypeScript
 * The compiler: it reads the declarations of the graph, checks the bodies against their parameters, and transpiles.
 */
export const TypeScriptPackage = pkg({
  owner: "trame", packageName: "typescript", version: "6.0.3", url: "https://www.npmjs.com/package/typescript",
  declaredEffects: ["read"],
  holdsBelow: "7.0.0",
  because: "TypeScript 7 is the compiler rewritten in Go: its package no longer gives the JavaScript API the engine reads the declarations with (a program, its type checker, its comments), only an unstable one",
})

/**
 * TypeScript 7
 * The compiler rewritten in Go, at its release candidate, run in a process of its own through its synchronous API: it
 * checks a project's types six times faster than TypeScript 6 (B3). Installed beside TypeScript 6, which still reads the
 * declarations in the engine's process, under a name of its own.
 */
export const TypeScriptSevenPackage = pkg({
  owner: "trame", packageName: "typescript", installedAs: "typescript7", version: "7.1.1-rc", url: "https://www.npmjs.com/package/typescript",
  declaredEffects: ["read", "process"],
})

/**
 * esbuild
 * Bundles the page's program into one module.
 */
export const EsbuildPackage = pkg({ owner: "trame", packageName: "esbuild", version: "0.28.2", url: "https://www.npmjs.com/package/esbuild", declaredEffects: ["read", "write", "process"] })

/**
 * tsx
 * Runs TypeScript as it is, without a build: the engines, the loader of the graph's modules.
 */
export const TsxPackage = pkg({ owner: "trame", packageName: "tsx", version: "4.23.15", url: "https://www.npmjs.com/package/tsx", declaredEffects: ["read", "execution"] })

/**
 * web-tree-sitter
 * tree-sitter in WebAssembly: the syntax trees of the bodies.
 */
export const WebTreeSitterPackage = pkg({ owner: "trame", packageName: "web-tree-sitter", version: "0.27.1", url: "https://www.npmjs.com/package/web-tree-sitter", declaredEffects: ["read", "execution"] })

/**
 * Grammar of TypeScript
 */
export const TypeScriptGrammar = pkg({ owner: "trame", packageName: "tree-sitter-typescript", version: "0.23.2", url: "https://www.npmjs.com/package/tree-sitter-typescript", declaredEffects: [] })

/**
 * Grammar of HTML
 * The grammar the engine reads std's HtmlMarkup with (since g129: the language is std's, its grammar the engine's).
 */
export const HtmlGrammar = pkg({ owner: "trame", packageName: "tree-sitter-html", version: "0.23.2", url: "https://www.npmjs.com/package/tree-sitter-html", declaredEffects: [] })

/**
 * Grammar of CSS
 * The grammar the engine reads std's CssStyleSheets with (since g129: the language is std's, its grammar the engine's).
 */
export const CssGrammar = pkg({ owner: "trame", packageName: "tree-sitter-css", version: "0.25.0", url: "https://www.npmjs.com/package/tree-sitter-css", declaredEffects: [] })

/**
 * Grammar of Bash
 * The grammar the engine reads std's Bash with (since g144): the scripts ci's writers write are read back in it.
 */
export const BashGrammar = pkg({ owner: "trame", packageName: "tree-sitter-bash", version: "0.25.1", url: "https://www.npmjs.com/package/tree-sitter-bash", declaredEffects: [] })

/**
 * Grammar of YAML
 * The grammar the engine reads std's YAML with (since g144): the workflows ci's writers write are read back in it.
 */
export const YamlGrammar = pkg({ owner: "trame", packageName: "@tree-sitter-grammars/tree-sitter-yaml", version: "0.7.1", url: "https://www.npmjs.com/package/@tree-sitter-grammars/tree-sitter-yaml", declaredEffects: [] })

/**
 * Grammar of HCL
 * The grammar Terraform's modules are read with.
 */
export const HclGrammar = pkg({ owner: "trame", packageName: "@tree-sitter-grammars/tree-sitter-hcl", version: "1.2.0", url: "https://www.npmjs.com/package/@tree-sitter-grammars/tree-sitter-hcl", declaredEffects: [] })

/**
 * Types of Node.js
 * The declarations of Node's modules, which the compiler reads for the implementations that import them.
 */
export const NodeTypes = pkg({
  owner: "trame", packageName: "@types/node", version: "22.20.5", url: "https://www.npmjs.com/package/@types/node", declaredEffects: [],
  holdsBelow: "23.0.0",
  because: "the declarations follow the Node.js that runs the engine, version 22: those of a later Node would let the code use what this one does not have",
})

/**
 * Audit of the packages
 * trame audit asks the registry, for each package of the graph, its known vulnerabilities and its latest version, and
 * writes the answers as dated evidence, which the packages read: a package is violated by a vulnerability of the
 * severities counted; it is behind by the releases that break what uses it (majors, or minors under 1.0.0), up to the
 * version it is held below. The value names the file of the evidence and the severities counted; the fields of a package
 * the commands read (PackageField) and the reports (PackageReport) are words of the prelude, which the kind declares.
 */
export const PackageAudit = decision<{
  evidence: string; counted: readonly string[]
}>({
  owner: "trame",
  value: { evidence: "packages", counted: ["moderate", "high", "critical"] },
  rejected: {
    "Every severity": "a low advisory would make the page red for what no one can act on",
    "A report in a file of its own": "the packages could not read it: the evidence reaches them",
  },
})

/**
 * Order of versions
 * Two versions compared part by part, as numbers, from the major (a part one of them lacks counts as zero): a version is
 * below another if it comes before it. The releases between two versions that break what uses the package are its
 * majors, or its minors while its major is that of initial development. trame audit counts with it; the kind of a
 * package checks with it that a package stays below the version it is held below.
 */
export const VersionOrder = fn({
  owner: "trame",
  serves: [SingleSource],
  deps: { semver: SemanticVersioning, counts: Counts },
  body: ({ semver, counts }) => {
    const { zero, next, largest } = counts
    const parts = (v: string) => v.split(semver.separator).map(Number)
    /** Negative if a comes before b, positive if after, zero for the same version. */
    const compare = (a: string, b: string): number => {
      const [x, y] = [parts(a), parts(b)]
      for (let i: number = zero; i < largest([x.length, y.length]); i = next(i)) {
        const d = (x[i] ?? zero) - (y[i] ?? zero)
        if (d !== zero) return d
      }
      return zero
    }
    /** The releases from current to latest that break what uses the package. */
    const breaking = (current: string, latest: string): number => {
      const [cm, cn] = parts(current)
      const [lm, ln] = parts(latest)
      return cm !== semver.initial ? lm - cm : lm !== semver.initial ? lm : ln - cn
    }
    return { compare, below: (a: string, b: string) => compare(a, b) < zero, reaches: (a: string, b: string) => compare(a, b) >= zero, breaking }
  },
})

/**
 * The standard library
 * The structures, standards, patterns and ports Trame's graph and its engine build on, at the version Trame pins: std
 * ships its versions apart, and Trame moves to a new one once it is released (E1). Reached by its path in this
 * repository, at the version it froze.
 */
export const StandardLibrary = pkg({
  owner: "trame", packageName: "std", version: "0.53.0", joins: "library", from: "path", at: "std/releases/0.53.0", serves: [SingleSource],
})

/**
 * The library of continuous integration
 * The writers of the files that run a shipment elsewhere (GitHub Actions) and of the settings of a repository, at the
 * version Trame pins: the workflow that checks each pull request, and the settings of the repository, are written from
 * Trame's graph (D1).
 */
export const ContinuousIntegration = pkg({
  owner: "trame", packageName: "ci", version: "0.16.0", joins: "library", from: "path", at: "ci/releases/0.16.0", serves: [SingleSource],
})

/**
 * npm's lockfile
 * What npm writes after it installed a project's packages: each package installed, the project's own under the empty
 * key, with the dependencies it names. The manifest compares them with what it wrote (since g100).
 */
export const NpmLockfile = standard({
  owner: "trame",
  serves: [SingleSource],
  source: "npm documentation: package-lock.json (lockfileVersion 3: packages, the root project under the key \"\")",
  url: "https://docs.npmjs.com/cli/configuring-npm/package-lock-json#packages",
  constants: {
    packages: { value: "packages", meaning: "What was installed, by its place: the project's own under the empty key" },
    root: { value: "", meaning: "The key of the project itself among the packages installed" },
  },
})

/**
 * npm's clean install
 * Installs a directory's packages exactly as its lockfile names them, in a node_modules made anew, writing neither its
 * manifest nor its lockfile: what a runner installs, and what a repository just cloned lacks (since g174).
 */
export const NpmCleanInstall = standard({
  owner: "trame",
  serves: [SingleSource],
  source: "npm documentation: npm ci",
  url: "https://docs.npmjs.com/cli/commands/npm-ci",
  constants: {
    ci: { value: "ci", meaning: "Installs the packages the lockfile names, as it names them, and writes neither the manifest nor the lockfile" },
  },
})

/**
 * The people of the repository
 * Who works on Trame's repository, declared once as actors (C4): every owner of this project names one of them.
 */
export const People = pkg({
  owner: "trame", packageName: "team", version: "0.4.0", joins: "library", from: "path", at: "libs/team/releases/0.4.0",
  serves: [SingleSource],
})

/**
 * The questions of the machine
 * What Trame asks of the machine it runs on besides the engine's own questions (the system, Node's version, Git), at
 * the version it uses, by its path in the repository.
 */
export const Machine = pkg({
  owner: "trame", packageName: "machine", version: "0.2.0", joins: "library", from: "path", at: "libs/machine/releases/0.2.0",
  serves: [SingleSource],
})

/**
 * The commands every project runs
 * The commands written once on std's ports of the engine (plan, so far), which Trame runs in place of the engine's own,
 * at the version it uses, by its path in the repository.
 */
export const GenericCommands = pkg({
  owner: "trame", packageName: "commands", version: "0.10.0", joins: "library", from: "path", at: "libs/commands/releases/0.10.0",
  serves: [SingleSource],
})

/**
 * The renderers of documents
 * The language the documents are written in, as a port Trame realizes with its Language, and what writes in it
 * (dates, lists, punctuation, units); the renderers of files and of the terminal, which the engine's commands use, and
 * the one renderer the page gives its syntax: at the version Trame uses, by its path in the repository.
 */
export const DocumentRenderers = pkg({
  owner: "trame", packageName: "documents", version: "0.9.0", joins: "library", from: "path", at: "libs/documents/releases/0.9.0",
  serves: [SingleSource],
})

/**
 * The judgment
 * What judges a graph beside the language (P4): the families of obligations Trame's shipments derive, the rules of its
 * architecture, the effects of its ports and the table of the platform the engine reads, the seal of its evidence; at
 * the version Trame uses, by its path in the repository.
 */
export const Judgment = pkg({
  owner: "trame", packageName: "judgment", version: "0.8.0", joins: "library", from: "path", at: "libs/judgment/releases/0.8.0",
  serves: [SingleSource],
})

/**
 * The signatures
 * How the evidence Trame writes is sealed (C4): the ways of libs/signatures, which a project orders and the engine
 * checks, every one; at the version Trame uses, by its path in the repository.
 */
export const SignaturesLibrary = pkg({
  owner: "trame", packageName: "signatures", version: "0.3.0", joins: "library", from: "path", at: "libs/signatures/releases/0.3.0",
  serves: [SingleSource],
})

/**
 * npm
 * How Trame's packages reach npm and come back from it: the source of the origin npm and Trame's names there, by which
 * the engine installs a project's packages from npm (since g172), at the version it uses, by its path in the repository.
 */
export const NpmLibrary = pkg({
  owner: "trame", packageName: "npm", version: "0.4.0", joins: "library", from: "path", at: "libs/npm/releases/0.4.0",
  serves: [SingleSource],
})
