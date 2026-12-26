import * as Tone from 'tone'

const sceneWidth = 1440
const sceneHeight = 900
const columns = 35
const rows = 21
const step = 40
const gridLeft = 40
const gridTop = 50

const scale = [0, 3, 5, 7, 10]
const baseNote = 45

function holeX(column) {
  return gridLeft + column * step
}

function holeY(row) {
  return gridTop + row * step
}

function nearestHole(x, y) {
  let column = Math.round((x - gridLeft) / step)
  let row = Math.round((y - gridTop) / step)

  column = Math.min(Math.max(column, 0), columns - 1)
  row = Math.min(Math.max(row, 0), rows - 1)

  return [column, row]
}

function noteForRow(row, octave) {
  const index = rows - 1 - row
  const midi =
    baseNote +
    Math.floor(index / scale.length) * 12 +
    scale[index % scale.length] +
    octave * 12

  return Tone.Frequency(midi, 'midi').toNote()
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function once(position, length) {
  return Math.min(Math.max(position / length, 0), 1)
}

function mix(from, to, progress) {
  return from + (to - from) * progress
}

function easeInOutSine(progress) {
  return -(Math.cos(Math.PI * progress) - 1) / 2
}

function noise(seed, knot) {
  const value = Math.sin(knot * 12.9898 + seed * 78.233) * 43758.5453
  return value - Math.floor(value)
}

function drift(seed, position, period) {
  const knot = Math.floor(position / period)
  const progress = position / period - knot

  return mix(noise(seed, knot), noise(seed, knot + 1), easeInOutSine(progress))
}

function scenePoint(e, element) {
  const rect = element.getBoundingClientRect()

  return [
    ((e.clientX - rect.left) * sceneWidth) / rect.width,
    ((e.clientY - rect.top) * sceneHeight) / rect.height
  ]
}

export {
  sceneWidth,
  sceneHeight,
  columns,
  rows,
  holeX,
  holeY,
  nearestHole,
  noteForRow,
  randomInt,
  once,
  mix,
  easeInOutSine,
  drift,
  scenePoint
}
