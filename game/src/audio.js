/* Synthesized sound: every effect is built with WebAudio oscillators and
   filtered noise. No audio files, no network. Created lazily on the first
   gesture, so headless runs stay silent and error-free. */
const AudioSys = {
  ctx: null,
  muted: false,
  ensure: function () {
    if (this.ctx) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
    } catch (e) { this.ctx = null; }
  },
  toggleMute: function () {
    this.muted = !this.muted;
    return this.muted;
  },
  tone: function (freq, dur, type, gain, slideTo) {
    if (!this.ctx || this.muted) return;
    try {
      const t0 = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(gain || 0.08, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(this.ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (e) { /* sound is decoration; never break the game */ }
  },
  noise: function (dur, freq, gain, type) {
    if (!this.ctx || this.muted) return;
    try {
      const t0 = this.ctx.currentTime;
      const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = type || 'bandpass';
      filter.frequency.value = freq || 800;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(gain || 0.08, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter).connect(g).connect(this.ctx.destination);
      src.start(t0);
    } catch (e) { /* sound is decoration */ }
  },
  click: function () { this.tone(660, 0.07, 'triangle', 0.10); },
  step: function () { this.noise(0.09, 300, 0.10, 'lowpass'); },
  creak: function () {
    this.tone(90, 0.9, 'sawtooth', 0.05, 55);
    this.tone(180, 0.7, 'square', 0.02, 120);
  },
  hiss: function () { this.noise(0.8, 2400, 0.07, 'highpass'); },
  lighterClick: function () {
    this.tone(1400, 0.05, 'square', 0.06);
    this.noise(0.25, 5000, 0.04, 'highpass');
  },
  wipe: function () { this.noise(0.4, 900, 0.06, 'bandpass'); },
  foghorn: function () {
    this.tone(98, 2.4, 'sine', 0.16, 92);
    this.tone(147, 2.4, 'sine', 0.08, 138);
    this.tone(196, 1.8, 'triangle', 0.04, 185);
  },
  chime: function () {
    this.tone(523, 0.5, 'sine', 0.08);
    this.tone(784, 0.8, 'sine', 0.07);
  }
};
