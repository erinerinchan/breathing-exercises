/**
 * Breathing Exercises Application
 * A responsive, feature-rich breathing exercise tool with audio support
 */

class BreathingApp {
    constructor() {
        // DOM Elements
        this.themeToggle = document.getElementById('themeToggle');
        this.techniqueSelect = document.getElementById('technique');
        this.audioTypeSelect = document.getElementById('audioType');
        this.audioToggle = document.getElementById('audioToggle');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.audioPlayer = document.getElementById('audioPlayer');
        this.audioContainer = document.getElementById('audioContainer');
        this.audioLabel = document.getElementById('audioLabel');
        
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        
        this.breathingCircle = document.getElementById('breathingCircle');
        this.breathPhase = document.getElementById('breathPhase');
        this.timerDisplay = document.getElementById('timer');
        this.sessionTimeDisplay = document.getElementById('sessionTime');
        this.cycleCountDisplay = document.getElementById('cycleCount');
        this.progressBar = document.getElementById('progressBar');
        this.progressPercent = document.getElementById('progressPercent');
        this.instruction1 = document.getElementById('instruction1');
        this.instruction2 = document.getElementById('instruction2');

        // State
        this.isRunning = false;
        this.isPaused = false;
        this.sessionTime = 0;
        this.cycleCount = 0;
        this.currentTimeInPhase = 0;
        this.isMuted = false;
        this.currentTechnique = '478';
        this.currentAudioType = 'none';

        // Breathing techniques
        this.techniques = {
            '478': {
                name: '4-7-8 Breathing',
                phases: [
                    { phase: 'Inhale', duration: 4 },
                    { phase: 'Hold', duration: 7 },
                    { phase: 'Exhale', duration: 8 }
                ]
            },
            'box': {
                name: 'Box Breathing',
                phases: [
                    { phase: 'Inhale', duration: 4 },
                    { phase: 'Hold', duration: 4 },
                    { phase: 'Exhale', duration: 4 },
                    { phase: 'Hold', duration: 4 }
                ]
            },
            'coherent': {
                name: 'Coherent Breathing',
                phases: [
                    { phase: 'Inhale', duration: 6 },
                    { phase: 'Exhale', duration: 6 }
                ]
            },
            '711': {
                name: '7-11 Breathing',
                phases: [
                    { phase: 'Inhale', duration: 7 },
                    { phase: 'Exhale', duration: 11 }
                ]
            }
        };

        // Audio URLs (structure ready for actual audio files)
        this.audioSources = {
            'nature': '/audio/nature.mp3',
            'fire': '/audio/fire.mp3',
            'waves': '/audio/waves.mp3',
            'rainfall': '/audio/rainfall.mp3'
        };

        // Web Audio API for synthesized sounds (fallback)
        this.audioContext = null;
        this.oscillators = {};

        this.initEventListeners();
        this.loadPreferences();
    }

    initEventListeners() {
        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Control buttons
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());

        // Technique and audio selection
        this.techniqueSelect.addEventListener('change', (e) => {
            this.currentTechnique = e.target.value;
            this.savePreferences();
        });

        this.audioTypeSelect.addEventListener('change', (e) => {
            this.currentAudioType = e.target.value;
            this.updateAudioContainer();
            this.savePreferences();
            if (this.isRunning) {
                this.playAudio();
            }
        });

