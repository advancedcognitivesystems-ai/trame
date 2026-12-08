# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 8 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **1864 branches in 104 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 151 |
| Data | What the body receives, or what a port answers with it: the product's data | 1510 |
| Decided | A decided value alone: a flag, a threshold | 10 |
| Answer | What a port answers alone, or a failure caught | 75 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 118 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [How a branch is classed](branches.md#BranchClassing) | `src/code/engine/branch-classes.ts:34` | a presence | `gives.kinds[kind]` | [What a dependency brings a branch](branches.md#WhatADependencyGives) |
| [How a branch is classed](branches.md#BranchClassing) | `src/code/engine/branch-classes.ts:62` | a truth | `refused.classes.includes(c)` | [Which branches are refused](branches.md#BranchesRefused) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:121` | a truth | `deps.values.isText(pinned)` | [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:141` | an equality | `r.status !== deps.exitStatus.success` | [Day of the scenarios](platform.md#TestDay) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:184` | a presence | `built === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:191` | a presence | `ex0 === undefined` | [Day of the scenarios](platform.md#TestDay), [Example project](platform.md#ExampleRoot), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:197` | a presence | `self0 === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:209` | a presence | `assembled === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:217` | a presence | `built === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:219` | a truth | `!(await compare(lib.root, join(tmp, saves.reference), join(tmp, saves.candidate)))` | [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:224` | a presence | `ex1 === undefined` | [Day of the scenarios](platform.md#TestDay), [Example project](platform.md#ExampleRoot), [Paths](architecture.md#Paths) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:230` | a presence | `self1 === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:236` | a presence | `reassembled === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:243` | a presence | `self2 === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:253` | a presence | `again === undefined` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:259` | a truth | `x.trim()` | [Day of the scenarios](platform.md#TestDay), [Paths](architecture.md#Paths) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:265` | an equality | `r.language === LanguageUse.shared && r.version !== inPlace` | [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:267` | a truth | `!sample.length` | [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading), [Generations that share the language](generations.md#LanguageSharing) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:271` | an equality | `ran.status === deps.exitStatus.success` | [Day of the scenarios](platform.md#TestDay), [Example project](platform.md#ExampleRoot), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading), [Generations that share the language](generations.md#LanguageSharing) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:294` | a truth | `!deps.accept(report)` | [Day of the scenarios](platform.md#TestDay), [Example project](platform.md#ExampleRoot), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:332` | a truth | `!existsSync(archived)` | [Length of a fingerprint](engine.md#Fingerprint), [Hashing](architecture.md#Hashing), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Advance](commands.md#Advance) | `src/code/commands/advance.ts:399` | a truth | `!deps.project.isHome(project)` | [Example project](platform.md#ExampleRoot), [Paths](architecture.md#Paths) |
| [An amendment prepared](commands.md#Amending) | `src/code/commands/amending.ts:134` | a presence | `prepared.refused !== undefined \|\| !prepared.record \|\| a.dryRun` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude) |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:237` | a truth | `imports.length \|\| kindsRefused.length \|\| viewsRefused.length` | [Columns in the terminal](../libs/documents/releases/0.7.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.7.0/docs/text.md#TerminalText) |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:243` | a truth | `kindsRefused.length` | [Columns in the terminal](../libs/documents/releases/0.7.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.7.0/docs/text.md#TerminalText) |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:264` | a truth | `!read` | [Columns in the terminal](../libs/documents/releases/0.7.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.7.0/docs/text.md#TerminalText) |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:276` | a truth | `!read` | [Columns in the terminal](../libs/documents/releases/0.7.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.7.0/docs/text.md#TerminalText) |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:405` | a truth | `!deps.reading.existsSync(deps.paths.join(at, configuration))` | [Process](architecture.md#Process), [Paths](architecture.md#Paths), [Project layout](conventions.md#Layout), [File reading](architecture.md#FileReading) |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:408` | a truth | `!read` | [Columns in the terminal](../libs/documents/releases/0.7.0/docs/text.md#TerminalColumns), [Process](architecture.md#Process), [Terminal text](../libs/documents/releases/0.7.0/docs/text.md#TerminalText), [Paths](architecture.md#Paths), [Project layout](conventions.md#Layout) |
| [Preparation](commands.md#Preparation) | `src/code/commands/preparation.ts:443` | a presence | `c.published` | [Columns in the terminal](../libs/documents/releases/0.7.0/docs/text.md#TerminalColumns), [Terminal text](../libs/documents/releases/0.7.0/docs/text.md#TerminalText), [Project layout](conventions.md#Layout) |
| [Ship](commands.md#Ship) | `src/code/commands/ship.ts:238` | a presence | `fingerprint === undefined` | [Bundler](architecture.md#Bundler), [Paths](architecture.md#Paths), [The fingerprint of a program](shipping.md#ProgramBundle), [File reading](architecture.md#FileReading) |
| [Write the manifest](commands.md#WriteManifest) | `src/code/commands/manifest.ts:143` | an equality | `JSON.stringify(derived) !== JSON.stringify(configuration)` | [Where a package comes from](../std/releases/0.45.0/docs/tooling.md#PackageSources), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [A program runs with the engine's loader, and prints what it says](doctor.md#ProgramsAnswer) | `src/doctor.ts:116` | an equality | `ran.status === exitStatus.success` | [Paths](architecture.md#Paths), [What the doctor writes, runs and waits for](doctor.md#DoctorProbe), [Programs](architecture.md#Programs), [File trees](architecture.md#FileTrees) |
| [A run is kept, and given back until a file it read changes](doctor.md#RunsAnswer) | `src/doctor.ts:136` | a truth | `kept` | [What the doctor writes, runs and waits for](doctor.md#DoctorProbe), [Runs kept](architecture.md#KeptRuns), [File trees](architecture.md#FileTrees) |
| [A directory copied is the same as the original](doctor.md#TreesAnswer) | `src/doctor.ts:97` | a truth | `trees.files(copy).includes(probe.file)` | [What the doctor writes, runs and waits for](doctor.md#DoctorProbe), [File trees](architecture.md#FileTrees) |
| [Compilation API](engine.md#CompilationApi) | `src/code/engine/compilation-api.ts:365` | an equality | `v.kind === k.name` | [Prelude](architecture.md#Prelude), [Default rank](conventions.md#DefaultRank) |
| [Compilation API](engine.md#CompilationApi) | `src/code/engine/compilation-api.ts:366` | a truth | `!k.summary \|\| !mine.length` | [Prelude](architecture.md#Prelude), [Default rank](conventions.md#DefaultRank) |
| [Compilation API](engine.md#CompilationApi) | `src/code/engine/compilation-api.ts:368` | a truth | `s` | [Prelude](architecture.md#Prelude), [Default rank](conventions.md#DefaultRank) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:302` | a truth | `!existsSync(file)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:305` | a presence | `lock.packages` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:306` | a truth | `path.startsWith(under)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:318` | a truth | `!existsSync(dir)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:320` | a truth | `!f.endsWith(deps.layout.evidenceExtension)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:323` | a presence | `e.seal !== undefined && deps.signatures.seal({ ...e }) !== e.seal` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading), [Signatures](../libs/judgment/releases/0.3.0/docs/seals.md#Signatures) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:327` | a presence | `out.get(e.node)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:390` | a truth | `!isNode(v)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:391` | a truth | `!meta(v).id` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:407` | a truth | `i` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:409` | a truth | `u` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:411` | a truth | `named_` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:413` | a truth | `r` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:415` | a truth | `b` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:561` | a truth | `!existsSync(file)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1126` | a presence | `deps.answeredByQueries[check as BodyCheck]` | [What a check answered by a query reads](syntax.md#AnsweredByQueries) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1127` | a presence | `captured === undefined \|\| isEmpty(needed) \|\| needed.some((name) => captured.has(name))` | [What a check answered by a query reads](syntax.md#AnsweredByQueries), [Prelude](architecture.md#Prelude) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1129` | a truth | `deps.analyses[description.tag]?.includes(check as BodyCheck)` | [What the engine's analyses answer](syntax.md#AnalysesOfTheEngine), [Prelude](architecture.md#Prelude) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1136` | a presence | `why === undefined` | [What the engine's analyses answer](syntax.md#AnalysesOfTheEngine), [What a check answered by a query reads](syntax.md#AnsweredByQueries), [Prelude](architecture.md#Prelude) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1155` | a presence | `found === undefined \|\| !deps.code.kinds.includes(meta(n).def.name) \|\| !contractOf(driver).answered.has(BodyCheck.branches)` | [What the engine's analyses answer](syntax.md#AnalysesOfTheEngine), [What a check answered by a query reads](syntax.md#AnsweredByQueries), [The branches of code](branches.md#BranchesOfCode), [Prelude](architecture.md#Prelude) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1172` | a presence | `named === undefined \|\| !contractOf(driver).answered.has(BodyCheck.parameters)` | [What the engine's analyses answer](syntax.md#AnalysesOfTheEngine), [What a check answered by a query reads](syntax.md#AnsweredByQueries), [Prelude](architecture.md#Prelude) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1214` | a presence | `driver.asked?.({ key: file, file })` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1215` | a truth | `any(asked)` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1254` | a truth | `values.isObject(raw)` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1255` | a truth | `values.isNumber(factor)` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1260` | a truth | `catalog` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1364` | a truth | `x.on` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1365` | a presence | `x.owner ?? ownerOf(on)` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1381` | a truth | `deps.counts.isEmpty(handles)` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1386` | a truth | `deps.values.isText(owner) && !handles.has(owner)` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1397` | a presence | `e.library === undefined` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1400` | a truth | `evaluating` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1401` | a presence | `b.library === undefined` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1408` | a truth | `evaluating && strategy` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Compiler](engine.md#Compiler) | `src/code/engine/compiler.ts:1416` | a truth | `judge` | [Project layout](conventions.md#Layout), [Prelude](architecture.md#Prelude), [Runs kept](architecture.md#KeptRuns) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:218` | an equality | `known && known.kinds.length === kinds.length && known.kinds.every((k, i) => k === kinds[i])` | [Results kept](architecture.md#KeptResults), [Prelude](architecture.md#Prelude), [Nodes drawn per kind](product.md#SampleCount) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:255` | a membership | `r instanceof Promise` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:268` | a truth | `!same([JSON.stringify(a), JSON.stringify(b)])` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:269` | a presence | `a.holes` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:270` | a truth | `!owned(x, ownerOf(n))` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:271` | a truth | `!coded(x)` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:273` | an equality | `!evidence(a.status, g !== bare)` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:275` | a presence | `def.claims?.(frozen.self(n) as never, frozen)` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:276` | a truth | `c.target && !isNode(c.target.node)` | [Owners drawn at random](product.md#SampledOwners), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:332` | a presence | `prefix !== undefined && inside.startsWith(prefix)` | [The language's names](conventions.md#LanguageNames), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:332` | an equality | `inside === module` | [The language's names](conventions.md#LanguageNames), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:333` | a presence | `rest !== undefined` | [The language's names](conventions.md#LanguageNames), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:356` | a truth | `byPath` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:359` | a truth | `leaves` | [The language's names](conventions.md#LanguageNames), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:52` | a truth | `!exists(root)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:74` | a presence | `lock.published[refOf(node)] === undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:88` | a truth | `!exists(root)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:104` | a truth | `refused.length` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:109` | a truth | `!node` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:122` | a presence | `lock.migrations` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Lock](engine.md#Lock) | `src/code/engine/lock.ts:127` | a presence | `lock.published[ref] !== undefined \|\| !parts.length` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Prelude](architecture.md#Prelude), [File reading](architecture.md#FileReading) |
| [Project](engine.md#Project) | `src/code/engine/project.ts:87` | a truth | `existsSync(file)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Project](engine.md#Project) | `src/code/engine/project.ts:93` | a presence | `raw.libraries` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Project](engine.md#Project) | `src/code/engine/project.ts:95` | a truth | `deps.values.isText(at)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Project](engine.md#Project) | `src/code/engine/project.ts:97` | a presence | `entry.at !== undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Project](engine.md#Project) | `src/code/engine/project.ts:101` | a presence | `entry.path` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Project](engine.md#Project) | `src/code/engine/project.ts:102` | a presence | `entry.version === undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Project](engine.md#Project) | `src/code/engine/project.ts:109` | an equality | `own === names.name \|\| libraries.some((lib) => lib.name === own)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Project](engine.md#Project) | `src/code/engine/project.ts:115` | a presence | `name === undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [Project](engine.md#Project) | `src/code/engine/project.ts:116` | a truth | `deps.values.isText(pinned)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [The runs of a project](engine.md#ProjectRuns) | `src/code/engine/kept-runs.ts:47` | a truth | `skipped.has(entry.name) \|\| left.has(path)` | [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading), [What tells a project's runs apart](engine.md#KeptRunsScope) |
| [Static reading](engine.md#StaticAnalysis) | `src/code/engine/static-analysis.ts:437` | a truth | `typeOnly \|\| own(module)` | [The prelude's public API](conventions.md#PreludeApi), [TypeScript compiler](architecture.md#TypeScriptCompiler) |
| [Static reading](engine.md#StaticAnalysis) | `src/code/engine/static-analysis.ts:866` | a truth | `lines.slice(titleLines).join(joint)` | [Documentation comment](conventions.md#DocComment), [TypeScript compiler](architecture.md#TypeScriptCompiler) |
| [Views](engine.md#Views) | `src/code/engine/views.ts:163` | an equality | `opts.perNode === false && inst.arg.node` | [Project layout](conventions.md#Layout) |
| [Views](engine.md#Views) | `src/code/engine/views.ts:177` | a presence | `inst.arg.node?.ref` | [Project layout](conventions.md#Layout) |
| [Views](engine.md#Views) | `src/code/engine/views.ts:185` | a truth | `written.notSerial` | [Project layout](conventions.md#Layout) |
| [Views](engine.md#Views) | `src/code/engine/views.ts:186` | a presence | `written.unknownBlock !== undefined` | [Project layout](conventions.md#Layout) |
| [Views](engine.md#Views) | `src/code/engine/views.ts:188` | a truth | `opts.twice && !same([JSON.stringify({ ...document, ...run() }), JSON.stringify({ ...document, ...out })])` | [Project layout](conventions.md#Layout) |
| [Packages by their local path](platform.md#LocalPaths) | `src/code/platform/local-paths.ts:16` | a truth | `!base.split(sep).join(specifiers.separator).startsWith(specifiers.parent)` | [Paths](architecture.md#Paths) |
| [Packages from the local registry](platform.md#LocalRegistry) | `src/code/platform/local-registry.ts:25` | a truth | `!reading.existsSync(at)` | [Paths](architecture.md#Paths), [Where the local registry is](platform.md#LocalRegistryPlace), [File reading](architecture.md#FileReading) |
| [Packages from the local registry](platform.md#LocalRegistry) | `src/code/platform/local-registry.ts:29` | a truth | `!reading.existsSync(file)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Where the local registry is](platform.md#LocalRegistryPlace), [File reading](architecture.md#FileReading) |
| [Packages from the local registry](platform.md#LocalRegistry) | `src/code/platform/local-registry.ts:36` | a truth | `reading.existsSync(dir)` | [Paths](architecture.md#Paths), [Where the local registry is](platform.md#LocalRegistryPlace), [File reading](architecture.md#FileReading) |
| [Files in memory, over the disk](platform.md#MemoryFiles) | `src/code/platform/memory-files.ts:67` | a presence | `sequences.head(relative(dir, f).split(sep))` | [Paths](architecture.md#Paths) |
| [Command line](platform.md#NodeCommandLine) | `src/code/platform/command-line.ts:20` | a truth | `own && (kept.includes(name) \|\| !fallback)` | [The commands the engine keeps](conventions.md#KeptCommands), [Terminal](architecture.md#Terminal) |
| [Node programs](platform.md#NodePrograms) | `src/code/platform/programs.ts:20` | a presence | `status` | [Runner of TypeScript](platform.md#TypeScriptRunner) |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:34` | a truth | `!existsSync(join(up, layout.configuration))` | [Project layout](conventions.md#Layout) |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:35` | a truth | `relative(up, root).split(sep).includes(layout.sources)` | [Project layout](conventions.md#Layout) |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:49` | a presence | `dir === undefined` | [Where the engine's own files are](platform.md#EngineFiles), [Project layout](conventions.md#Layout) |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:54` | a presence | `file === undefined \|\| !existsSync(file)` | [Where the engine's own files are](platform.md#EngineFiles), [Project layout](conventions.md#Layout) |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:62` | a presence | `file === undefined \|\| dir === undefined` | [Where the engine's own files are](platform.md#EngineFiles), [Project layout](conventions.md#Layout) |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:20` | a presence | `after === undefined ? name === key : name.startsWith(before) && name.endsWith(after)` | [The language's names](conventions.md#LanguageNames) |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:20` | a truth | `name.startsWith(before)` | [The language's names](conventions.md#LanguageNames) |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:22` | a presence | `rest === undefined` | [The language's names](conventions.md#LanguageNames) |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:42` | a truth | `specifier.startsWith(prefix)` | [The language's names](conventions.md#LanguageNames) |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:47` | a presence | `file === undefined` | [The language's names](conventions.md#LanguageNames), [Prelude](architecture.md#Prelude) |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | `src/code/sdlc/apply-the-repository-settings.ts:10` | a presence | `refused !== undefined` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.45.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | `src/code/sdlc/apply-the-repository-settings.ts:12` | a presence | `state === undefined` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.45.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | `src/code/sdlc/apply-the-repository-settings.ts:14` | a truth | `counts.isEmpty(differences)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.45.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | `src/code/sdlc/apply-the-repository-settings.ts:18` | a presence | `JSON.stringify(d.decided)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.45.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | `src/code/sdlc/apply-the-repository-settings.ts:18` | a presence | `JSON.stringify(d.found)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.45.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | `src/code/sdlc/open-the-graph-page.ts:13` | a truth | `await none(selectors.documents)` | [Headless browser](../std/releases/0.45.0/docs/tooling.md#HeadlessBrowser), [Language](messages.md#Language) |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | `src/code/sdlc/open-the-graph-page.ts:14` | a truth | `await none(selectors.shown)` | [Headless browser](../std/releases/0.45.0/docs/tooling.md#HeadlessBrowser), [Language](messages.md#Language) |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | `src/code/sdlc/open-the-graph-page.ts:15` | a truth | `await none(selectors.nodes)` | [Headless browser](../std/releases/0.45.0/docs/tooling.md#HeadlessBrowser), [Language](messages.md#Language) |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | `src/code/sdlc/open-the-graph-page.ts:16` | a truth | `await none(selectors.figureDocument)` | [Headless browser](../std/releases/0.45.0/docs/tooling.md#HeadlessBrowser), [Language](messages.md#Language) |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | `src/code/sdlc/open-the-graph-page.ts:21` | a truth | `await none(selectors.figure)` | [Headless browser](../std/releases/0.45.0/docs/tooling.md#HeadlessBrowser), [Language](messages.md#Language) |
| [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | `src/code/sdlc/read-the-repository-settings.ts:10` | a presence | `state === undefined` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.45.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) |
| [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | `src/code/sdlc/read-the-repository-settings.ts:12` | a truth | `counts.isEmpty(differences)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.45.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) |
| [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | `src/code/sdlc/read-the-repository-settings.ts:16` | a presence | `JSON.stringify(d.decided)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.45.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) |
| [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | `src/code/sdlc/read-the-repository-settings.ts:16` | a presence | `JSON.stringify(d.found)` | [Trame's repository](sdlc.md#TheRepository), [A repository on GitHub](../std/releases/0.45.0/docs/repository.md#RepositoryApi), [How the repository merges into main](sdlc.md#MainBranch) |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | `src/code/commands/run-plan.ts:48` | a presence | `read(join(root, layout.configuration))` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | `src/code/commands/run-plan.ts:54` | a truth | `values.isText(pinned)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | `src/code/commands/run-plan.ts:82` | a presence | `lib !== undefined && locked(lib.home)` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [File reading](architecture.md#FileReading) |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | `src/code/commands/run-plan.ts:103` | a presence | `generationLock !== undefined && generationLock !== repositoryLock` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [The engine a project runs](generations.md#EnginePin), [File reading](architecture.md#FileReading) |
| [Checks of a body](syntax.md#BodyChecks) | `src/code/syntax/checks.ts:48` | a truth | `i.typeOnly \|\| isPrelude(i.module)` | [The prelude's public API](conventions.md#PreludeApi) |
| [Syntax reader](syntax.md#SyntaxReader) | `src/code/syntax/reader.ts:326` | a truth | `reading.existsSync(deps.paths.join(dir, deps.layout.configuration))` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths) |
| [Syntax reader](syntax.md#SyntaxReader) | `src/code/syntax/reader.ts:341` | a presence | `project === undefined` | [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths) |
| [Syntax reader](syntax.md#SyntaxReader) | `src/code/syntax/reader.ts:344` | a truth | `known` | [Hashing](architecture.md#Hashing), [Project layout](conventions.md#Layout), [Paths](architecture.md#Paths), [Where runs are kept](architecture.md#RunStore) |
| [Checks of a Terraform module](terraform.md#TerraformChecks) | `src/code/terraform/checks.ts:140` | a membership | `e.name in resources` | [What Terraform's resources may do](terraform.md#TerraformEffects) |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches |
|---|---|
| [How a branch is classed](branches.md#BranchClassing) | 15 |
| [The add-ons of a command the engine keeps](commands.md#AddOns) | 11 |
| [Advance](commands.md#Advance) | 31 |
| [Amend](commands.md#Amend) | 7 |
| [An amendment prepared](commands.md#Amending) | 20 |
| [Assembler](commands.md#Assembler) | 17 |
| [Audit the packages](commands.md#Audit) | 13 |
| [A command of the project, or a view](commands.md#CommandOrView) | 16 |
| [Deliver](commands.md#Deliver) | 10 |
| [Ask the machine](commands.md#Doctor) | 3 |
| [Evidence brought back](commands.md#EvidenceBringing) | 7 |
| [Evidence given](commands.md#EvidenceGiving) | 34 |
| [Rewriting an example](commands.md#ExampleRewriting) | 9 |
| [Examples](commands.md#Examples) | 8 |
| [Help](commands.md#Help) | 7 |
| [Start a project](commands.md#Init) | 16 |
| [Preparation](commands.md#Preparation) | 37 |
| [The project's commands](commands.md#ProjectCommands) | 12 |
| [The project's page](commands.md#ProjectPage) | 9 |
| [Publish](commands.md#Publish) | 5 |
| [Record evidence](commands.md#RecordEvidence) | 8 |
| [A module of references](commands.md#ReferencesModule) | 4 |
| [Fill the registry](commands.md#Registry) | 5 |
| [Release a version](commands.md#Release) | 14 |
| [Render a view](commands.md#RenderView) | 5 |
| [Run a component](commands.md#Run) | 1 |
| [Ship](commands.md#Ship) | 60 |
| [What a project takes, written](commands.md#Taking) | 22 |
| [Test the laws](commands.md#TestKinds) | 3 |
| [Upgrade](commands.md#Upgrade) | 11 |
| [Write the manifest](commands.md#WriteManifest) | 15 |
| [The names a bundle is led by](delivery.md#NamesLed) | 1 |
| [Visible text](documents.md#VisibleText) | 2 |
| [Assembly](engine.md#Assembly) | 47 |
| [Compilation API](engine.md#CompilationApi) | 96 |
| [Compiler](engine.md#Compiler) | 198 |
| [Cycles](engine.md#Cycles) | 3 |
| [Date bundle](engine.md#DateBundle) | 2 |
| [The fingerprint of an engine](engine.md#EngineFingerprint) | 8 |
| [Fingerprints](engine.md#Fingerprints) | 3 |
| [Graph](engine.md#GraphApi) | 63 |
| [Judged harder](engine.md#JudgedHarder) | 5 |
| [Laws](engine.md#Laws) | 41 |
| [Lock](engine.md#Lock) | 16 |
| [Machine outputs](engine.md#MachineOutputs) | 18 |
| [Payload](engine.md#PayloadBuilder) | 7 |
| [Project](engine.md#Project) | 3 |
| [The runs of a project](engine.md#ProjectRuns) | 5 |
| [References](engine.md#References) | 8 |
| [A shipment's pipeline](engine.md#ShipmentPipeline) | 17 |
| [Static reading](engine.md#StaticAnalysis) | 212 |
| [Views](engine.md#Views) | 9 |
| [Watching a project](engine.md#Watching) | 2 |
| [Wiring](engine.md#Wiring) | 39 |
| [Accept a candidate](generations.md#AcceptCandidate) | 1 |
| [Records of the releases](generations.md#ReleaseRecords) | 10 |
| [Drivers](languages.md#Drivers) | 19 |
| [Answers without crashing](laws.md#AnswersWithoutCrashing) | 1 |
| [A blocking hole has an owner](laws.md#BlockingHoleHasOwner) | 2 |
| [Complete declaration](laws.md#CompleteDeclaration) | 2 |
| [Complete declaration of a view](laws.md#CompleteViewDeclaration) | 2 |
| [A hole says what is wrong by its code](laws.md#HoleHasCode) | 1 |
| [Produces only the intermediate format](laws.md#IntermediateFormatOnly) | 1 |
| [Without evidence, the status is unknown](laws.md#UnknownWithoutEvidence) | 1 |
| [What belongs to a library](libraries.md#LibraryOfAModule) | 1 |
| [A release is settled](libraries.md#ReleaseIsSettled) | 1 |
| [Order of versions](packages.md#VersionOrder) | 5 |
| [Trees on disk](platform.md#DiskTrees) | 1 |
| [Example process](platform.md#ExampleProcess) | 2 |
| [Amendments in place](platform.md#InPlaceSources) | 8 |
| [Packages by their local path](platform.md#LocalPaths) | 5 |
| [Packages from the local registry](platform.md#LocalRegistry) | 1 |
| [Files in memory, over the disk](platform.md#MemoryFiles) | 27 |
| [Command line](platform.md#NodeCommandLine) | 6 |
| [Node process](platform.md#NodeProcess) | 5 |
| [npm installs](platform.md#NpmInstall) | 1 |
| [npm's reports](platform.md#NpmReports) | 4 |
| [Packages by their origin](platform.md#PackagesByOrigin) | 2 |
| [Runs kept on disk](platform.md#RunsOnDisk) | 4 |
| [tsx loader](platform.md#TsxLoader) | 8 |
| [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | 8 |
| [Advance](sdlc.md#AdvanceAGeneration) | 3 |
| [Who a program is given](shipping.md#ProgramPerson) | 4 |
| [Evidence of the SDLC](shipping.md#SdlcEvidence) | 6 |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | 12 |
| [Ship only what holds](shipping.md#ShipOnlyWhatHolds) | 1 |
| [Checks of a body](syntax.md#BodyChecks) | 7 |
| [Syntax reader](syntax.md#SyntaxReader) | 50 |
| [Checks of a Terraform module](terraform.md#TerraformChecks) | 23 |
| [Terraform writer](terraform.md#TerraformWriter) | 3 |
| [TypeScript writer](typescript.md#TypeScriptWriter) | 32 |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:331` | a truth | `module.endsWith(specifiers.pattern)` | [The language's names](conventions.md#LanguageNames) |
| [Laws](engine.md#Laws) | `src/code/engine/laws.ts:333` | a presence | `prefix !== undefined` | [The language's names](conventions.md#LanguageNames) |
| [Views](engine.md#Views) | `src/code/engine/views.ts:81` | a truth | `groupRank(a.group) - groupRank(b.group) \|\| (a.order ?? deps.rank) - (b.order ?? deps.rank)` | [Order of the view groups](conventions.md#ViewGroupOrder), [Default rank](conventions.md#DefaultRank) |
| [Watching a project](engine.md#Watching) | `src/code/engine/watching.ts:27` | a truth | `!deps.leftovers.endings.some((ending) => path.endsWith(ending))` | [Files an editor leaves](engine.md#EditorLeftovers) |
| [Runs kept on disk](platform.md#RunsOnDisk) | `src/code/platform/runs-on-disk.ts:45` | a presence | `engine === undefined` | [Where the engine's own files are](platform.md#EngineFiles) |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:20` | a presence | `after === undefined` | [The language's names](conventions.md#LanguageNames) |
| [tsx loader](platform.md#TsxLoader) | `src/code/platform/tsx-loader.ts:21` | a presence | `after === undefined` | [The language's names](conventions.md#LanguageNames) |
| [How a version is carried across Trame's repository](sdlc.md#OurPropagation) | `src/sdlc.ts:815` | a truth | `scenarios` | [The repository's projects](sdlc.md#RepositoryProjects) |
| [How Trame's site is made](sdlc.md#OurSite) | `src/sdlc.ts:691` | an equality | `p.name === parts.root` | [What the repository's site holds](sdlc.md#SiteParts), [The repository's projects](sdlc.md#RepositoryProjects) |
| [How Trame's site is made](sdlc.md#OurSite) | `src/sdlc.ts:692` | a presence | `projects.find((p) => p.name === a.project)?.dir` | [The repository's projects](sdlc.md#RepositoryProjects) |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches |
|---|---|
| [The add-ons of a command the engine keeps](commands.md#AddOns) | 1 |
| [An amendment prepared](commands.md#Amending) | 2 |
| [Ask the machine](commands.md#Doctor) | 1 |
| [Evidence given](commands.md#EvidenceGiving) | 1 |
| [Start a project](commands.md#Init) | 6 |
| [Preparation](commands.md#Preparation) | 1 |
| [Ship](commands.md#Ship) | 1 |
| [Write the manifest](commands.md#WriteManifest) | 4 |
| [Asking](doctor.md#Asking) | 1 |
| [The installer installs what a manifest names and writes its lockfile](doctor.md#InstallerAnswers) | 1 |
| [Assembly](engine.md#Assembly) | 3 |
| [Compilation API](engine.md#CompilationApi) | 3 |
| [Compiler](engine.md#Compiler) | 27 |
| [Date bundle](engine.md#DateBundle) | 1 |
| [Graph](engine.md#GraphApi) | 2 |
| [Judged harder](engine.md#JudgedHarder) | 1 |
| [Laws](engine.md#Laws) | 9 |
| [Static reading](engine.md#StaticAnalysis) | 1 |
| [Views](engine.md#Views) | 2 |
| [Wiring](engine.md#Wiring) | 1 |
| [Files in memory, over the disk](platform.md#MemoryFiles) | 1 |
| [Command line](platform.md#NodeCommandLine) | 2 |
| [Packages by their origin](platform.md#PackagesByOrigin) | 1 |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | 1 |
| [Checks of a Terraform module](terraform.md#TerraformChecks) | 1 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches |
|---|---|
| [How a branch is classed](branches.md#BranchClassing) | 1 |
| [Advance](commands.md#Advance) | 4 |
| [Deliver](commands.md#Deliver) | 2 |
| [Ask the machine](commands.md#Doctor) | 1 |
| [Start a project](commands.md#Init) | 1 |
| [Preparation](commands.md#Preparation) | 6 |
| [Ship](commands.md#Ship) | 1 |
| [What a project takes, written](commands.md#Taking) | 6 |
| [Upgrade](commands.md#Upgrade) | 1 |
| [Assembly](engine.md#Assembly) | 3 |
| [Compilation API](engine.md#CompilationApi) | 9 |
| [Compiler](engine.md#Compiler) | 23 |
| [Date bundle](engine.md#DateBundle) | 2 |
| [Graph](engine.md#GraphApi) | 1 |
| [Laws](engine.md#Laws) | 7 |
| [Static reading](engine.md#StaticAnalysis) | 5 |
| [Views](engine.md#Views) | 14 |
| [Wiring](engine.md#Wiring) | 2 |
| [Example process](platform.md#ExampleProcess) | 1 |
| [Command line](platform.md#NodeCommandLine) | 1 |
| [Node process](platform.md#NodeProcess) | 1 |
| [Node terminal](platform.md#NodeTerminal) | 2 |
| [System clock](platform.md#SystemClock) | 1 |
| [Advance](sdlc.md#AdvanceAGeneration) | 3 |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | 1 |
| [How a version is carried across Trame's repository](sdlc.md#OurPropagation) | 1 |
| [Syntax reader](syntax.md#SyntaxReader) | 11 |
| [Checks of a Terraform module](terraform.md#TerraformChecks) | 7 |
