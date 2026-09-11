// ========================================
// NEW AGE ALBUM GENERATOR — AUDIO ENGINE
// Web Audio API Loop Synthesizer & FX Chain
// ========================================

const audioCategories = {
    arp: [
        "NewAgeGenerator arp1.mp3",
        "NewAgeGenerator arp2.mp3",
        "NewAgeGenerator arp3.mp3",
        "NewAgeGenerator arp4.mp3",
        "NewAgeGenerator arp5.mp3",
        "NewAgeGenerator arp6.mp3",
        "NewAgeGenerator arp7.mp3",
        "NewAgeGenerator arp8.mp3",
        "NewAgeGenerator arp10.mp3",
        "NewAgeGenerator arp12.mp3",
        "NewAgeGenerator arp13.mp3",
        "NewAgeGenerator arp6b.mp3",
        "NewAgeGenerator arp7b.mp3",
        "NewAgeGenerator perc arp 1.mp3",
        "NewAgeGenerator perc arp 2.mp3"
    ],
    bass: [
        "NewAgeGenerator bass1.mp3",
        "NewAgeGenerator bass2.mp3",
        "NewAgeGenerator bass3.mp3",
        "NewAgeGenerator bass4.mp3",
        "NewAgeGenerator bass5.mp3",
        "NewAgeGenerator bass6.mp3",
        "NewAgeGenerator bass7.mp3",
        "NewAgeGenerator bass8.mp3",
        "NewAgeGenerator bass9.mp3",
        "NewAgeGenerator bass10.mp3",
        "NewAgeGenerator bass11.mp3",
        "NewAgeGenerator bass12.mp3",
        "NewAgeGenerator bass13.mp3",
        "NewAgeGenerator bass14.mp3",
        "NewAgeGenerator bass15.mp3",
    ],
    fx: [
        "NewAgeGenerator fx1.mp3",
        "NewAgeGenerator fx2.mp3",
        "NewAgeGenerator fx3.mp3",
        "NewAgeGenerator fx4.mp3",
        "NewAgeGenerator fx5.mp3",
        "NewAgeGenerator fx6.mp3",
        "NewAgeGenerator fx7.mp3",
        "NewAgeGenerator fx8.mp3",
        "NewAgeGenerator fx9.mp3",
        "NewAgeGenerator fx10.mp3",
        "NewAgeGenerator fx11.mp3",
        "NewAgeGenerator fx12.mp3",
        "NewAgeGenerator fx13.mp3",
        "NewAgeGenerator fx14.mp3",
        "NewAgeGenerator fx15.mp3"
    ],
    melody: [
        "NewAgeGenerator melody1.mp3",
        "NewAgeGenerator melody3.mp3",
        "NewAgeGenerator melody4.mp3",
        "NewAgeGenerator melody5.mp3",
        "NewAgeGenerator melody7.mp3",
        "NewAgeGenerator melody8.mp3",
        "NewAgeGenerator melody9.mp3",
        "NewAgeGenerator melody10.mp3",
        "NewAgeGenerator melody11.mp3",
        "NewAgeGenerator melody12.mp3",
        "NewAgeGenerator melody13.mp3",
        "NewAgeGenerator melody14.mp3",
        "NewAgeGenerator melody15.mp3",
        "NewAgeGenerator melody16.mp3",
        "NewAgeGenerator melody17.mp3",
        "NewAgeGenerator melody18.mp3",
        "NewAgeGenerator melody19.mp3",
        "NewAgeGenerator melody20.mp3",
        "NewAgeGenerator melody21.mp3",
        "NewAgeGenerator melody22.mp3",
        "NewAgeGenerator melody24.mp3",
        "NewAgeGenerator melody25.mp3",
        "NewAgeGenerator melody27.mp3",
        "NewAgeGenerator melody1.mp3", // Duplicate entry for melody1
        "NewAgeGenerator melody27.mp3", // Duplicate entry for melody27
        "NewAgeGenerator melody15.mp3", // Duplicate entry for melody15
        "NewAgeGenerator melody9.mp3", // Duplicate entry for melody9



    ],
    pad: [
        "NewAgeGenerator pad1.mp3",
        "NewAgeGenerator pad2.mp3",
        "NewAgeGenerator pad3.mp3",
        "NewAgeGenerator pad4.mp3",
        "NewAgeGenerator pad5.mp3",
        "NewAgeGenerator pad6.mp3",
        "NewAgeGenerator pad7.mp3",
        "NewAgeGenerator pad8.mp3",
        "NewAgeGenerator pad9.mp3",
        "NewAgeGenerator pad10.mp3",
        "NewAgeGenerator pad12.mp3",
        "NewAgeGenerator pad13.mp3",
        "NewAgeGenerator pad14.mp3",
        "NewAgeGenerator pad15.mp3",
        "NewAgeGenerator pad16.mp3",
        "NewAgeGenerator pad17.mp3",
        "NewAgeGenerator pad111.mp3"
    ],
    perc: [
        "NewAgeGenerator rhythm1.mp3",
        "NewAgeGenerator rhythm2.mp3",
        "NewAgeGenerator rhythm3.mp3",
        "NewAgeGenerator rhythm4.mp3",
        "NewAgeGenerator rhythm5.mp3",
        "NewAgeGenerator rhythm6.mp3",
        "NewAgeGenerator rhythm7.mp3",
        "NewAgeGenerator rhythm8.mp3",
        "NewAgeGenerator rhythm9.mp3",
        "NewAgeGenerator rhythm10.mp3",
        "NewAgeGenerator rhythm11.mp3",
        "NewAgeGenerator rhythm12.mp3",
        "NewAgeGenerator rhythm13.mp3",
        "NewAgeGenerator rhythm15.mp3",
        "NewAgeGenerator rhythm17.mp3",
        "NewAgeGenerator rhythm18.mp3",
        "NewAgeGenerator rhythm19.mp3",
        "NewAgeGenerator rhythm20.mp3",
        "NewAgeGenerator rhythm21.mp3",
        "NewAgeGenerator rhythm22.mp3",
        "NewAgeGenerator rhythm23.mp3",
        "NewAgeGenerator rhythm24.mp3",
        "NewAgeGenerator rhythm25.mp3",
        "NewAgeGenerator rhythm26.mp3",
    ]
};

