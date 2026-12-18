// Two ways, for the measure of what the scenarios run (since g157): a number past the limit gives the limit, any other
// gives itself.

export interface Deps {
  limit: number
}

const body = ({ limit }: Deps) => (x: number): number => (x > limit ? limit : x)

export default body
