/** Standard library · Obligations (moved) */

// The families of obligations left std for the judgment library at 0.35.0 (P4). The generations frozen with std 0.34.0
// (up to g143) import this module from std's access as they load: it leads them to the judgment's, until a generation
// frozen with std 0.35.0 runs every project. Nothing is declared here.

export * from "#judgment/obligations"