const AUDIO_BASE_URL = "assets/music-mp3";
const LOOP_START_OFFSET = 0.015;
const LOOP_CROSSFADE_DURATION = 0.005;

function getAudioUrl(filePath) {
    return `${AUDIO_BASE_URL}/${filePath.replace(/^music\//, "")}`;
}

// Track recently picked audio loops across turns (last 20 turns)
const recentAudioTurns = [];
const MAX_AUDIO_HISTORY = 20;

// Track melodies played in current cycle (no repeats until all have played)
const recentMelodies = [];

// Web Audio API State
let audioCtx = null;
let masterGain = null;
let masterLimiter = null;
let lowpassFilter = null;
let tapeSaturation = null;
let tapeDelay = null;
let reverbConvolver = null;
let reverbDryGain = null;
let reverbWetGain = null;
let wowOsc = null;
let wowGainNode = null;
let flutterOsc = null;
let flutterGainNode = null;
let hissGainNode = null;
let hissBuffer = null;
let hissSourceNode = null;

const bufferCache = new Map();
const bufferLoadPromises = new Map();
const reversedBufferCache = new Map();

let activeSources = [];
let activeGainNodes = [];
let activeTrackNodes = [];
let loopScheduleTimers = [];
let currentSelectedTracks = [];
let currentPlaybackRate = 1.0;
let isWornTape = false;
let isWashyReverb = false;
let isAudioPlaying = false;
let isAudioPaused = false;
let isAudioLoading = false;
let screenWakeLock = null;

const songSequence = {
    active: false,
    phaseIndex: 0,
    cycleDuration: 0,
    timers: [],
    baseTracks: [],
    extraTrack: null,
    removedTrack: null,
    removedGainValue: 0.8,
    additionalTrack: null
};

async function requestScreenWakeLock() {
    if (!navigator.wakeLock || screenWakeLock || document.visibilityState !== "visible") return;

    try {
        screenWakeLock = await navigator.wakeLock.request("screen");
        screenWakeLock.addEventListener("release", () => {
            screenWakeLock = null;
        }, { once: true });
    } catch (err) {
        console.warn("Unable to keep the screen awake during audio playback:", err);
    }
}

async function releaseScreenWakeLock() {
    if (!screenWakeLock) return;

    try {
        await screenWakeLock.release();
    } catch (err) {
        console.warn("Unable to release the screen wake lock:", err);
    } finally {
        screenWakeLock = null;
    }
}

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && isAudioPlaying) {
        requestScreenWakeLock();
    }
});


// ========================================
// TAPE SATURATION & NOISE GENERATORS
// ========================================

function createTapeSaturationCurve(drive = 1) {
    const samples = 4096;
    const curve = new Float32Array(samples);
    for (let i = 0; i < samples; i++) {
        const x = (i * 2) / samples - 1;
        // Soft analog hyperbolic tangent curve for warm tape saturation
        curve[i] = Math.tanh(x * (1 + drive)) / Math.tanh(1 + drive);
    }
    return curve;
}


function createNoiseBuffer(ctx, duration = 4) {
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Pink noise filtering algorithm
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11;
        b6 = white * 0.115926;
    }
    return buffer;
}


function createReverbImpulseBuffer(ctx, duration = 3.5, decay = 2.5) {
    const rate = ctx.sampleRate;
    const length = rate * duration;
    const impulse = ctx.createBuffer(2, length, rate);
    const left = impulse.getChannelData(0);
    const right = impulse.getChannelData(1);

    for (let i = 0; i < length; i++) {
        const n = i / length;
        // Exponential decay envelope for ambient space/reverb tail
        const envelope = Math.pow(1 - n, decay);
        left[i] = (Math.random() * 2 - 1) * envelope;
        right[i] = (Math.random() * 2 - 1) * envelope;
    }
    return impulse;
}


// ========================================
// INITIALIZE WEB AUDIO CONTEXT & FX CHAIN
// ========================================

function initAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
            console.warn("Web Audio API is not supported in this browser.");
            return null;
        }

        audioCtx = new AudioContextClass();

        // 1. Reverb FX (Convolver Node with Parallel Dry/Wet Mix)
        reverbConvolver = audioCtx.createConvolver();
        reverbConvolver.buffer = createReverbImpulseBuffer(audioCtx, 3.5, 2.5);

        reverbDryGain = audioCtx.createGain();
        reverbDryGain.gain.value = 1.0;

        reverbWetGain = audioCtx.createGain();
        reverbWetGain.gain.value = 0.0;

        // 2. Lowpass Filter (Warm Analog High-Cut)
        lowpassFilter = audioCtx.createBiquadFilter();
        lowpassFilter.type = "lowpass";
        lowpassFilter.frequency.value = 15000;

        // 3. Tape Saturation (WaveShaper Node)
        tapeSaturation = audioCtx.createWaveShaper();
        tapeSaturation.curve = createTapeSaturationCurve(0.4);
        tapeSaturation.oversample = "2x";

        // 4. Wow & Flutter (Modulated Delay Node)
        tapeDelay = audioCtx.createDelay(0.1);
        tapeDelay.delayTime.value = 0.012; // 12ms baseline delay

        // Wow LFO (Slow pitch drift ~0.55 Hz)
        wowOsc = audioCtx.createOscillator();
        wowOsc.frequency.value = 0.55;
        wowGainNode = audioCtx.createGain();
        wowGainNode.gain.value = 0.0007; // Subtle ~0.7ms pitch swing

        wowOsc.connect(wowGainNode);
        wowGainNode.connect(tapeDelay.delayTime);
        wowOsc.start();

        // Flutter LFO (Fast pitch jitter ~5.2 Hz)
        flutterOsc = audioCtx.createOscillator();
        flutterOsc.frequency.value = 5.2;
        flutterGainNode = audioCtx.createGain();
        flutterGainNode.gain.value = 0.0002; // Subtle ~0.2ms flutter jitter

        flutterOsc.connect(flutterGainNode);
        flutterGainNode.connect(tapeDelay.delayTime);
        flutterOsc.start();

        // 5. Tape Hiss Gain Node
        hissGainNode = audioCtx.createGain();
        hissGainNode.gain.value = 0.012; // Subtle tape hiss
        hissGainNode.connect(lowpassFilter);

        // 6. Master Gain Node
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0;

        // 7. Master Limiter / Normalizer
        masterLimiter = audioCtx.createDynamicsCompressor();
        masterLimiter.threshold.value = -24;
        masterLimiter.knee.value = 30;
        masterLimiter.ratio.value = 12;
        masterLimiter.attack.value = 0.003;
        masterLimiter.release.value = 0.25;

        // Connect FX Chain:
        // Audio Inputs -> [Split: Reverb Dry Gain + (Reverb Convolver -> Reverb Wet Gain)] -> Lowpass Filter -> Tape Saturation -> Tape Delay -> Master Gain -> Master Limiter -> Destination
        reverbDryGain.connect(lowpassFilter);
        reverbConvolver.connect(reverbWetGain);
        reverbWetGain.connect(lowpassFilter);

        lowpassFilter.connect(tapeSaturation);
        tapeSaturation.connect(tapeDelay);
        tapeDelay.connect(masterGain);
        masterGain.connect(masterLimiter);
        masterLimiter.connect(audioCtx.destination);
    }

    // Don't auto-resume a context that was intentionally suspended for pause;
    // resumePlayback() is responsible for bringing it back.
    if (audioCtx.state === "suspended" && !isAudioPaused) {
        audioCtx.resume();
    }

    return audioCtx;
}


function applyTapeFxParameters() {
    if (!audioCtx) return;

    // 1. Reverb Dry/Wet parameters
    if (reverbDryGain && reverbWetGain) {
        if (isWashyReverb) {
            // Washy Reverb mode: 65% dry mix, 45% wet reverberant space
            reverbDryGain.gain.value = 0.45;
            reverbWetGain.gain.value = 0.65;
        } else {
            // Dry mode: 100% dry signal, 0% wet reverb
            reverbDryGain.gain.value = 1.0;
            reverbWetGain.gain.value = 0.0;
        }
    }

    // 2. Worn vs Normal Tape parameters
    if (lowpassFilter && tapeSaturation && wowGainNode && flutterGainNode) {
        if (isWornTape) {
            // Worn-out Tape FX: muffled lowpass, warm saturation, exaggerated pitch warble & flutter, controlled hiss
            lowpassFilter.frequency.value = 5500;
            tapeSaturation.curve = createTapeSaturationCurve(1.6);
            wowGainNode.gain.value = 0.0028;
            wowOsc.frequency.value = 0.55;
            flutterGainNode.gain.value = 0.0004;
            if (hissGainNode) {
                hissGainNode.gain.value = 0.040;
            }
        } else {
            // Normal Vintage Tape FX: crisp analog lowpass, subtle saturation, gentle wow & flutter, subtle hiss
            lowpassFilter.frequency.value = 15000;
            tapeSaturation.curve = createTapeSaturationCurve(0.4);
            wowGainNode.gain.value = 0.0007;
            wowOsc.frequency.value = 0.55;
            flutterGainNode.gain.value = 0.0002;
            if (hissGainNode) {
                hissGainNode.gain.value = 0.012;
            }
        }
    }
}


// ========================================
// LOAD & DECODE AUDIO BUFFER
// ========================================

async function loadAudioBuffer(filePath) {
    if (bufferCache.has(filePath)) {
        return bufferCache.get(filePath);
    }

    if (bufferLoadPromises.has(filePath)) {
        return bufferLoadPromises.get(filePath);
    }

    const loadPromise = (async () => {
        const ctx = initAudioContext();
        if (!ctx) return null;

        try {
            const audioUrl = getAudioUrl(filePath);
            const response = await fetch(encodeURI(audioUrl));
            if (!response.ok) {
                console.error(`Failed to fetch audio file: ${audioUrl}`);
                return null;
            }

            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
            bufferCache.set(filePath, audioBuffer);
            return audioBuffer;
        } catch (err) {
            console.error(`Error loading audio buffer for ${filePath}:`, err);
            return null;
        } finally {
            bufferLoadPromises.delete(filePath);
        }
    })();

    bufferLoadPromises.set(filePath, loadPromise);
    return loadPromise;
}

function clearLoopScheduleTimers() {
    loopScheduleTimers.forEach((timer) => window.clearTimeout(timer));
    loopScheduleTimers = [];
}

