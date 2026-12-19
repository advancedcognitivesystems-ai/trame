# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 19 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **2110 branches in 121 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 174 |
| Data | What the body receives, or what a port answers with it: the product's data | 1704 |
| Decided | A decided value alone: a flag, a threshold | 11 |
| Answer | What a port answers alone, or a failure caught | 81 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 140 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [How a branch is classed](branches.md#BranchClassing) | `src/code/engine/branch-classes.ts:46` | a presence | `gives.kinds[kind]` | [What a dependency brings a branch](branches.md#WhatADependencyGives) | both ways |
| [How a branch is classed](branches.md#BranchClassing) | `src/code/engine/branch-classes.ts:82` | a truth | `refused.classes.includes(c)` | [Which branches are refused](branches.md#BranchesRefused) | both ways |
| [How a branch is classed](branches.md#BranchClassing) | `src/code/engine/branch-classes.ts:101` | a truth | `tested.classes.includes(c)` | [Which branches the scenarios run both ways](branches.md#BranchesTested) | both ways |
| [A sample of two ways](branches.md#TwoWays) | `src/code/samples/two-ways.ts:8` | a threshold | `x > limit` | [The limit of the sample of two ways](branches.md#TwoWaysLimit) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:126` | a truth | `deps.values.isText(pinned)` | [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:146` | an equality | `r.status !== deps.exitStatus.success` | [Day of the scenarios](platform.md#TestDay) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:189` | a presence | `built === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:196` | a presence | `ex0 === undefined` | [Day of the scenarios](platform.md#TestDay), [Example project](platform.md#ExampleRoot), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:202` | a presence | `self0 === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:214` | a presence | `assembled === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:222` | a presence | `built === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:224` | a truth | `!(await compare(lib.root, join(tmp, saves.reference), join(tmp, saves.candidate)))` | [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:229` | a presence | `ex1 === undefined` | [Day of the scenarios](platform.md#TestDay), [Example project](platform.md#ExampleRoot), [Paths](architecture.md#Paths) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:235` | a presence | `self1 === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:241` | a presence | `reassembled === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:248` | a presence | `self2 === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:258` | a presence | `again === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:264` | a truth | `x.trim()` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:270` | an equality | `r.language === LanguageUse.shared && r.version !== inPlace` | [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:272` | a truth | `!sample.length` | [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading), [Generations that share the language](generations.md#LanguageSharing) | one way |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:276` | an equality | `ran.status === deps.exitStatus.success` | [Day of the scenarios](platform.md#TestDay), [Example project](platform.md#ExampleRoot), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading), [Generations that share the language](generations.md#LanguageSharing) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:299` | a truth | `!deps.accept(report)` | [Day of the scenarios](platform.md#TestDay), [Example project](platform.md#ExampleRoot), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) | both ways |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:367` | a truth | `existsSync(join(root, file))` | [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading), [How a project starts](conventions.md#ProjectStart) | one way |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:376` | a truth | `!existsSync(archived)` | [Length of a fingerprint](engine.md#Fingerprint), [Hashing](architecture.md#Hashing), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | one way |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:443` | a truth | `!deps.project.isHome(project)` | [Example project](platform.md#ExampleRoot), [Paths](architecture.md#Paths) | both ways |
| [An amendment prepared](commands.md#Amending) | `src/code/commands/amending.ts:134` | a presence | `prepared.refused !== undefined \|\| !prepared.record \|\| a.dryRun` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude) | both ways |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:247` | a truth | `imports.length \|\| kindsRefused.length \|\| viewsRefused.length` | [Columns in the terminal](../libs/documents/releases/0.9.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.9.0/docs/text.md#TerminalText) | one way |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:253` | a truth | `kindsRefused.length` | [Columns in the terminal](../libs/documents/releases/0.9.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.9.0/docs/text.md#TerminalText) | never |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:274` | a truth | `!read` | [Columns in the terminal](../libs/documents/releases/0.9.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.9.0/docs/text.md#TerminalText) | one way |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:286` | a truth | `!read` | [Columns in the terminal](../libs/documents/releases/0.9.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.9.0/docs/text.md#TerminalText) | one way |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:306` | a truth | `!read` | [Columns in the terminal](../libs/documents/releases/0.9.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.9.0/docs/text.md#TerminalText) | one way |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:308` | a presence | `c.measured` | [Columns in the terminal](../libs/documents/releases/0.9.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.9.0/docs/text.md#TerminalText), [Project layout](conventions.md#Layout) | one way |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:429` | a truth | `!deps.reading.existsSync(deps.paths.join(at, configuration))` | [Process](architecture.md#Process), [Paths](architecture.md#Paths), [Project layout](conventions.md#Layout), [File reading](architecture.md#FileReading) | both ways |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:434` | a truth | `!read` | [Columns in the terminal](../libs/documents/releases/0.9.0/docs/text.md#TerminalColumns), [Process](architecture.md#Process), [Terminal text](../libs/documents/releases/0.9.0/docs/text.md#TerminalText), [Paths](architecture.md#Paths), [Project layout](conventions.md#Layout) | one way |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:470` | a presence | `c.published` | [Columns in the terminal](../libs/documents/releases/0.9.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.9.0/docs/text.md#TerminalText), [Project layout](conventions.md#Layout) | one way |
| [Ship](commands.md#Ship) | `src/code/commands/ship.ts:256` | a presence | `fingerprint === undefined` | [Bundler](architecture.md#Bundler), [Paths](architecture.md#Paths), [The fingerprint of a program](shipping.md#ProgramBundle), [File reading](architecture.md#FileReading) | one way |
| [Write the manifest](commands.md#WriteManifest) | `src/code/commands/manifest.ts:122` | an equality | `!deps.reading.existsSync(tsconfig) \|\| deps.reading.readFileSync(tsconfig, deps.encodings.utf8) !== configured` | [JSON formatting](../std/releases/0.53.0/docs/text.md#JsonFormatting), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading), [Options of the static reading](engine.md#TypeScriptOptions) | both ways |
| [Write the manifest](commands.md#WriteManifest) | `src/code/commands/manifest.ts:171` | an equality | `JSON.stringify(derived) !== JSON.stringify(configuration)` | [Where a package comes from](../std/releases/0.53.0/docs/tooling.md#PackageSources), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) | both ways |
| [A program runs with the engine's loader, and prints what it says](doctor.md#ProgramsAnswer) | `src/doctor.ts:116` | an equality | `ran.status === exitStatus.success` | [Paths](architecture.md#Paths), [What the doctor writes, runs and waits for](doctor.md#DoctorProbe), [Programs](architecture.md#Programs), [File trees](architecture.md#FileTrees) | both ways |
| [A run is kept, and given back until a file it read changes](doctor.md#RunsAnswer) | `src/doctor.ts:136` | a truth | `kept` | [What the doctor writes, runs and waits for](doctor.md#DoctorProbe), [Runs kept](architecture.md#KeptRuns), [File trees](architecture.md#FileTrees) | one way |
| [A directory copied is the same as the original](doctor.md#TreesAnswer) | `src/doctor.ts:97` | a truth | `trees.files(copy).includes(probe.file)` | [What the doctor writes, runs and waits for](doctor.md#DoctorProbe), [File trees](architecture.md#FileTrees) | one way |
| [Compilation API](engine.md#CompilationApi) | `src/code/engine/compilation-api.ts:371` | an equality | `v.kind === k.name` | [Prelude](architecture.md#Prelude), [Default rank](conventions.md#DefaultRank) | both ways |
| [Compilation API](engine.md#CompilationApi) | `src/code/engine/compilation-api.ts:372` | a truth | `!k.summary \|\| !mine.length` | [Prelude](architecture.md#Prelude), [Default rank](conventions.md#DefaultRank) | both ways |
| [Compilation API](engine.md#CompilationApi) | `src/code/engine/compilation-api.ts:374` | a truth | `s` | [Prelude](architecture.md#Prelude), [Default rank](conventions.md#DefaultRank) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:318` | a truth | `!existsSync(file)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:321` | a presence | `lock.packages` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:322` | a truth | `path.startsWith(under)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:356` | a truth | `!existsSync(dir)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:358` | a truth | `!f.endsWith(deps.layout.evidenceExtension)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:361` | a presence | `e.seal !== undefined && !holds(e, e.seal)` | [The checks of seals](../libs/signatures/releases/0.3.0/docs/seals.md#SealChecks), [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:365` | an equality | `e.source === EvidenceSource.measured` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:369` | a presence | `out.get(e.node)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:428` | a truth | `!isNode(v)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:429` | a truth | `!meta(v).id` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:445` | a truth | `i` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:447` | a truth | `u` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:449` | a truth | `named_` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:451` | a truth | `r` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:453` | a truth | `b` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:608` | a truth | `!existsSync(file)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1054` | a truth | `!ownCode(n)` | [The branches of code](branches.md#BranchesOfCode), [What the code ran](architecture.md#CodeCoverage), [Prelude](architecture.md#Prelude) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1209` | a presence | `deps.answeredByQueries[check as BodyCheck]` | [What a check answered by a query reads](syntax.md#AnsweredByQueries) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1210` | a presence | `captured === undefined \|\| isEmpty(needed) \|\| needed.some((name) => captured.has(name))` | [What a check answered by a query reads](syntax.md#AnsweredByQueries), [Prelude](architecture.md#Prelude) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1212` | a truth | `deps.analyses[description.tag]?.includes(check as BodyCheck)` | [What the engine's analyses answer](syntax.md#AnalysesOfTheEngine), [Prelude](architecture.md#Prelude) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1219` | a presence | `why === undefined` | [What the engine's analyses answer](syntax.md#AnalysesOfTheEngine), [What a check answered by a query reads](syntax.md#AnsweredByQueries), [Prelude](architecture.md#Prelude) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1238` | a presence | `found === undefined \|\| !deps.code.kinds.includes(meta(n).def.name) \|\| !contractOf(driver).answered.has(BodyCheck.branches)` | [What the engine's analyses answer](syntax.md#AnalysesOfTheEngine), [What a check answered by a query reads](syntax.md#AnsweredByQueries), [The branches of code](branches.md#BranchesOfCode), [Prelude](architecture.md#Prelude) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1269` | a presence | `named === undefined \|\| !contractOf(driver).answered.has(BodyCheck.parameters)` | [What the engine's analyses answer](syntax.md#AnalysesOfTheEngine), [What a check answered by a query reads](syntax.md#AnsweredByQueries), [Prelude](architecture.md#Prelude) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1311` | a presence | `driver.asked?.({ key: file, file })` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1312` | a truth | `any(asked)` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1351` | a truth | `values.isObject(raw)` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1352` | a truth | `values.isNumber(factor)` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1357` | a truth | `catalog` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1434` | an equality | `g.from(v).in(EdgeName.verifies).where((s) => s.kind === KindName.scenario).exists() \|\| g.from(v).in(EdgeName.accepts).exists() \|\| g.from(v).in(EdgeName.constrains).where((c) => c.kind === KindName.requirement).exists() \|\| (v.kind === KindName.requirement && g.from(v).out(EdgeName.constrains).exists())` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1440` | a truth | `!ownCode(n) \|\| !runToCheck(g.view(n))` | [The branches of code](branches.md#BranchesOfCode), [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1546` | a truth | `x.on` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1547` | a presence | `x.owner ?? ownerOf(on)` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1563` | a truth | `deps.counts.isEmpty(handles)` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1568` | a truth | `deps.values.isText(owner) && !handles.has(owner)` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | one way |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1579` | a presence | `e.library === undefined` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1582` | a truth | `evaluating` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1583` | a presence | `b.library === undefined` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1590` | a truth | `evaluating && strategy` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | both ways |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1598` | a truth | `judge` | [What the code ran](architecture.md#CodeCoverage), [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) | one way |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:218` | an equality | `known && known.kinds.length === kinds.length && known.kinds.every((k, i) => k === kinds[i])` | [Results kept](architecture.md#KeptResults), [Prelude](architecture.md#Prelude), [Nodes drawn per kind](product.md#SampleCount) | both ways |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:255` | a membership | `r instanceof Promise` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) | both ways |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:268` | a truth | `!same([JSON.stringify(a), JSON.stringify(b)])` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) | one way |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:269` | a presence | `a.holes` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) | both ways |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:270` | a truth | `!owned(x, ownerOf(n))` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) | one way |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:271` | a truth | `!coded(x)` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) | one way |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:273` | an equality | `!evidence(a.status, g !== bare)` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) | one way |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:275` | a presence | `def.claims?.(frozen.self(n) as never, frozen)` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) | both ways |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:276` | a truth | `c.target && !isNode(c.target.node)` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) | one way |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:332` | a presence | `prefix !== undefined && inside.startsWith(prefix)` | [The language's names](conventions.md#LanguageNames), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude) | never |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:332` | an equality | `inside === module` | [The language's names](conventions.md#LanguageNames), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude) | never |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:333` | a presence | `rest !== undefined` | [The language's names](conventions.md#LanguageNames), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude) | never |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:356` | a truth | `byPath` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | one way |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:359` | a truth | `leaves` | [The language's names](conventions.md#LanguageNames), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | one way |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:52` | a truth | `!exists(root)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:74` | a presence | `lock.published[refOf(node)] === undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | both ways |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:88` | a truth | `!exists(root)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:104` | a truth | `refused.length` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | both ways |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:109` | a truth | `!node` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | never |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:122` | a presence | `lock.migrations` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | never |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:127` | a presence | `lock.published[ref] !== undefined \|\| !parts.length` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) | both ways |
| [Project](engine.md#Project) | `src/code/engine/project.ts:87` | a truth | `existsSync(file)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | one way |
| [Project](engine.md#Project) | `src/code/engine/project.ts:93` | a presence | `raw.libraries` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Project](engine.md#Project) | `src/code/engine/project.ts:95` | a truth | `deps.values.isText(at)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Project](engine.md#Project) | `src/code/engine/project.ts:97` | a presence | `entry.at !== undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Project](engine.md#Project) | `src/code/engine/project.ts:101` | a presence | `entry.path` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | one way |
| [Project](engine.md#Project) | `src/code/engine/project.ts:102` | a presence | `entry.version === undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Project](engine.md#Project) | `src/code/engine/project.ts:109` | an equality | `own === names.name \|\| libraries.some((lib) => lib.name === own)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Project](engine.md#Project) | `src/code/engine/project.ts:115` | a presence | `name === undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | both ways |
| [Project](engine.md#Project) | `src/code/engine/project.ts:116` | a truth | `deps.values.isText(pinned)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) | both ways |
| [The runs of a project](engine.md#ProjectRuns) | `src/code/engine/kept-runs.ts:49` | a truth | `skipped.has(entry.name) \|\| left.has(path)` | [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading), [What tells a project's runs apart](engine.md#KeptRunsScope) | both ways |
| [Static reading](engine.md#StaticAnalysis) | `src/code/engine/static-analysis.ts:507` | a truth | `typeOnly \|\| own(module)` | [The prelude's public API](conventions.md#PreludeApi), [TypeScript compiler](architecture.md#TypeScriptCompiler) | both ways |
| [Static reading](engine.md#StaticAnalysis) | `src/code/engine/static-analysis.ts:963` | a truth | `lines.slice(titleLines).join(joint)` | [Documentation comment](conventions.md#DocComment), [TypeScript compiler](architecture.md#TypeScriptCompiler) | both ways |
| [Views](engine.md#Views) | `src/code/engine/views.ts:163` | an equality | `opts.perNode === false && inst.arg.node` | [Project layout](conventions.md#Layout) | both ways |
| [Views](engine.md#Views) | `src/code/engine/views.ts:177` | a presence | `inst.arg.node?.ref` | [Project layout](conventions.md#Layout) | both ways |
| [Views](engine.md#Views) | `src/code/engine/views.ts:185` | a truth | `written.notSerial` | [Project layout](conventions.md#Layout) | one way |
| [Views](engine.md#Views) | `src/code/engine/views.ts:186` | a presence | `written.unknownBlock !== undefined` | [Project layout](conventions.md#Layout) | one way |
| [Views](engine.md#Views) | `src/code/engine/views.ts:188` | a truth | `opts.twice && !same([JSON.stringify({ ...document, ...run() }), JSON.stringify({ ...document, ...out })])` | [Project layout](conventions.md#Layout) | one way |
| [Packages by their local path](platform.md#LocalPaths) | `src/code/platform/local-paths.ts:16` | a truth | `!base.split(sep).join(specifiers.separator).startsWith(specifiers.parent)` | [Paths](architecture.md#Paths) | both ways |
| [Packages from the local registry](platform.md#LocalRegistry) | `src/code/platform/local-registry.ts:25` | a truth | `!reading.existsSync(at)` | [Paths](architecture.md#Paths), [Where the local registry is](platform.md#LocalRegistryPlace), [File reading](architecture.md#FileReading) | both ways |
| [Packages from the local registry](platform.md#LocalRegistry) | `src/code/platform/local-registry.ts:29` | a truth | `!reading.existsSync(file)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Where the local registry is](platform.md#LocalRegistryPlace), [File reading](architecture.md#FileReading) | both ways |
| [Packages from the local registry](platform.md#LocalRegistry) | `src/code/platform/local-registry.ts:35` | a presence | `version === undefined \|\| versionOf(name, version) !== at` | [Paths](architecture.md#Paths), [Where the local registry is](platform.md#LocalRegistryPlace) | one way |
| [Packages from the local registry](platform.md#LocalRegistry) | `src/code/platform/local-registry.ts:40` | a truth | `reading.existsSync(dir)` | [Paths](architecture.md#Paths), [Where the local registry is](platform.md#LocalRegistryPlace), [File reading](architecture.md#FileReading) | both ways |
| [Files in memory, over the disk](platform.md#MemoryFiles) | `src/code/platform/memory-files.ts:67` | a presence | `sequences.head(relative(dir, f).split(sep))` | [Paths](architecture.md#Paths) | one way |
| [Command line](platform.md#NodeCommandLine) | `src/code/platform/command-line.ts:20` | a truth | `own && (kept.includes(name) \|\| !fallback)` | [The commands the engine keeps](conventions.md#KeptCommands), [Terminal](architecture.md#Terminal) | both ways |
| [Node programs](platform.md#NodePrograms) | `src/code/platform/programs.ts:20` | a presence | `status` | [Runner of TypeScript](platform.md#TypeScriptRunner) | not measured |
| [Readings kept on disk](platform.md#ReadingsOnDisk) | `src/code/platform/runs-on-disk.ts:47` | a truth | `!existsSync(join(up, layout.configuration))` | [Project layout](conventions.md#Layout) | both ways |
| [Readings kept on disk](platform.md#ReadingsOnDisk) | `src/code/platform/runs-on-disk.ts:48` | a truth | `relative(up, root).split(sep).includes(layout.sources)` | [Project layout](conventions.md#Layout) | both ways |
| [Readings kept on disk](platform.md#ReadingsOnDisk) | `src/code/platform/runs-on-disk.ts:58` | a presence | `engine === undefined \|\| !existsSync(root)` | [Where the engine's own files are](platform.md#EngineFiles) | both ways |
| [Readings kept on disk](platform.md#ReadingsOnDisk) | `src/code/platform/runs-on-disk.ts:62` | a presence | `dir === undefined` | [Where the engine's own files are](platform.md#EngineFiles), [Project layout](conventions.md#Layout) | both ways |
| [Readings kept on disk](platform.md#ReadingsOnDisk) | `src/code/platform/runs-on-disk.ts:67` | a presence | `file === undefined \|\| !existsSync(file)` | [Where the engine's own files are](platform.md#EngineFiles), [Project layout](conventions.md#Layout) | both ways |
| [Readings kept on disk](platform.md#ReadingsOnDisk) | `src/code/platform/runs-on-disk.ts:75` | a presence | `file === undefined \|\| dir === undefined` | [Where the engine's own files are](platform.md#EngineFiles), [Project layout](conventions.md#Layout) | one way |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:47` | a truth | `!existsSync(join(up, layout.configuration))` | [Project layout](conventions.md#Layout) | not measured |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:48` | a truth | `relative(up, root).split(sep).includes(layout.sources)` | [Project layout](conventions.md#Layout) | not measured |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:58` | a presence | `engine === undefined \|\| !existsSync(root)` | [Where the engine's own files are](platform.md#EngineFiles) | not measured |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:62` | a presence | `dir === undefined` | [Where the engine's own files are](platform.md#EngineFiles), [Project layout](conventions.md#Layout) | not measured |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:67` | a presence | `file === undefined \|\| !existsSync(file)` | [Where the engine's own files are](platform.md#EngineFiles), [Project layout](conventions.md#Layout) | not measured |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:75` | a presence | `file === undefined \|\| dir === undefined` | [Where the engine's own files are](platform.md#EngineFiles), [Project layout](conventions.md#Layout) | not measured |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:20` | a presence | `after === undefined ? name === key : name.startsWith(before) && name.endsWith(after)` | [The language's names](conventions.md#LanguageNames) | not measured |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:20` | a truth | `name.startsWith(before)` | [The language's names](conventions.md#LanguageNames) | not measured |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:22` | a presence | `rest === undefined` | [The language's names](conventions.md#LanguageNames) | not measured |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:47` | a truth | `specifier.startsWith(prefix)` | [The language's names](conventions.md#LanguageNames) | not measured |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:52` | a presence | `file === undefined` | [The language's names](conventions.md#LanguageNames), [Prelude](architecture.md#Prelude) | not measured |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | `src/code/sdlc/apply-the-repository-settings.ts:10` | a presence | `refused !== undefined` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.53.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) | one way |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | `src/code/sdlc/apply-the-repository-settings.ts:12` | a presence | `state === undefined` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.53.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) | one way |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | `src/code/sdlc/apply-the-repository-settings.ts:14` | a truth | `counts.isEmpty(differences)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.53.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) | one way |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | `src/code/sdlc/apply-the-repository-settings.ts:18` | a presence | `JSON.stringify(d.decided)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.53.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) | never |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | `src/code/sdlc/apply-the-repository-settings.ts:18` | a presence | `JSON.stringify(d.found)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.53.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) | never |
| [The language's generations, on npm](sdlc.md#GenerationsOfTheLanguage) | `src/code/sdlc/generations-on-npm.ts:52` | a presence | `record?.archive === undefined \|\| engine.reaches === undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [The project at hand](../std/releases/0.53.0/docs/engine.md#TheProject), [File reading](architecture.md#FileReading) | not measured |
| [The language's generations, on npm](sdlc.md#GenerationsOfTheLanguage) | `src/code/sdlc/generations-on-npm.ts:57` | a truth | `reading.existsSync(join(generation, file))` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [The project at hand](../std/releases/0.53.0/docs/engine.md#TheProject), [File reading](architecture.md#FileReading), [How a project starts](conventions.md#ProjectStart) | not measured |
| [The language's generations, on npm](sdlc.md#GenerationsOfTheLanguage) | `src/code/sdlc/generations-on-npm.ts:66` | a presence | `imports` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [The project at hand](../std/releases/0.53.0/docs/engine.md#TheProject), [File reading](architecture.md#FileReading) | not measured |
| [The language's generations, on npm](sdlc.md#GenerationsOfTheLanguage) | `src/code/sdlc/generations-on-npm.ts:66` | a truth | `as.startsWith(own)` | [Project layout](conventions.md#Layout), [The language's names](conventions.md#LanguageNames), [Paths](architecture.md#Paths), [The project at hand](../std/releases/0.53.0/docs/engine.md#TheProject), [File reading](architecture.md#FileReading) | not measured |
| [The language's generations, on npm](sdlc.md#GenerationsOfTheLanguage) | `src/code/sdlc/generations-on-npm.ts:67` | a presence | `engine.libraries` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [The project at hand](../std/releases/0.53.0/docs/engine.md#TheProject), [File reading](architecture.md#FileReading) | not measured |
| [The language's generations, on npm](sdlc.md#GenerationsOfTheLanguage) | `src/code/sdlc/generations-on-npm.ts:70` | a presence | `made[library] === undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [The project at hand](../std/releases/0.53.0/docs/engine.md#TheProject), [File reading](architecture.md#FileReading) | not measured |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | `src/code/sdlc/open-the-graph-page.ts:13` | a truth | `await none(selectors.documents)` | [Headless browser](../std/releases/0.53.0/docs/tooling.md#HeadlessBrowser), [Language](messages.md#Language) | both ways |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | `src/code/sdlc/open-the-graph-page.ts:14` | a truth | `await none(selectors.shown)` | [Headless browser](../std/releases/0.53.0/docs/tooling.md#HeadlessBrowser), [Language](messages.md#Language) | both ways |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | `src/code/sdlc/open-the-graph-page.ts:15` | a truth | `await none(selectors.nodes)` | [Headless browser](../std/releases/0.53.0/docs/tooling.md#HeadlessBrowser), [Language](messages.md#Language) | both ways |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | `src/code/sdlc/open-the-graph-page.ts:16` | a truth | `await none(selectors.figureDocument)` | [Headless browser](../std/releases/0.53.0/docs/tooling.md#HeadlessBrowser), [Language](messages.md#Language) | both ways |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | `src/code/sdlc/open-the-graph-page.ts:21` | a truth | `await none(selectors.figure)` | [Headless browser](../std/releases/0.53.0/docs/tooling.md#HeadlessBrowser), [Language](messages.md#Language) | both ways |
| [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | `src/code/sdlc/read-the-repository-settings.ts:10` | a presence | `state === undefined` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.53.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) | one way |
| [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | `src/code/sdlc/read-the-repository-settings.ts:12` | a truth | `counts.isEmpty(differences)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.53.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) | both ways |
| [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | `src/code/sdlc/read-the-repository-settings.ts:16` | a presence | `JSON.stringify(d.decided)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.53.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) | one way |
| [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | `src/code/sdlc/read-the-repository-settings.ts:16` | a presence | `JSON.stringify(d.found)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.53.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) | both ways |
| [A measure recorded](shipping.md#MeasureRecording) | `src/code/commands/measure-records.ts:48` | a truth | `reading.existsSync(file)` | [Paths](architecture.md#Paths), [Where measures are kept](shipping.md#MeasureRecords) | one way |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | `src/code/commands/run-plan.ts:82` | a presence | `lib !== undefined && locked(lib.home)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | one way |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | `src/code/commands/run-plan.ts:103` | a presence | `generationLock !== undefined && generationLock !== repositoryLock` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) | one way |
| [Checks of a body](syntax.md#BodyChecks) | `src/code/syntax/checks.ts:48` | a truth | `i.typeOnly \|\| isPrelude(i.module)` | [The prelude's public API](conventions.md#PreludeApi) | both ways |
| [Syntax reader](syntax.md#SyntaxReader) | `src/code/syntax/reader.ts:328` | a truth | `reading.existsSync(deps.paths.join(dir, deps.layout.configuration))` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths) | both ways |
| [Syntax reader](syntax.md#SyntaxReader) | `src/code/syntax/reader.ts:343` | a presence | `project === undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths) | one way |
| [Syntax reader](syntax.md#SyntaxReader) | `src/code/syntax/reader.ts:346` | a truth | `known` | [Hashing](architecture.md#Hashing), [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Where readings are kept](architecture.md#ReadingStore) | both ways |
| [Checks of a Terraform module](terraform.md#TerraformChecks) | `src/code/terraform/checks.ts:140` | a membership | `e.name in resources` | [What Terraform's resources may do](terraform.md#TerraformEffects) | both ways |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [How a branch is classed](branches.md#BranchClassing) | 23 | 21 |
| [The add-ons of a command the engine keeps](commands.md#AddOns) | 11 | 2 |
| [Advance](commands.md#Advance) | 41 | 20 |
| [Amend](commands.md#Amend) | 7 | 3 |
| [An amendment prepared](commands.md#Amending) | 20 | 3 |
| [Assembler](commands.md#Assembler) | 17 | 8 |
| [Audit the packages](commands.md#Audit) | 13 | 0 |
| [A command of the project, or a view](commands.md#CommandOrView) | 16 | 6 |
| [Deliver](commands.md#Deliver) | 10 | 0 |
| [Ask the machine](commands.md#Doctor) | 3 | 1 |
| [Evidence brought back](commands.md#EvidenceBringing) | 7 | 4 |
| [Evidence given](commands.md#EvidenceGiving) | 34 | 9 |
| [How the evidence a command writes is sealed](commands.md#EvidenceSealing) | 7 | 2 |
| [Rewriting an example](commands.md#ExampleRewriting) | 9 | 4 |
| [Examples](commands.md#Examples) | 8 | 0 |
| [Help](commands.md#Help) | 7 | 0 |
| [Start a project](commands.md#Init) | 24 | 11 |
| [Install the packages the project reads](commands.md#Install) | 2 | 1 |
| [Preparation](commands.md#Preparation) | 38 | 8 |
| [What a person may do to a project, through the API](commands.md#ProjectActs) | 4 | 1 |
| [The project's commands](commands.md#ProjectCommands) | 12 | 8 |
| [The project's page](commands.md#ProjectPage) | 9 | 3 |
| [Publish](commands.md#Publish) | 5 | 3 |
| [Record evidence](commands.md#RecordEvidence) | 8 | 2 |
| [A module of references](commands.md#ReferencesModule) | 4 | 0 |
| [Fill the registry](commands.md#Registry) | 5 | 1 |
| [Release a version](commands.md#Release) | 19 | 3 |
| [Render a view](commands.md#RenderView) | 5 | 0 |
| [Run a component](commands.md#Run) | 1 | 0 |
| [Ship](commands.md#Ship) | 60 | 8 |
| [What a project takes, written](commands.md#Taking) | 22 | 1 |
| [Test the laws](commands.md#TestKinds) | 3 | 0 |
| [Upgrade](commands.md#Upgrade) | 11 | 0 |
| [Write the manifest](commands.md#WriteManifest) | 19 | 4 |
| [Style of a delivered page](delivery.md#DeliveredStyle) | 1 | 1 |
| [The names a bundle is led by](delivery.md#NamesLed) | 1 | 0 |
| [Visible text](documents.md#VisibleText) | 2 | 2 |
| [Assembly](engine.md#Assembly) | 47 | 26 |
| [Compilation API](engine.md#CompilationApi) | 97 | 54 |
| [Compiler](engine.md#Compiler) | 230 | 126 |
| [Cycles](engine.md#Cycles) | 3 | 3 |
| [Date bundle](engine.md#DateBundle) | 4 | 0 |
| [The fingerprint of an engine](engine.md#EngineFingerprint) | 9 | 2 |
| [Fingerprints](engine.md#Fingerprints) | 3 | 3 |
| [A measure in a fresh process](engine.md#FreshMeasure) | 3 | 1 |
| [Graph](engine.md#GraphApi) | 86 | 52 |
| [Judged harder](engine.md#JudgedHarder) | 5 | 3 |
| [Laws](engine.md#Laws) | 41 | 21 |
| [Lock](engine.md#Lock) | 16 | 2 |
| [Machine outputs](engine.md#MachineOutputs) | 18 | 14 |
| [Where the packages a project reads lie](engine.md#PackagesWhereTheyLie) | 2 | 0 |
| [Payload](engine.md#PayloadBuilder) | 7 | 2 |
| [Project](engine.md#Project) | 7 | 1 |
| [The runs of a project](engine.md#ProjectRuns) | 5 | 4 |
| [References](engine.md#References) | 8 | 3 |
| [A shipment's pipeline](engine.md#ShipmentPipeline) | 17 | 9 |
| [Static reading](engine.md#StaticAnalysis) | 238 | 176 |
| [Views](engine.md#Views) | 9 | 3 |
| [Watching a project](engine.md#Watching) | 2 | 0 |
| [Wiring](engine.md#Wiring) | 47 | 23 |
| [Accept a candidate](generations.md#AcceptCandidate) | 1 | 1 |
| [Records of the releases](generations.md#ReleaseRecords) | 10 | 9 |
| [Drivers](languages.md#Drivers) | 19 | 5 |
| [Answers without crashing](laws.md#AnswersWithoutCrashing) | 1 | 1 |
| [A blocking hole has an owner](laws.md#BlockingHoleHasOwner) | 2 | 1 |
| [Complete declaration](laws.md#CompleteDeclaration) | 2 | 2 |
| [Complete declaration of a view](laws.md#CompleteViewDeclaration) | 2 | 2 |
| [A hole says what is wrong by its code](laws.md#HoleHasCode) | 1 | 1 |
| [Produces only the intermediate format](laws.md#IntermediateFormatOnly) | 1 | 1 |
| [Without evidence, the status is unknown](laws.md#UnknownWithoutEvidence) | 1 | 1 |
| [What belongs to a library](libraries.md#LibraryOfAModule) | 1 | 1 |
| [A release is settled](libraries.md#ReleaseIsSettled) | 1 | 1 |
| [Order of versions](packages.md#VersionOrder) | 5 | 2 |
| [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | 4 | 2 |
| [Checked by TypeScript 6](platform.md#CheckedByTypeScriptSix) | 1 | 1 |
| [Trees on disk](platform.md#DiskTrees) | 1 | 0 |
| [Example process](platform.md#ExampleProcess) | 2 | 1 |
| [Amendments in place](platform.md#InPlaceSources) | 8 | 2 |
| [Packages by their local path](platform.md#LocalPaths) | 5 | 2 |
| [Packages from the local registry](platform.md#LocalRegistry) | 1 | 1 |
| [Files in memory, over the disk](platform.md#MemoryFiles) | 29 | 19 |
| [Command line](platform.md#NodeCommandLine) | 6 | 4 |
| [Node process](platform.md#NodeProcess) | 5 | 0 |
| [npm installs](platform.md#NpmInstall) | 1 | 0 |
| [npm's reports](platform.md#NpmReports) | 4 | 0 |
| [Packages by their origin](platform.md#PackagesByOrigin) | 3 | 1 |
| [Readings kept on disk](platform.md#ReadingsOnDisk) | 4 | 3 |
| [Runs kept on disk](platform.md#RunsOnDisk) | 4 | 0 |
| [tsx loader](platform.md#TsxLoader) | 9 | 0 |
| [V8's coverage](platform.md#V8Coverage) | 14 | 9 |
| [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | 8 | 5 |
| [Advance](sdlc.md#AdvanceAGeneration) | 3 | 2 |
| [A measure recorded](shipping.md#MeasureRecording) | 4 | 2 |
| [Who a program is given](shipping.md#ProgramPerson) | 4 | 4 |
| [Evidence of the SDLC](shipping.md#SdlcEvidence) | 6 | 3 |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | 12 | 5 |
| [Ship only what holds](shipping.md#ShipOnlyWhatHolds) | 1 | 1 |
| [Checks of a body](syntax.md#BodyChecks) | 7 | 6 |
| [Syntax reader](syntax.md#SyntaxReader) | 50 | 33 |
| [Text](terraform.md#HclString) | 3 | 1 |
| [Value](terraform.md#HclValue) | 6 | 6 |
| [Checks of a Terraform module](terraform.md#TerraformChecks) | 23 | 11 |
| [Terraform writer](terraform.md#TerraformWriter) | 3 | 0 |
| [TypeScript writer](typescript.md#TypeScriptWriter) | 34 | 25 |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:331` | a truth | `module.endsWith(specifiers.pattern)` | [The language's names](conventions.md#LanguageNames) | never |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:333` | a presence | `prefix !== undefined` | [The language's names](conventions.md#LanguageNames) | never |
| [Views](engine.md#Views) | `src/code/engine/views.ts:81` | a truth | `groupRank(a.group) - groupRank(b.group) \|\| (a.order ?? deps.rank) - (b.order ?? deps.rank)` | [Order of the view groups](conventions.md#ViewGroupOrder), [Default rank](conventions.md#DefaultRank) | one way |
| [Watching a project](engine.md#Watching) | `src/code/engine/watching.ts:27` | a truth | `!deps.leftovers.endings.some((ending) => path.endsWith(ending))` | [Files an editor leaves](engine.md#EditorLeftovers) | never |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:20` | a presence | `after === undefined` | [The language's names](conventions.md#LanguageNames) | not measured |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:21` | a presence | `after === undefined` | [The language's names](conventions.md#LanguageNames) | not measured |
| [How a version is carried across Trame's repository](sdlc.md#OurPropagation) | `src/sdlc.ts:1080` | a truth | `scenarios` | [The repository's projects](sdlc.md#RepositoryProjects) | not measured |
| [How Trame's site is made](sdlc.md#OurSite) | `src/sdlc.ts:824` | a presence | `p.runners !== undefined` | [The repository's projects](sdlc.md#RepositoryProjects) | not measured |
| [How Trame's site is made](sdlc.md#OurSite) | `src/sdlc.ts:825` | an equality | `p.name === parts.root` | [What Trame's site holds](sdlc.md#TrameSiteParts), [The repository's projects](sdlc.md#RepositoryProjects) | not measured |
| [How Trame's site is made](sdlc.md#OurSite) | `src/sdlc.ts:826` | a presence | `projects.find((p) => p.name === a.project)?.dir` | [The repository's projects](sdlc.md#RepositoryProjects) | not measured |
| [What a project of Trame's repository reads](sdlc.md#ReadAsTheRepositorySays) | `src/sdlc.ts:721` | a presence | `projects.find((p) => dirOf(p) === paths.resolve(root))?.reads` | [The repository's projects](sdlc.md#RepositoryProjects) | not measured |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [The add-ons of a command the engine keeps](commands.md#AddOns) | 1 | 0 |
| [An amendment prepared](commands.md#Amending) | 2 | 0 |
| [Ask the machine](commands.md#Doctor) | 1 | 0 |
| [Evidence given](commands.md#EvidenceGiving) | 1 | 1 |
| [Start a project](commands.md#Init) | 3 | 0 |
| [Measure what the scenarios run](commands.md#Measure) | 1 | 0 |
| [Preparation](commands.md#Preparation) | 1 | 1 |
| [Ship](commands.md#Ship) | 1 | 1 |
| [Write the manifest](commands.md#WriteManifest) | 4 | 0 |
| [Asking](doctor.md#Asking) | 1 | 0 |
| [The installer installs what a manifest names and writes its lockfile](doctor.md#InstallerAnswers) | 1 | 0 |
| [Assembly](engine.md#Assembly) | 3 | 0 |
| [Compilation API](engine.md#CompilationApi) | 3 | 1 |
| [Compiler](engine.md#Compiler) | 33 | 10 |
| [Date bundle](engine.md#DateBundle) | 1 | 0 |
| [A measure in a fresh process](engine.md#FreshMeasure) | 1 | 0 |
| [Graph](engine.md#GraphApi) | 2 | 0 |
| [Judged harder](engine.md#JudgedHarder) | 1 | 1 |
| [Laws](engine.md#Laws) | 9 | 2 |
| [Static reading](engine.md#StaticAnalysis) | 1 | 1 |
| [Views](engine.md#Views) | 2 | 0 |
| [Wiring](engine.md#Wiring) | 1 | 0 |
| [Files in memory, over the disk](platform.md#MemoryFiles) | 1 | 0 |
| [Command line](platform.md#NodeCommandLine) | 2 | 2 |
| [Packages by their origin](platform.md#PackagesByOrigin) | 1 | 0 |
| [tsx loader](platform.md#TsxLoader) | 1 | 0 |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | 1 | 0 |
| [Checks of a Terraform module](terraform.md#TerraformChecks) | 1 | 1 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [How a branch is classed](branches.md#BranchClassing) | 1 | 1 |
| [Advance](commands.md#Advance) | 4 | 2 |
| [Deliver](commands.md#Deliver) | 2 | 0 |
| [Ask the machine](commands.md#Doctor) | 1 | 1 |
| [Start a project](commands.md#Init) | 1 | 1 |
| [Preparation](commands.md#Preparation) | 6 | 4 |
| [Ship](commands.md#Ship) | 1 | 1 |
| [What a project takes, written](commands.md#Taking) | 6 | 1 |
| [Upgrade](commands.md#Upgrade) | 1 | 0 |
| [Assembly](engine.md#Assembly) | 3 | 1 |
| [Compilation API](engine.md#CompilationApi) | 9 | 5 |
| [Compiler](engine.md#Compiler) | 34 | 7 |
| [Graph](engine.md#GraphApi) | 2 | 1 |
| [Laws](engine.md#Laws) | 7 | 3 |
| [Static reading](engine.md#StaticAnalysis) | 5 | 5 |
| [Views](engine.md#Views) | 14 | 4 |
| [Wiring](engine.md#Wiring) | 2 | 2 |
| [Example process](platform.md#ExampleProcess) | 1 | 0 |
| [Command line](platform.md#NodeCommandLine) | 1 | 1 |
| [Node process](platform.md#NodeProcess) | 1 | 0 |
| [Node terminal](platform.md#NodeTerminal) | 2 | 0 |
| [System clock](platform.md#SystemClock) | 1 | 0 |
| [V8's coverage](platform.md#V8Coverage) | 6 | 1 |
| [Advance](sdlc.md#AdvanceAGeneration) | 3 | 0 |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | 1 | 1 |
| [How a version is carried across Trame's repository](sdlc.md#OurPropagation) | 1 | 0 |
| [Syntax reader](syntax.md#SyntaxReader) | 11 | 7 |
| [Text](terraform.md#HclString) | 6 | 1 |
| [Checks of a Terraform module](terraform.md#TerraformChecks) | 7 | 5 |
