import { mix, drift } from './utilities.js'

const automation = [
  { effect: 'stitchDelay', param: 'wet', from: 0.1, to: 0.45, seed: 1 },
  { effect: 'crossFilter', param: 'frequency', from: 500, to: 2200, seed: 2 },
  { effect: 'silkReverb', param: 'wet', from: 0.3, to: 0.85, seed: 3 },
  { effect: 'knotDelay', param: 'wet', from: 0.1, to: 0.5, seed: 4 }
]

function getAutomationValue(item, energy, step) {
  const wander = (drift(item.seed, step, 16) - 0.5) * 0.4
  const progress = Math.min(Math.max(energy + wander, 0), 1)

  return mix(item.from, item.to, progress)
}

export { automation, getAutomationValue }