function startCrossfadedLoop(buffer, playbackRate, destination, startTime = audioCtx.currentTime) {
    const sourceDuration = buffer.duration - LOOP_START_OFFSET;
    const loopDuration = sourceDuration / playbackRate;
    const crossfadeDuration = Math.min(LOOP_CROSSFADE_DURATION, loopDuration / 2);

    if (sourceDuration <= 0 || crossfadeDuration <= 0) {
        return null;
    }

    const schedulePass = (when) => {
        const source = audioCtx.createBufferSource();
        const passGain = audioCtx.createGain();
        source.buffer = buffer;
        source.playbackRate.value = playbackRate;
        source.connect(passGain);
        passGain.connect(destination);

        passGain.gain.setValueAtTime(0, when);
        passGain.gain.linearRampToValueAtTime(1, when + crossfadeDuration);
        passGain.gain.setValueAtTime(1, when + loopDuration - crossfadeDuration);
        passGain.gain.linearRampToValueAtTime(0, when + loopDuration);

        source.start(when, LOOP_START_OFFSET, sourceDuration);
        source.stop(when + loopDuration + 0.01);
        activeSources.push(source);
        source.onended = () => {
            activeSources = activeSources.filter((activeSource) => activeSource !== source);
        };

        const nextStart = when + loopDuration - crossfadeDuration;
        const timer = window.setTimeout(() => {
            loopScheduleTimers = loopScheduleTimers.filter((timerId) => timerId !== timer);
            schedulePass(nextStart);
        }, Math.max(0, (nextStart - audioCtx.currentTime - 0.1) * 1000));
        loopScheduleTimers.push(timer);

        return source;
    };

    return schedulePass(startTime);
}


function getReversedAudioBuffer(ctx, buffer, filePath) {
    if (reversedBufferCache.has(filePath)) {
        return reversedBufferCache.get(filePath);
    }

    const reversed = ctx.createBuffer(
        buffer.numberOfChannels,
        buffer.length,
        buffer.sampleRate
    );

    for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
        const inputData = buffer.getChannelData(channel);
        const outputData = reversed.getChannelData(channel);
        for (let i = 0, j = buffer.length - 1; i < buffer.length; i++, j--) {
            outputData[i] = inputData[j];
        }
    }

    reversedBufferCache.set(filePath, reversed);
    return reversed;
}


// ========================================
// RANDOM SELECTION GENERATOR
// ========================================

function pickFileForCategory(category) {
    const categoryFiles = audioCategories[category];
    if (!categoryFiles || !categoryFiles.length) return null;

    // Special rule for melody: no repeats until all melodies have played
    if (category === "melody") {
        const allMelodyPaths = categoryFiles.map((file) => `music/${category}/${file}`);
        const unplayedMelodies = allMelodyPaths.filter((path) => !recentMelodies.includes(path));

        let chosenFullPath;
        if (unplayedMelodies.length > 0) {
            chosenFullPath = unplayedMelodies[Math.floor(Math.random() * unplayedMelodies.length)];
        } else {
            // All melodies have played; reset cycle and pick any
            recentMelodies.length = 0;
            chosenFullPath = allMelodyPaths[Math.floor(Math.random() * allMelodyPaths.length)];
        }

        recentMelodies.push(chosenFullPath);

        const chosenFile = categoryFiles.find((file) => `music/${category}/${file}` === chosenFullPath);
        return chosenFile ? { file: chosenFile, fullPath: chosenFullPath } : null;
    }

    // Require longer non-repeat window for bass loops (15 turns) vs other categories (10 turns)
    const minTurnsRequired = category === "bass" ? 15 : 10;

    // Calculate how many turns ago each file in this category was played
    const fileStats = categoryFiles.map((file) => {
        const fullPath = `music/${category}/${file}`;
        let turnsAgo = 999; // Never used in recent history

        for (let i = recentAudioTurns.length - 1; i >= 0; i--) {
            if (recentAudioTurns[i].includes(fullPath)) {
                turnsAgo = recentAudioTurns.length - 1 - i;
                break;
            }
        }

        return { file, fullPath, turnsAgo };
    });

    // 1. Prefer files not played within minTurnsRequired
    const eligible = fileStats.filter((stat) => stat.turnsAgo >= minTurnsRequired);

    let chosenStat;
    if (eligible.length > 0) {
        chosenStat = eligible[Math.floor(Math.random() * eligible.length)];
    } else {
        // 2. Fallback: pick strictly among the least recently used files (maximum turnsAgo)
        const maxTurns = Math.max(...fileStats.map((s) => s.turnsAgo));
        const leastRecentlyUsed = fileStats.filter((s) => s.turnsAgo === maxTurns);
        chosenStat = leastRecentlyUsed[Math.floor(Math.random() * leastRecentlyUsed.length)];
    }

    return chosenStat;
}


// Category selection weights (bass and drums/perc occur less frequently than other categories)
const categoryWeights = {
    arp: 1.0,
    melody: 0.8,
    fx: 1.0,
    pad: 1.0,
    bass: 0.55,
    perc: 0.75
};

function selectWeightedCategories(count) {
    let pool = Object.keys(categoryWeights);

    // Bass and Perc categories cannot be played solo
    if (count === 1) {
        pool = pool.filter((cat) => cat !== "bass" && cat !== "perc");
    }

    const selected = [];
    for (let i = 0; i < count; i++) {
        const totalWeight = pool.reduce((sum, cat) => sum + categoryWeights[cat], 0);
        let randomWeight = Math.random() * totalWeight;

        for (let j = 0; j < pool.length; j++) {
            const cat = pool[j];
            if (randomWeight < categoryWeights[cat]) {
                selected.push(cat);
                pool.splice(j, 1);
                break;
            }
            randomWeight -= categoryWeights[cat];
        }
    }

    return selected;
}


