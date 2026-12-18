/** Trame · TypeScript */

import { ReferenceSyntax } from "#std/engine"
import { code } from "../trame/kernel"
import { decision } from "../kinds/decision"
import { fn } from "../kinds/function"
import { ExecutableSpecification } from "./product"
import { EcmaScriptReservedWords } from "#std/ecmascript"
import { TypeScript } from "#std/languages"
import {
  TypeScriptSyntax, LineComment, StringLiteral, MemberAccess, OptionalAccess, Call, Await, Parenthesized, Property, ObjectLiteral, ArrayLiteral,
  ConstDeclaration, NamedImport, DefaultImport, AsExpression, OptionalPropertySignature, ObjectType, UnionType, IfStatement, StrictInequality,
  Assignment, InlineArray, AsyncBlockFunction,
} from "#std/typescript"
import { NodeModuleSpecifiers, NodeProcessApi } from "#std/system"
import { FrozenApi, StepNames, TrameEnvironment } from "./conventions"
import { Paths, Prelude } from "./architecture"
import { Sequences, Texts } from "#std/algebra"
import { DriverMessages } from "./messages"
import { Dates } from "#documents/language"

// What Trame writes in TypeScript: the writer that composes an assembled program, and the names it gives what a program
// declares. The language (its queries, its examples) and its syntax elements are std's since std 0.34.0 (#std/languages,
// #std/typescript).

/**
 * Names of a program
 * How the TypeScript writer names what a program declares: the result of the start, the import of a body (the prefix,
 * then the name of the step), the periods of a graph that changes at known dates and the builder of each (the prefix,
 * then its position). A step whose name is taken takes its module as a prefix, as in the plan (StepNames).
 */
export const ProgramNames = decision<{ result: string; bodyPrefix: string; launcher: string; periods: string; periodPrefix: string }>({
  owner: "trame",
  value: { result: "started", bodyPrefix: "body_", launcher: ".node", periods: "periods", periodPrefix: "period_" },
  rejected: {
    "The leading written in the program itself": "a program's imports are resolved before any line of it runs, and the same program is bundled for a browser, which has no module hooks",
  },
})

/**
 * TypeScript writer
 * Writes the program of an assembled component, always frozen, with std's syntax elements of TypeScript: the build order, the
 * implementation chosen for each port and the values of the graph are written in it; it imports only the bodies, the
 * prelude's tooling and the declarations it must read. What it writes is read back before it is written (Drivers).
 */
export const TypeScriptWriter = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: {
    language: TypeScript, syntax: TypeScriptSyntax, frozen: FrozenApi, node: NodeProcessApi, specifiers: NodeModuleSpecifiers, names: ProgramNames, stepNames: StepNames, references: ReferenceSyntax,
    comment: LineComment, text: StringLiteral, member: MemberAccess, optional: OptionalAccess, call: Call, wait: Await, group: Parenthesized,
    property: Property, object: ObjectLiteral, array: ArrayLiteral, constant: ConstDeclaration, namedImport: NamedImport, defaultImport: DefaultImport,
    assertion: AsExpression, optionalProperty: OptionalPropertySignature, objectType: ObjectType, union: UnionType, condition: IfStatement,
    differs: StrictInequality, assignment: Assignment, inline: InlineArray, block: AsyncBlockFunction, environment: TrameEnvironment,
    paths: Paths, prelude: Prelude, reservedWords: EcmaScriptReservedWords, sequences: Sequences, texts: Texts, dates: Dates, messages: DriverMessages,
  },
  body: code.file<typeof import("./code/typescript/writer").default>("./code/typescript/writer.ts"),
})
