const tunes = {
  master: {
    volume: 0,
    limiter: -3
  },
  stitch: {
    octave: 0,
    synth: {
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
    },
    delay: { delayTime: '8n.', feedback: 0.25, wet: 0.25 },
    channel: { volume: -10, pan: -0.3 }
  },
  cross: {
    octave: 1,
    synth: {
      pitchDecay: 0.005,
      octaves: 1.5,
      envelope: { attack: 0.001, decay: 0.08, sustain: 0, release: 0.05 }
    },
    filter: { frequency: 900, type: 'bandpass' },
    channel: { volume: 0, pan: 0.1 }
  },
  silk: {
    octave: 0,
    synth: {
      harmonicity: 2,
      oscillator: { type: 'sine' },
      modulation: { type: 'sine' },
      envelope: { attack: 0.5, decay: 0.3, sustain: 0.8, release: 1.5 }
    },
    filter: { frequency: 1400, type: 'lowpass' },
    vibrato: { frequency: 4, depth: 0.04 },
    reverb: { decay: 5, wet: 0.5 },
    channel: { volume: -14, pan: 0.3 }
  },
  knot: {
    octave: 0,
    synth: {
      oscillator: { type: 'custom', partials: [1, 0, 0.25, 0, 0.1] },
      envelope: { attack: 0.001, decay: 1.4, sustain: 0, release: 1 }
    },
    delay: { delayTime: '4n', feedback: 0.3, wet: 0.3 },
    reverb: { decay: 3, wet: 0.35 },
    channel: { volume: -10, pan: -0.1 }
  },
  cloth: {
    noise: { type: 'pink' },
    filter: { frequency: 2500, type: 'bandpass', Q: 0.8 },
    channel: { volume: -60, pan: 0 }
  },
  click: {
    synth: {
      envelope: { attack: 0.001, decay: 0.04, release: 0.01 },
      harmonicity: 5.1,
      modulationIndex: 16,
      resonance: 6000,
      octaves: 1
    },
    channel: { volume: -22, pan: 0 }
  }
}

export { tunes }