function generateAudioSelection() {
    // 1. Randomly select master pitch (6 options: original 1.0, +1 semitone 1.0595, +2 semitones 1.1225, -1 semitone 0.9405, -2 semitones 0.8810, -3 semitones 0.8409)
    const pitchOptions = [1.0, 1.0595, 1.1225, 0.9405, 0.8810, 0.8409];
    currentPlaybackRate = pitchOptions[Math.floor(Math.random() * pitchOptions.length)];

    // 2. ~10% chance (1 in 10 generations) of worn-out tape effect
    isWornTape = Math.random() < 0.1;

    // 3. 1 in 10 chance (~10%) of washy ambient reverb effect placed before master tape processing
    isWashyReverb = Math.random() < 0.1;

    applyTapeFxParameters();

    // 4. Choose count between 1 and 4
    const count = Math.floor(Math.random() * 4) + 1;

    // 5. Select weighted categories (bass & perc occur less frequently)
    const selectedCategories = selectWeightedCategories(count);

    const newSelection = [];

    selectedCategories.forEach((category) => {
        const chosenStat = pickFileForCategory(category);
        if (chosenStat) {
            let shouldFadeIn = false;
            if (category === "perc") {
                shouldFadeIn = Math.random() < 0.5; // 50% chance for perc
            } else if (category === "arp") {
                shouldFadeIn = Math.random() < 0.25; // 25% chance for arp
            }

            let halfSpeed = false;
            let reverse = false;
            if (category === "melody, arp") {
                halfSpeed = Math.random() < 0.5; // 50% chance for melody half speed
                reverse = Math.random() < (1 / 8); // 1 in 8 chance for melody reverse
            }

            newSelection.push({
                category,
                file: chosenStat.file,
                fullPath: chosenStat.fullPath,
                fadeIn: shouldFadeIn,
                halfSpeed: halfSpeed,
                reverse: reverse
            });
        }
    });

    // Save selection to history (keep last 20 turns)
    recentAudioTurns.push(newSelection.map((item) => item.fullPath));
    if (recentAudioTurns.length > MAX_AUDIO_HISTORY) {
        recentAudioTurns.shift();
    }

    currentSelectedTracks = newSelection;

    // Preload selected buffers
    currentSelectedTracks.forEach((track) => {
        loadAudioBuffer(track.fullPath);
    });

    // If audio is currently playing, crossfade into new selection smoothly
    if (isAudioPlaying) {
        restartPlaybackWithNewSelection();
    } else if (isAudioPaused) {
        // A new selection invalidates the paused tracks; fully stop so the
        // next resume starts fresh with the newly generated selection.
        stopCurrentSources();
        isAudioPaused = false;
        if (audioCtx && audioCtx.state === "suspended") {
            audioCtx.resume();
        }
        updateTapePlayerGraphic(false);
    }

    return currentSelectedTracks;
}


// ========================================
// PLAYBACK CONTROLS
// ========================================

function setPlaybackLoading(loading) {
    isAudioLoading = loading;

    document.querySelectorAll("#mobile-play-toggle, #desktop-play-toggle").forEach((playToggle) => {
        playToggle.disabled = loading;
        playToggle.classList.toggle("is-loading", loading);

        if (loading) {
            playToggle.innerHTML = '<svg class="play-toggle-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M7.25 1.5h1.5v1.5h-1.5zM7.25 6.25h1.5v3.5h-1.5zM7.25 11h1.5v1.5h-1.5z" fill="currentColor"/></svg><span class="play-toggle-label">LOADING</span>';
            playToggle.setAttribute("aria-label", "Loading audio");
            playToggle.setAttribute("aria-pressed", "false");
        }
    });
}

