// Capture the mono input in 80 ms packets. No input is copied to the speaker.
// The upstream Web Audio graph low-passes if native 16 kHz is not available.
class RecitationInput extends AudioWorkletProcessor {
  constructor() {
    super()
    this.frame = new Float32Array(1280)
    this.at = 0
    this.phase = 0
  }
  process(inputs) {
    const mono = inputs[0]?.[0]
    if (mono)
      for (const value of mono) {
        this.phase += 16000
        if (this.phase < sampleRate) continue
        this.phase -= sampleRate
        this.frame[this.at++] = value
        if (this.at === this.frame.length) {
          this.port.postMessage(this.frame, [this.frame.buffer])
          this.frame = new Float32Array(1280)
          this.at = 0
        }
      }
    return true
  }
}
registerProcessor('recitation-input', RecitationInput)
