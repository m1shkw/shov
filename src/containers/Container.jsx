import * as Tone from 'tone'
import React, { PureComponent } from 'react'

import Canvas from '../components/Canvas/Canvas.jsx'
import Spools from '../components/Spools/Spools.jsx'
import RoundButton from '../components/RoundButton/RoundButton.jsx'
import Menu from '../components/Menu/Menu.jsx'
import Needle from '../components/Needle/Needle.jsx'

import {
  sceneWidth,
  sceneHeight,
  columns,
  once,
  mix,
  easeInOutSine
} from '../javascript/utilities.js'
import {
  initInstruments,
  playStitch,
  playClick,
  automate,
  restoreEffects,
  startCloth,
  playSound,
  pauseSound
} from '../javascript/instruments.js'
import { parts, makeStitch, prepare, sew } from '../javascript/needle.js'

const voices = [
  { name: 'cross', color: 'var(--hot-pink)' },
  { name: 'stitch', color: 'var(--poppy)' },
  { name: 'silk', color: 'var(--sky)' },
  { name: 'knot', color: 'var(--olive)' }
]

export default class Container extends PureComponent {
  constructor(props) {
    super(props)

    this.state = {
      voice: 'cross',
      stitches: prepare(),
      playing: false,
      menuOpen: false,
      step: -1,
      part: 0
    }

    this.nextStep = 0
    this.pass = -1
    this.totalSteps = 0
    this.partStart = 0
    this.previousPart = 0
  }

  componentDidMount() {
    initInstruments()
    this.resizeScene()

    window.addEventListener('resize', this.resizeScene)
    document.addEventListener('keydown', this.handleKeyDown)

    Tone.getTransport().bpm.value = parts[0].bpm

    this.loop = new Tone.Loop((time) => {
      const step = this.nextStep
      const sounding = this.state.stitches.filter(
        (stitch) => stitch.from[0] == step
      )

      sounding.forEach((stitch) => {
        playStitch(stitch, time)
      })

      if (sounding.length > 0) {
        playClick(time)
      }

      automate(this.getEnergy(), this.totalSteps, time)
      this.totalSteps += 1

      Tone.getDraw().schedule(() => {
        this.handleStep(step)
      }, time)

      this.nextStep = (step + 1) % columns
    }, '8n').start(0)
  }

  resizeScene = () => {
    const scale = Math.min(
      window.innerWidth / sceneWidth,
      window.innerHeight / sceneHeight
    )

    document.body.style.setProperty('--scale', scale)
  }

  handleKeyDown = (e) => {
    const index = ['1', '2', '3', '4'].indexOf(e.key)

    if (index >= 0) {
      this.handleSpoolClick(voices[index].name)
    }

    if (e.key == ' ') {
      e.preventDefault()
      this.handlePlayClick()
    }

    if (e.key == 'Escape') {
      this.setState({ menuOpen: false })
    }
  }

  getEnergy = () => {
    const from = parts[this.previousPart].energy
    const to = parts[this.state.part].energy
    const progress = once(this.totalSteps - this.partStart, columns)

    return mix(from, to, easeInOutSine(progress))
  }

  handleStep = (step) => {
    if (step == 0) {
      this.handlePass()
    }

    this.setState({ step })
  }

  handlePass = () => {
    const { part, stitches } = this.state
    let nextPart = part

    this.pass += 1

    if (this.pass >= parts[part].passes) {
      this.pass = 0
      this.previousPart = part
      this.partStart = this.totalSteps
      nextPart = (part + 1) % parts.length
      Tone.getTransport().bpm.rampTo(parts[nextPart].bpm, 4)
    }

    this.setState({
      part: nextPart,
      stitches: sew(parts[nextPart].name, stitches)
    })
  }

  handlePlayClick = async () => {
    await Tone.start()

    if (this.state.playing) {
      Tone.getTransport().pause()
      pauseSound()
    } else {
      Tone.getTransport().start()
      playSound()
    }

    this.setState({ playing: !this.state.playing })
  }

  resetComposition = (stitches) => {
    this.pass = -1
    this.previousPart = this.state.part
    this.partStart = this.totalSteps
    Tone.getTransport().bpm.rampTo(parts[0].bpm, 2)

    this.setState({ stitches, part: 0 })
  }

  handleClearClick = () => {
    this.resetComposition([])
  }

  handleRestartClick = () => {
    this.resetComposition(prepare())
  }

  handleMenuClick = () => {
    this.setState({ menuOpen: !this.state.menuOpen })
  }

  handleSpoolClick = (voice) => {
    this.setState({ voice })
  }

  handleSew = async (from, to) => {
    await Tone.start()

    const stitch = makeStitch(this.state.voice, from, to)

    startCloth()

    if (!this.state.playing) {
      restoreEffects()
    }

    playStitch(stitch, Tone.now())
    playClick(Tone.now())

    this.setState({ stitches: [...this.state.stitches, stitch] })
  }

  handleUnpick = (id) => {
    const stitches = this.state.stitches.filter((stitch) => stitch.id != id)

    playClick(Tone.now())
    this.setState({ stitches })
  }

  render() {
    const { voice, stitches, playing, menuOpen, step } = this.state
    const color = voices.find((spool) => spool.name == voice).color

    return (
      <div className="Scene">
        <Canvas
          stitches={stitches}
          step={step}
          voice={voice}
          handleSew={this.handleSew}
          handleUnpick={this.handleUnpick}
        />

        <RoundButton
          name="menu"
          icon={menuOpen ? 'close' : 'menu'}
          handleClick={this.handleMenuClick}
        />

        <RoundButton
          name="clear"
          icon="clear"
          handleClick={this.handleClearClick}
        />

        <RoundButton
          name="restart"
          icon="restart"
          handleClick={this.handleRestartClick}
        />

        <RoundButton
          name="play"
          icon={playing ? 'pause' : 'play'}
          handleClick={this.handlePlayClick}
        />

        {menuOpen && <Menu />}

        <Spools
          voices={voices}
          voice={voice}
          handleSpoolClick={this.handleSpoolClick}
        />

        <Needle color={color} />
      </div>
    )
  }
}