async function startPlayback() {
    setPlaybackLoading(true);

    const ctx = initAudioContext();
    if (!ctx) {
        setPlaybackLoading(false);
        return;
    }

    if (ctx.state !== "running") {
        try {
            await ctx.resume();
        } catch (err) {
            console.error("Unable to resume audio playback:", err);
            setPlaybackLoading(false);
            updateTapePlayerGraphic(false);
            return;
        }
    }

    if (!currentSelectedTracks.length) {
        generateAudioSelection();
    }

    applyTapeFxParameters();
    clearSongSequence();
    stopCurrentSources();

    const fadeTime = 0.08;

    const bufferPromises = currentSelectedTracks.map((track) =>
        loadAudioBuffer(track.fullPath)
    );
    const buffers = await Promise.all(bufferPromises);

    // Buffer loading is asynchronous, so take a fresh shared start time only
    // after every loop is ready. The small look-ahead keeps all sources aligned.
    const now = ctx.currentTime + 0.05;

    if (!hissBuffer) {
        hissBuffer = createNoiseBuffer(ctx, 4);
    }
    hissSourceNode = ctx.createBufferSource();
    hissSourceNode.buffer = hissBuffer;
    hissSourceNode.loop = true;
    hissSourceNode.connect(hissGainNode);
    hissSourceNode.start(now);

    activeSources = [];
    activeGainNodes = [];
    activeTrackNodes = [];

    buffers.forEach((buffer, idx) => {
        if (!buffer) return;

        const trackInfo = currentSelectedTracks[idx];

        let playbackBuffer = buffer;
        if (trackInfo && trackInfo.reverse && buffer) {
            playbackBuffer = getReversedAudioBuffer(ctx, buffer, trackInfo.fullPath);
        }

        const trackRate = trackInfo && trackInfo.halfSpeed ? currentPlaybackRate * 0.5 : currentPlaybackRate;

        const trackGain = ctx.createGain();
        const targetGain = 0.8;

        if (trackInfo && trackInfo.fadeIn) {
            const loopDuration = (buffer.duration - LOOP_START_OFFSET) / trackRate;
            trackGain.gain.setValueAtTime(0, now);
            trackGain.gain.linearRampToValueAtTime(targetGain, now + loopDuration);
        } else {
            trackGain.gain.value = targetGain;
        }

        let lastNode = trackGain;
        if (ctx.createStereoPanner) {
            const panner = ctx.createStereoPanner();
            const panValues = [-0.4, 0.4, -0.2, 0.2];
            panner.pan.value = panValues[idx % panValues.length];
            trackGain.connect(panner);
            lastNode = panner;
        }

        lastNode.connect(reverbDryGain);

        if (trackInfo && trackInfo.category !== "perc" && trackInfo.category !== "bass") {
            const reverbSendGain = ctx.createGain();
            reverbSendGain.gain.value = 0.75;
            lastNode.connect(reverbSendGain);
            reverbSendGain.connect(reverbConvolver);
        } else {
            lastNode.connect(reverbConvolver);
        }

        const source = startCrossfadedLoop(playbackBuffer, trackRate, trackGain, now);
        if (!source) return;
        activeGainNodes.push(trackGain);
        activeTrackNodes.push({
            source,
            gainNode: trackGain,
            category: trackInfo ? trackInfo.category : "unknown",
            file: trackInfo ? trackInfo.file : "unknown",
            fullPath: trackInfo ? trackInfo.fullPath : "unknown",
            buffer,
            playbackRate: trackRate,
            isExtraLayer: false,
            baseGainValue: targetGain
        });
    });

    if (!activeTrackNodes.length) {
        stopCurrentSources();
        console.error("No audio loops could be decoded for playback.");
        setPlaybackLoading(false);
        updateTapePlayerGraphic(false);
        return;
    }

    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.linearRampToValueAtTime(1.0, now + fadeTime);

    isAudioPlaying = true;
    isAudioPaused = false;
    requestScreenWakeLock();
    setPlaybackLoading(false);
    updateTapePlayerGraphic(true);
    updateVisualizerVideos();

    if (activeTrackNodes.length > 0) {
        startSongSequence();
    }
}


function stopPlayback() {
    clearSongSequence();
    clearLoopScheduleTimers();
    isAudioPaused = false;
    releaseScreenWakeLock();
    if (!audioCtx || !masterGain) {
        isAudioPlaying = false;
        updateTapePlayerGraphic(false);
        return;
    }

    // A previous pause may have suspended the context; resume it so the
    // fade-out and source stop below actually execute.
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const fadeTime = 0.1;

    // Ramp master gain to 0 before stopping sources to eliminate clicks
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.linearRampToValueAtTime(0.0001, now + fadeTime);

    const sourcesToStop = [...activeSources];
    activeSources = [];
    activeGainNodes = [];

    setTimeout(() => {
        sourcesToStop.forEach((src) => {
            try {
                src.stop();
                src.disconnect();
            } catch (e) {
                // Ignore if already stopped
            }
        });
    }, fadeTime * 1000 + 20);

    isAudioPlaying = false;
    updateTapePlayerGraphic(false);
    updateVisualizerVideos();
}


function stopCurrentSources() {
    clearSongSequence();
    clearLoopScheduleTimers();
    activeSources.forEach((src) => {
        try {
            src.stop();
            src.disconnect();
        } catch (e) {
            // Ignore if already stopped
        }
    });
    activeSources = [];
    activeGainNodes = [];
    activeTrackNodes = [];

    if (hissSourceNode) {
        try {
            hissSourceNode.stop();
            hissSourceNode.disconnect();
        } catch (e) {
            // Ignore if already stopped
        }
        hissSourceNode = null;
    }
}


async function restartPlaybackWithNewSelection() {
    if (!isAudioPlaying) return;
    await startPlayback();
}


function pausePlayback() {
    if (!isAudioPlaying || !audioCtx || !masterGain) return;

    const ctx = audioCtx;
    const now = ctx.currentTime;
    const fadeTime = 0.08;

    // Ramp master gain to silence before freezing the context to avoid clicks
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.linearRampToValueAtTime(0.0001, now + fadeTime);

    pauseSongSequence();

    isAudioPlaying = false;
    isAudioPaused = true;
    releaseScreenWakeLock();
    updateTapePlayerGraphic(false);
    updateVisualizerVideos();

    // Suspending freezes ctx.currentTime, which pauses every buffer source
    // (including loops) at its exact playback position for a true resume.
    setTimeout(() => {
        if (isAudioPaused && ctx.state === "running") {
            ctx.suspend();
        }
    }, fadeTime * 1000 + 20);
}


async function resumePlayback() {
    if (!isAudioPaused || !audioCtx || !masterGain) return;

    const ctx = audioCtx;
    if (ctx.state === "suspended") {
        await ctx.resume();
    }

    const now = ctx.currentTime;
    const fadeTime = 0.08;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.linearRampToValueAtTime(1.0, now + fadeTime);

    resumeSongSequence();

    isAudioPaused = false;
    isAudioPlaying = true;
    requestScreenWakeLock();
    updateTapePlayerGraphic(true);
    updateVisualizerVideos();
}

function updateVisualizerVideos() {
    const shouldPlay = isAudioPlaying && !document.body.classList.contains("visualizer-disabled");

    document.querySelectorAll(".visualizer-video, .cassette-visualizer-video").forEach((video) => {
        if (!shouldPlay) {
            video.pause();
            return;
        }

        video.muted = true;
        const playPromise = video.play();
        if (playPromise) {
            playPromise.catch((err) => {
                console.warn("Unable to start visualizer video:", err);
            });
        }
    });
}


