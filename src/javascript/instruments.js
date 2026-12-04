import * as Tone from 'tone'
import { noteForRow } from './utilities.js'

const stitchDelay = new Tone.FeedbackDelay({
  delayTime: '8n.',
  feedback: 0.25,
  wet: 0.25
})
const stitchChannel = new Tone.Channel({ volume: -10, pan: -0.3 })

const stitchSynth = new Tone.PolySynth(Tone.MonoSynth, {
  oscillator: { type: 'sawtooth' },
  envelope: { attack: 0.002, decay: 0.4, sustain: 0, release: 0.3 },
  filter: { Q: 2, type: 'lowpass' },
  filterEnvelope: {
    attack: 0.001,
    decay: 0.15,
    sustain: 0,
    baseFrequency: 300,
    octaves: 4
  }
})

stitchSynth.chain(stitchDelay, stitchChannel, Tone.getDestination())

const crossFilter = new Tone.Filter(900, 'bandpass')
const crossChannel = new Tone.Channel({ volume: 0, pan: 0.1 })

const crossSynth = new Tone.PolySynth(Tone.MembraneSynth, {
  pitchDecay: 0.005,
  octaves: 1.5,
  envelope: { attack: 0.001, decay: 0.08, sustain: 0, release: 0.05 }
})

crossSynth.chain(crossFilter, crossChannel, Tone.getDestination())

const silkVibrato = new Tone.Vibrato({ frequency: 5, depth: 0.1 })
const silkReverb = new Tone.Reverb({ decay: 5, wet: 0.5 })
const silkChannel = new Tone.Channel({ volume: -14, pan: 0.3 })

const silkSynth = new Tone.AMSynth({
  harmonicity: 1.5,
  envelope: { attack: 0.3, decay: 0.2, sustain: 0.8, release: 1.5 }
})

silkSynth.chain(silkVibrato, silkReverb, silkChannel, Tone.getDestination())

const knotDelay = new Tone.PingPongDelay({
  delayTime: '4n',
  feedback: 0.3,
  wet: 0.3
})
const knotReverb = new Tone.Reverb({ decay: 3, wet: 0.35 })
const knotChannel = new Tone.Channel({ volume: -10, pan: -0.1 })

const knotSynth = new Tone.PolySynth(Tone.Synth, {
  oscillator: { type: 'custom', partials: [1, 0, 0.25, 0, 0.1] },
  envelope: { attack: 0.001, decay: 1.4, sustain: 0, release: 1 }
})

knotSynth.chain(knotDelay, knotReverb, knotChannel, Tone.getDestination())

const clothFilter = new Tone.Filter({
  frequency: 2500,
  type: 'bandpass',
  Q: 0.8
})
const clothChannel = new Tone.Channel({ volume: -60, pan: 0 })
const clothNoise = new Tone.Noise('pink')

clothNoise.chain(clothFilter, clothChannel, Tone.getDestination())

const clickChannel = new Tone.Channel({ volume: -22, pan: 0 })

const clickSynth = new Tone.MetalSynth({
  envelope: { attack: 0.001, decay: 0.04, release: 0.01 },
  harmonicity: 5.1,
  modulationIndex: 16,
  resonance: 6000,
  octaves: 1
})

clickSynth.chain(clickChannel, Tone.getDestination())

let silkEnd = 0
let clickEnd = 0

function playStitch(stitch, time) {
  const { voice, from, to } = stitch
  const duration = Tone.Time('8n').toSeconds() * (to[0] - from[0])

  if (voice == 'stitch') {
    stitchSynth.triggerAttackRelease(noteForRow(from[1], 0), duration, time)
  }

  if (voice == 'cross') {
    crossSynth.triggerAttackRelease(noteForRow(from[1], 1), '16n', time)
  }

  if (voice == 'silk' && time > silkEnd) {
    const end = Tone.Frequency(noteForRow(to[1], 0)).toFrequency()

    silkSynth.triggerAttack(noteForRow(from[1], 0), time)
    silkSynth.frequency.exponentialRampTo(end, duration, time + 0.1)
    silkSynth.triggerRelease(time + duration)

    silkEnd = time + duration + 1.5
  }

  if (voice == 'knot') {
    knotSynth.triggerAttackRelease(noteForRow(from[1], 0), '8n', time)
  }
}

function playClick(time) {
  if (time > clickEnd) {
    clickSynth.triggerAttackRelease(2000, 0.03, time)
    clickEnd = time + 0.05
  }
}

function rustle(speed) {
  const volume = speed == 0 ? -60 : Math.min(-20, -44 + speed)
  clothChannel.volume.rampTo(volume, 0.08)
}

function startCloth() {
  clothNoise.start()
}

function stopCloth() {
  clothNoise.stop()
}

export { playStitch, playClick, rustle, startCloth, stopCloth }