        // Audio controls
        this.audioToggle.addEventListener('click', () => this.toggleAudio());
        this.volumeSlider.addEventListener('input', (e) => {
            this.audioPlayer.volume = e.target.value / 100;
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.isRunning ? this.pause() : this.start();
            }
            if (e.code === 'Escape' && this.isRunning) {
                this.reset();
            }
        });
    }

    toggleTheme() {
        const isDark = document.body.classList.toggle('light-mode');
        this.themeToggle.classList.toggle('active', !isDark);
        localStorage.setItem('theme', isDark ? 'light' : 'dark');
    }

    loadPreferences() {
        const theme = localStorage.getItem('theme') || 'dark';
        if (theme === 'light') {
            document.body.classList.add('light-mode');
            this.themeToggle.classList.add('active');
        }

        const technique = localStorage.getItem('technique') || '478';
        const audioType = localStorage.getItem('audioType') || 'none';

        this.techniqueSelect.value = technique;
        this.audioTypeSelect.value = audioType;
        this.currentTechnique = technique;
        this.currentAudioType = audioType;
        this.updateAudioContainer();
    }

    savePreferences() {
        localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
        localStorage.setItem('technique', this.currentTechnique);
        localStorage.setItem('audioType', this.currentAudioType);
    }

    updateAudioContainer() {
        if (this.currentAudioType !== 'none') {
            this.audioContainer.classList.remove('hidden');
            this.audioLabel.textContent = this.currentAudioType.charAt(0).toUpperCase() + this.currentAudioType.slice(1);
        } else {
            this.audioContainer.classList.add('hidden');
            this.stopAudio();
        }
    }

    playAudio() {
        if (this.currentAudioType === 'none' || this.isMuted) return;

        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }

        this.createSynthesizedSound(this.currentAudioType);
    }

    createSynthesizedSound(type) {
        if (!this.audioContext) return;

        // Stop existing oscillators
        Object.values(this.oscillators).forEach(osc => {
            try {
                osc.stop();
            } catch (e) {}
        });
        this.oscillators = {};

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        switch (type) {
            case 'nature':
                this.createNatureSound(ctx, now);
                break;
            case 'fire':
                this.createFireSound(ctx, now);
                break;
            case 'waves':
                this.createWavesSound(ctx, now);
                break;
            case 'rainfall':
                this.createRainfallSound(ctx, now);
                break;
        }
    }

    createNatureSound(ctx, now) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 30);
        
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.05, now + 30);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now);
        osc.stop(now + 30);
        this.oscillators.nature = osc;
    }

    createFireSound(ctx, now) {
        const bufferSize = ctx.sampleRate * 4;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        source.buffer = buffer;
        filter.type = 'highpass';
        filter.frequency.value = 3000;
        
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.02, now + 30);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        source.start(now);
        source.stop(now + 30);
        this.oscillators.fire = source;
    }

    createWavesSound(ctx, now) {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();

        osc1.type = 'sine';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(80, now);
        osc2.frequency.setValueAtTime(90, now);
        
        lfo.frequency.value = 0.5;
        lfoGain.gain.value = 20;

        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.06, now + 30);

        lfo.connect(lfoGain);
        lfoGain.connect(osc1.frequency);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        lfo.start(now);

        osc1.stop(now + 30);
        osc2.stop(now + 30);
        lfo.stop(now + 30);

        this.oscillators.waves = { osc1, osc2, lfo };
    }

    createRainfallSound(ctx, now) {
        const bufferSize = ctx.sampleRate * 4;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        source.buffer = buffer;
        filter.type = 'lowpass';
        filter.frequency.value = 2000;
        
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.04, now + 30);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        source.start(now);
        source.stop(now + 30);
        this.oscillators.rainfall = source;
    }

    toggleAudio() {
        this.isMuted = !this.isMuted;
        this.audioToggle.textContent = this.isMuted ? '🔇' : '🔊';
        
        if (this.isMuted) {
            this.stopAudio();
        } else if (this.isRunning) {
            this.playAudio();
        }
    }

    stopAudio() {
        Object.values(this.oscillators).forEach(osc => {
            try {
                if (Array.isArray(Object.values(osc))) {
                    Object.values(osc).forEach(o => o.stop?.());
                } else {
                    osc.stop?.();
                }
            } catch (e) {}
        });
        this.oscillators = {};
    }

    start() {
        if (this.isRunning) return;

        this.isRunning = true;
        this.isPaused = false;
        this.startBtn.disabled = true;
        this.pauseBtn.disabled = false;
        this.resetBtn.disabled = false;
        this.techniqueSelect.disabled = true;
        this.audioTypeSelect.disabled = true;

        this.instruction1.classList.add('hidden');
        this.instruction2.classList.remove('hidden');

        this.playAudio();
        this.runBreathingCycle();
    }

    pause() {
        if (!this.isRunning || this.isPaused) return;

        this.isPaused = true;
        this.pauseBtn.textContent = 'Resume';
        this.stopAudio();
    }

    resume() {
        if (!this.isPaused) return;

        this.isPaused = false;
        this.pauseBtn.textContent = 'Pause';
        this.playAudio();
    }

    reset() {
        this.isRunning = false;
        this.isPaused = false;
        
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.pauseBtn.textContent = 'Pause';
        this.resetBtn.disabled = true;
        this.techniqueSelect.disabled = false;
        this.audioTypeSelect.disabled = false;

        this.stopAudio();
        this.sessionTime = 0;
        this.cycleCount = 0;
        this.currentTimeInPhase = 0;
        
        this.timerDisplay.textContent = '0';
        this.sessionTimeDisplay.textContent = 'Session: 0:00';
        this.cycleCountDisplay.textContent = 'Cycles: 0';
        this.breathPhase.textContent = 'Ready';
        this.progressBar.style.width = '0%';
        this.progressPercent.textContent = '0%';
        this.breathingCircle.style.transform = 'scale(1)';

        this.instruction1.classList.remove('hidden');
        this.instruction2.classList.add('hidden');
    }

    async runBreathingCycle() {
        const technique = this.techniques[this.currentTechnique];
        
        while (this.isRunning) {
            for (const phase of technique.phases) {
                if (!this.isRunning) break;

                // Wait if paused
                while (this.isPaused && this.isRunning) {
                    await new Promise(resolve => setTimeout(resolve, 100));
                }

                if (!this.isRunning) break;

                await this.executePhase(phase);
            }

            if (this.isRunning) {
                this.cycleCount++;
                this.cycleCountDisplay.textContent = `Cycles: ${this.cycleCount}`;
            }
        }
    }

    async executePhase(phase) {
        const duration = phase.duration * 1000; // Convert to milliseconds
        const startTime = Date.now();
        let animationFrameId = null;
        let lastSecondUpdate = 0;

        return new Promise((resolve) => {
            const animate = () => {
                if (!this.isRunning) {
                    cancelAnimationFrame(animationFrameId);
                    resolve();
                    return;
                }

                if (this.isPaused) {
                    animationFrameId = requestAnimationFrame(animate);
                    return;
                }

                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Update animation every frame
                this.updateCircleAnimation(phase.phase, progress);
                this.breathPhase.textContent = phase.phase;

                // Update timer and session every second
                const secondsRemaining = Math.ceil((duration - elapsed) / 1000);
                if (secondsRemaining !== lastSecondUpdate) {
                    this.timerDisplay.textContent = Math.max(secondsRemaining, 0);
                    if (!this.isPaused) {
                        this.sessionTime++;
                        this.updateSessionDisplay();
                    }
                    lastSecondUpdate = secondsRemaining;
                }

                // Update progress bar
                this.updateProgress(phase.phase, progress);

                if (progress < 1) {
                    animationFrameId = requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            };

            animationFrameId = requestAnimationFrame(animate);
        });
    }

    /**
     * Easing function for smooth, natural breathing motion
     * Uses ease-in-out cubic for natural acceleration/deceleration
     */
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    /**
     * Smooth easing for inhale/exhale
     */
    easeOutQuad(t) {
        return 1 - (1 - t) * (1 - t);
    }

    /**
     * Smooth easing for exhale
     */
    easeInQuad(t) {
        return t * t;
    }

    updateCircleAnimation(phase, progress) {
        let scale = 1;
        let glowIntensity = 1;

        switch (phase) {
            case 'Inhale':
                // Smooth, natural inhale expansion with ease-out
                const inhaleEased = this.easeOutQuad(progress);
                scale = 1 + inhaleEased * 0.5;
                glowIntensity = 0.5 + inhaleEased * 0.5;
                break;

            case 'Hold':
                // Gentle pulse during hold
                const holdPulse = Math.sin(progress * Math.PI * 2) * 0.05;
                scale = 1.5 + holdPulse;
                glowIntensity = 0.8;
                break;

            case 'Exhale':
                // Smooth, natural exhale contraction with ease-in
                const exhaleEased = this.easeInQuad(progress);
                scale = 1.5 - exhaleEased * 0.5;
                glowIntensity = 1 - exhaleEased * 0.3;
                break;

            default:
                scale = 1;
                glowIntensity = 0.5;
        }

        // Apply transform with smooth transition
        this.breathingCircle.style.transform = `scale(${scale})`;
        
        // Update glow intensity based on phase
        const glowColor = this.getGlowColor(phase);
        this.breathingCircle.style.boxShadow = `
            0 0 ${30 * glowIntensity}px ${glowColor},
            inset 0 0 ${15 * glowIntensity}px rgba(99, 102, 241, ${0.2 * glowIntensity})
        `;
    }

    getGlowColor(phase) {
        switch (phase) {
            case 'Inhale':
                return 'rgba(99, 102, 241, 0.6)'; // Indigo
            case 'Hold':
                return 'rgba(168, 85, 247, 0.5)'; // Purple
            case 'Exhale':
                return 'rgba(59, 130, 246, 0.5)'; // Blue
            default:
                return 'rgba(99, 102, 241, 0.3)';
        }
    }

    updateProgress(phase, progress) {
        const phaseProgress = progress * 100;
        const totalPhases = this.techniques[this.currentTechnique].phases.length;
        const cycleProgress = (this.cycleCount * 100) / 5; // Assume 5 cycles target
        const overallProgress = Math.min(cycleProgress + phaseProgress / totalPhases, 100);

        this.progressBar.style.width = `${overallProgress}%`;
        this.progressPercent.textContent = `${Math.round(overallProgress)}%`;
    }

    updateSessionDisplay() {
        const minutes = Math.floor(this.sessionTime / 60);
        const seconds = this.sessionTime % 60;
        const formatted = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        this.sessionTimeDisplay.textContent = `Session: ${formatted}`;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.breathingApp = new BreathingApp();
    console.log('Breathing app initialized');
});

// Resume audio on user interaction (required by some browsers)
document.addEventListener('click', () => {
    if (window.breathingApp && window.breathingApp.audioContext) {
        window.breathingApp.audioContext.resume();
    }
});