function toggleAudioPlay() {
    if (isAudioLoading) {
        return;
    }

    if (isAudioPlaying) {
        pausePlayback();
    } else if (isAudioPaused) {
        resumePlayback();
    } else {
        startPlayback();
    }
}


// ========================================
// SONG SEQUENCE
// ========================================

// Wraps setTimeout so a pending phase transition can be paused (frozen at its
// remaining delay) and resumed later without drifting from the audio clock.
function scheduleSongTimer(callback, delaySeconds) {
    const timer = {
        callback,
        delay: delaySeconds * 1000,
        remaining: delaySeconds * 1000,
        startedAt: Date.now(),
        id: null
    };
    timer.id = setTimeout(() => {
        songSequence.timers = songSequence.timers.filter((t) => t !== timer);
        callback();
    }, timer.delay);
    songSequence.timers.push(timer);
    return timer;
}

function clearSongSequence() {
    songSequence.timers.forEach((t) => clearTimeout(t.id));
    songSequence.timers = [];
    songSequence.active = false;
    songSequence.removedTrack = null;
    songSequence.additionalTrack = null;
}

function pauseSongSequence() {
    if (!songSequence.active) return;
    const now = Date.now();
    songSequence.timers.forEach((t) => {
        clearTimeout(t.id);
        t.remaining = Math.max(0, t.delay - (now - t.startedAt));
    });
}

function resumeSongSequence() {
    if (!songSequence.active) return;
    songSequence.timers.forEach((t) => {
        t.startedAt = Date.now();
        t.delay = t.remaining;
        t.id = setTimeout(() => {
            songSequence.timers = songSequence.timers.filter((x) => x !== t);
            t.callback();
        }, t.remaining);
    });
}

function getCycleDuration() {
    if (!activeTrackNodes.length) return 10;
    let maxDuration = 0;
    for (const track of activeTrackNodes) {
        if (track.buffer && track.playbackRate) {
            const dur = track.buffer.duration / track.playbackRate;
            if (dur > maxDuration) maxDuration = dur;
        }
    }
    return maxDuration || 10;
}

function getLayerFadeDuration(buffer, playbackRate) {
    return buffer.duration / playbackRate / 8;
}

function pickAdditionalLayerCategory() {
    const existingBass = activeTrackNodes.some(
        (t) => !t.isExtraLayer && !t.isAdditionalLayer && t.category === "bass"
    );
    const pool = existingBass
        ? Object.keys(categoryWeights).filter((cat) => cat !== "bass")
        : Object.keys(categoryWeights);
    return pool[Math.floor(Math.random() * pool.length)];
}

function pickExtraLayerCategory() {
    const nonBassCategories = Object.keys(categoryWeights).filter((cat) => cat !== "bass");
    return nonBassCategories[Math.floor(Math.random() * nonBassCategories.length)];
}

async function addExtraLayerTrack() {
    if (!audioCtx || !activeTrackNodes.length) return;

    const category = pickExtraLayerCategory();
    const chosenStat = pickFileForCategory(category);
    if (!chosenStat) return;

    try {
        const buffer = await loadAudioBuffer(chosenStat.fullPath);
        if (!buffer) return;

        const trackGain = audioCtx.createGain();
        const targetGain = 0.8;
        const fadeDuration = getLayerFadeDuration(buffer, currentPlaybackRate);
        const now = audioCtx.currentTime;
        trackGain.gain.setValueAtTime(0, now);
        trackGain.gain.linearRampToValueAtTime(targetGain, now + fadeDuration);

        const panner = audioCtx.createStereoPanner();
        panner.pan.value = Math.random() * 0.8 - 0.4;

        const highpass = audioCtx.createBiquadFilter();
        highpass.type = "highpass";
        highpass.frequency.value = 250;
        highpass.Q.value = 0.7;

        trackGain.connect(panner);
        panner.connect(highpass);
        highpass.connect(reverbDryGain);
        highpass.connect(reverbConvolver);

        const source = startCrossfadedLoop(buffer, currentPlaybackRate, trackGain);
        if (!source) return;

        const trackNode = {
            source,
            gainNode: trackGain,
            panner,
            highpass,
            category,
            file: chosenStat.file,
            fullPath: chosenStat.fullPath,
            buffer,
            playbackRate: currentPlaybackRate,
            isExtraLayer: true,
            baseGainValue: targetGain
        };

        activeTrackNodes.push(trackNode);
        activeGainNodes.push(trackGain);
        songSequence.extraTrack = trackNode;
    } catch (e) {
        console.error("Failed to add extra layer track:", e);
    }
}

async function addAdditionalLayerTrack() {
    if (!audioCtx || !activeTrackNodes.length) return;

    const category = pickAdditionalLayerCategory();
    const chosenStat = pickFileForCategory(category);
    if (!chosenStat) return;

    try {
        const buffer = await loadAudioBuffer(chosenStat.fullPath);
        if (!buffer) return;

        const trackGain = audioCtx.createGain();
        trackGain.gain.value = 0;

        const panner = audioCtx.createStereoPanner();
        panner.pan.value = Math.random() * 0.8 - 0.4;

        trackGain.connect(panner);
        panner.connect(reverbDryGain);
        panner.connect(reverbConvolver);

        const source = startCrossfadedLoop(buffer, currentPlaybackRate, trackGain);
        if (!source) return;

        const trackNode = {
            source,
            gainNode: trackGain,
            panner,
            category,
            file: chosenStat.file,
            fullPath: chosenStat.fullPath,
            buffer,
            playbackRate: currentPlaybackRate,
            isAdditionalLayer: true,
            baseGainValue: 0.8
        };

        activeTrackNodes.push(trackNode);
        activeGainNodes.push(trackGain);
        songSequence.additionalTrack = trackNode;

        const fadeDuration = getLayerFadeDuration(buffer, currentPlaybackRate);
        trackGain.gain.linearRampToValueAtTime(0.8, audioCtx.currentTime + fadeDuration);
    } catch (e) {
        console.error("Failed to add additional layer track:", e);
    }
}

