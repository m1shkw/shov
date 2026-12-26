import { columns, rows, randomInt } from './utilities.js'

const parts = [
  { name: 'наметка', passes: 2, bpm: 100, energy: 0.2, slip: 0.04 },
  { name: 'плетение', passes: 2, bpm: 120, energy: 0.55, slip: 0.08 },
  { name: 'орнамент', passes: 2, bpm: 140, energy: 1, slip: 0.12 },
  { name: 'распускание', passes: 2, bpm: 94, energy: 0.4, slip: 0 },
  { name: 'пустая канва', passes: 1, bpm: 110, energy: 0, slip: 0 }
]

const diamonds = [
  [3, 9, 1],
  [9, 9, 3],
  [17, 6, 2],
  [17, 13, 1],
  [25, 10, 3],
  [31, 6, 2]
]

const knots = [
  [6, 3],
  [13, 2],
  [21, 3],
  [28, 2]
]

const melody = [
  [1, 15, 2],
  [12, 15, 2],
  [20, 16, 2],
  [29, 15, 2]
]

const beat = [
  [0, 18],
  [4, 16],
  [8, 18],
  [12, 16],
  [16, 18],
  [20, 18],
  [24, 16],
  [28, 18],
  [32, 16]
]

let lastId = 0

function makeStitch(voice, from, to) {
  lastId += 1

  return { id: lastId, voice, from, to }
}

function tack() {
  const column = randomInt(1, columns - 5)
  const row = randomInt(3, 16)
  const length = randomInt(1, 3)

  return makeStitch('stitch', [column, row], [column + length, row])
}

function cross() {
  const hole = [randomInt(1, columns - 2), randomInt(3, 17)]
  return makeStitch('cross', hole, hole)
}

function silk() {
  const column = randomInt(1, columns - 10)
  const row = randomInt(4, 15)

  return makeStitch(
    'silk',
    [column, row],
    [column + randomInt(4, 8), row + randomInt(-2, 2)]
  )
}

function knot() {
  const hole = [randomInt(1, columns - 2), randomInt(2, 17)]
  return makeStitch('knot', hole, hole)
}

function diamond(column, row, size) {
  const stitches = []

  for (let dx = -size; dx <= size; dx++) {
    const dy = size - Math.abs(dx)

    stitches.push(
      makeStitch('cross', [column + dx, row - dy], [column + dx, row - dy])
    )

    if (dy != 0) {
      stitches.push(
        makeStitch('cross', [column + dx, row + dy], [column + dx, row + dy])
      )
    }
  }

  stitches.push(makeStitch('knot', [column, row], [column, row]))

  return stitches
}

function motif() {
  const size = randomInt(1, 3)
  const column = randomInt(size + 1, columns - size - 2)
  const row = randomInt(size + 2, 16 - size)

  return diamond(column, row, size)
}

function slipRow(row, shift) {
  return Math.min(Math.max(row + shift, 1), rows - 3)
}

function slip(stitches, chance) {
  return stitches.map((stitch) => {
    if (Math.random() > chance) {
      return stitch
    }

    const shift = Math.random() < 0.5 ? -1 : 1
    const from = [stitch.from[0], slipRow(stitch.from[1], shift)]
    const to = [stitch.to[0], slipRow(stitch.to[1], shift)]

    return { ...stitch, from, to }
  })
}

function unravel(stitches) {
  const left = [...stitches]
  const count = Math.ceil(stitches.length / 3)

  for (let i = 0; i < count; i++) {
    left.splice(randomInt(0, left.length - 1), 1)
  }

  return left
}

function prepare() {
  let stitches = []

  diamonds.forEach(([column, row, size]) => {
    stitches = [...stitches, ...diamond(column, row, size)]
  })

  knots.forEach((hole) => {
    stitches.push(makeStitch('knot', hole, hole))
  })

  melody.forEach(([column, row, length]) => {
    stitches.push(makeStitch('stitch', [column, row], [column + length, row]))
  })

  beat.forEach((hole) => {
    stitches.push(makeStitch('cross', hole, hole))
  })

  stitches.push(makeStitch('silk', [1, 17], [28, 17]))

  return stitches
}

function sew(name, stitches) {
  if (name == 'пустая канва') {
    return []
  }

  const part = parts.find((item) => item.name == name)
  let result = slip(stitches, part.slip)

  if (name == 'наметка') {
    result = [...result, tack(), tack()]
  }

  if (name == 'плетение') {
    result = [...result, tack(), cross(), cross(), silk()]
  }

  if (name == 'орнамент') {
    result = [...result, ...motif(), cross()]
  }

  if (name == 'распускание') {
    result = unravel(result)
  }

  if (Math.random() < 0.3) {
    result.push(knot())
  }

  return result
}

export { parts, makeStitch, prepare, sew }
