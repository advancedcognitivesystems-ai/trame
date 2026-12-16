/** Data · Shelves */

import { vocabulary } from "#trame/kinds/vocabulary"
import { entity, stored } from "./kinds/entity"
import { DataDescribedOnce } from "./product"

// The entity of the library's scenarios: a book on a shelf. Its module is read after theirs, so a scenario wires it
// before the graph evaluates it, as a product's scenarios may.

/**
 * Shelves
 * Where a book stands, in the library's scenarios.
 */
export const Shelves = vocabulary({ owner: "trame", words: { reading: "Being read", read: "Read" }, serves: [DataDescribedOnce] })

/**
 * A book
 * An entity of the library's scenarios: a title (which finds it among others), its pages, where it stands, whether it
 * was lent.
 */
export const Book = entity({
  owner: "trame",
  keptAs: "books",
  key: "title",
  fields: { title: stored.text(), pages: stored.number(), shelf: stored.word(Shelves), lent: stored.optional(stored.flag()) },
  seed: [{ title: "Bleak House", pages: 1017, shelf: "reading" }],
  serves: [DataDescribedOnce],
})

/**
 * A book catalogued
 * An entity of the library's scenarios that holds a field of each kind: the book it is (a reference), since when, its
 * tags, whether it is shown, a note it may have (data 0.9.0).
 */
export const Catalogued = entity({
  owner: "trame",
  keptAs: "catalogued",
  key: "book",
  fields: { book: stored.reference(Book), since: stored.date(), tags: stored.list(stored.text()), shown: stored.flag(), note: stored.optional(stored.text()) },
  serves: [DataDescribedOnce],
})

/**
 * A loan
 * An entity of the library's scenarios whose records are someone's: a book lent, and the reader it was lent to, who
 * owns the loan (data 0.7.0).
 */
export const Loan = entity({
  owner: "trame",
  keptAs: "loans",
  key: "book",
  fields: { book: stored.text(), reader: stored.text() },
  ownedBy: { person: "reader" },
  serves: [DataDescribedOnce],
})