function removeRandomLayer() {
    const baseTracks = activeTrackNodes.filter((t) => !t.isExtraLayer && !t.isAdditionalLayer);
    if (!baseTracks.length) return;

    const randomIndex = Math.floor(Math.random() * baseTracks.length);
    const track = baseTracks[randomIndex];
    const now = audioCtx.currentTime;
    const fadeDuration = getLayerFadeDuration(track.buffer, track.playbackRate);
    track.gainNode.gain.cancelScheduledValues(now);
    track.gainNode.gain.setValueAtTime(track.gainNode.gain.value, now);
    track.gainNode.gain.linearRampToValueAtTime(0, now + fadeDuration);
    songSequence.removedTrack = track;
    songSequence.removedGainValue = track.baseGainValue || 0.8;
}

function restoreRemovedLayer() {
    if (songSequence.removedTrack) {
        const track = songSequence.removedTrack;
        const now = audioCtx.currentTime;
        const fadeDuration = getLayerFadeDuration(track.buffer, track.playbackRate);
        track.gainNode.gain.cancelScheduledValues(now);
        track.gainNode.gain.setValueAtTime(track.gainNode.gain.value, now);
        track.gainNode.gain.linearRampToValueAtTime(songSequence.removedGainValue, now + fadeDuration);
        songSequence.removedTrack = null;
    }
}

function startSongSequence() {
    clearSongSequence();
    if (!activeTrackNodes.length) return;

    songSequence.active = true;
    songSequence.phaseIndex = 0;
    songSequence.baseTracks = activeTrackNodes.filter((t) => !t.isExtraLayer);
    songSequence.cycleDuration = getCycleDuration();

    runPhase0();
}

function runPhase0() {
    songSequence.phaseIndex = 0;
    const duration = songSequence.cycleDuration * 2;
    scheduleSongTimer(() => {
        if (!songSequence.active) return;
        runPhase1();
    }, duration);
}

function runPhase1() {
    songSequence.phaseIndex = 1;
    addExtraLayerTrack();

    const duration = songSequence.cycleDuration * 2;
    scheduleSongTimer(() => {
        if (!songSequence.active) return;
        runPhase2();
    }, duration);
}

function runPhase2() {
    songSequence.phaseIndex = 2;
    removeRandomLayer();
    
    if (songSequence.baseTracks.length <= 2 && !songSequence.additionalTrack) {
        addAdditionalLayerTrack();
    }
    
    const duration = songSequence.cycleDuration * 1;
    scheduleSongTimer(() => {
        if (!songSequence.active) return;
        runPhase3();
    }, duration);
}

function runPhase3() {
    songSequence.phaseIndex = 3;
    restoreRemovedLayer();

    const duration = songSequence.cycleDuration * 2;
    const fadeStart = songSequence.cycleDuration * 1.5;
    const fadeDuration = songSequence.cycleDuration * 0.5;

    const autoPlayOption = document.getElementById("auto-play-option");
    const shouldAutoPlay = autoPlayOption?.getAttribute("aria-pressed") === "true";

    // Schedule this against the audio clock now rather than waiting for a
    // JavaScript timer, which may run late and allow source cleanup to cut it off.
    const fadeStartTime = audioCtx.currentTime + fadeStart;
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0, fadeStartTime + fadeDuration);

    if (shouldAutoPlay) {
        scheduleSongTimer(() => {
            if (!songSequence.active) return;
            generateCover();
        }, fadeStart);
    }

    scheduleSongTimer(() => {
        if (!songSequence.active) return;

        if (shouldAutoPlay) {
            stopCurrentSources();
            isAudioPlaying = false;
            updateTapePlayerGraphic(false);
            startPlayback();
        } else {
            endSequence();
        }
    }, duration);
}

function endSequence() {
    clearSongSequence();

    setTimeout(() => {
        stopCurrentSources();
        isAudioPlaying = false;
        releaseScreenWakeLock();
        updateTapePlayerGraphic(false);
    }, 200);
}

function updateTapePlayerGraphic(playing) {
    const tapePlayer = document.querySelector(".tape-player-image");
    const playToggles = document.querySelectorAll("#mobile-play-toggle, #desktop-play-toggle");
    const iconPath = playing ? '<path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" fill="currentColor"/>' : '<path d="M4 2.5v11l9-5.5z" fill="currentColor"/>';
    const label = playing ? "PAUSE" : "PLAY";

    playToggles.forEach((playToggle) => {
        playToggle.innerHTML = `<svg class="play-toggle-icon" viewBox="0 0 16 16" aria-hidden="true">${iconPath}</svg><span class="play-toggle-label">${label}</span>`;
        playToggle.setAttribute("aria-label", playing ? "Pause" : "Play");
        playToggle.setAttribute("aria-pressed", String(playing));
    });

    if (playing) {
        if (tapePlayer) {
            tapePlayer.src = "assets/tape-player-animated.gif";
        }
        document.body.classList.add("audio-playing");
    } else {
        if (tapePlayer) {
            tapePlayer.src = "assets/tape-player-still.gif";
        }
        document.body.classList.remove("audio-playing");
    }
}


// Initialize audio selection on first user gesture instead of script load
