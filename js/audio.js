// ===== SISTEMA DE AUDIO PROCEDURAL =====
// Genera sonidos sin archivos externos usando Web Audio API

class AudioManager {
    constructor() {
        this.ctx = null;
        this.enabled = true;
        this.masterVolume = 0.4;
    }

    init() {
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            this.enabled = false;
        }
    }

    resume() {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    // Sonido de cañón (explosión grave y corta)
    playCannon() {
        if (!this.enabled || !this.ctx) return;
        this.resume();

        const now = this.ctx.currentTime;

        // Ruido de explosión
        const bufferSize = this.ctx.sampleRate * 0.3;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3);
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        // Filtro para hacerlo grave
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, now);
        filter.frequency.exponentialRampToValueAtTime(100, now + 0.2);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(this.masterVolume * 0.8, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
        noise.stop(now + 0.3);
    }

    // Sonido de impacto (hit en madera)
    playHit() {
        if (!this.enabled || !this.ctx) return;
        this.resume();

        const now = this.ctx.currentTime;

        const osc = this.ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(60, now + 0.1);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(this.masterVolume * 0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
    }

    // Sonido de explosión (barco destruido)
    playExplosion() {
        if (!this.enabled || !this.ctx) return;
        this.resume();

        const now = this.ctx.currentTime;

        // Ruido largo
        const bufferSize = this.ctx.sampleRate * 0.8;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1200, now);
        filter.frequency.exponentialRampToValueAtTime(50, now + 0.6);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
        noise.stop(now + 0.8);

        // Sub-bass boom
        const sub = this.ctx.createOscillator();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(80, now);
        sub.frequency.exponentialRampToValueAtTime(20, now + 0.5);

        const subGain = this.ctx.createGain();
        subGain.gain.setValueAtTime(this.masterVolume * 0.6, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

        sub.connect(subGain);
        subGain.connect(this.ctx.destination);
        sub.start(now);
        sub.stop(now + 0.5);
    }

    // Splash (bala cae al agua)
    playSplash() {
        if (!this.enabled || !this.ctx) return;
        this.resume();

        const now = this.ctx.currentTime;

        const bufferSize = this.ctx.sampleRate * 0.2;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 4);
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(2000, now);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(this.masterVolume * 0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
        noise.stop(now + 0.2);
    }

    // Oleada nueva (fanfarria corta)
    playWaveStart() {
        if (!this.enabled || !this.ctx) return;
        this.resume();

        const now = this.ctx.currentTime;
        const notes = [330, 392, 523]; // Mi, Sol, Do

        notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, now + i * 0.15);

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(0, now + i * 0.15);
            gain.gain.linearRampToValueAtTime(this.masterVolume * 0.3, now + i * 0.15 + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.2);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.15);
            osc.stop(now + i * 0.15 + 0.25);
        });
    }

    // Boss aparece (tono amenazante)
    playBossAppear() {
        if (!this.enabled || !this.ctx) return;
        this.resume();

        const now = this.ctx.currentTime;
        const notes = [110, 104, 98, 82]; // Notas graves descendentes

        notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, now + i * 0.3);

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(this.masterVolume * 0.4, now + i * 0.3);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.3 + 0.28);

            const filter = this.ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(400, now + i * 0.3);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.3);
            osc.stop(now + i * 0.3 + 0.3);
        });
    }

    // Victoria
    playVictory() {
        if (!this.enabled || !this.ctx) return;
        this.resume();

        const now = this.ctx.currentTime;
        const notes = [523, 659, 784, 1047]; // Do, Mi, Sol, Do alto

        notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.12);

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(this.masterVolume * 0.3, now + i * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.3);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.12);
            osc.stop(now + i * 0.12 + 0.35);
        });
    }

    // Game Over
    playGameOver() {
        if (!this.enabled || !this.ctx) return;
        this.resume();

        const now = this.ctx.currentTime;
        const notes = [392, 330, 262, 196]; // Sol, Mi, Do, Sol bajo

        notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.25);

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(this.masterVolume * 0.35, now + i * 0.25);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.25 + 0.4);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.25);
            osc.stop(now + i * 0.25 + 0.45);
        });
    }

    // Moneda recogida
    playCoin() {
        if (!this.enabled || !this.ctx) return;
        this.resume();

        const now = this.ctx.currentTime;

        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.setValueAtTime(1320, now + 0.08);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(this.masterVolume * 0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
    }
}

// Instancia global
const audioManager = new AudioManager();

// ===== MÚSICA DE FONDO PROCEDURAL =====
class MusicManager {
    constructor() {
        this.ctx = null;
        this.playing = false;
        this.volume = 0.15;
        this.nodes = [];
        this.loopTimer = null;
    }

    init() {
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {}
    }

    start() {
        if (!this.ctx || this.playing) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();
        this.playing = true;
        this.playLoop();
    }

    stop() {
        this.playing = false;
        if (this.loopTimer) clearTimeout(this.loopTimer);
        this.nodes.forEach(n => { try { n.stop(); } catch(e){} });
        this.nodes = [];
    }

    playLoop() {
        if (!this.playing || !this.ctx) return;

        const now = this.ctx.currentTime;

        // Melodía pentatónica aguda, corta y adictiva (estilo juego móvil)
        // Escala pentatónica de Do: C D E G A (registros altos)
        const melody = [
            523, 587, 659, 784, 880, // C5 D5 E5 G5 A5
            784, 659, 784, 880, 1047, // G5 E5 G5 A5 C6
            880, 784, 659, 784, 659, // A5 G5 E5 G5 E5
            587, 523, 587, 659, 784  // D5 C5 D5 E5 G5
        ];

        const noteDuration = 0.18; // notas rápidas y cortas
        const loopDuration = melody.length * noteDuration;

        melody.forEach((freq, i) => {
            const t = now + i * noteDuration;

            // Nota principal (sine limpio y agudo)
            const osc = this.ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, t);

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(this.volume * 0.25, t + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, t + noteDuration * 0.9);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + noteDuration);
            this.nodes.push(osc);

            // Armónico sutil una octava arriba (brillo)
            if (i % 2 === 0) {
                const harm = this.ctx.createOscillator();
                harm.type = 'sine';
                harm.frequency.setValueAtTime(freq * 2, t);

                const hGain = this.ctx.createGain();
                hGain.gain.setValueAtTime(0, t);
                hGain.gain.linearRampToValueAtTime(this.volume * 0.06, t + 0.01);
                hGain.gain.exponentialRampToValueAtTime(0.001, t + noteDuration * 0.6);

                harm.connect(hGain);
                hGain.connect(this.ctx.destination);
                harm.start(t);
                harm.stop(t + noteDuration * 0.7);
                this.nodes.push(harm);
            }

            // Pulso rítmico suave cada 4 notas (beat sutil)
            if (i % 4 === 0) {
                const kick = this.ctx.createOscillator();
                kick.type = 'sine';
                kick.frequency.setValueAtTime(150, t);
                kick.frequency.exponentialRampToValueAtTime(60, t + 0.08);

                const kGain = this.ctx.createGain();
                kGain.gain.setValueAtTime(this.volume * 0.2, t);
                kGain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

                kick.connect(kGain);
                kGain.connect(this.ctx.destination);
                kick.start(t);
                kick.stop(t + 0.12);
                this.nodes.push(kick);
            }
        });

        // Limpiar nodos viejos
        this.nodes = this.nodes.slice(-60);

        // Repetir loop
        this.loopTimer = setTimeout(() => this.playLoop(), loopDuration * 1000 - 30);
    }
}

const musicManager = new MusicManager();
