import * as Tone from 'tone'

import { tunes } from './tunes.js'
import { automation, getAutomationValue } from './automation.js'
import { noteForRow } from './utilities.js'

import {
  getEffectsStoreItem,
  updateEffectsStoreItem,
  getChannelsStoreItem,
  updateChannelsStoreItem
} from './store.js'

let silkEnd = 0
let clickEnd = 0

function initMaster() {
  const { master } = tunes
  const destination = Tone.getDestination()

  destination.volume.value = master.volume
  destination.chain(new Tone.Limiter(master.limiter))
}

function initStitch() {
  const { stitch } = tunes
  const stitchSynth = new Tone.PolySynth(Tone.MonoSynth, stitch.synth)
  const stitchDelay = new Tone.FeedbackDelay(stitch.delay)
  const stitchChannel = new Tone.Channel(stitch.channel).toDestination()
  stitchSynth.chain(stitchDelay, stitchChannel)

  updateEffectsStoreItem('stitchSynth', stitchSynth)
  updateEffectsStoreItem('stitchDelay', stitchDelay)
}

function initCross() {
  const { cross } = tunes
  const crossSynth = new Tone.PolySynth(Tone.MembraneSynth, cross.synth)
  const crossFilter = new Tone.Filter(cross.filter)
  const crossChannel = new Tone.Channel(cross.channel).toDestination()
  crossSynth.chain(crossFilter, crossChannel)

  updateEffectsStoreItem('crossSynth', crossSynth)
  updateEffectsStoreItem('crossFilter', crossFilter)
}

function initSilk() {
  const { silk } = tunes
  const silkSynth = new Tone.AMSynth(silk.synth)
  const silkFilter = new Tone.Filter(silk.filter)
  const silkVibrato = new Tone.Vibrato(silk.vibrato)
  const silkReverb = new Tone.Reverb(silk.reverb)
  const silkChannel = new Tone.Channel(silk.channel).toDestination()
  silkSynth.chain(silkFilter, silkVibrato, silkReverb, silkChannel)

  updateEffectsStoreItem('silkSynth', silkSynth)
  updateEffectsStoreItem('silkReverb', silkReverb)
}

function initKnot() {
  const { knot } = tunes
  const knotSynth = new Tone.PolySynth(Tone.Synth, knot.synth)
  const knotDelay = new Tone.PingPongDelay(knot.delay)
  const knotReverb = new Tone.Reverb(knot.reverb)
  const knotChannel = new Tone.Channel(knot.channel).toDestination()
  knotSynth.chain(knotDelay, knotReverb, knotChannel)

  updateEffectsStoreItem('knotSynth', knotSynth)
  updateEffectsStoreItem('knotDelay', knotDelay)
  updateEffectsStoreItem('knotReverb', knotReverb)
}

function initCloth() {
  const { cloth, click } = tunes
  const clothNoise = new Tone.Noise(cloth.noise)
  const clothFilter = new Tone.Filter(cloth.filter)
  const clothChannel = new Tone.Channel(cloth.channel).toDestination()
  clothNoise.chain(clothFilter, clothChannel)

  const clickSynth = new Tone.MetalSynth(click.synth)
  const clickChannel = new Tone.Channel(click.channel).toDestination()
  clickSynth.chain(clickChannel)

  updateEffectsStoreItem('clothNoise', clothNoise)
  updateEffectsStoreItem('clickSynth', clickSynth)
  updateChannelsStoreItem('clothChannel', clothChannel)
}

function playStitch(stitch, time) {
  const { voice, from, to } = stitch
  const duration = Tone.Time('8n').toSeconds() * (to[0] - from[0])
  const octave = tunes[voice].octave

  if (voice == 'stitch') {
    const synth = getEffectsStoreItem('stitchSynth')
    synth.triggerAttackRelease(noteForRow(from[1], octave), duration, time)
  }

  if (voice == 'cross') {
    const synth = getEffectsStoreItem('crossSynth')
    synth.triggerAttackRelease(noteForRow(from[1], octave), '16n', time)
  }

  if (voice == 'silk' && time > silkEnd) {
    const synth = getEffectsStoreItem('silkSynth')
    const end = Tone.Frequency(noteForRow(to[1], octave)).toFrequency()

    synth.triggerAttack(noteForRow(from[1], octave), time)
    synth.frequency.exponentialRampTo(
      end,
      duration * 0.3,
      time + duration * 0.6
    )
    synth.triggerRelease(time + duration)

    silkEnd = time + duration + tunes.silk.synth.envelope.release
  }

  if (voice == 'knot') {
    const synth = getEffectsStoreItem('knotSynth')
    synth.triggerAttackRelease(noteForRow(from[1], octave), '8n', time)
  }
}

function playClick(time) {
  if (time > clickEnd) {
    getEffectsStoreItem('clickSynth').triggerAttackRelease(2000, 0.03, time)
    clickEnd = time + 0.05
  }
}

function rustle(speed) {
  const volume = speed == 0 ? -60 : Math.min(-20, -44 + speed)
  getChannelsStoreItem('clothChannel').volume.rampTo(volume, 0.08)
}

function automate(energy, step, time) {
  automation.forEach((item) => {
    const value = getAutomationValue(item, energy, step)
    getEffectsStoreItem(item.effect)[item.param].rampTo(value, '8n', time)
  })
}

function rampWet(name, value) {
  const wet = getEffectsStoreItem(name).wet
  const now = Tone.now()

  wet.cancelScheduledValues(now)
  wet.rampTo(value, 0.2, now)
}

function restoreEffects() {
  const { stitch, silk, knot } = tunes

  rampWet('stitchDelay', stitch.delay.wet)
  rampWet('silkReverb', silk.reverb.wet)
  rampWet('knotDelay', knot.delay.wet)
  rampWet('knotReverb', knot.reverb.wet)
}

function muteEffects() {
  rampWet('stitchDelay', 0)
  rampWet('silkReverb', 0)
  rampWet('knotDelay', 0)
  rampWet('knotReverb', 0)
}

function startCloth() {
  const clothNoise = getEffectsStoreItem('clothNoise')

  if (clothNoise.state != 'started') {
    clothNoise.start()
  }
}

function playSound() {
  startCloth()
  restoreEffects()
}

function pauseSound() {
  const now = Tone.now()

  getEffectsStoreItem('silkSynth').triggerRelease(now)
  getEffectsStoreItem('stitchSynth').releaseAll(now)

  muteEffects()
}

function initInstruments() {
  initMaster()
  initStitch()
  initCross()
  initSilk()
  initKnot()
  initCloth()
}

export {
  initInstruments,
  playStitch,
  playClick,
  rustle,
  automate,
  restoreEffects,
  startCloth,
  playSound,
  pauseSound
}
