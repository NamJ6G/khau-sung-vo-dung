const canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");
const isTouchDevice = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const bestEl = document.getElementById("best");
const energyFill = document.getElementById("energyFill");
const healthFill = document.getElementById("healthFill");
const healthText = document.getElementById("healthText");

const gameOverScreen = document.getElementById("gameOver");
const gameOverTitle = document.getElementById("gameOverTitle");
const finalScoreEl = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");
const gameOverMenuBtn = document.getElementById("gameOverMenuBtn");
const skillScreen = document.getElementById("skillScreen");
const skillCardsEl = document.getElementById("skillCards");
const skipSkillBtn = document.getElementById("skipSkill");

const toggleStatsBtn = document.getElementById("toggleStatsBtn");
const playerStatsDrawer = document.getElementById("playerStatsDrawer");
const closeStatsDrawerBtn = document.getElementById("closeStatsDrawerBtn");
const playerStatsContent = document.getElementById("playerStatsContent");

const skillHoverTooltip = document.getElementById("skillHoverTooltip");
const skillDetailModal = document.getElementById("skillDetailModal");
const skillDetailClose = document.getElementById("skillDetailClose");
const skillDetailType = document.getElementById("skillDetailType");
const skillDetailName = document.getElementById("skillDetailName");
const skillDetailDesc = document.getElementById("skillDetailDesc");

let renderedSkillSlotRects = [];


const trainingScreen = document.getElementById("trainingScreen");
const trainingCardsEl = document.getElementById("trainingCards");
const skipTrainingBtn = document.getElementById("skipTraining");

let nextTrainingTime = 90;
let pendingTrainingChoices = 0;

const trainingStats = {
    hpCount: 0,
    regenRate: 0,
    regenTimer: 0,
    bonusDamage: 0,
    bonusSpeed: 0,
    bonusEnergy: 0,
    luckLevel: 0,
    armor: 0,
    dodge: 0,
    bonusFireRate: 0,
    techPoints: 0
};

const TRAINING_OPTIONS = [
    {
        id: "hp",
        name: "Tăng Máu",
        icon: "❤️",
        getDesc: () => `Tăng +5 HP tối đa và hồi 5 HP ngay lập tức. (Hiện tại: +${trainingStats.hpCount} HP)`
    },
    {
        id: "firerate",
        name: "Tăng Tốc Bắn",
        icon: "🔥",
        getDesc: () => `Tăng +8% tốc độ bắn vĩnh viễn. (Hiện tại: +${Math.round(trainingStats.bonusFireRate * 100)}%)`
    },
    {
        id: "tech",
        name: "Điểm Kĩ Thuật",
        icon: "⚙️",
        getDesc: () => `Tăng +10% Điểm Kĩ Thuật (tăng dame & hồi phục cho Robot, Phân thân, Công trình). (Hiện tại: +${Math.round(trainingStats.techPoints * 100)}%)`
    },

     {
        id: "regen",
        name: "Tăng Hồi Máu",
        icon: "💚",
        getDesc: () => `Tự động hồi thêm 2,5 HP mỗi giây (cộng dồn). (Hiện tại: ${trainingStats.regenRate.toFixed(1)} HP/s)`
    },

    {
        id: "damage",
        name: "Tăng Dame",
        icon: "⚔️",
        getDesc: () => `Tăng +5 sát thương cho mọi nguồn sát thương bạn gây lên quái. (Hiện tại: +${trainingStats.bonusDamage})`
    },
    {
        id: "speed",
        name: "Tăng Tốc Chạy",
        icon: "👟",
        getDesc: () => `Tăng vĩnh viễn +30 tốc chạy. (Hiện tại: +${trainingStats.bonusSpeed})`
    },
    {
        id: "energy",
        name: "Tăng Năng Lượng",
        icon: "⚡",
        getDesc: () => `Tăng +10 năng lượng tối đa và hồi ngay 10 năng lượng. (Hiện tại: ${player.maxEnergy} NL)`
    },
    {
        id: "luck",
        name: "Tăng May Mắn",
        icon: "🍀",
        getDesc: () => `Tăng +2% tỉ lệ ra trang bị khi mở hộp quà và tăng tỉ lệ ra trang bị xịn. (Cấp: +${trainingStats.luckLevel * 2}%)`
    },
    {
        id: "armor",
        name: "Tăng Giáp",
        icon: "🛡️",
        isMaxed: () => trainingStats.armor >= 0.50,
        getDesc: () => `Giảm 2% sát thương nhận vào, tối đa 50% (làm tròn 0,75 dame). (Hiện tại: ${Math.round(trainingStats.armor * 100)}%/50%)`
    },
    {
        id: "dodge",
        name: "Né",
        icon: "💨",
        isMaxed: () => trainingStats.dodge >= 0.60,
        getDesc: () => `Tăng 1,5% tỉ lệ né (miễn nhiễm hoàn toàn sát thương đợt đó, tối đa 60%). (Hiện tại: ${(trainingStats.dodge * 100).toFixed(1)}%/60%)`
    }
];


const pauseScreen = document.getElementById("pauseScreen");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const exitGameBtn = document.getElementById("exitGameBtn");
const pauseExitBtn = document.getElementById("pauseExitBtn");

const inventoryBagRow = document.getElementById("inventoryBagRow");
const inventoryEquippedRow = document.getElementById("inventoryEquippedRow");
const itemModal = document.getElementById("itemModal");
const itemModalBox = document.getElementById("itemModalBox");
const itemModalClose = document.getElementById("itemModalClose");
const itemModalRarity = document.getElementById("itemModalRarity");
const itemModalName = document.getElementById("itemModalName");
const itemModalDesc = document.getElementById("itemModalDesc");
const itemModalPrice = document.getElementById("itemModalPrice");
const itemModalActions = document.getElementById("itemModalActions");

const bossRewardScreen = document.getElementById("bossRewardScreen");
const bossRewardCards = document.getElementById("bossRewardCards");
const toastContainer = document.getElementById("toastContainer");

const mainMenu = document.getElementById("mainMenu");
document.body.classList.add("in-menu");
const onlineMenu = document.getElementById("onlineMenu");
const offlineBtn = document.getElementById("offlineBtn");
const onlineBtn = document.getElementById("onlineBtn");
const createRoomBtn = document.getElementById("createRoomBtn");
const joinRoomBtn = document.getElementById("joinRoomBtn");
const roomCodeInput = document.getElementById("roomCodeInput");
const roomLobby = document.getElementById("roomLobby");
const currentRoomCode = document.getElementById("currentRoomCode");
const roomPlayerCount = document.getElementById("roomPlayerCount");
const lobbyPlayerList = document.getElementById("lobbyPlayerList");
const roomStatus = document.getElementById("roomStatus");
const startGameBtn = document.getElementById("startGameBtn");
const leaveRoomBtn = document.getElementById("leaveRoomBtn");
const backMenuBtn = document.getElementById("backMenuBtn");

const onlineHud = document.getElementById("onlineHud");
const hudRoomCode = document.getElementById("hudRoomCode");
const hudDifficulty = document.getElementById("hudDifficulty");
const onlineTeammatesEl = document.getElementById("onlineTeammates");

/* =======================
   HỆ THỐNG ÂM THANH (BỘ NÉN CHỐNG RÈ + ĐẠN ÊM TAI + NHẠC NỀN & NHẠC BOSS)
======================= */
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;
let masterCompressor = null;
let bgmStarted = false;
let bgmStep = 0;
let bgmTimer = null;
const soundLastPlayed = {};

function ensureAudio() {
    if (!AudioCtx) return;
    if (!audioCtx) {
        audioCtx = new AudioCtx();
        // Bộ nén âm tổng giúp triệt tiêu hoàn toàn hiện tượng rè/ồn khi nhiều đạn nổ cùng lúc
        masterCompressor = audioCtx.createDynamicsCompressor();
        masterCompressor.threshold.setValueAtTime(-22, audioCtx.currentTime);
        masterCompressor.knee.setValueAtTime(18, audioCtx.currentTime);
        masterCompressor.ratio.setValueAtTime(8, audioCtx.currentTime);
        masterCompressor.attack.setValueAtTime(0.005, audioCtx.currentTime);
        masterCompressor.release.setValueAtTime(0.15, audioCtx.currentTime);
        masterCompressor.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
    }
    if (!bgmStarted) {
        startBGM();
    }
}

window.addEventListener("pointerdown", ensureAudio, { passive: true });
window.addEventListener("keydown", ensureAudio, { passive: true });

/* =======================
   HỆ THỐNG CÀI ĐẶT (SETTINGS) & LƯU TRỮ
======================= */
const DEFAULT_GAME_SETTINGS = {
    sfxEnabled: true,
    sfxVolume: 0.8,
    bgmEnabled: true,
    bgmVolume: 0.6,
    hakariMusicEnabled: true,
    hakariMusicVolume: 0.7,
    autoActiveSkills: false,   // Tự động kích hoạt kỹ năng chủ động khi hồi xong

    autoDashOnDanger: false,   // Tự động Dash né đạn/quái áp sát
    showDamageText: true,      // Hiện chữ sát thương nổi
    screenShake: true          // Rung màn hình khi nổ / Long Thần gầm
};

const gameSettings = Object.assign(
    {},
    DEFAULT_GAME_SETTINGS,
    JSON.parse(localStorage.getItem("ksvd_settings") || "{}")
);

function saveGameSettings() {
    try {
        localStorage.setItem("ksvd_settings", JSON.stringify(gameSettings));
    } catch (e) {}
}

function playTone(freq, duration = 0.08, type = "sine", volume = 0.08, slide = 0, soundKey = null, minGap = 0.05) {
    if (sansDeathCutscene && (!soundKey || !soundKey.startsWith("heart"))) return;
    const isBgm = soundKey && soundKey.startsWith("bgm");

    if (isBgm) {
        if (!gameSettings.bgmEnabled || gameSettings.bgmVolume <= 0) return;
        volume *= gameSettings.bgmVolume;
    } else {
        if (!gameSettings.sfxEnabled || gameSettings.sfxVolume <= 0) return;
        volume *= gameSettings.sfxVolume;
    }

    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
    }
    if (soundKey) {
        const now = performance.now() / 1000;
        if (soundLastPlayed[soundKey] && now - soundLastPlayed[soundKey] < minGap) {
            return;
        }
        soundLastPlayed[soundKey] = now;
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (slide !== 0) {
        osc.frequency.exponentialRampToValueAtTime(
            Math.max(20, freq + slide),
            audioCtx.currentTime + duration
        );
    }

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, audioCtx.currentTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(masterCompressor || audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}
const bossNormalAudio = new Audio("boss.wav");
bossNormalAudio.preload = "auto";
bossNormalAudio.loop = true;

const bossBigAudio = bossNormalAudio;

const sansAudio = new Audio("sans.mp3");
sansAudio.preload = "auto";
sansAudio.loop = true;
const SANS_LOOP_START = 31.5;
const SANS_LOOP_END = 148.0;
let currentCustomTrack = null;

function stopAllCustomBossMusic() {
    [bossNormalAudio, bossBigAudio, sansAudio].forEach((aud) => {
        aud.pause();
        aud.currentTime = 0;
    });
    currentCustomTrack = null;
}

function updateCustomBossMusic() {
    if (!gameRunning || gamePaused || !gameSettings.bgmEnabled || gameSettings.bgmVolume <= 0 || sansDeathCutscene) {
        [bossNormalAudio, bossBigAudio, sansAudio].forEach((aud) => {
            if (!aud.paused) aud.pause();
        });
        return;
    }

    const vol = Math.min(1, Math.max(0, gameSettings.bgmVolume));
    let desiredTrack = null;

    if (gate30kCutscene || (sansBoss && sansBoss.isGate30kBoss) || bosses.some((b) => b.isGate30kBoss)) {
        desiredTrack = "sans_drop";
    } else if (sansBoss) {
        desiredTrack = "sans";
    } else if (bosses.some((b) => b.tier === 6 || b.tier === 9)) {
        desiredTrack = "boss_lon";
    } else if (bosses.length > 0) {
        desiredTrack = "boss_thuong";
    }

    if (!desiredTrack) {
        stopAllCustomBossMusic();
        return;
    }

    if (desiredTrack === "sans" || desiredTrack === "sans_drop") {
        if (currentCustomTrack !== desiredTrack) {
            stopAllCustomBossMusic();
            currentCustomTrack = desiredTrack;
            const isIntroTalking = sansBoss && (sansBoss.introTimer || 0) > 0;
            sansAudio.currentTime = (desiredTrack === "sans" && isIntroTalking) ? 0 : SANS_LOOP_START;
        }
        if (sansBoss && sansBoss.outroStarted) {
            if (!sansAudio.paused) sansAudio.pause();
            return;
        }
        if (sansAudio.currentTime >= SANS_LOOP_END) {
            sansAudio.currentTime = SANS_LOOP_START;
        }
        sansAudio.volume = vol;
        if (sansAudio.paused) {
            sansAudio.play().catch(() => { currentCustomTrack = null; });
        }
        return;
    }
    const targetAudio = desiredTrack === "boss_lon" ? bossBigAudio : bossNormalAudio;
    if (currentCustomTrack !== desiredTrack) {
        stopAllCustomBossMusic();
        currentCustomTrack = desiredTrack;
        targetAudio.currentTime = 0;
    }
    targetAudio.volume = vol * 0.38;
    if (targetAudio.paused) {
        targetAudio.play().catch(() => { currentCustomTrack = null; });
    }
}

function startBGM() {
    bgmStarted = true;
    const normalLead = [
        440.00, 0, 523.25, 493.88, 392.00, 0, 329.63, 0,
        349.23, 0, 440.00, 392.00, 329.63, 0, 293.66, 0,
        523.25, 0, 659.25, 587.33, 523.25, 0, 493.88, 0,
        392.00, 0, 493.88, 587.33, 523.25, 493.88, 440.00, 0
    ];
    const normalBass = [
        110.00, 0, 164.81, 0, 110.00, 0, 164.81, 0,
        87.31,  0, 130.81, 0, 87.31,  0, 130.81, 0,
        130.81, 0, 196.00, 0, 130.81, 0, 196.00, 0,
        98.00,  0, 146.83, 0, 98.00,  0, 146.83, 0
    ];
    const normalPad = [
        220.00, 0, 0, 0, 0, 0, 0, 0,
        174.61, 0, 0, 0, 0, 0, 0, 0,
        261.63, 0, 0, 0, 0, 0, 0, 0,
        196.00, 0, 0, 0, 0, 0, 0, 0
    ];

    bgmTimer = setInterval(() => {
        updateCustomBossMusic();
        if (!audioCtx || !gameRunning || gamePaused) return;
        if (characterCombatState.hakariJackpotTimer > 0 || (characterCombatState.hakariSpinTimer > 0 && characterCombatState.hakariSpinIsJackpot)) return;
        if (sansBoss || (bosses && bosses.length > 0) || gate30kCutscene) return;

        const idx = bgmStep % normalLead.length;
        const lead = normalLead[idx];
        const bass = normalBass[idx];
        const pad = normalPad[idx];

        if (lead > 0) playTone(lead, 0.24, "triangle", 0.038, 0, "bgmNormLead", 0.08);
        if (bass > 0) playTone(bass, 0.22, "sine", 0.045, 0, "bgmNormBass", 0.08);
        if (pad > 0) {
            playTone(pad, 0.95, "sine", 0.022, 0, "bgmNormPad1", 0.2);
            playTone(pad * 1.5, 0.95, "triangle", 0.015, 0, "bgmNormPad2", 0.2);
        }
        if (idx % 4 === 2) playTone(130, 0.05, "sine", 0.018, -40, "bgmNormTick", 0.1);
        bgmStep++;
    }, 125);
}
const sfx = {
    // Tiếng bắn đạn nhỏ và êm (sóng sine, âm lượng 0.022, giãn nhịp 0.12s)
    shoot: () => playTone(460, 0.04, "sine", 0.022, -160, "shoot", 0.12),
    gatling: () => playTone(520, 0.035, "triangle", 0.018, -180, "gatling", 0.11),
    hit: () => playTone(210, 0.04, "sine", 0.024, -60, "hit", 0.08),
    kill: () => playTone(360, 0.075, "triangle", 0.045, 160, "kill", 0.06),
    playerHit: () => playTone(150, 0.18, "sawtooth", 0.09, -70, "playerHit", 0.12),
    dash: () => playTone(320, 0.11, "sine", 0.065, 240, "dash", 0.1),
    clickSlash: () => playTone(440, 0.14, "triangle", 0.065, -200, "clickSlash", 0.08),
    lightning: () => playTone(820, 0.06, "triangle", 0.045, -420, "lightning", 0.08),
    chest: () => {
        playTone(523.25, 0.08, "sine", 0.07, 0, "chest1", 0.05);
        setTimeout(() => playTone(659.25, 0.1, "sine", 0.07, 0, "chest2", 0.05), 70);
    },
    skill: () => {
        playTone(440, 0.08, "sine", 0.065, 0, "skill1", 0.05);
        setTimeout(() => playTone(554.37, 0.1, "sine", 0.065, 0, "skill2", 0.05), 80);
    },
    bossSpawn: () => {
        playTone(130, 0.24, "triangle", 0.11, -35, "boss1", 0.1);
        setTimeout(() => playTone(98, 0.32, "triangle", 0.11, -20, "boss2", 0.1), 180);
    },
    sansLaser: () => playTone(720, 0.16, "triangle", 0.08, -380, "sansLaser", 0.1),
    sansVoice: () => playTone(162, 0.048, "square", 0.055, -14, "sansVoice", 0.055),
    hakariDomainJJS: () => {
        ensureAudio();
        if (!gameSettings.sfxEnabled || gameSettings.sfxVolume <= 0 || !audioCtx) return;
        if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

        const vol = gameSettings.sfxVolume;
        const playDirect = (freq, dur, type, gainVal, slide = 0, delay = 0) => {
            const t0 = audioCtx.currentTime + delay;
            const osc = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, t0);
            if (slide !== 0) {
                osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
            }
            g.gain.setValueAtTime(0.001, t0);
            g.gain.linearRampToValueAtTime(gainVal * vol, t0 + 0.015);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
            osc.connect(g);
            g.connect(audioCtx.destination);
            osc.start(t0);
            osc.stop(t0 + dur + 0.02);
        };

        // 1. Tiếng kết ấn tay & tích tụ chú lực
        playDirect(340, 0.18, "triangle", 0.32, 620, 0);

        // 2. Tiếng sập cửa tàu điện kim loại & rào chắn Lãnh Địa
        playDirect(110, 0.65, "sawtooth", 0.38, -60, 0.16);
        playDirect(195, 0.40, "square", 0.30, -110, 0.16);
        playDirect(760, 0.50, "sine", 0.28, 520, 0.18);

        // 3. Chuỗi chuông Pachinko (7-7-7) dồn dập
        const chimes = [1046.5, 1318.5, 1567.98, 2093.0, 1567.98, 2093.0];
        chimes.forEach((freq, idx) => {
            const d = 0.35 + idx * 0.095;
            playDirect(freq, 0.16, "triangle", 0.30, 0, d);
            playDirect(freq * 1.5, 0.11, "sine", 0.20, 0, d);
        });
        // 4. Tiếng khóa khung không gian trắng
        playDirect(980, 0.35, "sine", 0.28, -480, 0.95);
    },
    glassBreak: () => {
        ensureAudio();
        if (!gameSettings.sfxEnabled || gameSettings.sfxVolume <= 0 || !audioCtx) return;
        if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

        const vol = gameSettings.sfxVolume;
        const now = audioCtx.currentTime;
        const duration = 0.65;

        // 1. Tiếng va chạm & vỡ vụn tần số cao (white noise lọc highpass)
        const bufferSize = Math.floor(audioCtx.sampleRate * duration);
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.14));
        }

        const noise = audioCtx.createBufferSource();
        noise.buffer = noiseBuffer;
        const filter = audioCtx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.setValueAtTime(1800, now);

        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.55 * vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(masterCompressor || audioCtx.destination);
        noise.start(now);

        // 2. Tiếng các mảnh thủy tinh leng keng rơi xuống
        [2400, 3250, 4180, 5120, 6200].forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const shardGain = audioCtx.createGain();
            osc.type = "triangle";
            const t = now + idx * 0.045;
            osc.frequency.setValueAtTime(freq, t);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.65, t + 0.18);
            shardGain.gain.setValueAtTime(0.18 * vol, t);
            shardGain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
            osc.connect(shardGain);
            shardGain.connect(masterCompressor || audioCtx.destination);
            osc.start(t);
            osc.stop(t + 0.19);
        });
    },

    // Âm thanh chuyên biệt Long Thần Hủy Diệt - APOCALYPSE & Rồng Con

    dragonRoar: () => {
        playTone(92, 0.35, "sawtooth", 0.1, -38, "drgRoar1", 0.5);
        setTimeout(() => playTone(68, 0.45, "triangle", 0.11, -24, "drgRoar2", 0.5), 140);
    },
    dragonBreathStep: () => playTone(115, 0.12, "sine", 0.032, -25, "drgStep", 0.45),
    dragonWingFlap: () => playTone(165, 0.14, "triangle", 0.055, -85, "drgFlap", 0.28),
    dragonTakeoff: () => {
        playTone(150, 0.25, "triangle", 0.08, 120, "drgTakeoff1", 0.4);
        setTimeout(() => playTone(210, 0.28, "sine", 0.07, -90, "drgTakeoff2", 0.4), 120);
    },
    dragonFlyby: () => playTone(280, 0.32, "sine", 0.065, -190, "drgFlyby", 0.5),
    dragonLand: () => {
        playTone(85, 0.34, "sawtooth", 0.11, -48, "drgLand1", 0.4);
        setTimeout(() => playTone(58, 0.38, "triangle", 0.12, -22, "drgLand2", 0.4), 70);
    },
    dragonFlame: () => playTone(195, 0.22, "sawtooth", 0.075, -75, "drgFlame", 0.22),
    dragonTail: () => playTone(240, 0.18, "triangle", 0.085, -150, "drgTail", 0.25),
    dragonFireball: () => playTone(380, 0.14, "sawtooth", 0.065, -210, "drgFireball", 0.14),
    dragonLightning: () => {
        playTone(880, 0.09, "sawtooth", 0.07, -520, "drgLight1", 0.12);
        setTimeout(() => playTone(420, 0.16, "triangle", 0.075, -260, "drgLight2", 0.12), 50);
    },
    dragonWingWind: () => playTone(185, 0.28, "sine", 0.08, -110, "drgWind", 0.3),
    dragonClaw: () => playTone(540, 0.13, "sawtooth", 0.08, -360, "drgClaw", 0.2),
    dragonCataclysm: () => {
        playTone(76, 0.45, "sawtooth", 0.12, -36, "drgCata1", 0.5);
        setTimeout(() => playTone(110, 0.5, "triangle", 0.12, -62, "drgCata2", 0.5), 160);
    },
    dragonPortal: () => playTone(260, 0.3, "sine", 0.07, 180, "drgPortal", 0.35),
    babyDragonSpawn: () => playTone(340, 0.12, "triangle", 0.045, 90, "bdSpawn", 0.2),
    babyDragonFlame: () => playTone(250, 0.14, "sawtooth", 0.04, -90, "bdFlame", 0.22),
    babyDragonFireball: () => playTone(430, 0.1, "triangle", 0.042, -180, "bdBall", 0.22),
    babyDragonDeath: () => playTone(160, 0.22, "sawtooth", 0.065, -100, "bdDeath", 0.15),
    dragonDeath: () => {
        playTone(110, 0.5, "sawtooth", 0.12, -55, "drgDie1", 0.5);
        setTimeout(() => playTone(72, 0.65, "triangle", 0.13, -32, "drgDie2", 0.5), 240);
    }
};



/* =======================
   KHỞI TẠO CANVAS & TRẠNG THÁI CHUNG
======================= */
function resize() {
    if (document.body.classList.contains("force-landscape-css")) {
        canvas.width = window.innerHeight;
        canvas.height = window.innerWidth;
    } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
}

window.addEventListener("resize", resize);
resize();

const socket = typeof io !== "undefined" ? io() : null;
let isOnline = false;
let isRoomHost = false;
let currentRoom = null;
let onlineDifficulty = 1;
let offlineDifficulty = "normal";
const offlineDifficultySelect = document.getElementById("offlineDifficultySelect");
const remotePlayers = {};
let lastStateSentAt = 0;
let lastWorldSyncAt = 0;
let gameRunning = false;
let gamePaused = false;
let remoteTeamPaused = false;
let lastSentPauseState = false;
let lastTime = 0;
let elapsedTime = 0;
let score = 0;
let bestScore = Number(localStorage.getItem("survival_best")) || 0;
bestEl.textContent = bestScore;

let nextSkillScore = 80;
let skillInterval = 80;
let pendingSkillChoices = 0;
let skillRerollCharges = 0;
let devilPactBlocked = false;
let victoryAchieved = false;

let playerCoins = 0;
let nextSupportShopScore = 2000;
let pendingSupportShop = 0;
const ownedSupportCards = {};
const groundCoins = [];



const keys = {};
const mouse = { x: 0, y: 0, worldX: 0, worldY: 0, right: false };

const player = {
    x: 0,
    y: 0,
    radius: 16,
    baseSpeed: 220,
    speed: 220,
    hp: 10,
    maxHp: 10,
    invuln: 0,
    energy: 100,
    maxEnergy: 100,
    exhausted: false,
    angle: 0,
    alive: true,
    reviveProgress: 0,
    cageTimer: 0,
    cageX: 0,
    cageY: 0,
    cageRadius: 68
};

const bullets = [];
const enemyBullets = [];
const enemies = [];
const bosses = [];
const chests = [];
const minions = [];
const goldenRobots = [];
const bloodRobots = [];
const floatingTexts = [];
const extraDrones = [];
const clones = [];
const landmines = [];
const scarecrows = [];
const meteors = [];

const lightningFX = [];
const witchMarks = [];
const reaperSlashes = [];
const explosions = [];
const scorchMarks = [];
let explosionFlashTimer = 0;
const fortressTurrets = [];
const fortressLasers = [];
const lightningWalls = [];
const ninjaClones = [];
let ninjaCloneMode = null;
// Thực thể Boss 6: Long Thần Hủy Diệt - APOCALYPSE
const babyDragons = [];
const dragonPortals = [];
const dragonEffects = [];
const ancientMissiles = [];
const ancientBeams = [];
const ancientTrails = [];
const sageOrbs = [];
const sageMarks = [];

// Sprite vòng pháp thuật giáng xuống của Hiền Triết (12 cột x 10 hàng, mỗi ô 200x220, 106 khung)
// Đặt file magic-circle-cast.png cùng thư mục với index.html / script.js
const SAGE_CIRCLE = { img: null, ready: false, cw: 200, ch: 220, cols: 12, frames: 106, burstFrame: 46, ringCx: 100, ringCy: 191, ringW: 80 };
(function loadSageCircleSprite() {
    try {
        const im = new Image();
        im.onload = () => { SAGE_CIRCLE.ready = true; };
        im.onerror = () => { SAGE_CIRCLE.ready = false; };
        im.src = "magic-circle-cast.png";
        SAGE_CIRCLE.img = im;
    } catch (err) { SAGE_CIRCLE.ready = false; }
})();

function drawSageCircleSprite(orb, p) {
    if (!SAGE_CIRCLE.ready || !SAGE_CIRCLE.img) return false;
    const S = SAGE_CIRCLE;
    const f = Math.min(S.frames - 1, Math.floor(p * S.frames));
    const sx = (f % S.cols) * S.cw;
    const sy = Math.floor(f / S.cols) * S.ch;
    const scale = (orb.radius * 2.05) / S.ringW;
    const dw = S.cw * scale;
    const dh = S.ch * scale;
    const dx = orb.x - S.ringCx * scale;
    const dy = orb.y - S.ringCy * scale;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    // Quầng sáng tím dưới đất khi vòng đang hình thành
    const glowA = p < 0.43 ? 0.10 + 0.22 * (p / 0.43) : Math.max(0, 0.32 * (1 - (p - 0.43) / 0.5));
    if (glowA > 0.01) {
        const gr = orb.radius * 1.5;
        const gg = ctx.createRadialGradient(orb.x, orb.y, 4, orb.x, orb.y, gr);
        gg.addColorStop(0, `rgba(216, 180, 254, ${glowA})`);
        gg.addColorStop(1, "rgba(147, 51, 234, 0)");
        ctx.fillStyle = gg;
        ctx.beginPath();
        ctx.ellipse(orb.x, orb.y, gr, gr * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.drawImage(S.img, sx, sy, S.cw, S.ch, dx, dy, dw, dh);
    // Lớp phát sáng cộng thêm lúc cột sáng bùng nổ
    if (f >= S.burstFrame && f < 80) {
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.45;
        ctx.drawImage(S.img, sx, sy, S.cw, S.ch, dx, dy, dw, dh);
    }
    ctx.restore();
    return true;
}
let dragonDeathCutscene = null;
let gate30kCutscene = null;
let screenShakeTimer = 0;
let hitStopTimer = 0;
let lightningDrawClock = 0;
let screenShakeIntensity = 0;
// Thực thể Update 2.0
const shurikens = [];
const energyOrbs = [];
const soulAllies = [];
const spiderWebs = [];
const spiderEggs = [];
const equipGoldBots = [];
const equipExtraDrones = [];
let equipFreezeBot = null;
const enemyMeteors = [];
let freezeBot = null;
let drone = null;
let magnetDevices = [];
let laserSkillState = { charges: 3, regenTimer: 0, holdTimer: 0, holdingKey: false, beamTimer: 0, beamWidth: 14, beamDmg: 10, isMega: false };
let goldCollectorBot = null;
let sansBoss = null;
let sansArena = null;
let sansDeathCutscene = null;
const bossBar = {
    active: false,
    hp: 0,
    maxHp: 0,
    name: "BOSS"
};
/* =======================
   DANH SÁCH KỸ NĂNG (14 CŨ + 5 MỚI)
======================= */
const PASSIVE_SKILLS = [
    {
        id: "maxhp",
        name: "Tăng máu",
        type: "Nội tại",
        desc: [
            "1 sao: Tăng thêm +30 HP tối đa và hồi đầy máu.",
            "2 sao: Tăng thêm +10 HP tối đa và hồi 5 máu/giây.",
            "3 sao: Tăng thêm +50 HP tối đa và hồi 10 máu/giây."
        ]
    },


       {
        id: "lightning",
        name: "Sét",
        type: "Nội tại",
        desc: [
            "1 sao: Đánh 3 tia sét ngẫu nhiên vào 1 con quái mỗi 3s (20 sát thương).",
            "2 sao: Đánh 3 tia sét ngẫu nhiên vào 1 con quái mỗi 1s (20 sát thương).",
            "3 sao: Mỗi 10 quái bị sét đánh chết sẽ giáng 1 tia sét 50 sát thương vào kẻ địch nhiều máu nhất."
        ]
    },

    {
        id: "scoreboost",
        name: "Điểm số",
        type: "Nội tại",
        desc: [
            "1 sao: Nhận thêm 25% điểm.",
            "2 sao: Nhận thêm 50% điểm.",
            "3 sao: Nhận thêm 100% điểm."
        ]
    },
    {
        id: "chest",
        name: "Rương kho báu",
        type: "Nội tại",
        desc: [
            "1 sao: Rương rơi nhiều hơn (+điểm & 5% trang bị).",
            "2 sao: Rương rơi thường xuyên hơn (+điểm & 20% trang bị).",
            "3 sao: Rương rơi dày đặc (+điểm & 50% trang bị)."
        ]
    },
    {
        id: "guard",
        name: "Hộ vệ",
        type: "Nội tại",
        desc: [
            "1 sao: Triệu hồi 1 Robot vàng (10 máu) mỗi 3 giây.",
            "2 sao: Triệu hồi 2 Robot vàng mỗi 3s + Robot băng.",
            "3 sao: Triệu hồi 2 Robot vàng mỗi 3s + Robot băng + thêm 1 Mini Drone bay xung quanh bắn kẻ địch (bất tử)."
        ]
    },

    {
        id: "bounce",
        name: "Nảy",
        type: "Nội tại",
        desc: [
            "1 sao: Đạn nảy thêm 1 lần.",
            "2 sao: Đạn nảy thêm 2 lần.",
            "3 sao: Đạn nảy thêm 3 lần."
        ]
    },
    {
        id: "barrels",
        name: "Tăng nòng",
        type: "Nội tại",
        desc: [
            "1 sao: Thêm 1 nòng súng (tổng 2 nòng).",
            "2 sao: Tổng cộng 3 nòng, bắn 3 viên từ 3 nòng.",
            "3 sao: Tổng cộng 6 nòng bao quanh nhân vật."
        ]
    },
    {
        id: "vampire",
        name: "Ma cà rồng",
        type: "Nội tại",
        desc: [
            "1 sao: Mỗi 5 mạng hồi 2,5 HP (hồi chiêu 5 giây).",
            "2 sao: Mỗi 3 mạng hồi 2,5 HP (hồi chiêu 3 giây).",
            "3 sao: Mỗi 3 mạng hồi 2,5 HP (không hồi chiêu)."
        ]
    },
    {
        id: "streak",
        name: "Chuỗi",
        type: "Nội tại",
        desc: [
            "1 sao: Mỗi mạng trong Chuỗi hiện tại +0,5% sát thương.",
            "2 sao: Mỗi mạng trong Chuỗi hiện tại +1% sát thương.",
            "3 sao: Mỗi mạng trong Chuỗi hiện tại +1,5% sát thương."
        ]
    }

     ,
    {
        id: "devil_pact",
        name: "Giao kèo với quỷ",
        type: "Nội tại",
        maxLevel: 1,
        desc: [
            "1 sao: Tăng 50% máu (x1,5 máu), nhân đôi tốc chạy & năng lượng (không tăng hồi máu), nhưng số lượng quái tăng và máu quái cũng tăng gấp đôi (không tăng cho Boss)."
        ]
    },

    {
        id: "iron_body",
        name: "Mình đồng gia sắt",
        type: "Nội tại",
        desc: [
            "1 sao: Tăng 1 máu và 5% giáp.",
            "2 sao: Tăng 1 máu và 10% giáp.",
            "3 sao: Tăng 2 máu và 25% giáp."
        ]
    },
    {
        id: "observation_haki",
        name: "Haki quan sát",
        type: "Nội tại",
        desc: [
            "1 sao: Tăng 5% né.",
            "2 sao: Tăng 5% né, khi di chuyển / chạy nhanh tăng thêm 5% né (tối đa 10%).",
            "3 sao: Tăng 5% né, khi di chuyển tăng thêm 5% né, chạy nhanh tăng thêm 10% né (tối đa 20%)."
        ]
    },
    {
        id: "minidrone_skill",
        name: "Minidrone",
        type: "Nội tại",
        desc: [
            "1 sao: Triệu hồi 1 Mini Drone bay quanh bắn kẻ địch.",
            "2 sao: Triệu hồi 3 Mini Drone bay quanh bắn kẻ địch.",
            "3 sao: Triệu hồi 6 Mini Drone bay quanh bắn kẻ địch."
        ]
    },
    {
        id: "explosive_bullet",
        name: "Đạn nổ",
        type: "Nội tại",
        desc: [
            "1 sao: Bắn trúng quái sẽ nổ 1 vùng nhỏ (5 dame).",
            "2 sao: Bắn trúng quái sẽ nổ 1 vùng trung (5 dame).",
            "3 sao: Bắn trúng quái sẽ nổ 1 vùng to (10 dame)."
        ]
    },
    {
        id: "purify",
        name: "Thanh tẩy",
        type: "Nội tại",
        desc: [
            "1 sao: Tự động thanh tẩy hiệu ứng bất lợi trong 5s (hồi chiêu 20s).",
            "2 sao: Tự động thanh tẩy hiệu ứng bất lợi trong 10s (hồi chiêu 20s).",
            "3 sao: Bản thân không dính hiệu ứng bất lợi nữa."
        ]
    },
    {
        id: "shuriken",
        name: "Phi tiêu",
        type: "Nội tại",
        desc: [
            "1 sao: Bắn ra 3 phi tiêu tam giác xuyên quái mỗi 3s (50 dame).",
            "2 sao: Bắn ra 5 phi tiêu tam giác xuyên quái mỗi 3s (50 dame).",
            "3 sao: Bắn ra 6 phi tiêu tam giác xuyên quái mỗi 1,5s (50 dame)."
        ]
    },
    {
        id: "homing_ammo",
        name: "Đạn tự ngắm",
        type: "Nội tại",
        desc: [
            "1 sao: Đạn tự bay đến địch gần nhất (ưu tiên boss), vẫn biến mất khi chạm quái khác.",
            "2 sao: Như 1 sao nhưng đạn x1,5 dame.",
            "3 sao: Như 1 sao nhưng đạn x2 dame."
        ]
    },
    {
        id: "gold_collector_bot",
        name: "Robot gom vàng",
        type: "Nội tại",
        desc: [
            "1 sao: Triệu hồi robot đi gom vàng, túi đồ 250 vàng, tốc độ bình thường.",
            "2 sao: Túi đồ robot 1000 vàng, chạm vào robot để lấy tiền.",
            "3 sao: Túi đồ robot 2500 vàng và tốc độ nhanh."
        ]
    },
    {
        id: "backpack",
        name: "Balo",
        type: "Nội tại",
        desc: [
            "1 sao: Tăng thêm 1 ô trang bị (tối đa 5 trang bị túi đồ).",
            "2 sao: Tăng thêm 2 ô trang bị (tối đa 5 trang bị túi đồ).",
            "3 sao: Tăng thêm 3 ô trang bị (tối đa 5 trang bị túi đồ)."
        ]
    }
];

const ACTIVE_SKILLS = [
    {
        id: "click",
        name: "Click to win",
        type: "Chủ động",
        maxLevel: 1,
        desc: [
            "1 sao: Không cần kích hoạt — nhấn chuột trái để bắn 1 viên đạn (hồi chiêu 0,05 giây)."
        ]
    },

    {
        id: "gatling",
        name: "Gatling",
        type: "Chủ động",
        desc: [
            "1 sao: Bắn liên thanh thẳng trong 2 giây (hồi 10 giây).",
            "2 sao: Bắn hình quạt tròn trước mặt gấp 2 lượng đạn trong 4 giây (hồi 10s).",
            "3 sao: Bắn tỏa hình tròn gấp 2 lần 2 sao trong 6 giây (hồi 17 giây)."
        ]
    },
    {
        id: "dash",
        name: "Dash",
        type: "Chủ động",
        desc: [
            "1 sao: Nhấn Q lướt nhanh theo hướng di chuyển (hồi 4s).",
            "2 sao: Tích trữ tối đa 2 lần Dash (hồi 3s).",
            "3 sao: Tích trữ tối đa 3 lần Dash, lướt xa hơn (hồi 2s)."
        ]
    },
    {
        id: "god",
        name: "Bất tử",
        type: "Chủ động",
        desc: [
            "1 sao: Bất tử 5 giây (hồi 20 giây).",
            "2 sao: Bất tử 7 giây (hồi 20 giây).",
            "3 sao: Bất tử 10 giây (hồi 20 giây)."
        ]
    },
    {
        id: "robot",
        name: "Robot",
        type: "Chủ động",
        desc: [
            "1 sao: Triệu hồi ngay 3 Robot vàng (10 máu, hồi chiêu 10s).",
            "2 sao: Triệu hồi ngay 4 Robot vàng (10 máu, hồi chiêu 10s).",
            "3 sao: Triệu hồi 5 Robot vàng + tăng x3 tốc độ bắn toàn bộ robot vàng & drone trong 10s (hồi 15s)."
        ]
    },
    {
        id: "timestop",
        name: "Dừng thời gian",
        type: "Chủ động",
        desc: [
            "1 sao: Ngưng đọng mọi quái và đạn 3 giây (hồi 18 giây).",
            "2 sao: Ngưng đọng 6 giây (hồi 20 giây).",
            "3 sao: Ngưng đọng 10 giây (hồi 25 giây)."
        ]
    },
    {
        id: "shield",
        name: "Khiên",
        type: "Chủ động",
        desc: [
            "1 sao: Khiên nhỏ trước mặt chặn 50 sát thương, đẩy lùi quái (5s, hồi 15s).",
            "2 sao: 3 khiên nhỏ bay xoay quanh nhân vật đẩy lùi & chặn đạn (5s, hồi 15s).",
            "3 sao: Khiên tròn toàn thân chặn 300 sát thương (10s, hồi 35s)."
        ]

    },
    {
        id: "energy_drink",
        name: "Nước tăng lực",
        type: "Chủ động",
        desc: [
            "1 sao: Gấp đôi HP, sát thương & tốc độ trong 5 giây (hồi 15s).",
            "2 sao: Gấp đôi HP, sát thương & tốc độ trong 10 giây (hồi 15s).",
            "3 sao: Gấp 3 HP, sát thương & tốc độ trong 15 giây (hồi 20s)."
        ]
    }
        ,
    {
        id: "meteor",
        name: "Thiên thạch",
        type: "Chủ động",
        desc: [
            "1 sao: Tích tối đa 3 lần (hồi 10s/lần). Giáng thiên thạch gây 50 sát thương (bán kính 100px).",
            "2 sao: Tích tối đa 3 lần (hồi 10s/lần). Giáng thiên thạch gây 50 sát thương (bán kính 250px).",
            "3 sao: Tích tối đa 3 lần (hồi 10s/lần). Giáng thiên thạch gây 50 sát thương (bán kính 500px)."
        ]
    },
    {
        id: "clone",
        name: "Phân thân",
        type: "Chủ động",
        desc: [
            "1 sao: Tạo 1 phân thân máu bằng một nửa người chơi, tự chiến đấu & dùng kỹ năng (hồi 60s, tối đa 5).",
            "2 sao: Tạo 2 phân thân máu bằng một nửa người chơi, tự chiến đấu & dùng kỹ năng (hồi 60s, tối đa 5).",
            "3 sao: Tạo 3 phân thân máu bằng một nửa người chơi, tự chiến đấu & dùng kỹ năng (hồi 60s, tối đa 5)."
        ]
    },
    {
        id: "landmine",
        name: "Đặt bom",
        type: "Chủ động",
        desc: [
            "1 sao: Đặt bom dưới chân (tồn tại 10s), quái dẫm vào nổ bán kính 50px (hồi 8s).",
            "2 sao: Đặt bom dưới chân (tồn tại 12s), quái dẫm vào nổ bán kính 100px (hồi 8s).",
            "3 sao: Đặt bom dưới chân (tồn tại 10s), quái dẫm vào nổ bán kính 200px (hồi 8s)."
        ]
    },
    {
        id: "scarecrow",
        name: "Bù nhìn",
        type: "Chủ động",
        desc: [
            "1 sao: Triệu hồi Bù nhìn 100 máu thu hút mọi quái tấn công (hồi 20s).",
            "2 sao: Triệu hồi Bù nhìn 500 máu thu hút mọi quái tấn công (hồi 20s).",
            "3 sao: Triệu hồi Bù nhìn 1000 máu thu hút mọi quái tấn công (hồi 20s)."
        ]
    },
    {
        id: "berserk",
        name: "Cuồng bạo",
        type: "Chủ động",
        desc: [
            "1 sao: Tăng gấp 3 dame trong 3s (hồi chiêu 15s).",
            "2 sao: Tăng gấp 3 dame trong 5s (hồi chiêu 15s).",
            "3 sao: Tăng gấp 3 dame trong 7s (hồi chiêu 15s)."
        ]
    },
    {
        id: "energy_shield_orbs",
        name: "Năng lượng bảo vệ",
        type: "Chủ động",
        desc: [
            "1 sao: Tạo 6 cục năng lượng bay quanh 5s (20 dame/cục). Chạm hết cả 6 cục sẽ tỏa trường lực làm choáng toàn map 1s (hồi 15s).",
            "2 sao: Tạo 6 cục năng lượng bay quanh 5s (30 dame/cục). Chạm hết cả 6 cục sẽ tỏa trường lực làm choáng toàn map 2s (hồi 15s).",
            "3 sao: Tạo 10 cục năng lượng bay quanh 5s (50 dame/cục). Chạm hết cả 10 cục sẽ tỏa trường lực làm choáng toàn map 4s (hồi 15s)."
        ]
    },
    {
        id: "hollow_purple",
        name: "Hư Thức Tử",
        type: "Chủ động",
        maxLevel: 3,
        gojoOnly: true,
        desc: ["1 sao: Quả nhỏ, 500 sát thương (hồi 60s).", "2 sao: Quả thường, 1000 sát thương (hồi 60s).", "3 sao: Quả khổng lồ 5000 sát thương (hồi 40s), đẩy lùi quái và đạn 5s."]
    },
    {
        id: "baby_cry",
        name: "Khóc Nhè",
        type: "Chủ động",
        maxLevel: 1,
        characterOnly: "baby",
        desc: [
            "Độc quyền Baby: Đóng băng toàn bộ quái trên màn hình trong 3 giây và tự hồi 15 HP! (Hồi chiêu: 25s)"
        ]
    },
    {
        id: "hakari_domain",
        name: "Tọa Sát Bát Đồ",
        type: "Chủ động",
        maxLevel: 1,
        characterOnly: "hakari",
        desc: [
            "Độc quyền Kinji Hakari (+1 ô chủ động): Mở Lãnh Địa 90s! Mỗi 3 lần dùng chiêu quay Pachinko (tỉ lệ 10% / 30% / 80%). Trúng Jackpot: bất tử hồi 100 HP/s, +200% máu, +300% tốc bắn, +100% dame, vô hạn NL & giảm 50% hồi chiêu trong 40s (lần 1-2) hoặc 20s (lần 3)! (Hồi chiêu: 120s)"
        ]
    },
    {
        id: "ln_phu",
        name: "Trấn Hồn Phù",
        type: "Chủ động",
        maxLevel: 3,
        characterOnly: "luongnghi",
        desc: ["1 sao: Phóng bùa đuổi địch, +10 Âm.", "2 sao: +15 Âm; đủ 100 dựng vòng bùa, giáp +50% (tối đa 100%), 3 mạng hồi 10 máu.", "3 sao: Lá bùa lớn hơn hẳn."]
    },
    {
        id: "ln_bo",
        name: "Hạo Dương Bộ",
        type: "Chủ động",
        maxLevel: 3,
        characterOnly: "luongnghi",
        desc: ["1 sao: Lướt và nổ tại điểm đến, +10 Dương.", "2 sao: +15 Dương, nổ rộng hơn, kích nổ dây chuyền quái dính bùa.", "3 sao: Đủ 100 nổ 10 lần, gắn bùa Dương; hồi 3s."]
    },
    {
        id: "magnet_field",
        name: "Nam châm",
        type: "Chủ động",
        desc: [
            "1 sao: Đặt cục nam châm tại vị trí chuột, hút quái trong 330px trong 4s (hồi chiêu 13s).",
            "2 sao: Đặt cục nam châm tại vị trí chuột, hút quái trong 400px trong 4s (hồi chiêu 10s).",
            "3 sao: Hút quái trong 500px trong 5s, hết giờ nổ vùng 150px gây 30 dame (hồi chiêu 10s)."
        ]
    },
    {
        id: "charge_laser",
        name: "Lazer",
        type: "Chủ động",
        desc: [
            "1 sao: Tích tối đa 3 lần (5s/lần). Bắn lazer gây 10 dame xuyên tất cả quái.",
            "2 sao: Tia lazer to hơn, gây 30 dame xuyên tất cả quái.",
            "3 sao: Bắn lazer 50 dame. Đủ 3 tích ấn giữ 3s bắn đại lazer xoay theo người chơi trong 3s."
        ]
    }
];




/* =======================
   DANH SÁCH 18 TRANG BỊ (COMMON -> MYTHICAL)
======================= */
const EQUIPMENT_DB = [
    {
        id: "common_shield",
        name: "Khiên Gỗ",
        rarity: "common",
        rarityLabel: "COMMON",
        price: 1,
        icon: "🛡️",
        desc: "+10 HP khiên, khi hết HP khiên thì vỡ."
    },
    {
        id: "common_gun",
        name: "Súng Phụ",
        rarity: "common",
        rarityLabel: "COMMON",
        price: 1,
        icon: "🔫",
        desc: "Tự bắn 1 viên đạn mỗi giây."
    },
    {
        id: "common_boots",
        name: "Giày Nhanh",
        rarity: "common",
        rarityLabel: "COMMON",
        price: 1,
        icon: "👟",
        desc: "Tăng tốc độ di chuyển +1,5 (tương đương +45 px/s)."
    },
    {
        id: "common_lightning",
        name: "Tia Sét Nhỏ",
        rarity: "common",
        rarityLabel: "COMMON",
        price: 1,
        icon: "⚡",
        desc: "Đánh ngẫu nhiên một kẻ địch mỗi 3 giây."
    },
    {
        id: "common_medkit",
        name: "Hộp Cứu Thương",
        rarity: "common",
        rarityLabel: "COMMON",
        price: 1,
        icon: "➕",
        desc: "Hồi đầy HP ngay khi trang bị, chỉ dùng một lần."
    },
    {
        id: "common_poison",
        name: "Đạn Độc",
        rarity: "common",
        rarityLabel: "COMMON",
        price: 1,
        icon: "☠️",
        desc: "Đạn gây độc trong 4 giây, mỗi giây gây 2,5 sát thương. Không cộng dồn độc."
    },
    {
        id: "uncommon_easy",
        name: "Easy Game",
        rarity: "uncommon",
        rarityLabel: "UNCOMMON",
        price: 2,
        icon: "🍀",
        desc: "Giảm số lượng quái xuất hiện đi 25%."
    },
    {
        id: "uncommon_xmas",
        name: "Quà Noel",
        rarity: "uncommon",
        rarityLabel: "UNCOMMON",
        price: 2,
        icon: "🎁",
        desc: "Dùng 1 lần: nhận ngay 1 lượt chọn thẻ kỹ năng như khi đạt mốc 40 điểm."
    },
    {
        id: "uncommon_dmg",
        name: "Tăng Dame",
        rarity: "uncommon",
        rarityLabel: "UNCOMMON",
        price: 2,
        icon: "⚔️",
        desc: "+10 sát thương cho toàn bộ sát thương do người chơi gây ra."
    },
    {
        id: "uncommon_death",
        name: "Cái Chết",
        rarity: "uncommon",
        rarityLabel: "UNCOMMON",
        price: 2,
        icon: "💀",
        desc: "Gây 50 sát thương lên một quái ngẫu nhiên mỗi 2 giây."
    },
    {
        id: "rare_icecastle",
        name: "Lâu Đài Băng",
        rarity: "rare",
        rarityLabel: "RARE",
        price: 5,
        icon: "❄️",
        desc: "Tất cả quái trong phạm vi vùng camera quanh người chơi giảm 25% tốc độ."
    },
    {
        id: "rare_bloodbot",
        name: "Robot Máu",
        rarity: "rare",
        rarityLabel: "RARE",
        price: 5,
        icon: "🤖",
        desc: "Robot 100 HP. Mỗi 3 giây bắn đạn hồi 10 HP cho người chơi nếu ở trong phạm vi. Khi bị phá hủy, robot và trang bị sẽ biến mất."
    },

    {
        id: "leg_copy",
        name: "Copy",
        rarity: "legendary",
        rarityLabel: "LEGENDARY",
        price: 20,
        icon: "🪞",
        usable: true,
        desc: "Sử dụng: Chọn 1 thẻ trang bị khác đang có trong túi đồ để biến thẻ Copy này thành bản sao của thẻ đó."
    },


    {
        id: "leg_buddha",
        name: "Phật Tổ Trường Sinh",
        rarity: "legendary",
        rarityLabel: "LEGENDARY",
        price: 20,
        icon: "🪷",
        desc: "Khi nhận sát thương chí mạng, bất tử 5 giây và từ từ hồi đầy máu (dùng 1 lần)."
    },
    {
        id: "leg_bag",
        name: "Túi Đồ",
        rarity: "legendary",
        rarityLabel: "LEGENDARY",
        price: 20,
        icon: "🎒",
        desc: "Mở thêm ô kỹ năng nội tại số 6 và chủ động số 7 (tháo ra sẽ mất 2 ô này)."
    },
    {
        id: "myth_zeus",
        name: "Áo Giáp Thần Zeus",
        rarity: "mythical",
        rarityLabel: "MYTHICAL",
        price: 50,
        icon: "👑",
        desc: "5 tia sét đánh mỗi 3 giây, +100 HP, hồi sinh đầy máu khi chết (sau đó áo giáp bị mất)."
    },
    {
        id: "myth_bounce",
        name: "Đạn Nảy Vô Hạn",
        rarity: "mythical",
        rarityLabel: "MYTHICAL",
        price: 50,
        icon: "♾️",
        desc: "Đạn trúng quái sẽ đổi hướng nảy sang quái khác liên tục trong phạm vi giới hạn."
    },
    {
        id: "uncommon_minidrone",
        name: "Minidrone",
        rarity: "uncommon",
        rarityLabel: "UNCOMMON",
        price: 2,
        icon: "🛸",
        desc: "Triệu hồi 1 minidrone bay quanh tự động bắn kẻ địch."
    },
    {
        id: "common_icebot",
        name: "Robot băng",
        rarity: "common",
        rarityLabel: "COMMON",
        price: 1,
        icon: "🧊",
        desc: "Triệu hồi 1 robot băng làm chậm 50% quái xung quanh."
    },
    {
        id: "common_whiteflag",
        name: "Cờ trắng",
        rarity: "common",
        rarityLabel: "COMMON",
        price: 1,
        icon: "🏳️",
        desc: "Giảm 10% số lượng quái xuất hiện."
    },
    {
        id: "rare_scoreplus",
        name: "Tăng điểm",
        rarity: "rare",
        rarityLabel: "RARE",
        price: 5,
        icon: "💎",
        desc: "Tăng 50% điểm nhận được."
    },
    {
        id: "leg_thorns",
        name: "Giáp gai",
        rarity: "legendary",
        rarityLabel: "LEGENDARY",
        price: 20,
        icon: "🦔",
        desc: "Phản 50% sát thương cho quái tấn công (không phản sát thương từ pháo)."
    },
    {
        id: "myth_soul_reaper",
        name: "Thu phục linh hồn",
        rarity: "mythical",
        rarityLabel: "MYTHICAL",
        price: 50,
        icon: "👻",
        desc: "Khi hạ gục quái hoặc boss có 10% tỉ lệ triệu hồi lại linh hồn hắc ám (50% HP & dame gốc) đi theo bảo vệ."
    },
    {
        id: "common_robot3",
        name: "Robot",
        rarity: "common",
        rarityLabel: "COMMON",
        price: 1,
        icon: "🤖",
        desc: "Triệu hồi 3 robot vàng chiến đấu cùng bạn."
    }
];


function getEquipDef(id) {
    if (id === "myth_shard") return SHARD;
    return EQUIPMENT_DB.find((item) => item.id === id) || null;
}
/* =======================
   TRẠNG THÁI KỸ NĂNG & LOGIC TRANG BỊ
======================= */
const skillLevels = {};
const activeStates = {};
const activeEffects = {
    gatling: 0,
    gatlingLevel: 0,
    clickToWin: 0,
    clickToWinLevel: 0,
    robotOverdrive: 0,
    god: 0,
    timestop: 0,
    shield: 0,
    shieldHp: 0,
    shieldType: 0,
    shieldAngle: 0,
    juice: 0,
    juiceMult: 1,
    juiceBonusHp: 0,
    buddhaTimer: 0,
    buddhaHealRate: 0,
    curseSealTimer: 0,
    curseSavedSkills: null,
    curseSavedActiveSkills: null,
    curseSpawnTimer: 0,
    berserkTimer: 0,
    purifyActiveTimer: 0,
    purifyCooldown: 0,
    orbGroupId: 0,
    orbHitsNeeded: 0,
    orbHitsDone: 0,
    orbStunDuration: 0
};



const dashState = {
    charges: 0,
    maxCharges: 0,
    recharge: 0,
    cooldown: 4,
    active: 0,
    dirX: 1,
    dirY: 0
};

const meteorState = {
    charges: 0,
    maxCharges: 3,
    recharge: 0,
    cooldown: 10
};


const combatState = {
    streakCount: 0,
    streakTimer: 0,
    killComboCount: 0,
    killComboTimer: 0,
    killComboMaxTime: 2.0,
    vampireKills: 0,
    vampireCooldown: 0,
    clickCooldown: 0,
    maxHpRegenTimer: 0,
    guardSpawnTimer: 0,
    freezeBotRespawnTimer: 0,
    lightningTimer: 0,
    lightningKills: 0,
    equipGunTimer: 0,
    equipLightningTimer: 0,
    equipDeathTimer: 0,
    zeusLightningTimer: 0,
    autoChestTimer: 0,
    equipShieldHp: 0,
    zeusBonusApplied: 0,
    shurikenTimer: 0
};



const CHARACTERS_DB = [
    {
        id: "normal",
        name: "Nhân vật thường",
        color: "#38bdf8",
        desc: "Chiến binh cân bằng tiêu chuẩn, không có hiệu ứng đặc biệt."
    },
    {
        id: "miner",
        name: "Kẻ đào mỏ",
        color: "#facc15",
        desc: "Tăng gấp đôi (x2) tỉ lệ xuất hiện rương kho báu và gấp đôi (x2) số xu rơi ra từ quái."
    },
    {
        id: "baby",
        name: "Baby",
        color: "#ffb5a7",
        desc: "Giảm 30% sát thương, giảm 10% máu, giảm 10% tốc chạy. Giảm 25% số lượng quái xuất hiện và tăng 85% may mắn."
    },

    {
        id: "engineer",
        name: "Kỹ sư cơ khí",
        color: "#ff9f1c",
        desc: "Khởi đầu Hộ vệ (3★) & Robot (3★). Robot và Linh hồn kích hoạt được đạn nảy, nổ, độc... Sát thương tăng theo Điểm kĩ thuật và x2 tỉ lệ ra thẻ Điểm kĩ thuật."
    },


    {
        id: "bigbag",

        name: "Túi bự",
        color: "#f97316",
        desc: "Tăng thêm +1 ô kỹ năng bị động, +1 ô kỹ năng chủ động, +1 ô túi đồ và +1 ô trang bị."
    },
    {
        id: "genius",
        name: "Thiên tài",
        color: "#a855f7",
        desc: "Khởi đầu với chỉ số gấp đôi người thường (x2 Sát thương, x2 Tốc chạy, x2 Máu, x2 Năng lượng)."
    },
    {
        id: "negotiator",
        name: "Người đàm phán",
        color: "#10b981",
        desc: "Khéo léo thương lượng giúp giảm 30% số lượng quái vật xuất hiện trên bản đồ."
    },
    {
        id: "ninja",
        name: "Ninja",
        color: "#6366f1",
        desc: "Tăng gấp đôi (x2) tốc chạy, nhân đôi số phi tiêu của kỹ năng Phi tiêu và mỗi 10s tự triệu hồi 1 bản sao."
    },
    {
        id: "madman",
        name: "Kẻ điên",
        color: "#ef4444",
        desc: "100 HP đầu game (miễn mất máu 60s đầu, sau đó mất 5 HP/s). Mỗi 1% máu mất tăng +1% sát thương. Có sẵn Ma cà rồng 3★."
    },
    {
        id: "hakari",
        name: "Kinji Hakari",
        color: "#d946ef",
        desc: "Chú lực thô ráp (+15% sát thương, đẩy lùi quái). Đánh trúng quái tích may mắn. Chiêu: Tọa Sát Bát Đồ quay Jackpot bất tử & vô hạn NL trong 15s (kèm nhạc)!"
    },
    {
        id: "gojo",
        name: "Gojo",
        color: "#c084fc",
        desc: "Sở hữu 25% né tránh, Vô Lượng Không Xứ (3★) và tuyệt kỹ độc quyền Hư Thức Tử (+1 ô bị động)."
    },
    {
        id: "luongnghi",
        name: "Âm Dương Gia",
        color: "#2dd4bf",
        desc: "Chỉ đánh xa bằng bùa Âm/Dương. Có sẵn 2 chiêu: Trấn Hồn Phù (tích Âm) và Hạo Dương Bộ (tích Dương). Trên 50 được cường hóa, đủ 100 tung tuyệt kỹ (Q và E, không học được Dash)."
    }
];

/* ===== VÔ LƯỢNG / ĐẨY LÙI ===== */
const voidState = { frenzyNext: false, frenzy: 0, mult: 1, tick: 0, repel: 0 };

function voidUpdate(dt) {
    if (voidState.frenzyNext && activeEffects.timestop <= 0) {
        voidState.frenzyNext = false;
        voidState.frenzy = activeEffects.god = 15;
        voidState.mult = 1;
    }
    if (voidState.frenzy > 0) {
        voidState.frenzy -= dt;
        player.x += Math.cos(player.angle) * 900 * dt;
        player.y += Math.sin(player.angle) * 900 * dt;
        voidState.tick += dt;
        if (voidState.tick >= 0.1) {
            voidState.tick = 0;
            damageEnemiesInRadius(player.x, player.y, 55, 10 * voidState.mult);
        }
        if (voidState.frenzy <= 0 && activeStates.timestop) activeStates.timestop.cooldown += 5;
    }
    if (voidState.repel > 0) {
        voidState.repel -= dt;
        for (const e of enemies) {
            const d = Math.hypot(e.x - player.x, e.y - player.y);
            if (d > 0 && d < 190) {
                e.x = player.x + (e.x - player.x) * 190 / d;
                e.y = player.y + (e.y - player.y) * 190 / d;
            }
        }
        for (let i = enemyBullets.length - 1; i >= 0; i--) {
            if (Math.hypot(enemyBullets[i].x - player.x, enemyBullets[i].y - player.y) < 190) enemyBullets.splice(i, 1);
        }
    }
}

// Hiệu ứng ngưng đọng: trời sao và vòng sóng (thiết kế riêng)
function drawVoidFx() {
    if (activeEffects.timestop <= 0) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const w = canvas.width, h = canvas.height, t = performance.now() / 1000;
    ctx.fillStyle = "rgba(10, 8, 45, 0.55)";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
        ctx.fillStyle = i % 5 ? "#c7d2fe" : "#67e8f9";
        ctx.fillRect((i * 157.3 + t * (8 + i % 7)) % w, (i * 89.7) % h, 2 + (i % 3 === 0), 2);
    }
    ctx.strokeStyle = "rgba(165, 243, 252, 0.35)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, ((t * 0.25 + i / 4) % 1) * Math.max(w, h) * 0.6, 0, Math.PI * 2);
        ctx.stroke();
    }
    ctx.restore();
}

/* ===== ÂM DƯƠNG GIA ===== */
const LN = {
    // Chỉnh cân bằng ở đây (1 = 10 sát thương gốc)
    basicDmg: 1, phuDmg: 1.2, orbDmg: 4, stormDmg: 0.6, whirlDmg: 3,
    phuCd: 6, boCd: 5, dashTime: 0.36
};
const ln = { am: 50, duong: 50, buffT: 0, speedT: 0, empowered: 0, stormT: 0, tick: 0, dashT: 0, stuck: [], trail: [], orbs: [], rings: [], flip: false, armorT: 0, kills: 0 };
const isLN = () => getActiveCharacterId() === "luongnghi";

function lnReset() {
    Object.assign(ln, { am: 50, duong: 50, buffT: 0, speedT: 0, empowered: 0, stormT: 0, tick: 0, flip: false });
    ln.dashT = 0;
    ln.armorT = 0;
    voidState.frenzy = voidState.repel = 0;
    voidState.frenzyNext = false;
    ln.stuck.length = 0;
    ln.trail.length = 0;
    ln.orbs.length = 0;
    ln.rings.length = 0;
}

function lnTalisman(ang, dmg, kind, seek) {
    const b = {
        x: player.x + Math.cos(ang) * (player.radius + 8),
        y: player.y + Math.sin(ang) * (player.radius + 8),
        vx: Math.cos(ang) * 560, vy: Math.sin(ang) * 560,
        radius: getEffectiveSkillLevel("ln_phu") >= 3 ? 14 : 7, damage: dmg, bouncesLeft: 0, infiniteBounce: false,
        poison: hasEffectiveEquip("common_poison"), life: 1.8, hitIds: new Set(),
        isRemote: false, isCrit: false, talisman: kind, seek, freeze: seek
    };
    bullets.push(b);
    if (isOnline && socket) {
        socket.emit("playerShoot", { bullets: [{ x: b.x, y: b.y, vx: b.vx, vy: b.vy, color: kind === "am" ? "#a78bfa" : "#fbbf24" }] });
    }
}

// Bùa dính trên mục tiêu, đốt mỗi giây trong 4 giây
function lnStick(ref, dmg) {
    ref.lnMark = true;
    if (ln.stuck.length < 24) ln.stuck.push({ ref, dmg: dmg * 0.25, t: 4, tick: 0 });
}

function lnHit(ref, dmg) {
    if (!ref || ref.dead || ref.hp <= 0) return;
    if (bosses.includes(ref)) applyDamageToBoss(ref, dmg);
    else if (enemies.includes(ref)) applyDamageToEnemy(ref, dmg);
}

function lnCastPhu() {
    const dmg = computePlayerDamage(LN.phuDmg);
    if (ln.am >= 100) {
        // Thu hồi mọi lá bùa đang dính rồi dựng bão bùa
        for (const k of ln.stuck) {
            lnHit(k.ref, dmg);
            if (k.ref) ln.trail.push({ x: k.ref.x, y: k.ref.y, t: 0, fly: true });
        }
        ln.stuck.length = 0;
        const up = getEffectiveSkillLevel("ln_phu") >= 2;
        ln.stormT = up ? 6 : 2;
        if (up) ln.armorT = 6;
        ln.am = 50;
        showToast("☯ CỰC ÂM: BÃO BÙA!", "#a78bfa");
    } else {
        const count = ln.am > 50 ? 8 : 5;
        for (let i = 0; i < count; i++) lnTalisman(player.angle + (i - (count - 1) / 2) * 0.16, dmg, "am", true);
        ln.am = Math.min(100, ln.am + (getEffectiveSkillLevel("ln_phu") >= 2 ? 15 : 10));
    }
    ln.buffT = 3;
    ln.speedT = 2;
}

function lnDetonate(first) {
    if (!first.lnMark) return;
    const queue = [first];
    const done = new Set(queue);
    const all = enemies.concat(bosses);
    for (let i = 0; i < queue.length; i++) {
        const e = queue[i];
        e.lnMark = false;
        ln.rings.push({ x: e.x, y: e.y, r: 100, t: 0, color: "#fbbf24" });
        lnHit(e, computePlayerDamage(2));
        for (const o of all) {
            if (o === e || o.dead || Math.hypot(o.x - e.x, o.y - e.y) > 100) continue;
            lnHit(o, computePlayerDamage(2));
            if (done.has(o)) continue;
            if (o.lnMark) {
                done.add(o);
                queue.push(o);
            } else o.lnMark = true;
        }
    }
}

function lnBurst(x, y, delay) {
    ln.orbs.push({ x, y, t: delay, dmg: computePlayerDamage(LN.orbDmg) });
}

// Lướt theo hướng ngắm, bung trận Dương tại điểm đến
function lnCastBo() {
    dashState.dirX = Math.cos(player.angle);
    dashState.dirY = Math.sin(player.angle);
    dashState.active = LN.dashTime;
    ln.dashT = LN.dashTime;
    player.invuln = Math.max(player.invuln || 0, LN.dashTime + 0.5);
    sfx.dash();
    if (ln.duong >= 100) {
        ln.ult = true;
        ln.duong = 50;
        showToast("☯ CỰC DƯƠNG: LIÊN HOÀN TRẬN!", "#fbbf24");
    } else {
        ln.ult = false;
        ln.duong = Math.min(100, ln.duong + (getEffectiveSkillLevel("ln_bo") >= 2 ? 15 : 10));
        if (ln.duong > 50) ln.empowered = 1;
    }
    ln.speedT = 2;
}

// Đòn thường: ném bùa thay cho đạn
function lnBasicAttack(angles, isAutoGun) {
    ln.flip = !ln.flip;
    const dmg = computePlayerDamage(LN.basicDmg);
    const kind = ln.flip ? "am" : "duong";
    angles.forEach((a) => lnTalisman(a, dmg, kind, false));
    if (!isAutoGun) {
        if (ln.empowered > 0) {
            ln.empowered = 0;
            for (const off of [-0.36, -0.18, 0.18, 0.36]) lnTalisman(angles[0] + off, dmg * 1.5, "duong", true);
        }
        if (ln.buffT > 0 && ln.am > 50) lnTalisman(angles[0] + 0.1, dmg, "am", true);
        sfx.shoot();
    }
}

function lnUpdate(dt) {
    if (!isLN() || !player.alive) return;
    ln.buffT = Math.max(0, ln.buffT - dt);
    ln.speedT = Math.max(0, ln.speedT - dt);

    ln.armorT = Math.max(0, ln.armorT - dt);
    if (ln.dashT > 0) {
        ln.dashT -= dt;
        if (getEffectiveSkillLevel("ln_bo") >= 2) {
            enemies.concat(bosses).filter((e) => e.lnMark && Math.hypot(e.x - player.x, e.y - player.y) < (e.radius || 14) + 30).forEach(lnDetonate);
        }
        ln.trail.push({ x: player.x, y: player.y, t: 0 });
        if (ln.dashT <= 0) {
            lnBurst(player.x, player.y, 0);
            if (ln.ult) {
                for (let i = 0, n = getEffectiveSkillLevel("ln_bo") >= 3 ? 9 : 6; i < n; i++) {
                    const a = i * Math.PI * 2 / n;
                    lnBurst(player.x + Math.cos(a) * 140, player.y + Math.sin(a) * 140, 0.12 * (i + 1));
                }
            }
        }
    }
    for (let i = ln.orbs.length - 1; i >= 0; i--) {
        const o = ln.orbs[i];
        o.t -= dt;
        if (o.t <= 0) {
            const bo = getEffectiveSkillLevel("ln_bo");
            const rad = bo >= 2 ? 190 : 130;
            if (bo >= 2) {
                const near = enemies.concat(bosses).filter((e) => !e.dead && Math.hypot(e.x - o.x, e.y - o.y) <= rad);
                for (const e of near) {
                    if (bo >= 3 && ln.ult) e.lnSun = true;
                    if (e.lnMark) lnDetonate(e); else e.lnMark = true;
                }
            }
            damageEnemiesInRadius(o.x, o.y, rad, o.dmg);
            ln.rings.push({ x: o.x, y: o.y, r: rad, t: 0, color: "#fbbf24" });
            ln.orbs.splice(i, 1);
        }
    }
    for (let i = ln.stuck.length - 1; i >= 0; i--) {
        const k = ln.stuck[i];
        k.t -= dt;
        k.tick += dt;
        if (k.tick >= 1) {
            k.tick = 0;
            lnHit(k.ref, k.dmg);
        }
        if (k.t <= 0 || !k.ref || k.ref.dead || k.ref.hp <= 0) ln.stuck.splice(i, 1);
    }
    for (let i = ln.trail.length - 1; i >= 0; i--) {
        ln.trail[i].t += dt;
        if (ln.trail[i].t >= 0.3) ln.trail.splice(i, 1);
    }

    if (ln.stormT > 0) {
        ln.stormT -= dt;
        ln.tick += dt;
        if (ln.tick >= 0.25) {
            ln.tick = 0;
            damageEnemiesInRadius(player.x, player.y, lnStormRadius() + 20, computePlayerDamage(LN.stormDmg));
        }
        if (ln.stormT <= 0) {
            damageEnemiesInRadius(player.x, player.y, 170, computePlayerDamage(LN.whirlDmg));
            ln.rings.push({ x: player.x, y: player.y, r: 170, t: 0, color: "#a78bfa" });
        }
    }

    for (let i = ln.rings.length - 1; i >= 0; i--) {
        ln.rings[i].t += dt;
        if (ln.rings[i].t >= 0.35) ln.rings.splice(i, 1);
    }
}

// Bùa bung ra xa rồi thu về
function lnStormRadius() {
    return 40 + 130 * Math.abs(Math.sin(Math.PI * ln.stormT / 2));
}

function lnDrawTalisman(x, y, ang, kind) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    const big = getEffectiveSkillLevel("ln_phu") >= 3 ? 1.9 : 1.2;
    ctx.scale(big, big);
    ctx.fillStyle = kind === "am" ? "rgba(167,139,250,0.3)" : "rgba(251,191,36,0.3)";
    ctx.fillRect(-26, -4, 18, 8);
    ctx.fillRect(-13, -9, 26, 18);
    ctx.fillStyle = "#0b1020";
    ctx.fillRect(-10, -6, 20, 12);
    ctx.fillStyle = kind === "am" ? "#a78bfa" : "#fde68a";
    ctx.fillRect(-8, -4, 16, 8);
    ctx.fillStyle = kind === "am" ? "#f8fafc" : "#dc2626";
    ctx.fillRect(-5, -1, 10, 2);
    ctx.fillRect(-1, -3, 2, 6);
    ctx.restore();
}

function lnDrawTaiji(x, y, r, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const disc = (cx, cy, rad, col, a0 = 0, a1 = Math.PI * 2) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, a0, a1);
        ctx.fill();
    };
    disc(0, 0, r, "#f8fafc");
    disc(0, 0, r, "#111827", -Math.PI / 2, Math.PI / 2);
    disc(0, -r / 2, r / 2, "#111827");
    disc(0, r / 2, r / 2, "#f8fafc");
    disc(0, -r / 2, r / 7, "#f8fafc");
    disc(0, r / 2, r / 7, "#111827");
    ctx.restore();
}

// Vòng âm dương vẽ DƯỚI nhân vật (dẹt theo mặt đất)
function lnDrawFloor() {
    if (!isLN() || !player.alive) return;
    ctx.save();
    ctx.translate(player.x, player.y + player.radius);
    ctx.scale(1, 0.45);
    for (let i = 0; i < 24; i++) {
        const a = i * Math.PI / 12 + elapsedTime * 1.5;
        ctx.fillStyle = i < 12 ? "#a78bfa" : "#fbbf24";
        ctx.fillRect(Math.cos(a) * 30 - 3, Math.sin(a) * 30 - 3, 6, 6);
    }
    ctx.restore();
}

function lnDraw() {
    if (!isLN()) return;
    for (const q of ln.trail) {
        const p = q.t / 0.3;
        ctx.save();
        ctx.globalAlpha = 0.6 * (1 - p);
        if (q.fly) lnDrawTalisman(q.x + (player.x - q.x) * p, q.y + (player.y - q.y) * p, p * 12, "am");
        else lnDrawTaiji(q.x, q.y, 16, q.t * 20);
        ctx.restore();
    }
    for (const k of ln.stuck) {
        if (k.ref) lnDrawTalisman(k.ref.x, k.ref.y - (k.ref.radius || 14) - 6, Math.PI / 2, "am");
    }
    if (ln.stormT > 0) {
        const r = lnStormRadius();
        for (let i = 0; i < 15; i++) {
            const a = i * Math.PI * 2 / 15 + elapsedTime * 5;
            lnDrawTalisman(player.x + Math.cos(a) * r, player.y + Math.sin(a) * r, a + Math.PI / 2, i % 2 ? "am" : "duong");
        }
    }
    for (const g of ln.rings) {
        const p = g.t / 0.35;
        ctx.save();
        ctx.globalAlpha = 1 - p;
        if (g.color === "#fbbf24") lnDrawTaiji(g.x, g.y, g.r * (0.4 + 0.6 * p), p * 6);
        ctx.fillStyle = g.color;
        for (let i = 0; i < 36; i++) {
            const a = i * Math.PI / 18;
            ctx.fillRect(g.x + Math.cos(a) * g.r * p - 5, g.y + Math.sin(a) * g.r * p - 5, 10, 10);
        }
        ctx.restore();
    }
}

// Thanh Âm / Dương trên HUD
function lnDrawGauge(topY) {
    if (!isLN()) return;
    const w = 130, y = topY - 20;
    [[ln.am, "ÂM", "#a78bfa", canvas.width / 2 - w - 6], [ln.duong, "DƯƠNG", "#fbbf24", canvas.width / 2 + 6]].forEach(([v, label, col, x]) => {
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(x, y, w, 13);
        ctx.fillStyle = col;
        ctx.fillRect(x, y, w * v / 100, 13);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x + w / 2, y, 1, 13);
        ctx.font = "bold 10px Arial";
        ctx.textAlign = "center";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2;
        const text = `${label} ${v}${v >= 100 ? " ★" : ""}`;
        ctx.strokeText(text, x + w / 2, y + 10);
        ctx.fillText(text, x + w / 2, y + 10);
    });
}


const characterProgress = Object.assign(
    { unlockedCount: 1, stars: {} },
    JSON.parse(localStorage.getItem("ksvd_char_progress") || "{}")
);
let selectedCharacterId = "normal";
const hollowPurples = [];
const characterCombatState = {
    madmanSafeTimer: 0,
    madmanDrainAcc: 0,
    ninjaCloneTimer: 0,
    purpleChargeTimer: 0,
    hakariJackpotTimer: 0,
    hakariJackpotBonusHp: 0,
    hakariSpinTimer: 0,
    hakariSpinNumbers: [7, 7, 7],
    hakariSpinTargetNumbers: [7, 7, 7],
    hakariSpinIsJackpot: false,
    hakariSpinRollCount: 0,
    hakariDomainTimer: 0,
    hakariDomainSkillUses: 0,
    hakariRollCount: 0,
    hakariGlassBreakTimer: 0
};
const engineerTurrets = [];
const hakariMusic = new Audio("hakari.mp3");
hakariMusic.preload = "auto";
hakariMusic.loop = true;

let hakariAudioUnlocked = false;
function unlockHakariAudio() {
    if (hakariAudioUnlocked) return;
    hakariAudioUnlocked = true;
    hakariMusic.muted = true;
    hakariMusic.play().then(() => {
        hakariMusic.pause();
        hakariMusic.currentTime = 0;
        hakariMusic.muted = false;
    }).catch(() => {
        hakariAudioUnlocked = false;
    });
}
window.addEventListener("pointerdown", unlockHakariAudio, { passive: true });
window.addEventListener("keydown", unlockHakariAudio, { passive: true });

function saveCharacterProgress() {
    try {
        localStorage.setItem("ksvd_char_progress", JSON.stringify(characterProgress));
    } catch (e) {}
}

let onlineProfile = {
    name: localStorage.getItem("ksvd_online_name") || "",
    color: localStorage.getItem("ksvd_online_color") || "#38bdf8",
    charId: localStorage.getItem("ksvd_online_char") || "normal"
};

function getActiveCharacterId() {
    return isOnline ? (onlineProfile.charId || "normal") : selectedCharacterId;
}


function getMaxBagSlots() {
    return getActiveCharacterId() === "bigbag" ? 6 : 5;
}
function getMaxEquipSlots() {
    const base = getActiveCharacterId() === "bigbag" ? 6 : 5;
    const bagLv = getEffectiveSkillLevel("backpack");
    return Math.min(base + 5, base + bagLv);
}

const inventoryBag = [null, null, null, null, null, null, null, null, null, null, null];
const equippedItems = [null, null, null, null, null, null, null, null, null, null, null];

let selectedModalSlot = null;

function showToast(message, borderColor = "#00d2ff") {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = "game-toast";
    toast.style.borderLeftColor = borderColor;
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.3s";
        setTimeout(() => toast.remove(), 320);
    }, 3200);
}

function createEquipInstance(defId) {
    const def = getEquipDef(defId);
    if (!def) return null;
    return {
        uid: Date.now() + Math.random(),
        id: def.id,
        name: def.name,
        rarity: def.rarity,
        rarityLabel: def.rarityLabel,
        price: def.price,
        icon: def.icon,
        desc: def.desc,
        shieldHp: def.id === "common_shield" ? 10 : 0
    };
}


function addEquipmentToBag(defId) {
    const maxBag = getMaxBagSlots();
    const emptyIdx = inventoryBag.slice(0, maxBag).findIndex((slot) => slot === null);
    const instance = createEquipInstance(defId);
    if (!instance) return false;

    if (emptyIdx === -1) {
        addScore(instance.price, true);
        showToast(`Túi đầy! Quy đổi ${instance.name} thành +${instance.price} điểm`, "#facc15");
        return false;
    }

    inventoryBag[emptyIdx] = instance;
    renderInventoryUI();
    return true;
}

function getEffectiveEquippedList() {
    const result = [];
    const maxEq = getMaxEquipSlots();
    for (let i = 0; i < maxEq; i++) {
        const item = equippedItems[i];
        if (!item || item.id === "leg_copy") continue;

        result.push({
            item,
            slotIndex: i,
            isCopy: Boolean(item.isCopy),
            copyHolderIndex: item.isCopy ? i : -1
        });
    }
    return result;
}



function hasEffectiveEquip(equipId) {
    return getEffectiveEquippedList().some((entry) => entry.item.id === equipId);
}

function countEffectiveEquip(equipId) {
    return getEffectiveEquippedList().filter((entry) => entry.item.id === equipId).length;
}

function consumeSingleUseEquip(equipId) {
    const effective = getEffectiveEquippedList();
    const copyEntry = effective.find((e) => e.item.id === equipId && e.isCopy);
    if (copyEntry) {
        equippedItems[copyEntry.copyHolderIndex] = null;
        recalculateEquipmentStats();
        renderInventoryUI();
        return true;
    }

    const origEntry = effective.find((e) => e.item.id === equipId && !e.isCopy);
    if (origEntry) {
        equippedItems[origEntry.slotIndex] = null;
        recalculateEquipmentStats();
        renderInventoryUI();
        return true;
    }
    return false;
}

function recalculateEquipmentStats() {
    let totalShield = 0;
    const effective = getEffectiveEquippedList();
    effective.forEach((entry) => {
        if (entry.item.id === "common_shield") {
            totalShield += entry.isCopy ? 10 : (entry.item.shieldHp || 10);
        }
    });
    combatState.equipShieldHp = totalShield;

    const zeusCount = countEffectiveEquip("myth_zeus");
    const targetZeusBonus = zeusCount * 100;
    const currentZeusBonus = combatState.zeusBonusApplied || 0;
    if (targetZeusBonus !== currentZeusBonus) {
        const diff = targetZeusBonus - currentZeusBonus;
        player.maxHp = Math.max(10, player.maxHp + diff);
        player.hp = Math.min(player.maxHp, Math.max(10, player.hp + diff));
        combatState.zeusBonusApplied = targetZeusBonus;
    }

    if (!hasEffectiveEquip("leg_bag")) {
        pruneExtraSkillSlots();
    }

    const targetBloodBots = countEffectiveEquip("rare_bloodbot");
    while (bloodRobots.length < targetBloodBots) {
        bloodRobots.push({
            x: player.x + (Math.random() - 0.5) * 60,
            y: player.y + (Math.random() - 0.5) * 60,
            hp: 200,
            maxHp: 200,
            healTimer: 0
        });
    }

    while (bloodRobots.length > targetBloodBots) {
        bloodRobots.pop();
    }

    const targetEqDrones = countEffectiveEquip("uncommon_minidrone");
    while (equipExtraDrones.length < targetEqDrones) {
        equipExtraDrones.push({ x: player.x, y: player.y, shootTimer: 0 });
    }
    while (equipExtraDrones.length > targetEqDrones) equipExtraDrones.pop();

    if (hasEffectiveEquip("common_icebot")) {
        if (!equipFreezeBot) {
            equipFreezeBot = { x: player.x + 28, y: player.y, hp: 10, maxHp: 10, radius: 16, slowRadius: 210, shootTimer: 0 };
        }
    } else {
        equipFreezeBot = null;
    }

    const targetEqGold = countEffectiveEquip("common_robot3") * 3;
    while (equipGoldBots.length < targetEqGold) {
        const ang = Math.random() * Math.PI * 2;
        equipGoldBots.push({
            x: player.x + Math.cos(ang) * 50,
            y: player.y + Math.sin(ang) * 50,
            hp: 10, maxHp: 10, radius: 14, shootTimer: 0
        });
    }
    while (equipGoldBots.length > targetEqGold) equipGoldBots.pop();

    updateSlots();
}

/* =======================
   GIAO DIỆN TÚI ĐỒ 10 Ô & POPUP CHI TIẾT
======================= */
function renderInventoryUI() {
    if (!inventoryBagRow || !inventoryEquippedRow) return;
    const maxBag = getMaxBagSlots();
    const maxEq = getMaxEquipSlots();

    inventoryBagRow.innerHTML = "";
    for (let i = 0; i < maxBag; i++) {
        const item = inventoryBag[i];
        const slot = document.createElement("div");
        slot.className = "inv-slot" + (item ? ` rarity-${item.rarity}` : " empty");
        slot.innerHTML = `<span class="inv-slot-index">${i + 1}</span>`;
        if (item) {
            slot.innerHTML += `
                <div class="inv-slot-icon">${window.equipIcon ? window.equipIcon(item) : item.icon}</div>
                <div class="inv-slot-name">${item.name}</div>
            `;
            slot.onclick = () => openItemModal("bag", i);
        }
        inventoryBagRow.appendChild(slot);
    }

    inventoryEquippedRow.innerHTML = "";
    for (let i = 0; i < maxEq; i++) {
        const item = equippedItems[i];
        const slot = document.createElement("div");
        slot.className = "inv-slot" + (item ? ` rarity-${item.rarity}` : " empty");
        slot.innerHTML = `<span class="inv-slot-index">E${i + 1}</span>`;
        if (item) {
            slot.innerHTML += `
                <div class="inv-slot-icon">${window.equipIcon ? window.equipIcon(item) : item.icon}</div>
                <div class="inv-slot-name">${item.name}</div>
            `;
            slot.onclick = () => openItemModal("equipped", i);
        }
        inventoryEquippedRow.appendChild(slot);
    }
}

function useConsumableItem(zone, index) {
    const arr = zone === "bag" ? inventoryBag : equippedItems;
    const item = arr[index];
    if (!item) return;

    if (item.id === "common_medkit") {
        arr[index] = null;
        player.hp = player.maxHp;
        showToast("Đã dùng Hộp Cứu Thương: Hồi đầy HP!", "#22c55e");
    } else if (item.id === "uncommon_xmas") {
        arr[index] = null;
        showToast("Mở Quà Noel: Nhận 1 thẻ kỹ năng!", "#22c55e");
        openSkillScreen();
    }
    if (zone === "equipped") recalculateEquipmentStats();
    renderInventoryUI();
}

function openItemModal(zone, index) {
    const arr = zone === "bag" ? inventoryBag : equippedItems;
    const item = arr[index];
    if (!item) return;

    const def = getEquipDef(item.id);
    if (!def) return;
gamePaused = true;
    itemModalRarity.textContent = def.rarityLabel;
    itemModalRarity.className = `item-rarity-tag rarity-${def.rarity}`;
    itemModalName.textContent = def.name + (item.isCopy ? " (Bản sao)" : "");
    itemModalDesc.textContent = def.desc;
    itemModalPrice.textContent = `Giá bán: ${def.price} điểm`;
    itemModalActions.innerHTML = "";

    // Nếu là thẻ Copy: cho phép chọn 1 thẻ khác đang có trong túi đồ để biến thành
    if (item.id === "leg_copy") {
        const candidates = [];
        inventoryBag.forEach((bagItem, bIdx) => {
            if (bagItem && !(zone === "bag" && bIdx === index) && bagItem.id !== "leg_copy") {
                const cDef = getEquipDef(bagItem.id);
                if (cDef) candidates.push({ targetItem: bagItem, def: cDef, label: `Túi ô ${bIdx + 1}: ${cDef.name}` });
            }
        });
        equippedItems.forEach((eqItem, eIdx) => {
            if (eqItem && !(zone === "equipped" && eIdx === index) && eqItem.id !== "leg_copy") {
                const cDef = getEquipDef(eqItem.id);
                if (cDef) candidates.push({ targetItem: eqItem, def: cDef, label: `Đang mặc ô ${eIdx + 1}: ${cDef.name}` });
            }
        });

        if (candidates.length === 0) {
            const emptyNote = document.createElement("div");
            emptyNote.style.color = "#f87171";
            emptyNote.style.fontSize = "13px";
            emptyNote.textContent = "Chưa có thẻ trang bị nào khác trong túi đồ để sao chép!";
            itemModalActions.appendChild(emptyNote);
        } else {
            candidates.forEach((cand) => {
                const copyBtn = document.createElement("button");
                copyBtn.className = "modal-btn equip";
                copyBtn.textContent = `Biến thành: ${cand.label}`;
                copyBtn.onclick = () => {
                    arr[index] = {
                        uid: Date.now() + Math.random(),
                        ...cand.def,
                        uid: Date.now() + Math.random(),
                        id: cand.targetItem.id,
                        isCopy: true
                    };
                    sfx.skill();
                    showToast(`Thẻ Copy đã biến thành [${cand.def.name}]!`, "#facc15");
                    if (zone === "equipped") {
                        recalculateEquipmentStats();
                    }
                    renderInventoryUI();
                    closeItemModal();

                };
                itemModalActions.appendChild(copyBtn);
            });
        }
    } else if (def.usable) {
        const useBtn = document.createElement("button");
        useBtn.className = "modal-btn use";
        useBtn.textContent = "SỬ DỤNG";
        useBtn.onclick = () => {
            useConsumableItem(zone, index);
            closeItemModal();
        };
        itemModalActions.appendChild(useBtn);
    } else if (zone === "bag") {
        const equipBtn = document.createElement("button");
        equipBtn.className = "modal-btn equip";
        equipBtn.textContent = "TRANG BỊ";
        equipBtn.onclick = () => {
            equipItemFromBag(index);
            closeItemModal();
        };
        itemModalActions.appendChild(equipBtn);
    } else {
        const unequipBtn = document.createElement("button");
        unequipBtn.className = "modal-btn unequip";
        unequipBtn.textContent = "THÁO RA";
        unequipBtn.onclick = () => {
            unequipItem(index);
            closeItemModal();
        };
        itemModalActions.appendChild(unequipBtn);
    }

    const sellBtn = document.createElement("button");
    sellBtn.className = "modal-btn sell";
    sellBtn.textContent = `BÁN (+${def.price} ĐIỂM)`;
    sellBtn.onclick = () => {
        if (zone === "bag") sellItemFromBag(index);
        else {
            const it = equippedItems[index];
            if (it) {
                addScore(it.price, true);
                showToast(`Đã bán ${it.name} nhận +${it.price} điểm`, "#facc15");
                equippedItems[index] = null;
                recalculateEquipmentStats();
                renderInventoryUI();
            }
        }
        closeItemModal();
    };

    itemModalActions.appendChild(sellBtn);

    itemModal.classList.remove("hidden");
}

function closeItemModal() {
    itemModal.classList.add("hidden");
    selectedModalSlot = null;
    if (
        pauseScreen.classList.contains("hidden") &&
        skillScreen.classList.contains("hidden") &&
        bossRewardScreen.classList.contains("hidden") &&
        trainingScreen.classList.contains("hidden")
    ) {
        gamePaused = false;
        lastTime = performance.now();
    }
}


function equipItemFromBag(bagIndex) {
    const item = inventoryBag[bagIndex];
    if (!item) return;

    if (item.id === "myth_shard") {
        if (shardUsed >= 2 && getActiveCharacterId() !== "hakari") {
            showToast("Kỹ năng đã đạt tối đa, không cần dùng thêm!", "#ef4444");
            return;
        }
        inventoryBag[bagIndex] = null;
        shardUsed++;
        showToast("💠 Đã dùng Mảnh Vỡ: +1 sao!", "#ef4444");
        renderInventoryUI();
        closeItemModal();
        return;
    }

        if (item.id === "common_medkit") {
        inventoryBag[bagIndex] = null;
        player.hp = player.maxHp;
        showToast("Đã dùng Hộp Cứu Thương: Hồi đầy HP!", "#22c55e");
        renderInventoryUI();
        closeItemModal();
        return;
    }

    if (item.id === "uncommon_xmas") {
        inventoryBag[bagIndex] = null;
        showToast("Mở Quà Noel: Nhận 1 thẻ kỹ năng!", "#22c55e");
        renderInventoryUI();
        closeItemModal();
        openSkillScreen();
        return;
    }

    const maxEq = getMaxEquipSlots();
    const emptyEquipIdx = equippedItems.slice(0, maxEq).findIndex((s) => s === null);
    if (emptyEquipIdx === -1) {
        showToast(`${maxEq} ô trang bị đã đầy! Hãy tháo bớt trước.`, "#ef4444");
        return;
    }


    equippedItems[emptyEquipIdx] = item;
    inventoryBag[bagIndex] = null;

    if (item.id === "leg_copy" && emptyEquipIdx > 0 && equippedItems[emptyEquipIdx - 1]) {
        const leftItem = equippedItems[emptyEquipIdx - 1];
        if (leftItem.id === "common_medkit") {
            equippedItems[emptyEquipIdx] = null;
            player.hp = player.maxHp;
            showToast("Copy sao chép Hộp Cứu Thương: Hồi đầy HP (bản sao tự hủy)!", "#ec4899");
        } else if (leftItem.id === "uncommon_xmas") {
            equippedItems[emptyEquipIdx] = null;
            showToast("Copy sao chép Quà Noel: Nhận 1 thẻ kỹ năng!", "#ec4899");
            recalculateEquipmentStats();
            renderInventoryUI();
            closeItemModal();
            openSkillScreen();
            return;
        }
    }

    recalculateEquipmentStats();
    renderInventoryUI();
    closeItemModal();
}

function sellItemFromBag(bagIndex) {
    const item = inventoryBag[bagIndex];
    if (!item) return;

    addScore(item.price, true);
    showToast(`Đã bán ${item.name} nhận +${item.price} điểm`, "#facc15");
    inventoryBag[bagIndex] = null;
    renderInventoryUI();
    closeItemModal();
}

function unequipItem(equipIndex) {
    const item = equippedItems[equipIndex];
    if (!item) return;

    equippedItems[equipIndex] = null;
    showToast(`Đã tháo ${item.name}`, "#94a3b8");
    recalculateEquipmentStats();
    renderInventoryUI();
    closeItemModal();
}

itemModalClose.addEventListener("click", closeItemModal);
/* =======================
   QUẢN LÝ Ô KỸ NĂNG (5 CƠ BẢN + 2 Ô TÚI ĐỒ) & CHỌN KỸ NĂNG
======================= */
function getMaxPassiveSlots() {
    const charBonus = (getActiveCharacterId() === "bigbag" ? 1 : 0) + ((skillLevels.hollow_purple || 0) > 0 ? 1 : 0);
    return 5 + countEffectiveEquip("leg_bag") + ((skillLevels.devil_pact || 0) > 0 ? 1 : 0) + charBonus;
}

function getMaxActiveSlots() {
    const charId = getActiveCharacterId();
    const charBonus = charId === "bigbag" ? 1 : 0;
    return 5 + countEffectiveEquip("leg_bag") + charBonus;
}



function getOwnedPassiveIds() {
    return PASSIVE_SKILLS.map((s) => s.id).filter((id) => (skillLevels[id] || 0) > 0);
}

function isSpecialSkill(id) {
    const def = ACTIVE_SKILLS.find((s) => s.id === id);
    if (!def) return false;
    return Boolean(def.characterOnly || def.gojoOnly) || (id === "timestop" && getActiveCharacterId() === "gojo");
}
function getOwnedActiveIds() {
    return ACTIVE_SKILLS.map((s) => s.id).filter((id) => (skillLevels[id] || 0) > 0 && !isSpecialSkill(id));
}
function getSpecialSkills() {
    const keyOf = { ln_bo: "Q", ln_phu: "E", hollow_purple: "R" };
    return ACTIVE_SKILLS.filter((s) => (skillLevels[s.id] || 0) > 0 && isSpecialSkill(s.id)).map((s) => ({
        id: s.id, key: keyOf[s.id] || "E", type: "active", level: getEffectiveSkillLevel(s.id),
        name: s.id === "timestop" ? "Vô Lượng Không Xứ" : s.name
    }));
}

function pruneExtraSkillSlots() {
    const maxP = getMaxPassiveSlots();
    const passives = getOwnedPassiveIds();
    while (passives.length > maxP) {
        const removedId = passives.pop();
        delete skillLevels[removedId];
        if (removedId === "guard") {
            goldenRobots.length = 0;
        }
                if (removedId === "minidrone_skill") {
            extraDrones.length = 0;
        }

        showToast("Tháo Túi Đồ: Đã mất kỹ năng nội tại vượt giới hạn!", "#f87171");
    }

    const maxA = getMaxActiveSlots();
    const actives = getOwnedActiveIds();
    while (actives.length > maxA) {
        const removedId = actives.pop();
        delete skillLevels[removedId];
        delete activeStates[removedId];
        if (removedId === "robot") {
            freezeBot = null;
            drone = null;
        }
        showToast("Tháo Túi Đồ: Đã mất kỹ năng chủ động vượt giới hạn!", "#f87171");
    }
}


function getSkillSlotList() {
    const isGojo = getActiveCharacterId() === "gojo";
    const passives = getOwnedPassiveIds().map((id) => {
        const def = PASSIVE_SKILLS.find((s) => s.id === id);
        return { id, name: def ? def.name : id, type: "passive", level: skillLevels[id] };
    });

    const actives = getOwnedActiveIds().map((id) => {
        const def = ACTIVE_SKILLS.find((s) => s.id === id);
        const displayName = (isGojo && id === "timestop") ? "Vô Lượng Không Xứ" : (def ? def.name : id);
        return { id, name: displayName, type: "active", level: skillLevels[id] };
    });

    return { passives, actives };
}
function spawnGoldenRobotNearPlayer() {
    const maxGoldBots = getActiveCharacterId() === "engineer" ? Infinity : 18;
    if (goldenRobots.length >= maxGoldBots) return;
    const ang = Math.random() * Math.PI * 2;
    const dist = 45 + Math.random() * 45;
    const botHp = Math.round(10 * (1 + (trainingStats.techPoints || 0)));
    goldenRobots.push({
        x: player.x + Math.cos(ang) * dist,
        y: player.y + Math.sin(ang) * dist,
        hp: botHp,
        maxHp: botHp,
        radius: 14,
        shootTimer: 0
    });
}
function spawnFreezeBotUnderPlayer() {
    freezeBot = {
        x: player.x,
        y: player.y,
        hp: 10,
        maxHp: 10,
        radius: 16,
        slowRadius: 420,
        shootTimer: 0
    };
}

function updateSlots() {
    const guardLvl = skillLevels.guard || 0;
    if (guardLvl >= 2 && !freezeBot && combatState.freezeBotRespawnTimer <= 0) {
        spawnFreezeBotUnderPlayer();
    }
    if (guardLvl >= 3 && !drone) {
        drone = {
            x: player.x - 32,
            y: player.y - 32,
            shootTimer: 0,
            immortal: true
        };
    }

    const mdLvl = skillLevels.minidrone_skill || 0;
    const desiredExtra = mdLvl === 1 ? 1 : mdLvl === 2 ? 3 : mdLvl >= 3 ? 6 : 0;
    while (extraDrones.length < desiredExtra) {
        extraDrones.push({
            x: player.x,
            y: player.y,
            shootTimer: Math.random() * 0.4
        });
    }
    while (extraDrones.length > desiredExtra) {
        extraDrones.pop();
    }

    const meteorLvl = skillLevels.meteor || 0;
    if (meteorLvl > 0) {
        meteorState.maxCharges = 3;
        meteorState.cooldown = 10;
        if (meteorState.charges > meteorState.maxCharges) {
            meteorState.charges = meteorState.maxCharges;
        }
    }


    const dashLvl = skillLevels.dash || 0;
    if (dashLvl > 0) {
        dashState.maxCharges = dashLvl;
        dashState.cooldown = dashLvl === 1 ? 4 : dashLvl === 2 ? 3 : 2;
        if (dashState.charges > dashState.maxCharges) {
            dashState.charges = dashState.maxCharges;
        }
    }
}

function renderSkillChoices(excludeIds = []) {
    if (activeEffects.curseSealTimer > 0) return false;

    const ownedPassives = getOwnedPassiveIds();
    const ownedActives = getOwnedActiveIds();
    const maxPassives = getMaxPassiveSlots();
    const maxActives = getMaxActiveSlots();

    const pool = [];

    PASSIVE_SKILLS.forEach((s) => {
        if (s.id === "devil_pact" && devilPactBlocked) return;
        const lvl = skillLevels[s.id] || 0;
        const maxLvl = s.maxLevel || 3;
        if (lvl >= maxLvl) return;
        if (lvl === 0 && ownedPassives.length >= maxPassives) return;
        pool.push(s);
    });
    ACTIVE_SKILLS.forEach((s) => {
        if (isSpecialSkill(s.id)) return;
        if (s.id === "dash" && isLN()) return;
        if (s.gojoOnly && getActiveCharacterId() !== "gojo") return;
        if (s.characterOnly && getActiveCharacterId() !== s.characterOnly) return;
        const lvl = skillLevels[s.id] || 0;


        const maxLvl = s.maxLevel || 3;
        if (lvl >= maxLvl) return;
        if (lvl === 0 && ownedActives.length >= maxActives) return;
        pool.push(s);
    });

    if (pool.length === 0) return false;

    skillCardsEl.innerHTML = "";

    let candidatePool = pool.filter((s) => !excludeIds.includes(s.id));
    if (candidatePool.length < Math.min(3, pool.length)) {
        candidatePool = pool;
    }

    const shuffled = candidatePool.sort(() => Math.random() - 0.5).slice(0, 3);
    const currentShownIds = shuffled.map((s) => s.id);

    shuffled.forEach((skill) => {
        const nextLvl = (skillLevels[skill.id] || 0) + 1;
        const card = document.createElement("div");
        card.className = "skill-card";
        card.innerHTML = `
            <div class="skill-type">${skill.type.toUpperCase()} • ${"★".repeat(nextLvl)}</div>
            <div class="skill-name">${skill.name}</div>
            <div class="skill-desc">${skill.desc[nextLvl - 1]}</div>
        `;

        if (skill.id === "devil_pact") {
            const blockBtn = document.createElement("button");
            blockBtn.className = "block-pact-btn";
            blockBtn.textContent = "🚫 Chặn (Không bao giờ xuất hiện)";
            blockBtn.onclick = (ev) => {
                ev.stopPropagation();
                devilPactBlocked = true;
                showToast("Đã chặn vĩnh viễn Giao kèo với quỷ!", "#ef4444");
                if (!renderSkillChoices(currentShownIds)) {
                    closeSkillScreen();
                }
            };
            card.appendChild(blockBtn);
        }

        card.onclick = () => chooseSkill(skill);
        skillCardsEl.appendChild(card);
    });

    // Nút Đổi thẻ (cộng dồn 1 lần mỗi 40 điểm)
    let rerollBtn = document.getElementById("rerollSkillBtn");
    if (!rerollBtn && skipSkillBtn && skipSkillBtn.parentNode) {
        rerollBtn = document.createElement("button");
        rerollBtn.id = "rerollSkillBtn";
        rerollBtn.style.cssText = "margin-top:10px;margin-right:10px;padding:10px 18px;border:none;border-radius:8px;font-weight:800;cursor:pointer;font-size:14px;";
        skipSkillBtn.parentNode.insertBefore(rerollBtn, skipSkillBtn);
    }

    if (rerollBtn) {
        rerollBtn.textContent = `🔄 ĐỔI THẺ (${skillRerollCharges} lượt)`;
        rerollBtn.disabled = skillRerollCharges <= 0;
        rerollBtn.style.background = skillRerollCharges > 0 ? "linear-gradient(135deg, #f59e0b, #d97706)" : "#334155";
        rerollBtn.style.color = skillRerollCharges > 0 ? "#ffffff" : "#94a3b8";
        rerollBtn.style.opacity = skillRerollCharges > 0 ? "1" : "0.6";
        rerollBtn.onclick = () => {
            if (skillRerollCharges <= 0) return;
            skillRerollCharges -= 1;
            sfx.skill();
            renderSkillChoices(currentShownIds);
        };
    }

    return true;
}

function openSkillScreen() {
    if (bosses.length > 0 || sansBoss || activeEffects.curseSealTimer > 0) {
        pendingSkillChoices += 1;
        return;
    }
    if (!renderSkillChoices([])) return;

    gamePaused = true;
    skillScreen.classList.remove("hidden");
}

function chooseSkill(skill) {
    if (activeEffects.curseSealTimer > 0) return;
    sfx.skill();
    const prevLvl = skillLevels[skill.id] || 0;
    const maxLvl = skill.maxLevel || 3;
    const newLvl = Math.min(maxLvl, prevLvl + 1);
    skillLevels[skill.id] = newLvl;

    if (skill.type === "Chủ động" && !activeStates[skill.id]) {
        activeStates[skill.id] = { cooldown: 0, maxCooldown: 10 };
    }

    if (skill.id === "maxhp") {
        const pactHpMult = (skillLevels.devil_pact || 0) > 0 ? 1.5 : 1;
        const hpGain = Math.round((newLvl === 1 ? 30 : newLvl === 2 ? 10 : 50) * pactHpMult);
        player.maxHp += hpGain;
        player.hp = newLvl === 1 ? player.maxHp : Math.min(player.maxHp, player.hp + hpGain);
    }


    if (skill.id === "devil_pact" && prevLvl === 0) {
        const extraHp = Math.round(player.maxHp * 0.5);
        player.maxHp += extraHp;
        player.hp = Math.min(player.maxHp, player.hp + extraHp);

        const extraEnergy = player.maxEnergy;
        player.maxEnergy += extraEnergy;
        player.energy = Math.min(player.maxEnergy, player.energy + extraEnergy);
        showToast("Giao kèo với quỷ: x1,5 Máu, x2 Tốc độ & Năng lượng — Quái x2!", "#ef4444");
    }


    if (skill.id === "iron_body") {
        const hpGain = newLvl === 3 ? 2 : 1;
        player.maxHp += hpGain;
        player.hp = Math.min(player.maxHp, player.hp + hpGain);
    }

    if (skill.id === "dash") {
        dashState.maxCharges = newLvl;
        dashState.charges = newLvl;
        dashState.cooldown = newLvl === 1 ? 4 : newLvl === 2 ? 3 : 2;
    }

    if (skill.id === "meteor") {
        meteorState.maxCharges = 3;
        meteorState.charges = 3;
        meteorState.cooldown = 10;
    }

    updateSlots();
    closeSkillScreen();
}
function resumeGameIfNoModals() {
    const settingsEl = document.getElementById("settingsModal");
    const settingsClosed = !settingsEl || settingsEl.classList.contains("hidden");
    const cmdEl = document.getElementById("secretCmdModal");
    const cmdClosed = !cmdEl || cmdEl.style.display === "none";
    if (
        settingsClosed &&
        cmdClosed &&
        !window.supportShopOpen &&
        itemModal.classList.contains("hidden") &&

        pauseScreen.classList.contains("hidden") &&
        skillScreen.classList.contains("hidden") &&
        bossRewardScreen.classList.contains("hidden") &&
        trainingScreen.classList.contains("hidden") &&
        playerStatsDrawer.classList.contains("hidden") &&
        skillDetailModal.classList.contains("hidden")
    ) {
        gamePaused = false;
        lastTime = performance.now();
    }
}


function closeSkillScreen() {
    skillScreen.classList.add("hidden");
    resumeGameIfNoModals();
}

skipSkillBtn.addEventListener("click", closeSkillScreen);

const SHARD = { id: "myth_shard", name: "Mảnh Vỡ Cội Nguồn", rarity: "mythical", rarityLabel: "MYTHICAL", price: 50, icon: '<span class="shard-ico"></span>', desc: "Bấm Trang bị để dùng ngay (mảnh sẽ biến mất): +1 sao cho kỹ năng đặc biệt và kỹ năng bị động, tối đa 3 sao. Hakari: +5% jackpot mỗi mảnh." };
let shardUsed = 0;
const hasShard = () => shardUsed > 0;

function getEffectiveSkillLevel(id) {
    if (activeEffects.curseSealTimer > 0) return 0;
    const lvl = skillLevels[id] || 0;
    const bonus = shardUsed;
    if (lvl <= 0 || !bonus) return lvl;
    const def = PASSIVE_SKILLS.find((x) => x.id === id) || (isSpecialSkill(id) ? ACTIVE_SKILLS.find((x) => x.id === id) : null);
    return def ? Math.max(lvl, Math.min(def.maxLevel || 3, lvl + bonus)) : lvl;
}

const groundShards = [];
function spawnShard() {
    groundShards.push({ x: player.x + Math.cos(player.angle) * 90, y: player.y + Math.sin(player.angle) * 90 });
    showToast("💠 Mảnh Vỡ ở ngay trước mặt, đi tới để nhặt!", "#ef4444");
}
function shardUpdate() {
    for (let i = groundShards.length - 1; i >= 0; i--) {
        if (Math.hypot(groundShards[i].x - player.x, groundShards[i].y - player.y) > player.radius + 18) continue;
        const slot = inventoryBag.slice(0, getMaxBagSlots()).indexOf(null);
        if (slot < 0) continue;
        inventoryBag[slot] = { ...SHARD };
        groundShards.splice(i, 1);
        renderInventoryUI();
        showToast("💠 Đã nhặt Mảnh Vỡ Cội Nguồn", "#ef4444");
    }
}
// Quả cầu: hiệu ứng "arcane orb" của pixelfx (MIT, (c) 2026 Patch, Hugo Duprez), xem pixelfx-LICENSE.txt
const shardSheet = new Image();
shardSheet.src = "manhvo.png";
function drawGroundShards() {
    if (!shardSheet.complete || !shardSheet.naturalWidth) return;
    const f = Math.floor(elapsedTime * 15) % 36;
    for (const g of groundShards) {
        ctx.drawImage(shardSheet, (f % 6) * 136, Math.floor(f / 6) * 112, 136, 112, g.x - 68, g.y - 52, 136, 112);
    }
}

function dropShard() {
    if (!getSpecialSkills().length || Math.random() >= 0.5) return;
    const i = inventoryBag.slice(0, getMaxBagSlots()).findIndex((x) => x === null);
    if (i === -1) return showToast("Túi đầy, Mảnh Vỡ Cội Nguồn đã mất!", "#ef4444");
    inventoryBag[i] = { ...SHARD };
    renderInventoryUI();
    showToast("💠 Nhận được Mảnh Vỡ Cội Nguồn!", "#ef4444");
}

function getEffectiveArmor() {
    if (isLN()) return ln.armorT > 0 ? Math.min(1, Math.min(0.5, baseArmor()) + 0.5) : Math.min(0.5, baseArmor());
    return baseArmor();
}
function baseArmor() {
    const ironLvl = getEffectiveSkillLevel("iron_body");
    const ironArmor = ironLvl === 1 ? 0.05 : ironLvl === 2 ? 0.10 : ironLvl >= 3 ? 0.25 : 0;
    return Math.min(0.75, (trainingStats.armor || 0) + ironArmor);
}

function getEffectiveDodge(isMoving = false, isSprinting = false) {
    const hakiLvl = getEffectiveSkillLevel("observation_haki");
    let hakiDodge = getActiveCharacterId() === "gojo" ? 0.25 : 0;
    if (hakiLvl >= 1) hakiDodge += 0.05;
    if (hakiLvl >= 2 && (isMoving || isSprinting)) hakiDodge += 0.05;
    if (hakiLvl >= 3 && isSprinting) hakiDodge += 0.10;
    return Math.min(0.80, (trainingStats.dodge || 0) + hakiDodge);
}


function renderPlayerStatsDrawer() {
    if (!playerStatsContent) return;

    const pactMult = getEffectiveSkillLevel("devil_pact") > 0 ? 2 : 1;
    let currentMoveSpeed = (player.baseSpeed + (trainingStats.bonusSpeed || 0)) * pactMult;
    currentMoveSpeed += countEffectiveEquip("common_boots") * 45;
    if (activeEffects.juice > 0) currentMoveSpeed *= activeEffects.juiceMult;

    const baseDmg = computePlayerDamage(1);
    const maxHpLvl = getEffectiveSkillLevel("maxhp");
    const passiveRegen = maxHpLvl === 2 ? 5 : maxHpLvl >= 3 ? 10 : 0;
    const totalRegen = (trainingStats.regenRate || 0) + passiveRegen;
    const scStats = typeof getSupportCardStats === "function" ? getSupportCardStats() : {};
    const luckPct = (trainingStats.luckLevel || 0) * 2;

    const armorPct = Math.round(getEffectiveArmor() * 100);
    const dodgePct = (getEffectiveDodge(false, false) * 100).toFixed(1);
    const barrelLvl = getEffectiveSkillLevel("barrels");
    const barrels = barrelLvl === 0 ? 1 : barrelLvl === 1 ? 2 : barrelLvl === 2 ? 3 : 6;

    const vampLvl = getEffectiveSkillLevel("vampire");
    const vampNeeded = vampLvl === 1 ? 5 : 3;
    const vampCd = Math.max(0, combatState.vampireCooldown || 0);
    const vampText = vampLvl === 0
        ? "Chưa có (0%)"
        : `+2,5 HP / ${vampNeeded} mạng (${combatState.vampireKills}/${vampNeeded}${vampCd > 0 ? ` • Hồi ${vampCd.toFixed(1)}s` : ""})`;
    const critChancePct = Math.min(100, Math.round((scStats.critChance || 0) * 1000) / 10);
    const critDmgPct = Math.round((1.5 + (scStats.critDmgBonus || 0)) * 100);
    const fireRatePct = Math.round(((trainingStats.bonusFireRate || 0) + (scStats.fireRateBonus || 0) + (characterCombatState.hakariJackpotTimer > 0 ? 3 : 0)) * 100);
    const techPct = Math.round(((trainingStats.techPoints || 0) + (scStats.techPointsBonus || 0)) * 100);

    playerStatsContent.innerHTML = `
        <div class="stats-row"><span>❤️ Máu hiện tại:</span><strong>${Math.round(player.hp * 100) / 100} / ${player.maxHp} HP</strong></div>
        <div class="stats-row"><span>🛡️ Khiên trang bị:</span><strong>+${combatState.equipShieldHp || 0} HP</strong></div>
        <div class="stats-row"><span>💚 Hồi phục:</span><strong>+${totalRegen.toFixed(2)} HP/s</strong></div>
        <div class="stats-row"><span>🩸 Hút máu:</span><strong>${vampText}</strong></div>
        <div class="stats-row"><span>⚔️ Sát thương cơ bản:</span><strong>${baseDmg} dame</strong></div>
        <div class="stats-row"><span>🔥 Tốc độ bắn cộng thêm:</span><strong>+${fireRatePct}%</strong></div>
        <div class="stats-row"><span>⚙️ Điểm kĩ thuật:</span><strong>+${techPct}%</strong></div>
        <div class="stats-row"><span>🎯 Tỉ lệ chí mạng:</span><strong>${critChancePct}%</strong></div>
        <div class="stats-row"><span>💥 ST chí mạng:</span><strong>${critDmgPct}%</strong></div>
        <div class="stats-row"><span>🔫 Số nòng súng:</span><strong>${barrels} nòng</strong></div>
        <div class="stats-row"><span>👟 Tốc chạy:</span><strong>${Math.round(currentMoveSpeed)} px/s</strong></div>
        <div class="stats-row"><span>⚡ Năng lượng tối đa:</span><strong>${player.maxEnergy} NL</strong></div>
        <div class="stats-row"><span>🛡️ Giáp giảm sát thương:</span><strong>${armorPct}% / 50%</strong></div>
        <div class="stats-row"><span>💨 Tỉ lệ né tránh:</span><strong>${dodgePct}% / 60%</strong></div>
        <div class="stats-row"><span>🍀 May mắn mở rương:</span><strong>+${luckPct}%</strong></div>
    `;


}


function togglePlayerStatsDrawer(forceState = null) {
    if (!gameRunning || !playerStatsDrawer) return;
    const shouldOpen = forceState !== null ? forceState : playerStatsDrawer.classList.contains("hidden");

    if (shouldOpen) {
        renderPlayerStatsDrawer();
        playerStatsDrawer.classList.remove("hidden");
        toggleStatsBtn.classList.add("open");
        toggleStatsBtn.textContent = "▶";
        gamePaused = true;
    } else {
        playerStatsDrawer.classList.add("hidden");
        toggleStatsBtn.classList.remove("open");
        toggleStatsBtn.textContent = "◀";
        resumeGameIfNoModals();
    }
}

if (toggleStatsBtn) {
    toggleStatsBtn.addEventListener("click", () => togglePlayerStatsDrawer());
}
if (closeStatsDrawerBtn) {
    closeStatsDrawerBtn.addEventListener("click", () => togglePlayerStatsDrawer(false));
}

function openSkillDetailModal(skillSlot) {
    if (!skillSlot || !skillDetailModal) return;
    const def = PASSIVE_SKILLS.find((s) => s.id === skillSlot.id) || ACTIVE_SKILLS.find((s) => s.id === skillSlot.id);
    if (!def) return;

    skillHoverTooltip.classList.add("hidden");
    skillDetailType.textContent = `${def.type.toUpperCase()} • CẤP ${"★".repeat(skillSlot.level)}`;
    skillDetailName.textContent = def.name;
    skillDetailDesc.innerHTML = def.desc
        .map((line, idx) => {
            const isCurrent = idx + 1 === skillSlot.level;
            return `<div style="margin-bottom:8px;padding:8px;border-radius:8px;background:${isCurrent ? "rgba(0,210,255,0.16)" : "rgba(255,255,255,0.04)"};border-left:3px solid ${isCurrent ? "#00d2ff" : "#475569"};">${line}${isCurrent ? " <b style='color:#38bdf8;'>(Đang dùng)</b>" : ""}</div>`;
        })
        .join("");

    gamePaused = true;
    skillDetailModal.classList.remove("hidden");
}

function closeSkillDetailModal() {
    if (!skillDetailModal) return;
    skillDetailModal.classList.add("hidden");
    resumeGameIfNoModals();
}

if (skillDetailClose) {
    skillDetailClose.addEventListener("click", closeSkillDetailModal);
}


function openTrainingScreen() {
    if (bosses.length > 0 || sansBoss) {
        pendingTrainingChoices += 1;
        return;
    }

    const available = TRAINING_OPTIONS.filter((opt) => !opt.isMaxed || !opt.isMaxed());
    if (available.length === 0) return;

    const weightedPool = [...available];
    if (getActiveCharacterId() === "engineer") {
        const techOpt = available.find((o) => o.id === "tech");
        if (techOpt) weightedPool.push(techOpt);
    }
    const chosenThree = [];
    while (chosenThree.length < 3 && weightedPool.length > 0) {
        const pick = weightedPool[Math.floor(Math.random() * weightedPool.length)];
        if (!chosenThree.some((c) => c.id === pick.id)) chosenThree.push(pick);
        else if (available.length < 3) break;
    }

    trainingCardsEl.innerHTML = "";

    chosenThree.forEach((opt) => {
        const card = document.createElement("div");
        card.className = "skill-card";
        card.style.borderColor = "#f59e0b";
        card.innerHTML = `
            <div class="skill-type" style="color: #fbbf24;">RÈN LUYỆN • ${opt.icon}</div>
            <div class="skill-name">${opt.name}</div>
            <div class="skill-desc">${opt.getDesc()}</div>
        `;
        card.onclick = () => chooseTraining(opt);
        trainingCardsEl.appendChild(card);
    });

    gamePaused = true;
    trainingScreen.classList.remove("hidden");
}

function chooseTraining(opt) {
    sfx.skill();
    if (opt.id === "hp") {
        trainingStats.hpCount += 5;
        player.maxHp += 5;
        player.hp = Math.min(player.maxHp, player.hp + 5);
    } else if (opt.id === "firerate") {
        trainingStats.bonusFireRate = Math.round((trainingStats.bonusFireRate + 0.08) * 100) / 100;
    } else if (opt.id === "tech") {
        trainingStats.techPoints = Math.round((trainingStats.techPoints + 0.10) * 100) / 100;
    } else if (opt.id === "regen") {

        trainingStats.regenRate = Math.round((trainingStats.regenRate + 2.5) * 100) / 100;
    } else if (opt.id === "damage") {
        trainingStats.bonusDamage += 5;
    } else if (opt.id === "speed") {
        trainingStats.bonusSpeed += 30;
    } else if (opt.id === "energy") {
        trainingStats.bonusEnergy += 10;
        player.maxEnergy += 10;
        player.energy = Math.min(player.maxEnergy, player.energy + 10);
    } else if (opt.id === "luck") {
        trainingStats.luckLevel += 1;
    } else if (opt.id === "armor") {
        trainingStats.armor = Math.min(0.50, Math.round((trainingStats.armor + 0.02) * 1000) / 1000);
    } else if (opt.id === "dodge") {
        trainingStats.dodge = Math.min(0.60, Math.round((trainingStats.dodge + 0.015) * 1000) / 1000);
    }

    showToast(`Rèn luyện thành công: ${opt.name}!`, "#fbbf24");
    closeTrainingScreen();
}

function closeTrainingScreen() {
    trainingScreen.classList.add("hidden");
    resumeGameIfNoModals();
}

if (skipTrainingBtn) {
    skipTrainingBtn.addEventListener("click", closeTrainingScreen);
}

/* =======================
   ĐIỀU KHIỂN BÀN PHÍM, CHUỘT, PHÍM Q DASH & TẠM DỪNG
======================= */
function togglePauseGame() {
    if (!gameRunning) return;
    if (!skillDetailModal.classList.contains("hidden")) {
        closeSkillDetailModal();
        return;
    }
    if (!playerStatsDrawer.classList.contains("hidden")) {
        togglePlayerStatsDrawer(false);
        return;
    }
    if (!itemModal.classList.contains("hidden")) {
        closeItemModal();
        return;
    }
    if (
        !skillScreen.classList.contains("hidden") ||
        !bossRewardScreen.classList.contains("hidden") ||
        !trainingScreen.classList.contains("hidden")
    ) {
        return;
    }

    gamePaused = !gamePaused;
    if (gamePaused) {
        pauseScreen.classList.remove("hidden");
    } else {
        pauseScreen.classList.add("hidden");
        lastTime = performance.now();
    }
}

function exitToMainMenu() {
    document.body.classList.add("in-menu");
    gameRunning = false;
    gamePaused = false;
    pauseScreen.classList.add("hidden");
    const charMenuExit = document.getElementById("characterSelectMenu");
    if (charMenuExit) charMenuExit.classList.add("hidden");


    const victoryElExit = document.getElementById("victoryScreen");
    if (victoryElExit) victoryElExit.classList.add("hidden");
    gameOverScreen.classList.add("hidden");
    skillScreen.classList.add("hidden");
    bossRewardScreen.classList.add("hidden");

    trainingScreen.classList.add("hidden");
    itemModal.classList.add("hidden");
    if (playerStatsDrawer) playerStatsDrawer.classList.add("hidden");
    if (toggleStatsBtn) {
        toggleStatsBtn.classList.remove("open");
        toggleStatsBtn.textContent = "◀";
    }
    if (skillDetailModal) skillDetailModal.classList.add("hidden");
    if (skillHoverTooltip) skillHoverTooltip.classList.add("hidden");

    stopAllCustomBossMusic();
    onlineHud.classList.add("hidden");

    if (isOnline && socket) {
        socket.emit("leaveRoom");
    }
    isOnline = false;
    isRoomHost = false;
    currentRoom = null;
    Object.keys(remotePlayers).forEach((k) => delete remotePlayers[k]);

    roomLobby.classList.add("hidden");
    onlineMenu.classList.add("hidden");
    mainMenu.classList.remove("hidden");
}

pauseBtn.addEventListener("click", togglePauseGame);
resumeBtn.addEventListener("click", togglePauseGame);
exitGameBtn.addEventListener("click", exitToMainMenu);
pauseExitBtn.addEventListener("click", exitToMainMenu);
gameOverMenuBtn.addEventListener("click", exitToMainMenu);

window.addEventListener("keydown", (e) => {
    const code = e.code;
    keys[code] = true;

    if (code === "Escape" || code === "KeyP") {
        if (gameRunning) togglePauseGame();
        return;
    }


    if (!gameRunning || gamePaused || !player.alive) return;

    if (gate30kCutscene) return;
    const special = getSpecialSkills().find((s) => code === "Key" + s.key);
    if (special) {
        if (!e.repeat) useActive(special.id);
        return;
    }
    if (code === "KeyQ") {
        useDashSkill();
        return;
    }
    const digitKeys = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9", "Digit0"];
    const slotIdx = digitKeys.indexOf(code);
    if (slotIdx !== -1) {
        if (e.repeat) return;
        const actives = getOwnedActiveIds();
        if (actives[slotIdx]) {
            useActive(actives[slotIdx]);
        }
    }
});


window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
    if (["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7"].includes(e.code)) {
        laserSkillState.holdingKey = false;
        laserSkillState.holdTimer = 0;
    }
});

function findHoveredSkillSlot(cx, cy) {
    return renderedSkillSlotRects.find(
        (r) => cx >= r.x && cx <= r.x + r.w && cy >= r.y && cy <= r.y + r.h
    ) || null;
}

canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;

    if (!gameRunning || !skillHoverTooltip) return;
    const hovered = findHoveredSkillSlot(mouse.x, mouse.y);
    if (hovered && hovered.skill) {
        const def = PASSIVE_SKILLS.find((s) => s.id === hovered.skill.id) || ACTIVE_SKILLS.find((s) => s.id === hovered.skill.id);
        if (def) {
            const curDesc = def.desc[hovered.skill.level - 1] || "";
            skillHoverTooltip.innerHTML = `
                <div style="color:#38bdf8;font-weight:bold;margin-bottom:3px;">${def.name} (${"★".repeat(hovered.skill.level)})</div>
                <div style="color:#e2e8f0;">${curDesc}</div>
                <div style="color:#94a3b8;font-size:10px;margin-top:4px;">Nhấn để xem chi tiết & tạm dừng</div>
            `;
            skillHoverTooltip.style.left = `${Math.min(window.innerWidth - 265, Math.max(10, e.clientX - 125))}px`;
            skillHoverTooltip.style.top = `${Math.max(10, e.clientY - 105)}px`;
            skillHoverTooltip.classList.remove("hidden");
            canvas.style.cursor = "pointer";
            return;
        }
    }
    skillHoverTooltip.classList.add("hidden");
    canvas.style.cursor = "";
});
document.addEventListener("contextmenu", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    e.preventDefault();
}, { capture: true });

canvas.addEventListener("mousedown", (e) => {
    ensureAudio();
    if (!gameRunning) return;

    if (e.button === 0) {
        const rect = canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;
        const clickedSlot = findHoveredSkillSlot(clickX, clickY);
        if (clickedSlot && clickedSlot.skill) {
            openSkillDetailModal(clickedSlot.skill);
            return;
        }
    }

    if (gamePaused || !player.alive || gate30kCutscene) return;

    if (e.button === 2) {
        mouse.right = true;
    } else if (e.button === 0) {
        // Chỉ khi có kỹ năng Click mới được bắn thủ công bằng chuột trái
        useClick();
    }
});


window.addEventListener("mouseup", (e) => {
    if (e.button === 2) {
        mouse.right = false;
    }
});
function useClick() {
    if (activeEffects.curseSealTimer > 0) return;
    if (getEffectiveSkillLevel("click") <= 0) return;
    if (combatState.clickCooldown > 0) return;

    combatState.clickCooldown = 0.05;
    shootBullet(null);
}

function useDashSkill() {
    if (activeEffects.curseSealTimer > 0) return;
    if (isLN()) {
        useActive("ln_bo");
        return;
    }
    const dashLvl = getEffectiveSkillLevel("dash");
    if (dashLvl <= 0) return;

    if (dashState.charges <= 0 || dashState.active > 0) return;

    // Hướng Dash dựa trên hướng di chuyển hiện tại của nhân vật, không dựa vào chuột
    let moveX = 0;
    let moveY = 0;
    if (keys["KeyW"] || keys["ArrowUp"]) moveY -= 1;
    if (keys["KeyS"] || keys["ArrowDown"]) moveY += 1;
    if (keys["KeyA"] || keys["ArrowLeft"]) moveX -= 1;
    if (keys["KeyD"] || keys["ArrowRight"]) moveX += 1;

    if (moveX === 0 && moveY === 0) {
        // Nếu đang đứng yên, dùng hướng di chuyển gần nhất
        moveX = dashState.dirX || 1;
        moveY = dashState.dirY || 0;
    } else {
        const len = Math.hypot(moveX, moveY);
        moveX /= len;
        moveY /= len;
    }
    dashState.dirX = moveX;
    dashState.dirY = moveY;
    dashState.charges -= 1;
    dashState.active = dashLvl === 3 ? 0.22 : 0.16;
    player.invuln = Math.max(player.invuln, dashState.active + 0.08);
    player.invuln = Math.max(player.invuln || 0, (dashState.active || 0.16) + 0.5);
    sfx.dash();
    triggerHakariDomainRoll();

    if (isOnline && socket) {
        socket.emit("playerSkillFx", { type: "dash", x: player.x, y: player.y });
    }
}

/* =======================
   KỸ NĂNG CHỦ ĐỘNG & TÍNH SÁT THƯƠNG TỔNG HỢP
======================= */
function triggerHakariDomainRoll() {
    if (
        selectedCharacterId !== "hakari" ||
        characterCombatState.hakariDomainTimer <= 0 ||
        characterCombatState.hakariJackpotTimer > 0 ||
        characterCombatState.hakariSpinTimer > 0
    ) {
        return;
    }
    characterCombatState.hakariDomainSkillUses += 1;
    if (characterCombatState.hakariDomainSkillUses >= 3) {
        characterCombatState.hakariDomainSkillUses = 0;
        characterCombatState.hakariRollCount += 1;
        const rollIdx = characterCombatState.hakariRollCount;
        const winRate = rollIdx === 1 ? 0.10 : rollIdx === 2 ? 0.30 : 0.80;
        const isWin = window._hakariForceNextJackpot ? true : (Math.random() < winRate + shardUsed * 0.05);
        window._hakariForceNextJackpot = false;
        characterCombatState.hakariSpinIsJackpot = isWin;
        characterCombatState.hakariSpinRollCount = rollIdx;
        characterCombatState.hakariSpinTimer = 2.4;
        if (isWin) {
            const winNum = 1 + Math.floor(Math.random() * 9);
            characterCombatState.hakariSpinTargetNumbers = [winNum, winNum, winNum];
            hakariMusic.currentTime = 0;
            hakariMusic.volume = 0.05;
            hakariMusic.play().catch(() => {
                window._hakariSynthFallback = true;
            });
        } else {
            const n1 = 1 + Math.floor(Math.random() * 9);
            const n2 = 1 + Math.floor(Math.random() * 9);
            let n3 = 1 + Math.floor(Math.random() * 9);
            if (n3 === n1 && n3 === n2) n3 = (n3 % 9) + 1;
            characterCombatState.hakariSpinTargetNumbers = [n1, n2, n3];
        }
    } else {
        addFloatingText(player.x, player.y - 30, `🎰 Tích lượt quay: ${characterCombatState.hakariDomainSkillUses}/3`, "#10b981");
    }
}

function useActive(id) {
    const cdBefore = activeStates[arguments[0]]?.cooldown || 0;
    useActiveBase.apply(null, arguments);
    const cdState = activeStates[arguments[0]];
    if (hasStone("mind") && cdState && cdBefore <= 0 && cdState.cooldown > 3) {
        cdState.cooldown -= 3;
    }
}
function useActiveBase(id) {
    if (activeEffects.curseSealTimer > 0) return;

    const lvl = getEffectiveSkillLevel(id);
    if (lvl <= 0) return;
    if (id === "click") {
        return;
    }
    if (id === "dash") {
        useDashSkill();
        return;
    }

    const st = activeStates[id];
    if (!st) return;
    if (id === "meteor") {
        if (meteorState.charges <= 0) return;
    } else if (id === "charge_laser") {
        if (laserSkillState.charges <= 0 || laserSkillState.beamTimer > 0) return;
    } else if (st.cooldown > 0) {
        return;
    }

    if (id === "hakari_domain") {
        if (characterCombatState.hakariJackpotTimer > 0 || characterCombatState.hakariDomainTimer > 0) {
            addFloatingText(player.x, player.y - 26, "Đang trong Lãnh Địa / Jackpot!", "#22c55e");
            return;
        }
        characterCombatState.hakariDomainTimer = 90.0;
        characterCombatState.hakariDomainIntroTimer = 4.0;
        characterCombatState.hakariDomainSkillUses = 0;
        characterCombatState.hakariRollCount = 0;
        st.maxCooldown = 120;
        st.cooldown = 120;
        sfx.hakariDomainJJS();
        showToast("🎰 BÀNH TRƯỚNG LÃNH ĐỊA: TỌA SÁT BÁT ĐỒ (90s)!", "#22c55e");

        return;
    }


    if (characterCombatState.hakariJackpotTimer <= 0) {
        if (player.energy < 20) {
            addFloatingText(player.x, player.y - 26, "Không đủ 20 NL!", "#f97316");
            return;
        }
        player.energy = Math.max(0, player.energy - 20);
    }

    if (characterCombatState.hakariDomainTimer > 0 && characterCombatState.hakariJackpotTimer <= 0 && characterCombatState.hakariSpinTimer <= 0) {
        characterCombatState.hakariDomainSkillUses += 1;
        if (characterCombatState.hakariDomainSkillUses >= 3) {
            characterCombatState.hakariDomainSkillUses = 0;
            characterCombatState.hakariRollCount += 1;
            const rollIdx = characterCombatState.hakariRollCount;
            const winRate = rollIdx === 1 ? 0.10 : rollIdx === 2 ? 0.30 : 0.80;
            const isWin = Math.random() < winRate;
            characterCombatState.hakariSpinIsJackpot = isWin;
            characterCombatState.hakariSpinRollCount = rollIdx;
            characterCombatState.hakariSpinTimer = 2.4;
            if (isWin) {
                const winNum = 1 + Math.floor(Math.random() * 9);
                characterCombatState.hakariSpinTargetNumbers = [winNum, winNum, winNum];
                hakariMusic.currentTime = 0;
                hakariMusic.volume = 0.05;
                hakariMusic.play().catch(() => {
                    window._hakariSynthFallback = true;
                });

            } else {
                const n1 = 1 + Math.floor(Math.random() * 9);
                const n2 = 1 + Math.floor(Math.random() * 9);
                let n3 = 1 + Math.floor(Math.random() * 9);
                if (n3 === n1 && n3 === n2) n3 = (n3 % 9) + 1;
                characterCombatState.hakariSpinTargetNumbers = [n1, n2, n3];
            }
        }
    }
    const techMult = 1 + (trainingStats.techPoints || 0);
    if (id === "meteor") {
        meteorState.charges -= 1;
        const radius = lvl === 1 ? 100 : lvl === 2 ? 250 : 500;
        const tx = isTouchDevice ? player.x + Math.cos(player.angle) * 160 : mouse.worldX;
        const ty = isTouchDevice ? player.y + Math.sin(player.angle) * 160 : mouse.worldY;
        meteors.push({ x: tx, y: ty, radius, timer: 0.75, maxTimer: 0.75, damage: Math.round(computePlayerDamage(5) * techMult * 10) / 10 });
    } else if (id === "clone") {
        const spawnCount = lvl;
        const cloneHp = Math.max(5, Math.round((player.maxHp * 0.5 * techMult) * 10) / 10);
        for (let k = 0; k < spawnCount; k++) {
            if (clones.length >= 5) clones.shift();
            const ang = (Math.PI * 2 * k) / spawnCount + Math.random();
            clones.push({
                x: player.x + Math.cos(ang) * 45,
                y: player.y + Math.sin(ang) * 45,
                hp: cloneHp,
                maxHp: cloneHp,
                radius: 15,
                angle: player.angle,
                shootTimer: 0.25,
                skillTimer: 4.5,
                dashTimer: 0,
                dashVx: 0,
                dashVy: 0,
                shieldTimer: 0
            });
        }
        st.maxCooldown = 60;
        st.cooldown = 60;
    } else if (id === "landmine") {
        const radius = lvl === 1 ? 50 : lvl === 2 ? 100 : 200;
        const life = lvl === 2 ? 12 : 10;
        landmines.push({ x: player.x, y: player.y, radius, life, damage: Math.round(computePlayerDamage(6) * techMult * 10) / 10 });
        st.maxCooldown = 8;
        st.cooldown = 8;
    } else if (id === "scarecrow") {
        const hp = Math.round((lvl === 1 ? 100 : lvl === 2 ? 500 : 1000) * techMult);
        const spawnX = player.x + Math.cos(player.angle) * 36;
        const spawnY = player.y + Math.sin(player.angle) * 36;
        scarecrows.push({ x: spawnX, y: spawnY, hp, maxHp: hp, radius: 18 });
        st.maxCooldown = 20;
        st.cooldown = 20;
    }
    if (id === "gatling") {

        activeEffects.gatling = lvl === 1 ? 2 : lvl === 2 ? 4 : 6;
        activeEffects.gatlingLevel = lvl;
        st.maxCooldown = lvl === 3 ? 17 : 10;
        st.cooldown = st.maxCooldown;
    } else if (id === "god") {
        activeEffects.god = lvl === 1 ? 5 : lvl === 2 ? 7 : 10;
        st.maxCooldown = 20;
        st.cooldown = 20;
    } else if (id === "robot") {
        // 1 sao: 3 robot vàng | 2 sao: 4 robot vàng | 3 sao: 5 robot vàng + buff x3 tốc độ bắn 10s (hồi 15s)
        const count = lvl === 1 ? 3 : lvl === 2 ? 4 : 5;
        for (let k = 0; k < count; k++) {
            spawnGoldenRobotNearPlayer();
        }
        if (lvl >= 3) {
            activeEffects.robotOverdrive = 10;
        }
        st.maxCooldown = lvl === 3 ? 15 : 10;
        st.cooldown = st.maxCooldown;
    } else if (id === "timestop" && getActiveCharacterId() === "gojo") {
        activeEffects.timestop = lvl === 1 ? 6 : 30;
        voidState.frenzyNext = false;
        if (lvl >= 3) {
            voidState.frenzy = activeEffects.god = 15;
            voidState.mult = 1;
        }
        st.maxCooldown = st.cooldown = 50;
    } else if (id === "timestop") {
        activeEffects.timestop = (lvl === 1 ? 3 : lvl === 2 ? 6 : 10) + (hasStone("time") ? 3 : 0);
        st.maxCooldown = lvl === 1 ? 18 : lvl === 2 ? 20 : 25;
        st.cooldown = st.maxCooldown;
    } else if (id === "shield") {
        activeEffects.shieldType = lvl;
        activeEffects.shield = lvl === 3 ? 10 : 5;
        activeEffects.shieldHp = lvl === 1 ? 50 : lvl === 2 ? 150 : 300;
        activeEffects.shieldAngle = 0;
        st.maxCooldown = lvl === 3 ? 35 : 15;
        st.cooldown = st.maxCooldown;
    } else if (id === "energy_drink") {
        if (activeEffects.juice > 0 && activeEffects.juiceBonusHp > 0) {
            player.maxHp = Math.max(10, player.maxHp - activeEffects.juiceBonusHp);
            player.hp = Math.min(player.hp, player.maxHp);
        }

        const mult = lvl === 3 ? 3 : 2;
        const dur = lvl === 1 ? 5 : lvl === 2 ? 10 : 15;
        const bonusHp = player.maxHp * (mult - 1);

        activeEffects.juice = dur;
        activeEffects.juiceMult = mult;
        activeEffects.juiceBonusHp = bonusHp;

        player.maxHp += bonusHp;
        player.hp += bonusHp;

        st.maxCooldown = lvl === 3 ? 20 : 15;
        st.cooldown = st.maxCooldown;
    } else if (id === "berserk") {
        activeEffects.berserkTimer = lvl === 1 ? 3 : lvl === 2 ? 5 : 7;
        st.maxCooldown = 15;
        st.cooldown = 15;
        addFloatingText(player.x, player.y - 28, "🔥 CUỒNG BẠO x3 DAME!", "#ef4444");
    } else if (id === "energy_shield_orbs") {
        const orbCount = lvl === 3 ? 10 : 6;
        const orbDmg = lvl === 1 ? 20 : lvl === 2 ? 30 : 50;
        const stunDur = lvl === 1 ? 1.0 : lvl === 2 ? 2.0 : 4.0;
        const groupId = Date.now() + Math.random();

        activeEffects.orbGroupId = groupId;
        activeEffects.orbHitsNeeded = orbCount;
        activeEffects.orbHitsDone = 0;
        activeEffects.orbStunDuration = stunDur;

        energyOrbs.length = 0;
        for (let k = 0; k < orbCount; k++) {
            energyOrbs.push({
                groupId,
                angle: (Math.PI * 2 * k) / orbCount,
                radius: 56,
                life: 5.0,
                damage: orbDmg
            });
        }
        st.maxCooldown = 15;
        st.cooldown = 15;
    } else if (id === "magnet_field") {
        const radius = lvl === 1 ? 330 : lvl === 2 ? 400 : 500;
        const duration = lvl >= 3 ? 5.0 : 4.0;
        st.maxCooldown = lvl === 1 ? 13 : 10;
        st.cooldown = st.maxCooldown;
        const tx = isTouchDevice ? player.x + Math.cos(player.angle) * 140 : mouse.worldX;
        const ty = isTouchDevice ? player.y + Math.sin(player.angle) * 140 : mouse.worldY;
        magnetDevices.push({ x: tx, y: ty, radius, timer: duration, level: lvl });
        addFloatingText(tx, ty - 20, "🧲 NAM CHÂM!", "#f43f5e");
    } else if (id === "charge_laser") {
        if (lvl >= 3 && laserSkillState.charges >= 3) {
            laserSkillState.holdingKey = true;
            laserSkillState.holdTimer = 0;
            addFloatingText(player.x, player.y - 28, "⚡ ĐANG TỤ ĐẠI PHÁO (3s)...", "#38bdf8");
            return;
        }
        laserSkillState.charges -= 1;
        laserSkillState.beamTimer = 0.25;
        laserSkillState.isMega = false;
        const baseL = lvl === 1 ? 1 : lvl === 2 ? 3 : 5;
        laserSkillState.beamDmg = computePlayerDamage(baseL);
        laserSkillState.beamWidth = lvl === 1 ? 12 : lvl === 2 ? 24 : 34;
        fireInstantLaserLine(player.x, player.y, player.angle, 1200, laserSkillState.beamWidth, laserSkillState.beamDmg);
        sfx.sansLaser();

    } else if (id === "ln_phu") {
        st.maxCooldown = st.cooldown = LN.phuCd;
        lnCastPhu();
    } else if (id === "ln_bo") {
        st.maxCooldown = st.cooldown = lvl >= 3 ? 3 : LN.boCd;
        lnCastBo();
    } else if (id === "hollow_purple") {
        if (characterCombatState.purpleChargeTimer > 0) return;
        characterCombatState.purpleChargeTimer = 3.0;
        st.maxCooldown = st.cooldown = lvl >= 3 ? 40 : 60;
    }
    sfx.skill();


    if (isOnline && socket) {
        socket.emit("playerSkillFx", { type: id, level: lvl, x: player.x, y: player.y });
    }
}


function computePlayerDamage(baseDamage) {
    return baseComputeDamage(baseDamage) * powerMul();
}
function baseComputeDamage(baseDamage) {
    let dmg = (Number(baseDamage) || 1) * 10;

    // 1. Trang bị Tăng Dame (+10) & Rèn luyện Tăng Dame (+5)
    const dmgEquipCount = countEffectiveEquip("uncommon_dmg");
    if (dmgEquipCount > 0) {
        dmg += dmgEquipCount * 10;
    }
    if (trainingStats.bonusDamage > 0) {
        dmg += trainingStats.bonusDamage;
    }
    if (getActiveCharacterId() === "engineer" && trainingStats.techPoints > 0) {
        dmg *= 1 + trainingStats.techPoints;
    }
    // 2. Kỹ năng Hy sinh
    const sacLvl = skillLevels.sacrifice || 0;
    if (sacLvl === 1) dmg *= 1.5;
    else if (sacLvl === 2) dmg *= 2;
    else if (sacLvl === 3) dmg *= 3;

    // 3. Kỹ năng Nước tăng lực & Cuồng bạo
    if (activeEffects.juice > 0) {
        dmg *= activeEffects.juiceMult;
    }
    if (activeEffects.berserkTimer > 0) {
        dmg *= 3;
    }


    // 4. Kỹ năng Chuỗi (dựa theo Chuỗi hiện tại killComboCount, mỗi mạng tăng 0.5% / 1% / 1.5%)
    const streakLvl = getEffectiveSkillLevel("streak");

    const currentStreak = combatState.killComboTimer > 0 ? (combatState.killComboCount || 0) : 0;
    if (streakLvl > 0 && currentStreak >= 2) {
        const perKill = streakLvl === 1 ? 0.005 : streakLvl === 2 ? 0.01 : 0.015;
        dmg *= 1 + currentStreak * perKill;
    }

    // 5. Chỉ số từ 200 Thẻ Hỗ Trợ (Sát thương, Hào quang đồng đội & Chí mạng)
    const sc = typeof getSupportCardStats === "function" ? getSupportCardStats() : {};
    let totalBonus = sc.dmgBonus || 0;
    if ((sc.allyNearbyDmgBonus || 0) > 0 && typeof hasNearbyAlly === "function" && hasNearbyAlly(220)) {
        totalBonus += sc.allyNearbyDmgBonus;
    }
    if (totalBonus > 0) dmg *= 1 + totalBonus;
    lastCritRolled = false;
    if ((sc.critChance || 0) > 0 && Math.random() < sc.critChance) {
        dmg *= 1.5 + (sc.critDmgBonus || 0);
        lastCritRolled = true;
    }
    const charId = getActiveCharacterId();
    if (charId === "baby") {
        dmg *= 0.7;
    } else if (charId === "genius") {
        dmg *= 2;
    } else if (charId === "hakari") {
        dmg *= 1.15;
    } else if (charId === "madman" && player.maxHp > 0) {
        const missingPct = Math.max(0, 1 - player.hp / player.maxHp);
        dmg *= 1 + missingPct;
    }
    if (characterCombatState.hakariJackpotTimer > 0) {
        dmg *= 1.5;
    }


    return Math.max(0.25, Math.round(dmg * 100) / 100);

}


function addFloatingText(x, y, text, color = "#ffffff") {
    if (!gameSettings.showDamageText) return;
    floatingTexts.push({
        x,
        y,
        text,
        color,
        life: 0.85
    });
}

/* =======================
   BẮN ĐẠN (TĂNG NÒNG 1/2/3/6 NÒNG) & GÂY SÁT THƯƠNG QUÁI
======================= */
function getBarrelAngles() {
    const lvl = getEffectiveSkillLevel("barrels");

    const base = player.angle;
    if (lvl === 0) return [base];
    if (lvl === 1) return [base - 0.08, base + 0.08];
    if (lvl === 2) return [base - 0.16, base, base + 0.16];
    // 3 sao: 6 nòng bao quanh nhân vật
    const angles = [];
    for (let i = 0; i < 6; i++) {
        angles.push(base + (Math.PI * 2 * i) / 6);
    }
    return angles;
}
function shootGatlingPattern() {
    if (!player.alive) return;
    const lvl = activeEffects.gatlingLevel || 1;
    const baseAngles = getBarrelAngles();
    const skillBounce = getEffectiveSkillLevel("bounce");

    const hasInfiniteBounce = hasEffectiveEquip("myth_bounce");
    const hasPoison = hasEffectiveEquip("common_poison");
    const dmg = computePlayerDamage(1);
    const shotCrit = lastCritRolled;
    const emittedBullets = [];

    let fireAngles = [];
    if (lvl === 1) {
        // 1 sao: bắn liên thanh thẳng như cũ
        fireAngles = baseAngles;
    } else if (lvl === 2) {
        // 2 sao: bắn hình quạt tròn ngay trước mặt, nhiều đạn gấp 2 lần 1 sao
        const total = Math.max(4, baseAngles.length * 2);
        const spread = Math.PI * 0.55;
        for (let i = 0; i < total; i++) {
            const offset = total === 1 ? 0 : -spread * 0.5 + (spread * i) / (total - 1);
            fireAngles.push(player.angle + offset);
        }
    } else {
        // 3 sao: bắn tỏa hình tròn xung quanh, nhiều đạn gấp 2 lần 2 sao
      const total = Math.min(16, Math.max(10, baseAngles.length * 2));
        for (let i = 0; i < total; i++) {
            fireAngles.push(player.angle + (Math.PI * 2 * i) / total);
        }
    }

    fireAngles.forEach((ang) => {
        const bx = player.x + Math.cos(ang) * (player.radius + 8);
        const by = player.y + Math.sin(ang) * (player.radius + 8);
        const speed = 640;
        const bulletObj = {
            x: bx,
            y: by,
            vx: Math.cos(ang) * speed,
            vy: Math.sin(ang) * speed,
            radius: 5,
            damage: dmg,
            bouncesLeft: hasInfiniteBounce ? 999 : skillBounce,
            infiniteBounce: hasInfiniteBounce,
            poison: hasPoison,
            life: hasInfiniteBounce ? 3.2 : 2.0,
            hitIds: new Set(),
            isRemote: false,
            isCrit: shotCrit
        };
        bullets.push(bulletObj);
        emittedBullets.push({
            x: bx,
            y: by,
            vx: bulletObj.vx,
            vy: bulletObj.vy,
            color: hasInfiniteBounce ? "#ff4757" : hasPoison ? "#22c55e" : "#f59e0b"
        });
    });

    sfx.gatling();
    if (isOnline && socket && emittedBullets.length > 0) {
        socket.emit("playerShoot", { bullets: emittedBullets });
    }
}

function shootBullet(customAngle = null, isAutoGun = false) {
    if (!player.alive) return;
    const angles = customAngle !== null ? [customAngle] : getBarrelAngles();
    if (isLN()) {
        lnBasicAttack(angles, isAutoGun);
        return;
    }
    const skillBounce = getEffectiveSkillLevel("bounce");

    const hasInfiniteBounce = hasEffectiveEquip("myth_bounce");
    const hasPoison = hasEffectiveEquip("common_poison");
    const dmg = computePlayerDamage(1);
    const shotCrit = lastCritRolled;

    const emittedBullets = [];

    angles.forEach((ang) => {
        const bx = player.x + Math.cos(ang) * (player.radius + 8);
        const by = player.y + Math.sin(ang) * (player.radius + 8);
        const speed = 640;

        const bulletObj = {
            x: bx,
            y: by,
            vx: Math.cos(ang) * speed,
            vy: Math.sin(ang) * speed,
            radius: 5,
            damage: dmg,
            bouncesLeft: hasInfiniteBounce ? 999 : skillBounce,
            infiniteBounce: hasInfiniteBounce,
            poison: hasPoison,
            life: hasInfiniteBounce ? 3.2 : 2.0,
            hitIds: new Set(),
            isRemote: false,
            isCrit: shotCrit
        };

        bullets.push(bulletObj);
        emittedBullets.push({
            x: bx,
            y: by,
            vx: bulletObj.vx,
            vy: bulletObj.vy,
            color: hasInfiniteBounce ? "#ff4757" : hasPoison ? "#22c55e" : "#00f0ff"
        });
    });

    if (!isAutoGun) {
        if (activeEffects.gatling > 0) sfx.gatling();
        else sfx.shoot();
    }

    if (isOnline && socket && emittedBullets.length > 0) {
        socket.emit("playerShoot", { bullets: emittedBullets });
    }
}

function damageEnemiesInRadius(cx, cy, radius, damage) {
    const snapshot = enemies.slice();
    for (let i = 0; i < snapshot.length; i++) {
        const e = snapshot[i];
        if (!e || e.dead || e.ghostInvisible) continue;
        if (Math.hypot(e.x - cx, e.y - cy) <= radius + e.radius) {
            const hitAng = Math.atan2(cy - e.y, cx - e.x);
            applyDamageToEnemy(e, damage, false, hitAng);
        }
    }

    for (let i = bosses.length - 1; i >= 0; i--) {
        const b = bosses[i];
        if (!b) continue;
        if (Math.hypot(b.x - cx, b.y - cy) <= radius + b.radius) {
            applyDamageToBoss(b, damage);
        }
    }
    if (sansBoss && Math.hypot(sansBoss.x - cx, sansBoss.y - cy) <= radius + sansBoss.radius) {
        applyDamageToSans(damage);
    }
}
function applyDamageToEnemy(enemy, damage, applyPoison = false, hitAngle = null) {
    if (!enemy || enemy.dead || enemy.ghostInvisible) return;
    if (enemy.angelInvulnTimer > 0) {
        addFloatingText(enemy.x, enemy.y - 16, "BẤT TỬ", "#fde047");
        return;
    }

    if (isOnline && !isRoomHost && socket) {

        socket.emit("clientDamageEnemy", {
            enemyId: enemy.id,
            damage,
            applyPoison
        });
        return;
    }

    // Khiên 1000 máu ngay trước mặt Hiệp Sĩ chặn sát thương trực diện
    if (enemy.type === "knight" && (enemy.shieldHp || 0) > 0) {
        const face = enemy.facingAngle ?? Math.atan2(player.y - enemy.y, player.x - enemy.x);
        const incoming = hitAngle !== null ? hitAngle : Math.atan2(player.y - enemy.y, player.x - enemy.x);
        const angleDiff = Math.abs(Math.atan2(Math.sin(incoming - face), Math.cos(incoming - face)));
        if (angleDiff <= 1.15) {
            enemy.shieldHp = Math.max(0, enemy.shieldHp - damage);
            sfx.hit();
            addFloatingText(
                enemy.x + Math.cos(face) * 18,
                enemy.y + Math.sin(face) * 18 - 10,
                enemy.shieldHp > 0 ? `🛡️ -${Math.round(damage * 10) / 10}` : "💥 VỠ KHIÊN!",
                "#38bdf8"
            );
            return;
        }
    }


    // Tháp phòng thủ chịu sát thương thay cho quái trong vùng 500px (không chịu thay cho tháp phòng thủ khác)
    if (enemy.type !== "def_tower") {
        const coveringTowers = enemies.filter(
            (dtow) => !dtow.dead && dtow.type === "def_tower" && Math.hypot(dtow.x - enemy.x, dtow.y - enemy.y) <= 500
        );
        if (coveringTowers.length > 0) {
            const splitDamage = Math.round((damage / coveringTowers.length) * 100) / 100;
            addFloatingText(
                enemy.x,
                enemy.y - enemy.radius - 8,
                coveringTowers.length > 1 ? `CHIA ${coveringTowers.length} THÁP!` : "THÁP CHỊU THAY!",
                "#38bdf8"
            );
            coveringTowers.forEach((tower) => {
                if (!tower.dead) {
                    applyDamageToEnemy(tower, splitDamage, false);
                }
            });
            return;
        }
    }
    // Pháp Sư Liên Kết: quái được nối dây giảm 50% sát thương nhận vào và chia sẻ máu cho nhau
    const activeLinkers = enemies.filter((lk) => !lk.dead && lk.type === "soul_linker");
    const linkedGroup = [];
    for (const lk of activeLinkers) {
        const near = enemies
            .filter((cand) => !cand.dead && cand.type !== "soul_linker" && Math.hypot(cand.x - lk.x, cand.y - lk.y) <= 300)
            .sort((a, b) => Math.hypot(a.x - lk.x, a.y - lk.y) - Math.hypot(b.x - lk.x, b.y - lk.y))
            .slice(0, 3);
        if (near.includes(enemy)) {
            near.forEach((m) => { if (!linkedGroup.includes(m)) linkedGroup.push(m); });
        }
    }
    if (linkedGroup.length > 0) {
        damage *= 0.5;
        const shareDmg = damage / linkedGroup.length;
        sfx.hit();
        linkedGroup.forEach((member) => {
            member.hp -= shareDmg;
            addFloatingText(member.x, member.y - 8, `🔗-${Math.round(shareDmg * 10) / 10}`, "#c084fc");
            if (member.hp <= 0) killEnemy(member);
        });
        return;
    }

    // Boom cảm tử khi bị bắn hạ sẽ kích hoạt đếm ngược 1s nổ
    if (enemy.type === "suicide_bomber" && enemy.hp - damage <= 0 && !enemy.bomberTriggered) {
        enemy.hp = 1;
        enemy.bomberTriggered = true;
        enemy.bomberCountdown = 1.0;
        addFloatingText(enemy.x, enemy.y - 18, "💣 1s!", "#ef4444");
        return;
    }

    enemy.hp -= damage;
    sfx.hit();
    addFloatingText(enemy.x, enemy.y - 8, `-${Math.round(damage * 100) / 100}`, "#ffd166");

    // Đạn độc: gây độc 4 giây, mỗi giây 0,25 sát thương, không cộng dồn
    if (applyPoison && enemy.hp > 0) {
        enemy.poisonTimer = 4.0;
        enemy.poisonTick = enemy.poisonTick > 0 ? enemy.poisonTick : 1.0;
    }

    if (enemy.hp <= 0) {
        killEnemy(enemy);
    }
}

function killEnemy(enemy) {
    if (!enemy || enemy.dead) return;
    enemy.dead = true;
    recordMonsterKill(enemy.type);
    stoneOnKill(enemy);
    if (voidState.frenzy > 0) voidState.mult += 0.5;
    if (isLN() && ln.armorT > 0 && ++ln.kills % 3 === 0) player.hp = Math.min(player.maxHp, player.hp + 10);
    if (isLN() && enemy.lnSun) {
        for (let i = 0; i < 6; i++) {
            const a = i * Math.PI / 3;
            bullets.push({ x: enemy.x, y: enemy.y, vx: Math.cos(a) * 460, vy: Math.sin(a) * 460, radius: 7, damage: 5, bouncesLeft: 0, life: 0.9, hitIds: new Set([enemy.id]), isRemote: false, talisman: "duong" });
        }
    }
    sfx.kill();

    const scDrop = typeof getSupportCardStats === "function" ? getSupportCardStats() : {};
    const baseCount = 2 + Math.floor(Math.random() * 4);
    const extraCoins = Math.floor(scDrop.coinAmountBonus || 0) + (Math.random() < ((scDrop.coinAmountBonus || 0) % 1) ? 1 : 0);
    const minerMult = getActiveCharacterId() === "miner" ? 2 : 1;
    const count = (baseCount + extraCoins) * minerMult;
    for (let i = 0; i < count; i++) {
        groundCoins.push({
            id: "coin_" + Date.now() + "_" + i + "_" + Math.random().toString(36).slice(2, 7),
            x: enemy.x + (Math.random() - 0.5) * 24,
            y: enemy.y + (Math.random() - 0.5) * 24,
            value: 1,
            spin: Math.random() * Math.PI * 2,
            life: 35
        });
    }
    // Slime mẹ (50 HP -> 3 con 25 HP -> 3 con 10 HP)
    if (enemy.type === "mother_slime" || enemy.type === "mid_slime") {
        const nextType = enemy.type === "mother_slime" ? "mid_slime" : "mini_slime";
        const nextHp = enemy.type === "mother_slime" ? 25 : 10;
        const nextR = enemy.type === "mother_slime" ? 17 : 11;
        for (let i = 0; i < 3; i++) {
            const ang = (Math.PI * 2 * i) / 3 + Math.random() * 0.4;
            enemies.push({
                id: Date.now() + Math.random() + i,
                type: nextType,
                x: enemy.x + Math.cos(ang) * 18,
                y: enemy.y + Math.sin(ang) * 18,
                hp: nextHp,
                maxHp: nextHp,
                speed: 110,
                radius: nextR,
                color: "#4ade80",
                points: 1,
                damage: 20,
                shootTimer: 1.0,
                poisonTimer: 0,
                poisonTick: 0,
                dead: false
            });
        }
    }

    // Slime khi chết bắn 10 viên đạn theo hình tròn, mỗi viên 10 sát thương
    if (enemy.type === "slime") {
        for (let i = 0; i < 10; i++) {
            const ang = (Math.PI * 2 * i) / 10;
            enemyBullets.push({
                x: enemy.x,
                y: enemy.y,
                vx: Math.cos(ang) * 240,
                vy: Math.sin(ang) * 240,
                radius: 5,
                damage: 10,
                life: 3.5,
                color: "#4ade80"
            });
        }
    }


    // Cập nhật hệ thống Chuỗi hạ gục (2 con trong 2s)
    if (combatState.killComboTimer > 0) {
        combatState.killComboCount += 1;
    } else {
        combatState.killComboCount = 1;
    }
    combatState.killComboTimer = combatState.killComboMaxTime;

    // Cập nhật kỹ năng Chuỗi
    if (getEffectiveSkillLevel("streak") > 0) {
        combatState.streakCount += 1;
        combatState.streakTimer = 1.5;
    }

    // Cập nhật kỹ năng Ma cà rồng
    const vampLvl = getEffectiveSkillLevel("vampire");
    if (vampLvl > 0) {
        const needed = vampLvl === 1 ? 5 : 3;
        const cd = vampLvl === 1 ? 5 : vampLvl === 2 ? 3 : 0;
        combatState.vampireKills = Math.min(needed, combatState.vampireKills + 1);
        if (combatState.vampireKills >= needed && combatState.vampireCooldown <= 0) {
            combatState.vampireKills = 0;
            combatState.vampireCooldown = cd;
            healFx.suppress++;
            player.hp = Math.min(player.maxHp, player.hp + 2.5);
            healFx.suppress--;
            addFloatingText(player.x, player.y - 22, "+2.5 HP", "#ff4757");
            spawnBloodDrain(enemy.x, enemy.y);
        }
    }

    // Cộng điểm & Rơi rương theo kỹ năng Rương kho báu
    addScore(enemy.points || 1);

    const chestLvl = getEffectiveSkillLevel("chest");

    const dropChance = (chestLvl === 0 ? 0.015 : chestLvl === 1 ? 0.04 : chestLvl === 2 ? 0.07 : 0.11) * minerMult;

    if (Math.random() < dropChance) {
        const tier = chestLvl >= 3 && Math.random() < 0.18 ? 3 : chestLvl >= 2 && Math.random() < 0.30 ? 2 : 1;
        spawnChest(enemy.x, enemy.y, tier);
    }


    tryRaiseSoulAlly(enemy, false);
    const idx = enemies.indexOf(enemy);
    if (idx !== -1) enemies.splice(idx, 1);
}

function tryRaiseSoulAlly(deadEntity, isBoss = false) {
    if (!hasEffectiveEquip("myth_soul_reaper")) return;
    if (Math.random() >= 0.10) return;
    if (soulAllies.length >= 12) soulAllies.shift();

    const baseHp = Math.max(5, Math.round((deadEntity.maxHp || 10) * 0.5));
    const rawDmg = deadEntity.damage || (isBoss ? 20 : 10);
    const baseDmg = Math.max(5, Math.round(rawDmg * 0.5));
    soulAllies.push({
        name: deadEntity.name || deadEntity.type || "Linh hồn",
        type: deadEntity.type || (isBoss ? `boss${deadEntity.tier || 1}` : "normal"),
        tier: deadEntity.tier || 0,
        x: deadEntity.x,
        y: deadEntity.y,
        hp: baseHp,
        maxHp: baseHp,
        damage: baseDmg,
        speed: Math.max(150, deadEntity.speed || 150),
        radius: Math.min(26, deadEntity.radius || 16),
        isBoss,
        attackTimer: 0,
        skillTimer: 1.0,
        spinAngle: 0,
        buffApplied: false
    });
    addFloatingText(deadEntity.x, deadEntity.y - 24, "👻 THU PHỤC LINH HỒN!", "#a855f7");
}


function addScore(basePoints, rawDirect = false) {
    let gained = basePoints;
    if (!rawDirect) {
        const scoreLvl = getEffectiveSkillLevel("scoreboost");
        if (scoreLvl === 1) gained *= 1.25;
        else if (scoreLvl === 2) gained *= 1.5;
        else if (scoreLvl === 3) gained *= 2.0;
        if (hasEffectiveEquip("rare_scoreplus")) gained *= 1.5;
    }

    if (!isOnline && offlineDifficulty === "easy") {
        gained *= 2.0;
    }

    score = Math.round((score + gained) * 100) / 100;
    scoreEl.textContent = Math.floor(score);

    if (isOnline && socket && gained > 0) {
        socket.emit("clientScoreSync", score);
    }

    if (score > bestScore) {
        bestScore = Math.floor(score);
        bestEl.textContent = bestScore;
        localStorage.setItem("survival_best", bestScore);
    }

    // Kiểm tra mốc chọn kỹ năng & +1 lượt đổi thẻ mỗi 40 điểm
    while (score >= nextSkillScore && !sansBoss) {
        nextSkillScore += skillInterval;
        skillRerollCharges += 1;
        const isFightingBoss = bosses.length > 0 || Boolean(sansBoss);
        if (!gamePaused && !isFightingBoss && activeEffects.curseSealTimer <= 0) {
            openSkillScreen();
        } else {
            pendingSkillChoices += 1;
        }
    }
    while (score >= nextSupportShopScore && !sansBoss) {
        nextSupportShopScore += 2000;
        const isFightingBoss = bosses.length > 0 || Boolean(sansBoss);
        const isAnyModalOpen =
            !skillScreen.classList.contains("hidden") ||
            !trainingScreen.classList.contains("hidden") ||
            !bossRewardScreen.classList.contains("hidden") ||
            !itemModal.classList.contains("hidden");

        if (!gamePaused && !isFightingBoss && !isAnyModalOpen && !window.supportShopOpen && typeof openSupportShopModal === "function") {
            openSupportShopModal(false);
        } else {
            pendingSupportShop += 1;
        }
    }



    // Kiểm tra xuất hiện Boss theo mốc điểm
    checkBossMilestones();
}


/* =======================
   HỆ THỐNG RƯƠNG KHO BÁU, ĐỘ HIẾM TRANG BỊ & PHẦN THƯỞNG BOSS
======================= */
function rollNormalEquipment() {
    const r = Math.random() * 100;
    let rarity = "common";
    if (r < 50) rarity = "common";          // 50%
    else if (r < 75) rarity = "uncommon"; // 25% (50 -> 75)
    else if (r < 94) rarity = "rare";     // 19% (75 -> 94)
    else if (r < 99) rarity = "legendary";// 5%  (94 -> 99)
    else rarity = "mythical";             // 1%  (99 -> 100)

    const candidates = EQUIPMENT_DB.filter((item) => item.rarity === rarity);
    return candidates[Math.floor(Math.random() * candidates.length)];
}



function rollBossEquipment() {
    // Boss: Legendary 90%, Mythical 10%
    const rarity = Math.random() < 0.90 ? "legendary" : "mythical";
    const candidates = EQUIPMENT_DB.filter((item) => item.rarity === rarity);
    return candidates[Math.floor(Math.random() * candidates.length)];
}


function spawnChest(x, y, tier = 1) {
    chests.push({
        id: Date.now() + Math.random(),
        x,
        y,
        tier,
        radius: tier === 2 ? 18 : 15,
        life: 30
    });
}

function openChest(chest) {
    if (!chest) return;
    if (isOnline && !isRoomHost && socket) {
        socket.emit("clientOpenChest", chest.id);
    }

    sfx.chest();
    if (chest.tier === 3 && !isOnline && Math.random() < 0.05) giveStone();
    spawnFx7("chest" + (chest.tier || 1), chest.x, chest.y, { scale: (chest.radius * 2.2) / 26 });
    const chestLvl = skillLevels.chest || 0;
    const bonusPoints = chest.tier === 3 ? 30 : chest.tier === 2 ? 15 : 8 + chestLvl * 4;
    addScore(bonusPoints);

    const idx = chests.indexOf(chest);
    if (idx !== -1) chests.splice(idx, 1);

    const baseDropRate = chest.tier === 3 ? 1.0 : chest.tier === 2 ? 0.20 : 0.05;
    const babyLuckBonus = getActiveCharacterId() === "baby" ? 0.85 : 0;
    const finalDropRate = Math.min(1.0, baseDropRate + (chest.tier < 3 ? trainingStats.luckLevel * 0.02 + babyLuckBonus : 0));

    if (Math.random() < finalDropRate) {
        openChestEquipmentSelection(bonusPoints);
    } else {
        showToast(`Mở rương ${chest.tier || 1}★: +${bonusPoints} điểm thưởng!`, "#38bdf8");
    }
}


function openChestEquipmentSelection(bonusPoints = 0) {
    gamePaused = true;
    const titleEl = document.getElementById("rewardScreenTitle");
    const descEl = document.getElementById("rewardScreenDesc");
    const skipBtn = document.getElementById("skipRewardBtn");
    if (titleEl) titleEl.textContent = `MỞ RƯƠNG KHO BÁU (+${bonusPoints} ĐIỂM)`;
    if (descEl) descEl.textContent = "Chọn 1 trong 5 trang bị ngẫu nhiên bên dưới";
    if (skipBtn) {
        skipBtn.classList.remove("hidden");
        skipBtn.onclick = () => {
            bossRewardScreen.classList.add("hidden");
            resumeGameIfNoModals();
        };
    }

    bossRewardCards.innerHTML = "";
    const picked = [];
    for (let i = 0; i < 5; i++) {
        let candidate = rollNormalEquipment();
        let tries = 0;
        while (candidate && picked.some((p) => p.id === candidate.id) && tries < 12) {
            candidate = rollNormalEquipment();
            tries++;
        }
        if (candidate) picked.push(candidate);
    }

    picked.forEach((item) => {
        const card = document.createElement("div");
        card.className = `skill-card rarity-${item.rarity}`;
        card.innerHTML = `
            <div class="skill-type">${item.rarityLabel}</div>
            <div class="skill-name">${item.icon} ${item.name}</div>
            <div class="skill-desc">${item.desc}</div>
        `;
        card.onclick = () => {
            addEquipmentToBag(item.id);
            showToast(`Đã nhận trang bị: [${item.rarityLabel}] ${item.name}!`, "#38bdf8");
            bossRewardScreen.classList.add("hidden");
            resumeGameIfNoModals();
        };
        bossRewardCards.appendChild(card);
    });

    bossRewardScreen.classList.remove("hidden");
}


function openBossRewardSelection(fromRemote = false) {
    if (!fromRemote && isOnline && isRoomHost && socket) {
        socket.emit("bossDefeatedReward");
    }
    gamePaused = true;
    const titleEl = document.getElementById("rewardScreenTitle");
    const descEl = document.getElementById("rewardScreenDesc");
    const skipBtn = document.getElementById("skipRewardBtn");
    if (titleEl) titleEl.textContent = "PHẦN THƯỞNG BOSS";
    if (descEl) descEl.textContent = "Chọn 1 trang bị bên dưới";
    if (skipBtn) skipBtn.classList.add("hidden");
    bossRewardCards.innerHTML = "";



    const card1 = rollBossEquipment();
    let card2 = rollBossEquipment();
    let guard = 0;
    while (card2 && card1 && card2.id === card1.id && guard < 10) {
        card2 = rollBossEquipment();
        guard++;
    }

    [card1, card2].forEach((item) => {
        if (!item) return;
        const card = document.createElement("div");
        card.className = `skill-card rarity-${item.rarity}`;
        card.innerHTML = `
            <div class="skill-type">${item.rarityLabel}</div>
            <div class="skill-name">${item.icon} ${item.name}</div>
            <div class="skill-desc">${item.desc}</div>
        `;
        card.onclick = () => {
            addEquipmentToBag(item.id);
            showToast(`Đã nhận phần thưởng Boss: ${item.name}!`, "#ec4899");
            bossRewardScreen.classList.add("hidden");
            if (
                itemModal.classList.contains("hidden") &&
                pauseScreen.classList.contains("hidden") &&
                skillScreen.classList.contains("hidden") &&
                trainingScreen.classList.contains("hidden")
            ) {
                gamePaused = false;
                lastTime = performance.now();
            }

        };
        bossRewardCards.appendChild(card);
    });

    bossRewardScreen.classList.remove("hidden");
}

/* =======================
   NHẬN SÁT THƯƠNG, KHIÊN, PHẬT TỔ & ÁO GIÁP ZEUS
======================= */
function damagePlayer(amount, sourceEnemy = null, isProjectile = false) {
    if (!player.alive || player.invuln > 0 || activeEffects.god > 0 || activeEffects.buddhaTimer > 0) {
        return;
    }



    if (hasEffectiveEquip("leg_thorns") && !isProjectile && sourceEnemy && !sourceEnemy.dead) {
        const reflectDmg = Math.max(1, Math.round(amount * 0.5 * 10) / 10);
        if (typeof sourceEnemy.tier === "number") applyDamageToBoss(sourceEnemy, reflectDmg);
        else applyDamageToEnemy(sourceEnemy, reflectDmg);
    }

    // Né tránh (bao gồm Rèn luyện + Haki quan sát)
    const isMoving = Boolean(keys["KeyW"] || keys["ArrowUp"] || keys["KeyS"] || keys["ArrowDown"] || keys["KeyA"] || keys["ArrowLeft"] || keys["KeyD"] || keys["ArrowRight"]);
    const isSprinting = Boolean(mouse.right && !player.exhausted && player.energy > 0);
    const totalDodge = getEffectiveDodge(isMoving, isSprinting);
    if (totalDodge > 0 && Math.random() < totalDodge) {
        player.invuln = 0.45;
        addFloatingText(player.x, player.y - 22, "NÉ ĐÒN!", "#38bdf8");
        return;
    }

    const isDragonAttack = (sourceEnemy && sourceEnemy.tier === 6) || bosses.some((b) => b.tier === 6);
    if (!isOnline && offlineDifficulty === "easy" && !isDragonAttack) {
        amount *= 0.5;
    }
    if (isDragonAttack && player.hp > 0) {
        const eraseHp = Math.round(player.hp * 0.20 * 100) / 100;
        player.hp = Math.max(0, Math.round((player.hp - eraseHp) * 100) / 100);
        addFloatingText(player.x, player.y - 34, `💀 XÓA -${eraseHp} HP (20%)`, "#dc2626");
    }



    // Giáp giảm sát thương (bao gồm Rèn luyện + Mình đồng gia sắt + 200 Thẻ Hỗ Trợ)
    const scDmg = typeof getSupportCardStats === "function" ? getSupportCardStats() : {};
    let elemRes = 0;
    if (sourceEnemy) {
        if (sourceEnemy.type === "witch") elemRes = scDmg.electricResist || 0;
        else if (sourceEnemy.type === "poison_zombie") elemRes = scDmg.poisonResist || 0;
        else if (sourceEnemy.tier === 6) elemRes = scDmg.fireResist || 0;
    }
    const allyRes = (scDmg.allyNearbyDmgReduce || 0) > 0 && typeof hasNearbyAlly === "function" && hasNearbyAlly(220)
        ? scDmg.allyNearbyDmgReduce : 0;
    const totalArmor = Math.min(0.85, getEffectiveArmor() + elemRes + allyRes);
    if (totalArmor > 0) {
        const reduced = amount * (1 - totalArmor);
        amount = Math.max(0.75, Math.round(reduced / 0.75) * 0.75);
    }



    if (player.weaknessTimer > 0) {
        amount = Math.max(amount, player.maxHp * 0.5);
    }

    let remaining = amount;




    // 1. Kiểm tra kỹ năng chủ động Khiên (1 sao hoặc 3 sao hấp thụ sát thương)
    if (activeEffects.shield > 0 && activeEffects.shieldHp > 0 && (activeEffects.shieldType === 1 || activeEffects.shieldType === 3)) {
        const absorbed = Math.min(activeEffects.shieldHp, remaining);
        activeEffects.shieldHp -= absorbed;
        remaining -= absorbed;
        addFloatingText(player.x, player.y - 24, `Khiên chặn ${absorbed}`, "#38bdf8");
        if (activeEffects.shieldHp <= 0) {
            activeEffects.shield = 0;
        }
        if (remaining <= 0) {
            player.invuln = 0.25;
            return;
        }
    }

    // 2. Kiểm tra trang bị Khiên Gỗ (+10 HP khiên, hết HP khiên thì vỡ)
    if (combatState.equipShieldHp > 0) {
        const effective = getEffectiveEquippedList();
        for (const entry of effective) {
            if (entry.item.id === "common_shield" && remaining > 0) {
                const absorbed = Math.min(entry.isCopy ? 10 : (entry.item.shieldHp || 10), remaining);
                if (typeof entry.item.shieldHp !== "number" || entry.item.shieldHp <= 0) {
                    entry.item.shieldHp = 10;
                }
                entry.item.shieldHp -= absorbed;
                remaining -= absorbed;
                if (entry.item.shieldHp <= 0) {
                    equippedItems[entry.slotIndex] = null;
                    showToast(entry.isCopy ? "Bản sao Khiên Gỗ đã vỡ!" : "Khiên Gỗ đã vỡ!", "#9ca3af");
                }
                recalculateEquipmentStats();
                renderInventoryUI();
                break;
            }
        }
        if (remaining <= 0) {
            player.invuln = 0.35;
            return;
        }
    }

    player.hp = Math.round((player.hp - remaining) * 100) / 100;
    player.invuln = 0.65;
    sfx.playerHit();
    addFloatingText(player.x, player.y - 18, `-${remaining} HP`, "#ff4757");

    if (player.hp <= 0 && stoneRevive()) return;
    if (player.hp <= 0) {
        // 3. Kiểm tra Phật tổ trường sinh (bất tử 5s & hồi đầy máu)
        if (hasEffectiveEquip("leg_buddha")) {
            consumeSingleUseEquip("leg_buddha");
            player.hp = 10;
            activeEffects.buddhaTimer = 5.0;
            activeEffects.buddhaHealRate = Math.max(5, (player.maxHp - 10) / 5.0);

            showToast("Phật Tổ Trường Sinh kích hoạt: Bất tử 5 giây!", "#ec4899");
            return;
        }

        // 4. Kiểm tra Áo giáp thần Zeus (hồi sinh đầy máu, sau đó mất áo giáp)
        if (hasEffectiveEquip("myth_zeus")) {
            consumeSingleUseEquip("myth_zeus");
            player.hp = player.maxHp;
            player.invuln = 3.0;
            showToast("Áo Giáp Thần Zeus hồi sinh đầy máu!", "#ef4444");
            return;
        }

        // Khi người chơi chết: lập tức giải trừ toàn bộ lời nguyền lên người chơi
        if (activeEffects.curseSealTimer > 0) {
            activeEffects.curseSealTimer = 0;
            if (activeEffects.curseSavedSkills) {
                Object.assign(skillLevels, activeEffects.curseSavedSkills);
                Object.assign(activeStates, activeEffects.curseSavedActiveSkills || {});
                activeEffects.curseSavedSkills = null;
                activeEffects.curseSavedActiveSkills = null;
                updateSlots();
            }
        }

        player.hp = 0;
        if (isOnline) {
            player.alive = false;
            player.reviveProgress = 0;
            showToast("Bạn đã ngã xuống! Chờ đồng đội vào vòng hồi sinh 10s.", "#ff4757");
        } else {
            endGame(false);
        }

    }
}
/* =======================
   QUÁI VẬT (16) & BOSS (1-3 + BOSS SANS)
======================= */
function getDifficultyMultiplier() {
    return isOnline ? onlineDifficulty : 1;
}

function spawnEnemyOfType(type) {
    // Giáo mục: tối đa 4 giáo mục trên bản đồ (đã gấp đôi từ 2)
    if (type === "bishop") {
        const bishopCount = enemies.filter((e) => e.type === "bishop").length;
        if (bishopCount >= 4) type = "normal";
    }

    const angle = Math.random() * Math.PI * 2;
 const zoom = getCameraZoom();
const dist = (Math.max(canvas.width, canvas.height) / zoom) * 0.65 + 90;
    const x = player.x + Math.cos(angle) * dist;
    const y = player.y + Math.sin(angle) * dist;
     const pactHpMult = (skillLevels.devil_pact || 0) > 0 ? 2 : 1;
 const offlineHpMult = !isOnline ? (offlineDifficulty === "easy" ? 0.5 : offlineDifficulty === "hard" ? 2.0 : 1.0) : 1.0;
 const offlineSpdMult = !isOnline && offlineDifficulty === "hard" ? 1.5 : 1.0;
 const mult = getDifficultyMultiplier() * pactHpMult * offlineHpMult;


       const configs = {
        normal: { hp: 10, speed: 120, radius: 14, color: "#44ef69", points: 1, damage: 10 },
        gunner: { hp: 10, speed: 95, radius: 15, color: "#16eaf9", points: 2, damage: 10 },
        reaper: { hp: 30, speed: 140, radius: 16, color: "#020100", points: 3, damage: 20 },
        tanker: { hp: 100, speed: 65, radius: 24, color: "#64748b", points: 2, damage: 10 },
        witch: { hp: 20, speed: 90, radius: 15, color: "#ec4899", points: 2, damage: 10 },
        cowboy: { hp: 30, speed: 105, radius: 15, color: "#b9731e", points: 3, damage: 10 },
        knight: { hp: 50, speed: 115, radius: 18, color: "#949da1", points: 4, damage: 10 },
         destroyer: { hp: 100, speed: 20, radius: 28, color: "#dc2626", points: 6, damage: 10 },
        summoner: { hp: 40, speed: 75, radius: 18, color: "#8b5cf6", points: 5, damage: 10 },
        slime: { hp: 10, speed: 65, radius: 16, color: "#4f4ade", points: 1, damage: 10 },
        ghost: { hp: 60, speed: 110, radius: 15, color: "#cbd5e1", points: 2, damage: 10 },
        bishop: { hp: 10, speed: 90, radius: 15, color: "#facc15", points: 1, damage: 10 },
        doctor: { hp: 10, speed: 85, radius: 15, color: "#10b981", points: 3, damage: 10 },
        tank: { hp: 60, speed: 40, radius: 34, color: "#3f6212", points: 3, damage: 20 },
        wolf: { hp: 30, speed: 420, radius: 15, color: "#78350f", points: 1, damage: 15 },
        curse: { hp: 1, speed: 100, radius: 17, color: "#4c1d95", points: 1, damage: 0 },
        enchanter: { hp: 40, speed: 75, radius: 17, color: "#e11d48", points: 4, damage: 10 },
        atk_tower: { hp: 80, speed: 0, radius: 22, color: "#f97316", points: 4, damage: 10 },
        def_tower: { hp: 1000, speed: 0, radius: 24, color: "#0284c7", points: 8, damage: 0 },
        absorb_tower: { hp: 120, speed: 0, radius: 23, color: "#7c3aed", points: 6, damage: 10 },
        weakness_seeker: { hp: 45, speed: 135, radius: 15, color: "#f43f5e", points: 5, damage: 0 },
        mirror_enemy: { hp: 40, speed: 80, radius: 16, color: "#e2e8f0", points: 3, damage: 10 },
        suicide_bomber: { hp: 15, speed: 195, radius: 15, color: "#f97316", points: 2, damage: 70 },
        coin_thief: { hp: 35, speed: 260, radius: 14, color: "#eab308", points: 1, damage: 0 },
        soul_linker: { hp: 60, speed: 70, radius: 17, color: "#a855f7", points: 1, damage: 10 },
        chaos_jester: { hp: 20, speed: 95, radius: 15, color: "#ec4899", points: 1, damage: 10 },
        frost_wisp: { hp: 30, speed: 110, radius: 15, color: "#38bdf8", points: 1, damage: 10 },
        web_weaver: { hp: 40, speed: 120, radius: 16, color: "#334155", points: 1, damage: 10 },
        chrono_mage: { hp: 55, speed: 80, radius: 16, color: "#0d9488", points: 1, damage: 15 },
        mother_slime: { hp: 50, speed: 110, radius: 24, color: "#22c55e", points: 3, damage: 20 },
        fallen_angel: { hp: 10, speed: 100, radius: 16, color: "#facc15", points: 2, damage: 0 }
    };
    const cfg = configs[type] || configs.normal;
    const endlessSteps = score > 20000 ? Math.floor((score - 20000) / 1000) : 0;
    const endlessMult = Math.pow(1.5, endlessSteps);
    const endlessSpeedMult = Math.min(1.75, 1 + endlessSteps * 0.06);
    const scaleSteps = Math.floor(score / 3000);
    const bonusHpByScore = type === "curse" ? 0 : scaleSteps * 10;
    const bonusDmgByScore = cfg.damage > 0 ? scaleSteps * 10 : 0;
    const finalHp = type === "curse" ? 1 : Math.round((cfg.hp + bonusHpByScore) * mult * endlessMult);
    enemies.push({
        id: Date.now() + Math.random(),
        type,
        x,
        y,
        hp: finalHp,
        maxHp: finalHp,
        speed: cfg.speed * offlineSpdMult * endlessSpeedMult,
        radius: cfg.radius,
        color: cfg.color,
        points: cfg.points,
        damage: cfg.damage > 0 ? Math.round((cfg.damage + bonusDmgByScore) * endlessMult * 100) / 100 : 0,
        shootTimer: 1.2 + Math.random(),
        dashTimer: 2.5,
        dashDuration: 0,
        dashVx: 0,
        dashVy: 0,
        ghostTimer: 5.0,
        ghostInvisible: false,
        cageCooldown: 0,
        healAuraTimer: 0,
        isHealing: false,
        shieldHp: type === "knight" ? 1000 : 0,
        maxShieldHp: type === "knight" ? 1000 : 0,
        facingAngle: Math.atan2(player.y - y, player.x - x),
        poisonTimer: 0,
        poisonTick: 0,
        dead: false
    });
}

const bossQueue = new Array(500, 1500, 3000);
const bossSpawned = {};
const pendingBossTiers = [];
function checkBossMilestones() {
    if (isOnline && !isRoomHost) return;
    // Boss thường ở mốc 500, 1500, 3000
    bossQueue.forEach((milestone, idx) => {
        const key = "boss_" + milestone;
        if (score >= milestone && !bossSpawned[key]) {
            bossSpawned[key] = true;
            const tier = idx + 1;
            if (bosses.length === 0 && !sansBoss) {
                spawnBoss(tier);
            } else {
                pendingBossTiers.push(tier);
            }
        }
    });
    // Boss Sans (Undertale) xuất hiện tại mốc 10.000 điểm
    if (score >= 10000 && !bossSpawned.sans && !sansBoss) {
        bossSpawned.sans = true;
        spawnSansBoss();
    }
    // Boss 4: Pháo Đài Dị Giới xuất hiện tại mốc 13.500 điểm
    if (score >= 13500 && !bossSpawned.boss_13500) {
        bossSpawned.boss_13500 = true;
        if (bosses.length === 0 && !sansBoss) {
            spawnBoss(4);
        } else {
            pendingBossTiers.push(4);
        }
    }

    // Boss King xuất hiện tại mốc 15.000 điểm
    if (score >= 15000 && !bossSpawned.boss_15000) {
        bossSpawned.boss_15000 = true;
        if (bosses.length === 0 && !sansBoss) {
            spawnBoss(7);
        } else {
            pendingBossTiers.push(7);
        }
    }
    // Boss 5: Ninja – Ảnh Sát xuất hiện tại mốc 17.500 điểm
    if (score >= 17500 && !bossSpawned.boss_17500) {
        bossSpawned.boss_17500 = true;
        if (bosses.length === 0 && !sansBoss) {
            spawnBoss(5);
        } else {
            pendingBossTiers.push(5);
        }
    }
    // Boss 6: Long Thần Hủy Diệt - APOCALYPSE xuất hiện tại mốc 20.000 điểm
    if (score >= 20000 && !bossSpawned.boss_20000) {
        bossSpawned.boss_20000 = true;
        if (bosses.length === 0 && !sansBoss) {
            spawnBoss(6);
        } else {
            pendingBossTiers.push(6);
        }
    }

    // Boss 8: Vũ Khí Cổ Đại xuất hiện tại mốc 23.000 điểm
    if (score >= 23000 && !bossSpawned.boss_23000) {
        bossSpawned.boss_23000 = true;
        if (bosses.length === 0 && !sansBoss) {
            spawnBoss(8);
        } else {
            pendingBossTiers.push(8);
        }
    }

    // Boss 9: Hiền Triết Tối Cao xuất hiện tại mốc 28.000 điểm
    if (score >= 28000 && !bossSpawned.boss_28000) {
        bossSpawned.boss_28000 = true;
        if (bosses.length === 0 && !sansBoss) {
            spawnBoss(9);
        } else {
            pendingBossTiers.push(9);
        }
    }

    // Mốc 30.000 điểm: Đóng băng toàn bộ chiến trường & mở Cánh Cổng Khổng Lồ triệu hồi toàn bộ Boss x5 máu
    if (score >= 30000 && !bossSpawned.gate_30000) {
        bossSpawned.gate_30000 = true;
        startGate30kBossRushCutscene();
    }
}

function startGate30kBossRushCutscene() {
    enemyBullets.length = 0;
    bullets.length = 0;
    pendingBossTiers.length = 0;
    sfx.dragonCataclysm();
    screenShakeTimer = 4.2;
    screenShakeIntensity = 14;
    showToast("🌀 CẢNH BÁO TỐI THƯỢNG: CÁNH CỔNG HỦY DIỆT 30.000 ĐIỂM ĐANG MỞ!", "#e879f9");

    gate30kCutscene = {
        timer: 0,
        duration: 4.2,
        cx: player.x,
        cy: player.y - 160,
        spawnedStep: 0,
        roster: [
            { kind: "boss", tier: 1, label: "BẠO CHÚA ĐỎ" },
            { kind: "boss", tier: 2, label: "PHÁP SƯ HẮC ÁM" },
            { kind: "boss", tier: 3, label: "CHÚA TỂ PHÂN THÂN" },
            { kind: "sans", tier: 0, label: "SANS" },
            { kind: "boss", tier: 4, label: "PHÁO ĐÀI DỊ GIỚI" },
            { kind: "boss", tier: 7, label: "KING" },
            { kind: "boss", tier: 5, label: "NINJA – ẢNH SÁT" },
            { kind: "boss", tier: 6, label: "LONG THẦN APOCALYPSE" },
            { kind: "boss", tier: 8, label: "VŨ KHÍ CỔ ĐẠI" },
            { kind: "boss", tier: 9, label: "HIỀN TRIẾT TỐI CAO" }
        ]
    };
}

function spawnOneGate30kBoss(entry, idx, total, cx, cy) {
    const ang = (Math.PI * 2 * idx) / total;
    const bx = cx + Math.cos(ang) * 140;
    const by = cy + Math.sin(ang) * 140;

    if (entry.kind === "sans") {
        if (!sansBoss) {
            const offlineMult = !isOnline ? (offlineDifficulty === "easy" ? 0.5 : offlineDifficulty === "hard" ? 2.0 : 1.0) : 1.0;
            const sansHp5x = 5000 * offlineMult * 5;
            sansArena = { cx: player.x, cy: player.y, halfW: 420, halfH: 290 };
            sansBoss = {
                name: "SANS (CỔNG x5)",
                isGate30kBoss: true,
                x: bx,
                y: by,
                homeX: sansArena.cx,
                homeY: sansArena.cy - sansArena.halfH - 65,
                introTimer: 0,
                hp: sansHp5x,
                maxHp: sansHp5x,
                radius: 24,
                side: 0,
                moveDir: 1,
                dodgeStreak: 0,
                dodgeState: "dodging",
                dodgeStateTimer: 2.5,
                attackTimer: 1.5,
                patternIndex: 0,
                soulMode: "red",
                bluePullTimer: 0,
                bluePullDirX: 0,
                bluePullDirY: 1,
                spiralAngle: 0,
                spiralTimer: 0,
                lasers: []
            };
        } else {
            sansBoss.maxHp *= 5;
            sansBoss.hp = sansBoss.maxHp;
        }
        return;
    }

    spawnBoss(entry.tier);
    const spawned = bosses[bosses.length - 1];
    if (spawned) {
        spawned.x = bx;
        spawned.y = by;
        spawned.introTimer = 0;
        spawned.maxHp = Math.round(spawned.maxHp * 5);
        spawned.hp = spawned.maxHp;
        spawned.name = `${spawned.name} [x5]`;
        spawned.isGate30kBoss = true;
    }
}

// --- HỆ THỐNG SPRITE & ANIMATION LONG THẦN (PHẦN 1) ---
const dragonSpriteSystem = {
  ready: false,
  apocalypse: {},
  baby: {},
  init() {
    if (this.ready) return;
    const states = ["idle", "move", "takeoff", "fly", "offscreen", "land", "attack", "hurt", "death"];
    states.forEach(st => {
      this.apocalypse[st] = [0, 1, 2, 3].map(f => this.renderApocalypseFrame(st, f));
    });
    ["fly", "breath", "ground", "death"].forEach(st => {
      this.baby[st] = [0, 1].map(f => this.renderBabyFrame(st, f));
    });
    this.ready = true;
  },
  renderApocalypseFrame(state, frame) {
    const c = document.createElement("canvas");
    c.width = 400;
    c.height = 400;
    const ctx = c.getContext("2d");
    ctx.translate(210, 200);

    const pulse = Math.sin((frame / 4) * Math.PI * 2);
    const wingBeat = (state === "fly" || state === "takeoff" || state === "offscreen") ? pulse * 0.34 : pulse * 0.09;
    const scale = state === "takeoff" ? 0.92 : (state === "death" ? Math.max(0.2, 1 - frame * 0.2) : 1);

    ctx.save();
    ctx.scale(scale, scale);
    if (state === "death") ctx.globalAlpha = Math.max(0.15, 1 - frame * 0.22);

    // 1. ĐUÔI DÀI 8 ĐỐT VẢY ĐEN VIỀN CAM ĐỎ + GAI ĐÔI HAI BÊN & MŨI NHỌN
    const tailSegs = [
      { x: -58, w: 18, h: 17 },
      { x: -78, w: 16, h: 15 },
      { x: -97, w: 15, h: 13 },
      { x: -115, w: 14, h: 11 },
      { x: -132, w: 13, h: 9.5 },
      { x: -148, w: 12, h: 8 },
      { x: -163, w: 11, h: 6.5 },
      { x: -178, w: 13, h: 4.5 }
    ];
    for (let i = 0; i < tailSegs.length; i++) {
      const seg = tailSegs[i];
      const sway = Math.sin(i * 0.55 + pulse * 1.2) * (1.2 + i * 0.55);
      ctx.save();
      ctx.translate(seg.x, sway);

      // Cặp gai lửa chĩa ra sau ở 2 bên mỗi đốt đuôi
      if (i < tailSegs.length - 1) {
        [-1, 1].forEach(side => {
          ctx.fillStyle = "#ff4500";
          ctx.beginPath();
          ctx.moveTo(4, side * (seg.h - 1));
          ctx.lineTo(-10, side * (seg.h + 6.5));
          ctx.lineTo(-4, side * (seg.h - 2));
          ctx.closePath();
          ctx.fill();
        });
      }

      // Đốt giáp vảy đen viền lửa cam
      ctx.fillStyle = state === "hurt" ? "#ffffff" : "#110b0d";
      ctx.strokeStyle = "#ff3d00";
      ctx.lineWidth = 2.2;
      ctx.shadowColor = "#ff3d00";
      ctx.shadowBlur = 7;
      ctx.beginPath();
      if (i === tailSegs.length - 1) {
        ctx.moveTo(8, -seg.h);
        ctx.lineTo(-22, 0);
        ctx.lineTo(8, seg.h);
      } else {
        ctx.moveTo(seg.w * 0.55, -seg.h);
        ctx.lineTo(-seg.w * 0.75, -seg.h * 0.78);
        ctx.lineTo(-seg.w * 0.5, 0);
        ctx.lineTo(-seg.w * 0.75, seg.h * 0.78);
        ctx.lineTo(seg.w * 0.55, seg.h);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Vết nứt dung nham nhỏ giữa đốt đuôi
      if (i < 4) {
        ctx.fillStyle = "#ff9100";
        ctx.beginPath();
        ctx.ellipse(-1, 0, 3.2 - i * 0.5, 1.4, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 2. ĐÔI CÁNH DƠI MÀNG CAM RỰC CÓ GÂN XƯƠNG & VUỐT CONG Ở KHỚP CÁNH
    [-1, 1].forEach(side => {
      ctx.save();
      ctx.scale(1, side);
      ctx.rotate(wingBeat);

      const wingGrad = ctx.createLinearGradient(15, 18, -30, 152);
      wingGrad.addColorStop(0, "#1c0806");
      wingGrad.addColorStop(0.32, "#7c1d0b");
      wingGrad.addColorStop(0.72, "#ea580c");
      wingGrad.addColorStop(1, "#ff9e2c");

      ctx.fillStyle = wingGrad;
      ctx.strokeStyle = "#ff5722";
      ctx.lineWidth = 2.4;
      ctx.shadowColor = "#ff3d00";
      ctx.shadowBlur = 10;

      // Màng cánh với 3 cung hõm sắc nét giống cánh dơi
      ctx.beginPath();
      ctx.moveTo(22, 22);
      ctx.quadraticCurveTo(36, 52, 42, 74); // Khớp cánh trước
      ctx.lineTo(26, 134);                  // Đỉnh nan 1
      ctx.quadraticCurveTo(10, 114, -4, 146); // Đỉnh nan 2
      ctx.quadraticCurveTo(-20, 120, -38, 138); // Đỉnh nan 3
      ctx.quadraticCurveTo(-50, 112, -68, 120); // Đỉnh nan 4
      ctx.quadraticCurveTo(-45, 76, -24, 24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Xương cánh chính màu nâu đen viền cam + vuốt cong ở khớp cánh
      ctx.strokeStyle = "#1c0a08";
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(18, 22);
      ctx.quadraticCurveTo(35, 50, 42, 74);
      ctx.stroke();

      // 4 nan xương cánh mảnh tỏa ra các đỉnh màng
      ctx.strokeStyle = "#3b1109";
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(41, 73); ctx.lineTo(26, 133);
      ctx.moveTo(39, 71); ctx.lineTo(-4, 145);
      ctx.moveTo(36, 68); ctx.lineTo(-37, 137);
      ctx.moveTo(32, 64); ctx.lineTo(-67, 119);
      ctx.stroke();

      // Móng vuốt cong rực cam ở khớp cánh
      ctx.fillStyle = "#ff5722";
      ctx.strokeStyle = "#ffab40";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(38, 70);
      ctx.quadraticCurveTo(54, 72, 60, 84);
      ctx.quadraticCurveTo(48, 78, 36, 76);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    });

    // 3. HAI CHÂN TRƯỚC 4 NGÓN VUỐT CAM RỰC
    [-1, 1].forEach(side => {
      const step = state === "move" ? pulse * 6 * side : 0;
      ctx.save();
      ctx.translate(42 + step, side * 24);
      ctx.scale(1, side);

      // Cánh tay cơ bắp tối màu viền cam
      ctx.fillStyle = "#1a0c0a";
      ctx.strokeStyle = "#ff4500";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-6, -4, 18, 12, 5);
      ctx.fill();
      ctx.stroke();

      // 4 móng vuốt xòe ra
      ctx.fillStyle = "#ff5722";
      [
        { x: 12, y: 1, dx: 9, dy: -2 },
        { x: 13, y: 4, dx: 10, dy: 2 },
        { x: 11, y: 7, dx: 8, dy: 6 },
        { x: 7, y: 8, dx: 4, dy: 8 }
      ].forEach(cl => {
        ctx.beginPath();
        ctx.moveTo(cl.x, cl.y - 1.5);
        ctx.lineTo(cl.x + cl.dx, cl.y + cl.dy);
        ctx.lineTo(cl.x, cl.y + 1.5);
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();
    });

    // 4. THÂN RỒNG BẦU DỤC VẢY ĐEN + KHE NỨT DUNG NHAM VÀNG CAM RỰC DỌC SỐNG LƯNG
    ctx.save();
    ctx.fillStyle = state === "hurt" ? "#ff8a80" : "#100a0c";
    ctx.strokeStyle = "#ff3d00";
    ctx.lineWidth = 3.2;
    ctx.shadowColor = "#ff3d00";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.ellipse(2, 0, 56, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Trục dung nham rực sáng chạy dọc lưng tới cổ
    const lavaGrad = ctx.createLinearGradient(-42, 0, 74, 0);
    lavaGrad.addColorStop(0, "#ff3d00");
    lavaGrad.addColorStop(0.45, "#ffab00");
    lavaGrad.addColorStop(0.75, "#fff176");
    lavaGrad.addColorStop(1, "#ff5722");
    ctx.strokeStyle = lavaGrad;
    ctx.shadowColor = "#ff9100";
    ctx.shadowBlur = 10;
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(-42, 0);
    ctx.lineTo(2, 0);
    ctx.lineTo(74, 0);
    ctx.stroke();

    // Các nhánh nứt dung nham tỏa sang 2 bên vảy lưng
    ctx.lineWidth = 2.4;
    const branches = [
      [-26, -15], [-26, 15],
      [-10, -21], [-10, 21],
      [6, -22], [6, 22],
      [22, -19], [22, 19],
      [38, -14], [38, 14],
      [54, -8], [54, 8]
    ];
    branches.forEach(([bx, by]) => {
      ctx.beginPath();
      ctx.moveTo(bx - 4, 0);
      ctx.lineTo(bx + 2, by * 0.55);
      ctx.lineTo(bx + 7, by);
      ctx.stroke();
    });
    ctx.restore();

    // 5. CỔ VƯƠN DÀI + 3 CẶP SỪNG / BỜM LỬA UỐN LƯỢN + ĐẦU RỒNG ĐEN MẮT VÀNG RỰC
    // Cổ vảy đen viền cam
    ctx.fillStyle = "#120a0c";
    ctx.strokeStyle = "#ff3d00";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(46, -15);
    ctx.lineTo(82, -12);
    ctx.lineTo(82, 12);
    ctx.lineTo(46, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3 cặp sừng/bờm lửa uốn lượn đối xứng sau đầu giống hệt ảnh
    [-1, 1].forEach(side => {
      ctx.save();
      ctx.scale(1, side);
      const hornConfigs = [
        { sx: 84, sy: 10, c1x: 72, c1y: 28, c2x: 56, c2y: 34, ex: 45, ey: 24, w: 4.5 },
        { sx: 80, sy: 12, c1x: 66, c1y: 23, c2x: 52, c2y: 26, ex: 42, ey: 18, w: 3.5 },
        { sx: 75, sy: 11, c1x: 60, c1y: 19, c2x: 48, c2y: 20, ex: 39, ey: 14, w: 2.8 }
      ];
      hornConfigs.forEach(h => {
        ctx.strokeStyle = "#ff3d00";
        ctx.lineWidth = h.w + 1.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(h.sx, h.sy);
        ctx.bezierCurveTo(h.c1x, h.c1y, h.c2x, h.c2y, h.ex, h.ey);
        ctx.stroke();

        ctx.strokeStyle = "#ffab00";
        ctx.lineWidth = h.w * 0.55;
        ctx.beginPath();
        ctx.moveTo(h.sx, h.sy);
        ctx.bezierCurveTo(h.c1x, h.c1y, h.c2x, h.c2y, h.ex, h.ey);
        ctx.stroke();
      });
      ctx.restore();
    });

    // Đầu rồng đen góc cạnh + hào quang cam quanh mõm
    ctx.save();
    ctx.shadowColor = "#ff5722";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#110c0e";
    ctx.strokeStyle = "#ff3d00";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(76, -15);
    ctx.lineTo(94, -18);
    ctx.lineTo(118, -7);
    ctx.quadraticCurveTo(124, 0, 118, 7);
    ctx.lineTo(94, 18);
    ctx.lineTo(76, 15);
    ctx.lineTo(83, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Sống mũi & 2 lỗ mũi phát sáng
    ctx.strokeStyle = "#3f2e32";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(86, 0);
    ctx.lineTo(115, 0);
    ctx.stroke();

    ctx.fillStyle = "#ff9100";
    ctx.beginPath();
    ctx.ellipse(113, -3.2, 2.2, 1.1, 0.25, 0, Math.PI * 2);
    ctx.ellipse(113, 3.2, 2.2, 1.1, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Đôi mắt xếch vàng rực phát sáng
    ctx.save();
    ctx.fillStyle = "#ffee58";
    ctx.shadowColor = "#ffd600";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(91, -11); ctx.lineTo(100, -7); ctx.lineTo(92, -5.5); ctx.closePath();
    ctx.moveTo(91, 11); ctx.lineTo(100, 7); ctx.lineTo(92, 5.5); ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Miệng tụ cầu lửa khi dùng kỹ năng tấn công
    if (state === "attack") {
      ctx.fillStyle = "#ffab00";
      ctx.shadowColor = "#ff3d00";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(124, 0, 10 + pulse * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    return c;
  },



  renderBabyFrame(state, frame) {
    const c = document.createElement("canvas");
    c.width = 120;
    c.height = 120;
    const ctx = c.getContext("2d");
    ctx.translate(60, 60);

    const flap = state === "ground" ? 0.45 : (frame === 0 ? 1 : 0.58);
    if (state === "death") ctx.globalAlpha = frame === 0 ? 0.85 : 0.45;

    // 1. Đuôi Rồng Con
    ctx.strokeStyle = "#aa00ff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-18, 0);
    ctx.lineTo(-42, frame === 0 ? -8 : 8);
    ctx.stroke();

    // 2. Đôi cánh màng Rồng Con
    [-1, 1].forEach(side => {
      ctx.fillStyle = "#2b0818";
      ctx.strokeStyle = "#d500f9";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, side * 6);
      ctx.lineTo(-16, side * 44 * flap);
      ctx.lineTo(14, side * 36 * flap);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // 3. Thân, đầu, sừng & mắt phát sáng
    ctx.fillStyle = "#14060d";
    ctx.strokeStyle = "#ff1744";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(2, 0, 22, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = state === "breath" ? "#ff9100" : "#ea80fc";
    ctx.beginPath();
    ctx.arc(16, -4, 2.5, 0, Math.PI * 2);
    ctx.arc(16, 4, 2.5, 0, Math.PI * 2);
    ctx.fill();

    return c;
  }

};

function spawnKingSummonedBosses(king) {
    const offlineHpMult = !isOnline ? (offlineDifficulty === "easy" ? 0.5 : offlineDifficulty === "hard" ? 2.0 : 1.0) : 1.0;
    const offlineSpdMult = !isOnline && offlineDifficulty === "hard" ? 1.5 : 1.0;
    const mult = getDifficultyMultiplier() * offlineHpMult;
    const defs = [
        { tier: 1, name: "BẠO CHÚA ĐỎ (TRIỆU HỒI)", hp: 500, spd: 100, radius: 36, color: "#dc2626" },
        { tier: 2, name: "PHÁP SƯ HẮC ÁM (TRIỆU HỒI)", hp: 3750, spd: 110, radius: 36, color: "#9333ea" },
        { tier: 3, name: "CHÚA TỂ PHÂN THÂN (TRIỆU HỒI)", hp: 2500, spd: 120, radius: 36, color: "#0284c7" }
    ];

    defs.forEach((d, i) => {
        const ang = (Math.PI * 2 * i) / 3 + Math.random() * 0.4;
        bosses.push({
            id: Date.now() + Math.random() + i,
            tier: d.tier,
            phase: 1,
            splitStage: 0,
            name: d.name,
            x: king.x + Math.cos(ang) * 110,
            y: king.y + Math.sin(ang) * 110,
            hp: d.hp * mult,
            maxHp: d.hp * mult,
            speed: d.spd * offlineSpdMult,
            radius: d.radius,
            color: d.color,
            shootTimer: 1.5,
            summonTimer: 3.0,
            dashCooldown: 1.0,
            chargeTimer: 0,
            dashTimer: 0,
            dashVx: 0,
            dashVy: 0,
            dashBulletTimer: 0,
            stunTimer: 0,
            isClone: false,
            isKingSummon: true
        });
    });
    showToast("👑 KING TRIỆU HỒI BOSS 1, 2, 3 (50% MÁU)!", "#facc15");
}

function spawnBoss(tier) {
    const offlineHpMult = !isOnline ? (offlineDifficulty === "easy" ? 0.5 : offlineDifficulty === "hard" ? 2.0 : 1.0) : 1.0;
    const offlineSpdMult = !isOnline && offlineDifficulty === "hard" ? 1.5 : 1.0;
    const mult = tier === 6 ? 1 : getDifficultyMultiplier() * offlineHpMult;
    const names = ["BẠO CHÚA ĐỎ", "PHÁP SƯ HẮC ÁM", "CHÚA TỂ PHÂN THÂN", "PHÁO ĐÀI DỊ GIỚI", "NINJA – ẢNH SÁT", "LONG THẦN HỦY DIỆT - APOCALYPSE", "KING", "VŨ KHÍ CỔ ĐẠI", "HIỀN TRIẾT TỐI CAO"];
    const baseHp = tier === 1 ? 1000 : tier === 2 ? 7500 : tier === 3 ? 5000 : tier === 4 ? 25000 : tier === 5 ? 60000 : tier === 6 ? 100000 : tier === 7 ? 50000 : tier === 8 ? 40000 : 80000;

    const baseSpd = tier === 4 ? 100 : tier === 5 ? 160 : tier === 6 ? 200 : tier === 7 ? 115 : tier === 8 ? 130 : tier === 9 ? 245 : (90 + tier * 10);
    const radius = tier === 4 ? 128 : tier === 5 ? 22 : tier === 6 ? 185 : tier === 7 ? 38 : tier === 8 ? 52 : tier === 9 ? 36 : 36;
    const color = tier === 1 ? "#dc2626" : tier === 2 ? "#9333ea" : tier === 3 ? "#0284c7" : tier === 4 ? "#38bdf8" : tier === 5 ? "#a855f7" : tier === 6 ? "#991b1b" : tier === 7 ? "#eab308" : tier === 8 ? "#38bdf8" : "#a855f7";
    sfx.bossSpawn();
    showToast(`CẢNH BÁO: ${names[tier - 1] || "BOSS"} ĐÃ XUẤT HIỆN! (${Math.round(baseHp * mult).toLocaleString()} HP)`, "#ef4444");

    const newBoss = {
        id: Date.now() + Math.random(),
        tier,
        phase: 1,
        splitStage: 0,
        name: names[tier - 1] || `BOSS ${tier}`,
        x: player.x + 360,
        y: player.y,
        hp: baseHp * mult,
        maxHp: baseHp * mult,
        speed: tier === 6 ? baseSpd : baseSpd * offlineSpdMult,
        radius,
        color,
        shootTimer: 1.5,
        summonTimer: 3.0,
        dashCooldown: 1.0,
        chargeTimer: 0,
        dashTimer: 0,
        dashVx: 0,
        dashVy: 0,
        dashBulletTimer: 0,
        fortressPhase: 1,
        fortressPhaseTimer: 10.0,
        hasShield: true,
        offscreen: false,
        shootFanTimer: 0.9,
        meteorSpawnTimer: 0.48,
        meteorsDropped: 0,
        shurikenTimer: 3.5,
        shurikenSpiralAngle: 0,
        shadowSlashTimer: 5.5,
        shadowSlashWarn: 0,
        shadowSlashAngle: 0,
        lightningPrisonTimer: 11.0,
        cloneSkillTimer: 9.0,
        phase2CloneTimer: 14.0,
        flightState: "ground",
        flightTimer: 8.5,
        offscreenDuration: 0,
        landingTargetX: 0,
        landingTargetY: 0,
        skillCooldown: 1.1,
        summonCooldown: 6.5,
        activeSkill: null,
        wingAnim: 0,
        facingAngle: Math.PI,
        swordTimer: 1.0,
        kingSummonTimer: 15.0,
        stunTimer: 0,
        isClone: false
    };

    bosses.push(newBoss);
    if (tier === 4 || tier === 6) {
        enemies.length = 0;
        spiderWebs.length = 0;
        spiderEggs.length = 0;
    }
    if (tier === 7) {
        spawnKingSummonedBosses(newBoss);
    }

}


function applyDamageToBoss(boss, damage) {
    if (!boss) return;
    if (boss.tier === 6) {
        if (boss.flightState === "offscreen") return;
        damage = Math.min(damage, 50);
    }

    if (boss.tier === 4) {

        if (boss.offscreen) return;
        if (boss.hasShield) {
            addFloatingText(boss.x - 70, boss.y, "🛡️ KHIÊN BẢO VỆ!", "#38bdf8");
            return;
        }
    }
    if (boss.tier === 5 && ninjaCloneMode && ninjaCloneMode.active) {
        return;
    }
    if (boss.tier === 8 && boss.hp > boss.maxHp * 0.5) {
        const techTotal = typeof getTotalTechPoints === "function" ? getTotalTechPoints() : (trainingStats.techPoints || 0);
        const armorFactor = Math.min(1.15, 0.75 + techTotal * 0.3);
        damage *= armorFactor;
    }
    if (boss.tier === 9) {
        damage = Math.min(damage, 50);
    }

    if (isOnline && !isRoomHost && socket) {
        socket.emit("clientDamageBoss", { bossId: boss.id, damage });
        return;
    }
    boss.hp -= damage;
    sfx.hit();
    addFloatingText(boss.x, boss.y - 20, `-${Math.round(damage * 100) / 100}`, "#ff6b81");

    if (boss.hp <= 0) {
        recordMonsterKill("boss" + boss.tier);
        dropShard();
        if (boss.tier === 6) {
            triggerBossDeathEffect(boss.x, boss.y, "#ff5722", boss.name || "LONG THẦN APOCALYPSE");
            const idx = bosses.indexOf(boss);
            if (idx !== -1) bosses.splice(idx, 1);
            babyDragons.forEach((bd) => {
                bd.fleeing = true;
                bd.fleeTimer = 1.6;
            });
            dragonPortals.length = 0;
            dragonEffects.length = 0;
            sfx.dragonDeath();
            screenShakeTimer = 2.2;
            screenShakeIntensity = 12;
            dragonDeathCutscene = { x: boss.x, y: boss.y, timer: 0, duration: 2.3, isGate30kBoss: Boolean(boss.isGate30kBoss) };
            return;
        }


        if (boss.tier === 4) {
            fortressTurrets.length = 0;
            fortressLasers.length = 0;
        } else if (boss.tier === 5) {
            lightningWalls.length = 0;
            ninjaClones.length = 0;
            ninjaCloneMode = null;
        }
        const idx = bosses.indexOf(boss);
        if (idx !== -1) bosses.splice(idx, 1);




        if (boss.tier === 3) {
            const hpScale = boss.isKingSummon ? 0.5 : 1.0;

            if (boss.splitStage === 0) {
                const splitHp1 = 2500 * hpScale;
                showToast(`Chúa Tể Phân Thân tách thành 3 bản sao (${splitHp1} HP)!`, "#38bdf8");
                for (let i = 0; i < 3; i++) {
                    const ang = (Math.PI * 2 * i) / 3;
                    bosses.push({
                        id: Date.now() + Math.random() + i,
                        tier: 3,
                        splitStage: 1,
                        name: "Bản Sao Boss (Cấp 1)",
                        x: boss.x + Math.cos(ang) * 85,
                        y: boss.y + Math.sin(ang) * 85,
                        hp: splitHp1,
                        maxHp: splitHp1,
                        speed: 115,
                        radius: 28,
                        color: "#0ea5e9",
                        shootTimer: 1.5,
                        summonTimer: 3.0,
                        isClone: true,
                        isKingSummon: Boolean(boss.isKingSummon)
                    });
                }
            } else if (boss.splitStage === 1) {
                const splitHp2 = 1000 * hpScale;
                showToast(`Bản sao vỡ thành 3 bản sao nhỏ (${splitHp2} HP)!`, "#7dd3fc");
                for (let i = 0; i < 3; i++) {
                    const ang = (Math.PI * 2 * i) / 3;
                    bosses.push({
                        id: Date.now() + Math.random() + i,
                        tier: 3,
                        splitStage: 2,
                        name: "Bản Sao Boss (Cấp 2)",
                        x: boss.x + Math.cos(ang) * 65,
                        y: boss.y + Math.sin(ang) * 65,
                        hp: splitHp2,
                        maxHp: splitHp2,
                        speed: 125,
                        radius: 21,
                        color: "#38bdf8",
                        shootTimer: 1.6,
                        summonTimer: 3.0,
                        isClone: true,
                        isKingSummon: Boolean(boss.isKingSummon)
                    });
                }
            } else if (!boss.isKingSummon) {
                addScore(25);
            }

            const remainingNormalTier3 = bosses.some((b) => b.tier === 3 && !b.isKingSummon);
            if (!boss.isKingSummon && !remainingNormalTier3 && !boss.isGate30kBoss) {
                addScore(300);
                openBossRewardSelection();
            }
            checkGate30kVictory();
            if (bosses.length === 0 && pendingBossTiers.length > 0 && !sansBoss) {
                const nextTier = pendingBossTiers.shift();
                spawnBoss(nextTier);
            }
        } else {
            if (!boss.isKingSummon && !boss.isGate30kBoss) {
                addScore(100 * boss.tier);
                openBossRewardSelection();
            }
            checkGate30kVictory();
            if (bosses.length === 0 && pendingBossTiers.length > 0 && !sansBoss) {
                const nextTier = pendingBossTiers.shift();
                spawnBoss(nextTier);
            }
        }

    }
}
/* =======================
   BOSS SANS — UNDERTALE (MỐC 10.000 ĐIỂM)
======================= */
function spawnSansBoss() {
    if (sansBoss || sansDeathCutscene) return;
    // Xóa tất cả quái khác trên bản đồ
    enemies.length = 0;
    bosses.length = 0;
    minions.length = 0;
    enemyBullets.length = 0;
    witchMarks.length = 0;

    // Tạo đấu trường hình chữ nhật xung quanh người chơi
    const arenaHalfW = 340;
    const arenaHalfH = 230;
    sansArena = {
        cx: player.x,
        cy: player.y,
        halfW: arenaHalfW,
        halfH: arenaHalfH
    };

    // Sans xuất hiện giữa màn hình nói thoại, nói xong mới về vị trí bên ngoài đấu trường
    const battleHomeX = sansArena.cx;
    const battleHomeY = sansArena.cy - sansArena.halfH - 65;
    sansBoss = {
        name: "SANS",
        x: player.x,
        y: player.y - 30,
        homeX: battleHomeX,
        homeY: battleHomeY,
        introTimer: 16.0,
        introMaxTimer: 16.0,
        introLines: [
            { start: 0.0, end: 4.0, text: "hôm nay là một ngày đẹp trời..." },
            { start: 4.0, end: 8.0, text: "chim hót, hoa nở..." },
            { start: 8.0, end: 12.2, text: "vào những ngày như thế này, những kẻ như ngươi..." },
            { start: 12.2, end: 15.2, text: "nên cháy rụi dưới địa ngục.", darkEyes: true }
        ],
        voiceTick: 0,
        hp: 5000 * (!isOnline ? (offlineDifficulty === "easy" ? 0.5 : offlineDifficulty === "hard" ? 2.0 : 1.0) : 1.0),
        maxHp: 5000 * (!isOnline ? (offlineDifficulty === "easy" ? 0.5 : offlineDifficulty === "hard" ? 2.0 : 1.0) : 1.0),
        radius: 24,

        side: 0,
        moveDir: 1,
        dodgeStreak: 0,
        dodgeState: "dodging",
        dodgeStateTimer: 2.5,
        attackTimer: 1.5,
        patternIndex: 0,
        soulMode: "red",
        bluePullTimer: 0,
        bluePullDirX: 0,
        bluePullDirY: 1,
        spiralAngle: 0,
        spiralTimer: 0,
        lasers: []
    };

    sfx.bossSpawn();
    showToast("SANS ĐÃ XUẤT HIỆN! BẠN SẼ CÓ MỘT KHOẢNG THỜI GIAN TỒI TỆ...", "#ef4444");
}

function trySansDodgeBullet(bullet) {
    if (!sansBoss) return false;

    // Có lúc né liên tục, có lúc đứng yên nhận nhiều đòn
    let dodgeChance = sansBoss.dodgeState === "dodging" ? 0.72 : 0.15;
    if (sansBoss.dodgeStreak >= 6) dodgeChance = 0.08;

    if (Math.random() < dodgeChance) {
        sansBoss.dodgeStreak += 1;
        const shift = (Math.random() < 0.5 ? -1 : 1) * 65;
        if (sansBoss.side === 0 || sansBoss.side === 2) {
            sansBoss.x = Math.max(
                sansArena.cx - sansArena.halfW,
                Math.min(sansArena.cx + sansArena.halfW, sansBoss.x + shift)
            );
        } else {
            sansBoss.y = Math.max(
                sansArena.cy - sansArena.halfH,
                Math.min(sansArena.cy + sansArena.halfH, sansBoss.y + shift)
            );
        }
        addFloatingText(sansBoss.x, sansBoss.y - 26, "MISS", "#ffffff");
        return true;
    }

    sansBoss.dodgeStreak = 0;
    return false;
}
function applyDamageToSans(damage, canDodge = false) {
    if (!sansBoss || sansDeathCutscene) return;
    if (isOnline && !isRoomHost && socket) {
        socket.emit("clientDamageSans", { damage, canDodge });
        return;
    }
    if (sansBoss.dodging) {
        addFloatingText(sansBoss.x, sansBoss.y - 26, "MISS", "#ffffff");
        return;
    }

    sansBoss.hp -= damage;
    sfx.hit();
    addFloatingText(sansBoss.x, sansBoss.y - 24, `-${Math.round(damage * 100) / 100}`, "#38bdf8");

    if (sansBoss.hp <= 0 && !sansBoss.outroStarted) {
        sansBoss.hp = 1;
        sansBoss.outroStarted = true;
        sansBoss.outroTimer = 4.2;
        sansBoss.outroMaxTimer = 4.2;
        sansBoss.outroText = "chà... thế là hết thật rồi... papyrus, em có muốn ăn gì không...";
        sansBoss.voiceTick = 0;
        sansBoss.lasers = [];
        sansBoss.soulMode = "red";
        sansBoss.bluePullTimer = 0;
        sansBoss.spiralTimer = 0;
        enemyBullets.length = 0;
        sfx.hit();
        addFloatingText(sansBoss.x, sansBoss.y - 36, "9999999", "#ef4444");
        return;
    }

    if (sansBoss.hp <= 0) {
        recordMonsterKill("sans");
        addScore(1000, true);
        enemyBullets.length = 0;

        // Khởi tạo hoạt cảnh Sans hóa trái tim xanh dương đảo ngược, nứt & vỡ trong không gian tối đen
        sansDeathCutscene = {
            timer: 0,
            startX: sansBoss.x,
            startY: sansBoss.y,
            crackStep: 0,
            shards: [],
            shattered: false,
            isGate30kBoss: Boolean(sansBoss.isGate30kBoss)
        };
        sansBoss = null;

        sansArena = null;
    }

}
function triggerSansAttackPattern() {
    if (!sansBoss || !sansArena) return;
    const isTired = sansBoss.hp <= sansBoss.maxHp * 0.25;
    const patterns = isTired
        ? ["blaster_wheel", "multi_slam", "bone_wave", "menu_bones", "final_combo"]
        : [
            "opening_slam",
            "bone_wave",
            "multi_slam",
            "menu_bones",
            "blaster_wheel",
            "platforming_bones",
            "bone_pillars",
            "blue_bones",
            "blaster_circle",
            "bone_wall",
            "gaster_blaster",
            "cross_laser",
            "blue_soul",
            "center_spiral",
            "final_combo"
        ];
    const pat = patterns[sansBoss.patternIndex % patterns.length];
    sansBoss.patternIndex += 1;

    const { cx, cy, halfW, halfH } = sansArena;

    if (pat === "bone_wave") {
        // 1. Sóng xương uốn lượn hình sin trên & dưới
        for (let i = 0; i < 14; i++) {
            const waveY = Math.sin(i * 0.65) * 62;
            const sx = cx - halfW - 30 - i * 44;
            enemyBullets.push(
                { x: sx, y: cy - 85 + waveY, vx: 235, vy: 0, radius: 9, damage: 40, life: 5.5, color: "#ffffff", isBone: true, isKarma: true },
                { x: sx, y: cy + 85 + waveY, vx: 235, vy: 0, radius: 9, damage: 40, life: 5.5, color: "#ffffff", isBone: true, isKarma: true }
            );
        }
        showToast("🌊 SÓNG XƯƠNG UỐN LƯỢN: Luồn lách theo nhịp sóng!", "#f8fafc");
        return;
    } else if (pat === "multi_slam") {
        // 2. Đập tường liên hoàn 4 hướng kèm gai xương trồi lên tại tường đập
        sansBoss.multiSlamQueue = [
            { x: 0, y: 1 },
            { x: 1, y: 0 },
            { x: 0, y: -1 },
            { x: -1, y: 0 }
        ];
        sansBoss.soulMode = "blue";
        sansBoss.bluePullTimer = 0.55;
        sansBoss.slamDamageDone = false;
        sansBoss.bluePullDirX = 0;
        sansBoss.bluePullDirY = 1;
        showToast("💙 ĐẬP TƯỜNG 4 HƯỚNG LIÊN HOÀN!", "#3b82f6");
        return;
    } else if (pat === "blaster_wheel") {
        // 3. Vòng xoay Gaster Blaster 3 vòng (36 khẩu) cảnh báo nối đuôi theo thứ tự
        sfx.sansLaser();
        const dist = Math.max(halfW, halfH) + 55;
        for (let k = 0; k < 36; k++) {
            const ang = (Math.PI * 2 * k) / 12;
            const bx = cx + Math.cos(ang) * dist;
            const by = cy + Math.sin(ang) * dist;
            sansBoss.lasers.push({
                x1: bx, y1: by, x2: cx - Math.cos(ang) * dist, y2: cy - Math.sin(ang) * dist,
                appearDelay: k * 0.12,
                warnTimer: 0.5, fireTimer: 0.26, width: 24,
                blasterX: bx, blasterY: by, blasterAngle: ang + Math.PI
            });
        }
        sansBoss.attackTimer = 5.2;
        showToast("🌀 VÒNG XOAY GASTER BLASTER (3 VÒNG): Chạy vòng tròn theo tia!", "#38bdf8");
        return;

    } else if (pat === "menu_bones") {
        // 4. Xương thanh HUD / Menu bò sát mép trên & mép dưới đấu trường
        for (let i = 0; i < 12; i++) {
            const offset = i * 52;
            enemyBullets.push(
                { x: cx - halfW - 20 - offset, y: cy - halfH + 14, vx: 260, vy: 0, radius: 10, damage: 40, life: 4.5, color: "#facc15", isBone: true, isKarma: true },
                { x: cx + halfW + 20 + offset, y: cy + halfH - 14, vx: -260, vy: 0, radius: 10, damage: 40, life: 4.5, color: "#facc15", isBone: true, isKarma: true }
            );
        }
        showToast("⚠️ XƯƠNG MENU HUD: Tránh xa mép trên & dưới khung!", "#facc15");
        return;
    }

    if (pat === "opening_slam") {
        // Đòn mở đầu kinh điển: Đập xuống -> Cột xương trồi lên -> 2 Gaster Blaster bắn chéo
        sansBoss.soulMode = "blue";
        sansBoss.bluePullTimer = 0.7;
        sansBoss.slamDamageDone = false;
        sansBoss.bluePullDirX = 0;
        sansBoss.bluePullDirY = 1;
        for (let x = cx - halfW + 24; x <= cx + halfW - 24; x += 28) {
            enemyBullets.push({ x, y: cy + halfH + 35, vx: 0, vy: -195, radius: 10, damage: 40, life: 1.5, color: "#ffffff", isBone: true, isKarma: true });
        }
        sfx.sansLaser();
        [-1, 1].forEach((dir) => {
            sansBoss.lasers.push({
                x1: cx + dir * (halfW + 45), y1: cy - halfH + 30,
                x2: cx - dir * (halfW + 45), y2: cy + halfH - 30,
                warnTimer: 0.85, fireTimer: 0.45, width: 28,
                blasterX: cx + dir * (halfW + 45), blasterY: cy - halfH + 30,
                blasterAngle: Math.atan2(halfH * 2 - 60, -dir * (halfW * 2 + 90))
            });
        });
        showToast("💀 ĐÒN MỞ MÀN CỦA SANS: Né cột xương & Blaster!", "#ef4444");
    } else if (pat === "bone_pillars") {
        // Cột xương từ trên & dưới trồi vào giữa đấu trường
        for (let i = -4; i <= 4; i++) {
            const bx = cx + i * 74;
            const fromTop = i % 2 === 0;
            enemyBullets.push({
                x: bx, y: fromTop ? cy - halfH - 25 : cy + halfH + 25,
                vx: 0, vy: fromTop ? 260 : -260,
                radius: 12, damage: 40, life: 2.2, color: "#ffffff", isBone: true, isKarma: true
            });
        }
        showToast("🦴 CỘT XƯƠNG ĐỊA NGỤC!", "#f8fafc");
    } else if (pat === "blaster_circle") {
        // Vòng tròn 8 đầu rồng Gaster Blaster xoay bao vây đấu trường
        sfx.sansLaser();
        for (let k = 0; k < 8; k++) {
            const ang = (Math.PI * 2 * k) / 8 + sansBoss.patternIndex * 0.2;
            const dist = Math.max(halfW, halfH) + 55;
            const bx = cx + Math.cos(ang) * dist;
            const by = cy + Math.sin(ang) * dist;
            sansBoss.lasers.push({
                x1: bx, y1: by, x2: cx - Math.cos(ang) * dist, y2: cy - Math.sin(ang) * dist,
                warnTimer: 0.65 + k * 0.08, fireTimer: 0.4, width: 24,
                blasterX: bx, blasterY: by, blasterAngle: ang + Math.PI
            });
        }
        showToast("🐉 BÃO GASTER BLASTER BAO VÂY!", "#38bdf8");
    } else if (pat === "platforming_bones") {
        // Xương trượt ngược chiều hàng trên & hàng dưới đặc trưng bản gốc
        for (let i = 0; i < 6; i++) {
            const offset = i * 68;
            enemyBullets.push({
                x: cx - halfW - 25 - offset, y: cy - halfH + 42, vx: 230, vy: 0,
                radius: 9, damage: 40, life: 4.5, color: "#ffffff", isBone: true, isKarma: true
            });
            enemyBullets.push({
                x: cx + halfW + 25 + offset, y: cy + halfH - 42, vx: -230, vy: 0,
                radius: 9, damage: 40, life: 4.5, color: "#ffffff", isBone: true, isKarma: true
            });
        }
        showToast("🦴 PLATFORMING BONES: Lách qua khe xương trên/dưới!", "#f8fafc");

    } else if (pat === "blue_bones") {

        // Xương xanh dương (đứng yên để né) hoặc Xương cam (di chuyển để né)
        const fromLeft = Math.random() < 0.5;
        const startX = fromLeft ? cx - halfW - 25 : cx + halfW + 25;
        const vx = fromLeft ? 235 : -235;
        const roll = Math.random();
        const boneType = roll < 0.45 ? "blue" : roll < 0.9 ? "orange" : "white";
        const boneColor = boneType === "blue" ? "#38bdf8" : boneType === "orange" ? "#fb923c" : "#ffffff";
        for (let y = cy - halfH + 16; y <= cy + halfH - 16; y += 22) {
            enemyBullets.push({
                x: startX,
                y,
                vx,
                vy: 0,
                radius: 8,
                damage: 40,
                life: 4.0,
                color: boneColor,
                isBone: true,
                isBlueBone: boneType === "blue",
                isOrangeBone: boneType === "orange"
            });
        }
        if (boneType === "blue") showToast("💧 XƯƠNG XANH: Đứng yên để né!", "#38bdf8");
        else if (boneType === "orange") showToast("🔥 XƯƠNG CAM: Di chuyển xuyên qua để né!", "#fb923c");
    } else if (pat === "bone_wall") {

        const gapY = cy + (Math.random() - 0.5) * (halfH * 1.2);
        const gapSize = 80;
        const fromLeft = Math.random() < 0.5;
        const startX = fromLeft ? cx - halfW - 20 : cx + halfW + 20;
        const vx = fromLeft ? 245 : -245;

        for (let y = cy - halfH + 15; y <= cy + halfH - 15; y += 24) {
            if (Math.abs(y - gapY) < gapSize * 0.5) continue;
            enemyBullets.push({
                x: startX,
                y,
                vx,
                vy: 0,
                radius: 8,
                damage: 40,
                life: 4.0,
                color: "#f8fafc",
                isBone: true
            });
        }

    } else if (pat === "gaster_blaster") {
        sfx.sansLaser();
        for (let i = 0; i < 4; i++) {
            const ang = Math.atan2(player.y - cy, player.x - cx) + (i - 1.5) * 0.48;
            const dist = Math.max(halfW, halfH) + 55;
            const bx = cx + Math.cos(ang) * dist;
            const by = cy + Math.sin(ang) * dist;
            sansBoss.lasers.push({
                x1: bx,
                y1: by,
                x2: cx - Math.cos(ang) * dist,
                y2: cy - Math.sin(ang) * dist,
                warnTimer: 0.72,
                fireTimer: 0.45,
                width: 24,
                blasterX: bx,
                blasterY: by,
                blasterAngle: ang + Math.PI
            });
        }
    } else if (pat === "cross_laser") {
        sfx.sansLaser();
        sansBoss.lasers.push(
            {
                x1: cx - halfW - 25,
                y1: cy - halfH - 25,
                x2: cx + halfW + 25,
                y2: cy + halfH + 25,
                warnTimer: 0.75,
                fireTimer: 0.5,
                width: 26,
                blasterX: cx - halfW - 25,
                blasterY: cy - halfH - 25,
                blasterAngle: Math.atan2(halfH, halfW)
            },
            {
                x1: cx + halfW + 25,
                y1: cy - halfH - 25,
                x2: cx - halfW - 25,
                y2: cy + halfH + 25,
                warnTimer: 0.75,
                fireTimer: 0.5,
                width: 26,
                blasterX: cx + halfW + 25,
                blasterY: cy - halfH - 25,
                blasterAngle: Math.atan2(halfH, -halfW)
            }
        );
    } else if (pat === "blue_soul") {
        sansBoss.soulMode = "blue";
        sansBoss.bluePullTimer = 2.0;
        sansBoss.slamDamageDone = false;
        const dirs = [
            { x: 0, y: 1 },
            { x: 0, y: -1 },
            { x: 1, y: 0 },
            { x: -1, y: 0 }
        ];
        const chosen = dirs[Math.floor(Math.random() * dirs.length)];
        sansBoss.bluePullDirX = chosen.x;
        sansBoss.bluePullDirY = chosen.y;
        showToast("💙 BLUE SOUL: Đập tường trọng lực!", "#3b82f6");
    } else if (pat === "center_spiral") {
        sansBoss.spiralTimer = 3.2;
        sansBoss.spiralAngle = 0;
    } else if (pat === "final_combo") {
        sfx.sansLaser();
        sansBoss.soulMode = "red";
        for (let k = 0; k < 6; k++) {
            const ang = (Math.PI * 2 * k) / 6;
            const dist = Math.max(halfW, halfH) + 50;
            const bx = cx + Math.cos(ang) * dist;
            const by = cy + Math.sin(ang) * dist;
            sansBoss.lasers.push({
                x1: bx,
                y1: by,
                x2: cx - Math.cos(ang) * dist,
                y2: cy - Math.sin(ang) * dist,
                warnTimer: 0.85,
                fireTimer: 0.5,
                width: 24,
                blasterX: bx,
                blasterY: by,
                blasterAngle: ang + Math.PI
            });
        }
    }
}

/* =======================
   CẬP NHẬT BOSS SANS & ĐẤU TRƯỜNG
======================= */
function distanceToSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}
function updateBoss4Fortress(b, dx, dy, nx, ny, dist, dt, targetPlayer = player) {
    const zoom = getCameraZoom();
    const viewHalfW = (canvas.width * 0.5) / zoom;
    b.radius = 128;

    b.fortressPhaseTimer = (b.fortressPhaseTimer ?? 10.0) - dt;
    if (b.fortressPhaseTimer <= 0) {
        b.fortressPhaseTimer = 10.0;
        if (b.fortressPhase === 1) {
            b.fortressPhase = 2;
            b.hasShield = false;
            b.offscreen = false;
            showToast("⚠️ PHÁO ĐÀI DỊ GIỚI: MẤT KHIÊN — TRIỆU HỒI QUÁI!", "#f97316");
        } else if (b.fortressPhase === 2) {
            if (b.hp < b.maxHp * 0.5) {
                b.fortressPhase = 3;
                b.hasShield = false;
                b.offscreen = true;
                b.meteorsDropped = 0;
                b.meteorSpawnTimer = 0.25;
                showToast("☄️ PHÁO ĐÀI RỜI BẢN ĐỒ — MƯA 20 THIÊN THẠCH!", "#ef4444");
            } else {
                b.fortressPhase = 1;
                b.hasShield = true;
                b.offscreen = false;
                showToast("🛡️ PHÁO ĐÀI DỊ GIỚI: KÍCH HOẠT KHIÊN BẢO VỆ!", "#38bdf8");
            }
        } else {
            b.fortressPhase = 1;
            b.hasShield = true;
            b.offscreen = false;
            showToast("🛡️ PHÁO ĐÀI DỊ GIỚI QUAY LẠI CHIẾN TRƯỜNG!", "#38bdf8");
        }
    }
    if (b.fortressPhase === 3) {
        b.x = targetPlayer.x + viewHalfW + 600;
        b.y = targetPlayer.y;
        b.meteorSpawnTimer -= dt;
        if (b.meteorSpawnTimer <= 0 && b.meteorsDropped < 20) {
            b.meteorSpawnTimer = 0.48;
            b.meteorsDropped += 1;
            const ang = Math.random() * Math.PI * 2;
            const rDist = 60 + Math.random() * 360;
            enemyMeteors.push({
                x: targetPlayer.x + Math.cos(ang) * rDist,
                y: targetPlayer.y + Math.sin(ang) * rDist,
                radius: 95,
                timer: 0.9,
                maxTimer: 0.9,
                damage: 50
            });
        }
        return;
    }

    // Cố định sát mép phải màn hình người chơi mục tiêu
    b.x = targetPlayer.x + viewHalfW + b.radius * 0.34;
    b.y += (targetPlayer.y - b.y) * Math.min(1, 2.5 * dt);

    if (b.fortressPhase === 1) {
        b.hasShield = true;
        b.shootFanTimer -= dt;
        if (b.shootFanTimer <= 0 && targetPlayer.alive) {
            b.shootFanTimer = 1.05;
            const centerAim = Math.atan2(targetPlayer.y - b.y, targetPlayer.x - b.x);

            const total = 10;
            const spread = Math.PI * 0.52;
            for (let k = 0; k < total; k++) {
                // Viên số 5 (index 4) luôn nhắm thẳng vào vị trí người chơi
                const ang = k === 4 ? centerAim : centerAim - spread * 0.5 + (spread * k) / (total - 1);
                enemyBullets.push({
                    x: b.x - b.radius * 0.65,
                    y: b.y,
                    vx: Math.cos(ang) * 360,
                    vy: Math.sin(ang) * 360,
                    radius: 7,
                    damage: 20,
                    life: 4.5,
                    color: "#c084fc"
                });
            }
        }
    } else if (b.fortressPhase === 2) {
        b.hasShield = false;
        b.summonTimer -= dt;
        if (b.summonTimer <= 0) {
            b.summonTimer = 0.85;
            const pool = ["normal", "gunner", "reaper", "tanker", "witch", "cowboy", "knight", "destroyer", "slime", "wolf"];
            for (let s = 0; s < 2; s++) {
                const pick = pool[Math.floor(Math.random() * pool.length)];
                const spawnY = b.y + (Math.random() - 0.5) * 180;
                const spawnX = b.x - b.radius - 20;
                spawnEnemyOfType(pick);
                const lastE = enemies[enemies.length - 1];
                if (lastE) {
                    lastE.x = spawnX;
                    lastE.y = spawnY;
                }
            }
        }
    }
}
function updateBoss5Ninja(b, dx, dy, nx, ny, dt, targetPlayer = player) {
    if (b.stunTimer > 0) {
        b.stunTimer -= dt;
        return;
    }


    if (b.phase === 1 && b.hp <= b.maxHp * 0.5) {
        b.phase = 2;
        showToast("⚠️ NINJA – ẢNH SÁT: ẢNH PHÂN THÂN LIÊN HOÀN!", "#c084fc");
        startNinjaPhase2Clones(b);
    }

    if (ninjaCloneMode && ninjaCloneMode.active) return;

    b.x += nx * b.speed * dt;
    b.y += ny * b.speed * dt;

    b.shurikenTimer -= dt;
    if (b.shurikenTimer <= 0) {
        b.shurikenTimer = 4.2;
        b.shurikenSpiralAngle += 0.45;
        for (let k = 0; k < 16; k++) {
            const a = b.shurikenSpiralAngle + (Math.PI * 2 * k) / 16;
            enemyBullets.push({
                x: b.x + Math.cos(a) * b.radius,
                y: b.y + Math.sin(a) * b.radius,
                vx: Math.cos(a) * 340, vy: Math.sin(a) * 340,
                radius: 7, damage: b.phase === 2 ? 40 : 30, life: 3.8, color: "#e2e8f0"
            });
        }
    }

    if (b.shadowSlashWarn > 0) {
        b.shadowSlashWarn -= dt;
        if (b.shadowSlashWarn <= 0) {
            sfx.clickSlash();
            for (let s = 0; s < 10; s++) {
                const off = s * 24;
                const spread = (Math.random() - 0.5) * 0.05;
                enemyBullets.push({
                    x: b.x - Math.cos(b.shadowSlashAngle) * off,
                    y: b.y - Math.sin(b.shadowSlashAngle) * off,
                    vx: Math.cos(b.shadowSlashAngle + spread) * 640,
                    vy: Math.sin(b.shadowSlashAngle + spread) * 640,
                    radius: 7, damage: b.phase === 2 ? 40 : 30, life: 2.5, color: "#c084fc"
                });
            }
        }
    } else {
        b.shadowSlashTimer -= dt;
        if (b.shadowSlashTimer <= 0 && player.alive) {
            b.shadowSlashTimer = 6.5;
            b.shadowSlashWarn = 1.0;
            b.shadowSlashAngle = Math.atan2(dy, dx);
        }
    }
    b.lightningPrisonTimer -= dt;
    if (b.lightningPrisonTimer <= 0 && targetPlayer.alive) {
        b.lightningPrisonTimer = 13.0;
        spawnNinjaLightningPrison(targetPlayer.x, targetPlayer.y, b.phase === 2 ? 40 : 30);
        showToast("⚡ LÔI THUẬT: LÔI NGỤC KHÓA THẾ!", "#38bdf8");
    }

    b.cloneSkillTimer -= dt;
    if (b.cloneSkillTimer <= 0 && targetPlayer.alive) {
        b.cloneSkillTimer = 11.0;
        spawnNinjaPhase1Clones(b, targetPlayer);
    }


    if (b.phase === 2) {
        b.phase2CloneTimer -= dt;
        if (b.phase2CloneTimer <= 0) {
            b.phase2CloneTimer = 16.0;
            startNinjaPhase2Clones(b);
        }
    }
}

function spawnFortressTurretWave(boss) {
    fortressTurrets.length = 0;
    for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6;
        fortressTurrets.push({
            id: Date.now() + Math.random() + i,
            x: boss.x + Math.cos(ang) * 230,
            y: boss.y + Math.sin(ang) * 230,
            radius: 22, hp: 200, maxHp: 200, shootTimer: 0.4 + i * 0.15
        });
    }
}

function spawnNinjaLightningPrison(cx, cy, dmg) {
    lightningWalls.length = 0;
    const s = 210;
    [
        { x1: cx - s, y1: cy - s, x2: cx + s, y2: cy - s },
        { x1: cx + s, y1: cy - s, x2: cx + s, y2: cy + s },
        { x1: cx + s, y1: cy + s, x2: cx - s, y2: cy + s },
        { x1: cx - s, y1: cy + s, x2: cx - s, y2: cy - s },
        { x1: cx - s, y1: cy, x2: cx + s, y2: cy },
        { x1: cx, y1: cy - s, x2: cx, y2: cy + s }
    ].forEach((seg) => {
        lightningWalls.push({ ...seg, warnTimer: 1.0, activeTimer: 4.5, damage: dmg });
    });
}
function spawnNinjaPhase1Clones(boss, targetPlayer = player) {
    ninjaClones.length = 0;
    const behindAng = Math.random() * Math.PI * 2;
    boss.x = targetPlayer.x + Math.cos(behindAng) * 165;
    boss.y = targetPlayer.y + Math.sin(behindAng) * 165;

    for (let i = 0; i < 3; i++) {
        const ang = (Math.PI * 2 * i) / 3 + 0.5;
        ninjaClones.push({
            id: Date.now() + Math.random() + i,
            x: targetPlayer.x + Math.cos(ang) * 190,
            y: targetPlayer.y + Math.sin(ang) * 190,

            radius: boss.radius, hp: 150, maxHp: 150, speed: 145,
            shootTimer: 1.0 + i * 0.4, damage: 30, isPhase2Clone: false, isReal: false
        });
    }
}

function startNinjaPhase2Clones(boss) {
    ninjaClones.length = 0;
    const realIndex = Math.floor(Math.random() * 5);
    ninjaCloneMode = { active: true, bossId: boss.id, timer: 10.0, realIndex };

    for (let i = 0; i < 5; i++) {
        const ang = (Math.PI * 2 * i) / 5;
        ninjaClones.push({
            id: Date.now() + Math.random() + i,
            x: player.x + Math.cos(ang) * 230,
            y: player.y + Math.sin(ang) * 230,
            radius: boss.radius, hp: 99999, maxHp: 99999, speed: 155,
            shootTimer: 1.2 + i * 0.25, damage: 40, isPhase2Clone: true, isReal: i === realIndex
        });
    }
}

function handleNinjaPhase2CloneHit(clone) {
    if (!ninjaCloneMode || !ninjaCloneMode.active) return;
    const boss = bosses.find((b) => b.id === ninjaCloneMode.bossId);
    if (!boss) {
        ninjaCloneMode = null;
        ninjaClones.length = 0;
        return;
    }

    if (clone.isReal) {
        ninjaCloneMode = null;
        ninjaClones.length = 0;
        boss.x = clone.x;
        boss.y = clone.y;
        boss.stunTimer = 2.0;
        addFloatingText(boss.x, boss.y - 45, "PHÁ VỠ PHÂN THÂN! (CHOÁNG 2s)", "#22c55e");
        showToast("Đã tìm ra bản thể thật! Ninja bị choáng 2 giây!", "#22c55e");
    } else {
        addFloatingText(clone.x, clone.y - 30, "BÓNG GIẢ PHÁT NỔ!", "#ef4444");
        if (player.alive && Math.hypot(player.x - clone.x, player.y - clone.y) <= 165) {
            damagePlayer(30);
        }
        ninjaClones.forEach((c) => {
            const a = Math.random() * Math.PI * 2;
            c.x = player.x + Math.cos(a) * 220;
            c.y = player.y + Math.sin(a) * 220;
        });
    }
}

function updateFortressAndNinjaEntities(dt) {
    if (activeEffects.timestop > 0 && !bosses.some((b) => b.tier === 4)) return;

    for (let i = fortressTurrets.length - 1; i >= 0; i--) {
        const tr = fortressTurrets[i];
        tr.shootTimer -= dt;
        if (tr.shootTimer <= 0 && player.alive) {
            tr.shootTimer = 1.6;
            const aim = Math.atan2(player.y - tr.y, player.x - tr.x);
            enemyBullets.push({
                x: tr.x, y: tr.y,
                vx: Math.cos(aim) * 350, vy: Math.sin(aim) * 350,
                radius: 6, damage: 30, life: 3.5, color: "#f97316"
            });
        }
    }

    for (let i = fortressLasers.length - 1; i >= 0; i--) {
        const lz = fortressLasers[i];
        if (lz.warnTimer > 0) {
            lz.warnTimer -= dt;
            continue;
        }
        lz.fireTimer -= dt;
        lz.dmgTick = (lz.dmgTick || 0) + dt;
        if (lz.dmgTick >= 0.1) {
            lz.dmgTick = 0;
            const endX = lz.x + Math.cos(lz.angle) * 1400;
            const endY = lz.y + Math.sin(lz.angle) * 1400;
            if (player.alive && distanceToSegment(player.x, player.y, lz.x, lz.y, endX, endY) <= player.radius + 14) {
                player.invuln = 0;
                damagePlayer(30);
            }
        }
        if (lz.fireTimer <= 0) fortressLasers.splice(i, 1);
    }

    for (let i = lightningWalls.length - 1; i >= 0; i--) {
        const lw = lightningWalls[i];
        if (lw.warnTimer > 0) {
            lw.warnTimer -= dt;
            continue;
        }
        lw.activeTimer -= dt;
        if (player.alive && distanceToSegment(player.x, player.y, lw.x1, lw.y1, lw.x2, lw.y2) <= player.radius + 8) {
            damagePlayer(lw.damage);
        }
        if (lw.activeTimer <= 0) lightningWalls.splice(i, 1);
    }

    if (ninjaCloneMode && ninjaCloneMode.active) {
        ninjaCloneMode.timer -= dt;
        if (ninjaCloneMode.timer <= 0) {
            const boss = bosses.find((b) => b.id === ninjaCloneMode.bossId);
            if (boss && player.alive) {
                showToast("⚠️ HẾT THỜI GIAN! LIÊN HOÀN ẢNH TRẢM!", "#ef4444");
                ninjaClones.forEach((cl) => {
                    const a = Math.atan2(player.y - cl.y, player.x - cl.x);
                    for (let s = 0; s < 3; s++) {
                        enemyBullets.push({
                            x: cl.x, y: cl.y,
                            vx: Math.cos(a + (s - 1) * 0.12) * 580,
                            vy: Math.sin(a + (s - 1) * 0.12) * 580,
                            radius: 7, damage: 40, life: 2.5, color: "#f43f5e"
                        });
                    }
                });
                if (ninjaClones[0]) {
                    boss.x = ninjaClones[0].x;
                    boss.y = ninjaClones[0].y;
                }
            }
            ninjaCloneMode = null;
            ninjaClones.length = 0;
        }
    }

    for (let i = ninjaClones.length - 1; i >= 0; i--) {
        const cl = ninjaClones[i];
        if (!player.alive) continue;
        const ang = Math.atan2(player.y - cl.y, player.x - cl.x);
        cl.x += Math.cos(ang) * cl.speed * dt;
        cl.y += Math.sin(ang) * cl.speed * dt;
        cl.shootTimer -= dt;
        if (cl.shootTimer <= 0) {
            cl.shootTimer = 2.0;
            enemyBullets.push({
                x: cl.x, y: cl.y,
                vx: Math.cos(ang) * 390, vy: Math.sin(ang) * 390,
                radius: 6, damage: cl.damage, life: 3.0, color: "#a855f7"
            });
        }
    }
}

function triggerApocalypseSkill(b, target) {
    const isEnraged = b.hp <= b.maxHp * 0.5;
    const cdScale = (isEnraged ? 0.65 : 1.0) * 0.5;
    const skills = ["flamethrower", "tail_sweep", "fireballs", "lightning", "wing_gust", "claw_slash", "cataclysm", "meteor_rain"];
    const chosen = skills[Math.floor(Math.random() * skills.length)];
    const aim = Math.atan2(target.y - b.y, target.x - b.x);
    b.facingAngle = aim;

    if (chosen === "flamethrower") {
        sfx.dragonFlame();
        b.activeSkill = { type: "flamethrower", charge: 0.225, duration: 2.2, angle: aim, tick: 0 };
    } else if (chosen === "tail_sweep") {
        sfx.dragonTail();
        b.activeSkill = { type: "tail_sweep", charge: 0.175, duration: 0.25, angle: aim, hitDone: false };
    } else if (chosen === "fireballs") {
        sfx.dragonFireball();
        b.activeSkill = { type: "fireballs", charge: 0.175, shotsLeft: 12, shotTimer: 0, angle: aim };
    } else if (chosen === "lightning") {
        sfx.dragonLightning();
        const strikes = [];
        for (let i = 0; i < 7; i++) {
            const offAng = Math.random() * Math.PI * 2;
            const offR = i === 0 ? 0 : 65 + Math.random() * 190;
            strikes.push({
                x: target.x + Math.cos(offAng) * offR,
                y: target.y + Math.sin(offAng) * offR,
                radius: 75,
                warn: 0.35,
                flash: 0
            });
        }
        dragonEffects.push({ type: "lightning_zone", strikes });
        b.skillCooldown = 1.9 * cdScale;
    } else if (chosen === "wing_gust") {
        sfx.dragonWingWind();
        b.activeSkill = { type: "wing_gust", charge: 0.2, duration: 0.35, angle: aim, hitDone: false };
    } else if (chosen === "claw_slash") {
        sfx.dragonClaw();
        b.activeSkill = { type: "claw_slash", charge: 0.175, duration: 0.25, angle: aim, hitDone: false };
    } else if (chosen === "cataclysm") {
        sfx.dragonCataclysm();
        screenShakeTimer = 1.6;
        screenShakeIntensity = 8;
        b.activeSkill = { type: "cataclysm", charge: 0.625, x: target.x, y: target.y, radius: 360 };
    } else if (chosen === "meteor_rain") {
        sfx.dragonCataclysm();
        for (let m = 0; m < 6; m++) {
            const a = (Math.PI * 2 * m) / 6 + Math.random() * 0.4;
            const d = m === 0 ? 0 : 80 + Math.random() * 170;
            enemyMeteors.push({
                x: target.x + Math.cos(a) * d,
                y: target.y + Math.sin(a) * d,
                radius: 90,
                timer: 0.4 + m * 0.06,
                maxTimer: 0.4 + m * 0.06,
                damage: 45
            });
        }
        b.skillCooldown = 2.0 * cdScale;
    }
}




function triggerApocalypseSummon(b) {
    const aliveCount = babyDragons.filter((bd) => !bd.fleeing && bd.hp > 0).length;
    if (aliveCount >= 10) return;

    const hpPct = b.hp / b.maxHp;
    const desiredCount = hpPct > 0.75 ? 3 : hpPct > 0.50 ? 4 : hpPct > 0.25 ? 5 : 10;
    const toSpawn = Math.min(desiredCount, 10 - aliveCount);
    if (toSpawn <= 0) return;

    const portalCount = Math.min(3, Math.max(1, Math.min(toSpawn, 1 + Math.floor(Math.random() * 3))));
    const createdPortals = [];
    for (let p = 0; p < portalCount; p++) {
        const ang = (Math.PI * 2 * p) / portalCount + Math.random() * 0.6;
        const dist = 175 + Math.random() * 145;
        const portal = {
            id: Date.now() + Math.random() + p,
            x: b.x + Math.cos(ang) * dist,
            y: b.y + Math.sin(ang) * dist,
            life: toSpawn * 0.55 + 1.2,
            scale: 1
        };
        dragonPortals.push(portal);
        createdPortals.push(portal);
    }

    for (let i = 0; i < toSpawn; i++) {
        const portal = createdPortals[i % createdPortals.length];
        babyDragons.push({
            id: Date.now() + Math.random() + i,
            x: portal.x,
            y: portal.y,
            hp: 100,
            maxHp: 100,
            speed: 145,
            radius: 17,
            spawnDelay: i * 0.45,
            awakeningTimer: 1.4,
            mode: "air",
            modeTimer: 6 + Math.random() * 3,
            attackCooldown: 1.5,
            flameTimer: 0,
            flameAngle: 0,
            flameTick: 0,
            fleeing: false,
            fleeTimer: 0,
            fallingDead: false,
            fallTimer: 0
        });
    }
    showToast(`🌀 LONG THẦN MỞ CỔNG TRIỆU HỒI ${toSpawn} RỒNG CON!`, "#c084fc");
}
function updateBoss6Apocalypse(b, dx, dy, nx, ny, dt, targetPlayer = player) {
    b.stunTimer = 0;
    b.slowTimer = 0;
    b.wingAnim = (b.wingAnim || 0) + dt * (b.flightState === "ground" ? 4.2 : 9.5);
    const target = { x: targetPlayer.x, y: targetPlayer.y };

    // Animation xuất hiện của Long Thần (3.2 giây)
    if (b.introTimer === undefined) {
        b.introTimer = 3.2;
        b.introRoared = false;
        sfx.dragonPortal();
    }
    if (b.introTimer > 0) {
        b.introTimer -= dt;
        b.facingAngle = Math.atan2(dy, dx);
        const progress = 1 - Math.max(0, b.introTimer / 3.2);

        // Nhịp 1: Hạt năng lượng hút xoáy vào cổng triệu hồi
        if (progress < 0.45 && Math.random() < 0.7) {
            const ang = Math.random() * Math.PI * 2;
            const dist = 120 + Math.random() * 90;
            dragonEffects.push({
                type: "charge_particle",
                x: b.x + Math.cos(ang) * dist,
                y: b.y + Math.sin(ang) * dist,
                tx: b.x,
                ty: b.y,
                color: Math.random() < 0.5 ? "#f97316" : "#facc15",
                life: 0.35,
                maxLife: 0.35
            });
        }

        // Nhịp 2: Đúng mốc 45% (1.44s) bung sóng xung kích & gầm vang
        if (progress >= 0.45 && !b.introRoared) {
            b.introRoared = true;
            sfx.dragonRoar();
            screenShakeTimer = 0.65;
            screenShakeIntensity = 12;
            dragonEffects.push({
                type: "landing_shockwave",
                x: b.x,
                y: b.y,
                radius: 260,
                life: 0.65,
                maxLife: 0.65
            });
        }
        return;
    }


    if (b.flightState === "airborne") {
        b.flapSoundTimer = (b.flapSoundTimer || 0) - dt;
        if (b.flapSoundTimer <= 0) {
            b.flapSoundTimer = 0.55;
            sfx.dragonWingFlap();
        }
    }

    if (b.flightState === "offscreen") {
        b.offscreenDuration -= dt;
        b.x = player.x;
        b.y = player.y - 1800;
        if (b.offscreenDuration <= 0) {
            b.flightState = "landing";
            b.landingTargetX = target.x;
            b.landingTargetY = target.y;
            b.flightTimer = 0.95;
            sfx.dragonFlyby();
        }
        return;
    }

    if (b.flightState === "landing") {
        b.flightTimer -= dt;
        b.x = b.landingTargetX;
        b.y = b.landingTargetY - Math.max(0, b.flightTimer) * 780;
        if (b.flightTimer <= 0) {
            b.flightState = "ground";
            b.flightTimer = 9 + Math.random() * 5;
            b.x = b.landingTargetX;
            b.y = b.landingTargetY;
            screenShakeTimer = 0.65;
            screenShakeIntensity = 14;
            sfx.dragonLand();
            dragonEffects.push({ type: "landing_shockwave", x: b.x, y: b.y, radius: 280, life: 0.55, maxLife: 0.55 });
            if (player.alive && Math.hypot(player.x - b.x, player.y - b.y) <= 280 + player.radius) {
                damagePlayer(20, b, false);
                const pushAng = Math.atan2(player.y - b.y, player.x - b.x);
                player.x += Math.cos(pushAng) * 155;
                player.y += Math.sin(pushAng) * 155;
            }

        }
        return;
    }

    if (b.activeSkill) {
        const sk = b.activeSkill;
        if (sk.charge > 0) {
            sk.charge -= dt;
            if (Math.random() < 0.45) {
                const ang = Math.random() * Math.PI * 2;
                const dist = 55 + Math.random() * 45;
                dragonEffects.push({
                    type: "charge_particle",
                    x: b.x + Math.cos(ang) * dist,
                    y: b.y + Math.sin(ang) * dist,
                    tx: b.x + Math.cos(b.facingAngle || 0) * 60,
                    ty: b.y + Math.sin(b.facingAngle || 0) * 60,
                    color: sk.type === "lightning" ? "#c084fc" : sk.type === "wing_gust" ? "#38bdf8" : "#ff9100",
                    life: 0.25,
                    maxLife: 0.25
                });
            }

            if (sk.type === "cataclysm" && sk.charge <= 0) {
                screenShakeTimer = 0.85;
                screenShakeIntensity = 15;
                sfx.dragonCataclysm();
                dragonEffects.push({ type: "cataclysm_boom", x: sk.x, y: sk.y, radius: sk.radius, life: 0.75, maxLife: 0.75 });
                if (player.alive && Math.hypot(player.x - sk.x, player.y - sk.y) <= sk.radius + player.radius) {
                    damagePlayer(50, b, false);
                }
                b.activeSkill = null;
                b.skillCooldown = 1.5;
            }
            return;
        }

        if (sk.type === "flamethrower") {
            sk.duration -= dt;
            sk.tick -= dt;
            const desiredAim = Math.atan2(target.y - b.y, target.x - b.x);
            const diff = Math.atan2(Math.sin(desiredAim - sk.angle), Math.cos(desiredAim - sk.angle));
            sk.angle += diff * Math.min(1, 1.8 * dt);
            b.facingAngle = sk.angle;

            // 4. Khói bị lửa nhuộm cam bay lên (khí nóng nâng khói)
            if (Math.random() < 7 * dt) {
                const sd = 110 + Math.random() * 330;
                dragonEffects.push({
                    type: "fire_smoke",
                    x: b.x + Math.cos(sk.angle) * sd + (Math.random() - 0.5) * 50,
                    y: b.y + Math.sin(sk.angle) * sd + (Math.random() - 0.5) * 50,
                    vx: (Math.random() - 0.5) * 22,
                    vy: -34 - Math.random() * 26,
                    r: 5 + Math.random() * 4,
                    life: 1.5,
                    maxLife: 1.5
                });
            }
            // 5. Vệt cháy bám trên mặt đất dọc đường lửa quét qua
            sk.burnTick = (sk.burnTick || 0) - dt;
            if (sk.burnTick <= 0 && dragonEffects.length < 320) {
                sk.burnTick = 0.14;
                const bd2 = 140 + Math.random() * 340;
                dragonEffects.push({
                    type: "burn_mark",
                    x: b.x + Math.cos(sk.angle) * bd2 + (Math.random() - 0.5) * 40,
                    y: b.y + Math.sin(sk.angle) * bd2 + (Math.random() - 0.5) * 40,
                    r: 16 + Math.random() * 10,
                    seed: Math.floor(Math.random() * 1000),
                    life: 3.4,
                    maxLife: 3.4
                });
            }
            if (Math.random() < 0.7) {
                const rDist = 70 + Math.random() * 290;
                const spread = (Math.random() - 0.5) * 65;
                dragonEffects.push({
                    type: "ember_spark",
                    x: b.x + Math.cos(sk.angle) * rDist - Math.sin(sk.angle) * spread,
                    y: b.y + Math.sin(sk.angle) * rDist + Math.cos(sk.angle) * spread,
                    vx: Math.cos(sk.angle) * 140 + (Math.random() - 0.5) * 60,
                    vy: Math.sin(sk.angle) * 140 - 40,
                    life: 0.35,
                    maxLife: 0.35
                });
            }
            if (sk.tick <= 0 && player.alive) {
                sk.tick = 0.16;
                sfx.dragonFlame();
                const endX = b.x + Math.cos(sk.angle) * 480;
                const endY = b.y + Math.sin(sk.angle) * 480;
                if (distanceToSegment(player.x, player.y, b.x, b.y, endX, endY) <= 68 + player.radius) {
                    damagePlayer(35, b, true);
                    player.burnFxTimer = 1.4;
                    if (!sk.lastBurnPlayer || sk.lastBurnPlayer <= 0) {
                        sk.lastBurnPlayer = 0.6;
                        dragonEffects.push({ type: "burn_mark", x: player.x, y: player.y + 6, r: 22, seed: Math.floor(Math.random() * 1000), life: 4.0, maxLife: 4.0 });
                    }
                }
                if (sk.lastBurnPlayer > 0) sk.lastBurnPlayer -= 0.16;
            }
            if (sk.duration <= 0) { b.activeSkill = null; b.skillCooldown = 0.95; }
        } else if (sk.type === "tail_sweep") {
            if (!sk.hitDone) {
                sk.hitDone = true;
                screenShakeTimer = 0.35;
                screenShakeIntensity = 9;
                dragonEffects.push({ type: "tail_arc", x: b.x, y: b.y, angle: sk.angle, radius: 260, life: 0.45, maxLife: 0.45 });
                if (player.alive && Math.hypot(player.x - b.x, player.y - b.y) <= 260 + player.radius) {
                    damagePlayer(30, b, false);
                    player.x += Math.cos(sk.angle) * 160;
                    player.y += Math.sin(sk.angle) * 160;
                }
                for (let k = 0; k < 8; k++) {
                    const ringAng = sk.angle + (Math.PI * 2 * k) / 8;
                    enemyBullets.push({
                        x: b.x + Math.cos(ringAng) * 90,
                        y: b.y + Math.sin(ringAng) * 90,
                        vx: Math.cos(ringAng) * 340,
                        vy: Math.sin(ringAng) * 340,
                        radius: 10,
                        damage: 20,
                        life: 3.0,
                        color: "#ff5722"
                    });
                }
            }
            sk.duration -= dt;
            if (sk.duration <= 0) { b.activeSkill = null; b.skillCooldown = 0.85; }
        } else if (sk.type === "fireballs") {
            sk.shotTimer -= dt;
            if (sk.shotTimer <= 0 && sk.shotsLeft > 0) {
                sk.shotTimer = 0.05;
                sk.shotsLeft -= 1;
                sfx.dragonFireball();
                const spread = (Math.random() - 0.5) * 0.45;
                const ang = Math.atan2(target.y - b.y, target.x - b.x) + spread;
                enemyBullets.push({
                    x: b.x + Math.cos(ang) * (b.radius + 10),
                    y: b.y + Math.sin(ang) * (b.radius + 10),
                    vx: Math.cos(ang) * 440,
                    vy: Math.sin(ang) * 440,
                    radius: 12,
                    damage: 22,
                    life: 3.6,
                    color: "#f97316",
                    isDragonFireball: true
                });
            }
            if (sk.shotsLeft <= 0) { b.activeSkill = null; b.skillCooldown = 0.9; }
        } else if (sk.type === "wing_gust") {
            if (!sk.hitDone) {
                sk.hitDone = true;
                screenShakeTimer = 0.35;
                screenShakeIntensity = 8;
                dragonEffects.push({ type: "wing_wind", x: b.x, y: b.y, angle: sk.angle, length: 450, life: 0.55, maxLife: 0.55 });
                const endX = b.x + Math.cos(sk.angle) * 450;
                const endY = b.y + Math.sin(sk.angle) * 450;
                if (player.alive && distanceToSegment(player.x, player.y, b.x, b.y, endX, endY) <= 110 + player.radius) {
                    damagePlayer(20, b, false);
                    player.x += Math.cos(sk.angle) * 190;
                    player.y += Math.sin(sk.angle) * 190;
                }
            }
            sk.duration -= dt;
            if (sk.duration <= 0) { b.activeSkill = null; b.skillCooldown = 0.9; }
        } else if (sk.type === "claw_slash") {
            if (!sk.hitDone) {
                sk.hitDone = true;
                dragonEffects.push({ type: "claw_marks", x: b.x, y: b.y, angle: sk.angle, radius: 240, life: 0.45, maxLife: 0.45 });
                const endX = b.x + Math.cos(sk.angle) * 240;
                const endY = b.y + Math.sin(sk.angle) * 240;
                if (player.alive && distanceToSegment(player.x, player.y, b.x, b.y, endX, endY) <= 82 + player.radius) {
                    damagePlayer(30, b, false);
                }
                [-0.22, 0, 0.22].forEach((off) => {
                    const slashAng = sk.angle + off;
                    enemyBullets.push({
                        x: b.x + Math.cos(slashAng) * 110,
                        y: b.y + Math.sin(slashAng) * 110,
                        vx: Math.cos(slashAng) * 520,
                        vy: Math.sin(slashAng) * 520,
                        radius: 11,
                        damage: 25,
                        life: 2.8,
                        color: "#ef4444"
                    });
                });
            }
            sk.duration -= dt;
            if (sk.duration <= 0) { b.activeSkill = null; b.skillCooldown = 0.85; }
        }


        return;
    }

    b.facingAngle = Math.atan2(dy, dx);
    const moveSpd = b.flightState === "airborne" ? b.speed * 1.25 : b.speed;
    b.x += nx * moveSpd * dt;
    b.y += ny * moveSpd * dt;

    b.flightTimer -= dt;
    if (b.flightTimer <= 0) {
        if (b.flightState === "ground") {
            b.flightState = "airborne";
            b.flightTimer = 5 + Math.random() * 3;
            sfx.dragonTakeoff();
            dragonEffects.push({ type: "landing_shockwave", x: b.x, y: b.y, radius: 130, life: 0.35, maxLife: 0.35 });
        } else if (b.flightState === "airborne") {
            b.flightState = "offscreen";
            b.offscreenDuration = 5 + Math.random() * 3;
            sfx.dragonRoar();
            showToast("🐉 LONG THẦN BAY VÚT LÊN BẦU TRỜI!", "#f97316");
            return;
        }
    }

    b.summonCooldown -= dt;
    if (b.summonCooldown <= 0) {
        b.summonCooldown = 15 + Math.random() * 5;
        sfx.dragonPortal();
        triggerApocalypseSummon(b);
        b.skillCooldown = Math.max(b.skillCooldown, 0.6);
        return;
    }

    b.skillCooldown -= dt;
    if (b.skillCooldown <= 0 && player.alive) {
        triggerApocalypseSkill(b, target);
    }
}


function updateDragonEntities(dt) {
    if (player.burnFxTimer > 0) player.burnFxTimer = Math.max(0, player.burnFxTimer - dt);
    if (screenShakeTimer > 0) screenShakeTimer = Math.max(0, screenShakeTimer - dt);

    for (let i = dragonPortals.length - 1; i >= 0; i--) {
        const p = dragonPortals[i];
        p.life -= dt;
        if (p.life < 0.4) p.scale = Math.max(0, p.life / 0.4);
        if (p.life <= 0) dragonPortals.splice(i, 1);
    }

    for (let i = dragonEffects.length - 1; i >= 0; i--) {
        const ef = dragonEffects[i];
        if (ef.type === "lightning_zone") {
            let anyActive = false;
            ef.strikes.forEach((st) => {
                if (st.warn > 0) {
                    st.warn -= dt;
                    anyActive = true;
                    if (st.warn <= 0) {
                        st.flash = 0.28;
                        sfx.lightning();
                        if (player.alive && Math.hypot(player.x - st.x, player.y - st.y) <= st.radius + player.radius) {
                            damagePlayer(30, null, true);
                        }
                    }
                } else if (st.flash > 0) {
                    st.flash -= dt;
                    anyActive = true;
                }
            });
            if (!anyActive) dragonEffects.splice(i, 1);
        } else {
            ef.life -= dt;
            if (ef.life <= 0) dragonEffects.splice(i, 1);
        }
    }

    const dragonBoss = bosses.find((b) => b.tier === 6);
    for (let i = babyDragons.length - 1; i >= 0; i--) {
        const bd = babyDragons[i];
        if (bd.fleeing) {
            bd.fleeTimer -= dt;
            bd.y -= 330 * dt;
            bd.x += 150 * dt;
            if (bd.fleeTimer <= 0) babyDragons.splice(i, 1);
            continue;
        }
        if (bd.fallingDead) {
            bd.fallTimer -= dt;
            bd.y += 180 * dt;
            if (bd.fallTimer <= 0) {
                sfx.kill();
                explosions.push({ x: bd.x, y: bd.y, radius: 42, timer: 0.35, maxTimer: 0.35, type: "bomb" });
                babyDragons.splice(i, 1);
            }
            continue;
        }
        if (bd.spawnDelay > 0) { bd.spawnDelay -= dt; continue; }
        if (bd.awakeningTimer > 0) { bd.awakeningTimer -= dt; continue; }
        if (activeEffects.timestop > 0 || bd.stunTimer > 0) {
            if (bd.stunTimer > 0) bd.stunTimer -= dt;
            continue;
        }

        let targetX = null, targetY = null, bestD = Infinity;
        if (player.alive) {
            bestD = Math.hypot(player.x - bd.x, player.y - bd.y);
            targetX = player.x; targetY = player.y;
        }
        for (const cl of clones) {
            if (cl.hp <= 0) continue;
            const d = Math.hypot(cl.x - bd.x, cl.y - bd.y);
            if (d < bestD) { bestD = d; targetX = cl.x; targetY = cl.y; }
        }
        for (const sa of soulAllies) {
            if (sa.hp <= 0) continue;
            const d = Math.hypot(sa.x - bd.x, sa.y - bd.y);
            if (d < bestD) { bestD = d; targetX = sa.x; targetY = sa.y; }
        }
        for (const bot of goldenRobots) {

            const d = Math.hypot(bot.x - bd.x, bot.y - bd.y);
            if (d < bestD) { bestD = d; targetX = bot.x; targetY = bot.y; }
        }
        for (const sc of scarecrows) {
            const d = Math.hypot(sc.x - bd.x, sc.y - bd.y);
            if (d < bestD) { bestD = d; targetX = sc.x; targetY = sc.y; }
        }

        if (targetX === null) {
            if (dragonBoss) {
                const orbitAng = elapsedTime * 2 + i;
                const ox = dragonBoss.x + Math.cos(orbitAng) * 140;
                const oy = dragonBoss.y + Math.sin(orbitAng) * 140;
                const a = Math.atan2(oy - bd.y, ox - bd.x);
                bd.x += Math.cos(a) * bd.speed * dt;
                bd.y += Math.sin(a) * bd.speed * dt;
            }
            continue;
        }

        const inVision = Math.hypot(targetX - player.x, targetY - player.y) <= Math.max(canvas.width, canvas.height) * 0.75;
        if (bd.mode === "air") {
            bd.modeTimer -= dt;
            if (bd.flameTimer > 0) {
                bd.flameTimer -= dt;
                bd.flameTick -= dt;
                if (bd.flameTick <= 0 && player.alive) {
                    bd.flameTick = 0.25;
                    const endX = bd.x + Math.cos(bd.flameAngle) * 190;
                    const endY = bd.y + Math.sin(bd.flameAngle) * 190;
                    if (distanceToSegment(player.x, player.y, bd.x, bd.y, endX, endY) <= 24 + player.radius) {
                        damagePlayer(3.75, null, true);
                    }
                }
            } else {
                const a = Math.atan2(targetY - bd.y, targetX - bd.x);
                if (bestD > 150) {
                    bd.x += Math.cos(a) * bd.speed * dt;
                    bd.y += Math.sin(a) * bd.speed * dt;
                }
                for (const other of babyDragons) {
                    if (other === bd || other.fleeing || other.fallingDead) continue;
                    const dOther = Math.hypot(bd.x - other.x, bd.y - other.y);
                    if (dOther > 0 && dOther < bd.radius * 2) {
                        const push = Math.atan2(bd.y - other.y, bd.x - other.x);
                        bd.x += Math.cos(push) * 60 * dt;
                        bd.y += Math.sin(push) * 60 * dt;
                    }
                }
                bd.attackCooldown -= dt;
                if (bd.attackCooldown <= 0 && bestD <= 230 && inVision) {
                    bd.attackCooldown = 2.0;
                    bd.flameTimer = 1.0;
                    bd.flameAngle = a;
                    bd.flameTick = 0.1;
                }
            }
            if (bd.modeTimer <= 0 && bestD <= 320) {
                bd.mode = "ground";
                bd.modeTimer = 5 + Math.random() * 3;
                bd.attackCooldown = 1.0;
            }
        } else {
            bd.modeTimer -= dt;
            bd.attackCooldown -= dt;
            if (bd.attackCooldown <= 0 && bestD <= 450 && inVision) {
                bd.attackCooldown = 1.0;
                const aim = Math.atan2(targetY - bd.y, targetX - bd.x);
                enemyBullets.push({
                    x: bd.x, y: bd.y,
                    vx: Math.cos(aim) * 320, vy: Math.sin(aim) * 320,
                    radius: 6, damage: 10, life: 2.8, color: "#fb923c"
                });
            }
            if (bd.modeTimer <= 0 || bestD > 480) {
                bd.mode = "air";
                bd.modeTimer = 6 + Math.random() * 3;
            }
        }
    }
}

function updateSansBoss(dt) {
    if (!sansBoss || !sansArena) return;
    if (isOnline && !isRoomHost) return;
    if (activeEffects.timestop > 0) return;

    // Giai đoạn mở đầu: Màn hình tối đen, Sans đứng giữa màn hình nói thoại, nói xong mới về vị trí
    if ((sansBoss.introTimer || 0) > 0) {
        sansBoss.introTimer = Math.max(0, sansBoss.introTimer - dt);
        const totalIntro = sansBoss.introMaxTimer || 16.0;
        const elapsedIntro = totalIntro - sansBoss.introTimer;
        const speechEnd = 15.2;

        if (elapsedIntro <= speechEnd) {
            sansBoss.x = player.x;
            sansBoss.y = player.y - 28;
            const lines = sansBoss.introLines || [];
            const curLine = lines.find((l) => elapsedIntro >= l.start && elapsedIntro < l.end) || lines[lines.length - 1];
            if (curLine) {
                const lineDur = Math.max(0.1, curLine.end - curLine.start);
                const progress = Math.min(1, (elapsedIntro - curLine.start) / (lineDur * 0.78));
                const charCount = Math.floor(curLine.text.length * progress);
                sansBoss.voiceTick = (sansBoss.voiceTick || 0) + dt;
                if (progress < 1 && sansBoss.voiceTick >= 0.085 && curLine.text[charCount] !== " ") {
                    sansBoss.voiceTick = 0;
                    sfx.sansVoice();
                }
            }
        } else {
            const moveProgress = Math.min(1, (elapsedIntro - speechEnd) / (totalIntro - speechEnd));
            const ease = 1 - Math.pow(1 - moveProgress, 3);
            sansBoss.x = player.x + (sansBoss.homeX - player.x) * ease;
            sansBoss.y = (player.y - 28) + (sansBoss.homeY - (player.y - 28)) * ease;
        }

        if (sansBoss.introTimer <= 0) {
            sansBoss.introTimer = 0;
            sansBoss.x = sansBoss.homeX;
            sansBoss.y = sansBoss.homeY;
        }
        return;
    }


    sansBoss.dodgeStateTimer -= dt;

    if (sansBoss.dodgeStateTimer <= 0) {
        if (sansBoss.dodgeState === "dodging") {
            sansBoss.dodgeState = "resting";
            sansBoss.dodgeStateTimer = 1.6;
        } else {
            sansBoss.dodgeState = "dodging";
            sansBoss.dodgeStateTimer = 2.4;
        }
    }

    const { cx, cy, halfW, halfH } = sansArena;
    const margin = 65;
    const moveSpd = 150;

    if (sansBoss.side === 0) {
        sansBoss.y = cy - halfH - margin;
        sansBoss.x += sansBoss.moveDir * moveSpd * dt;
        if (sansBoss.x >= cx + halfW) {
            sansBoss.x = cx + halfW;
            sansBoss.side = 1;
        } else if (sansBoss.x <= cx - halfW) {
            sansBoss.x = cx - halfW;
            sansBoss.side = 3;
        }
    } else if (sansBoss.side === 1) {
        sansBoss.x = cx + halfW + margin;
        sansBoss.y += sansBoss.moveDir * moveSpd * dt;
        if (sansBoss.y >= cy + halfH) {
            sansBoss.y = cy + halfH;
            sansBoss.side = 2;
            sansBoss.moveDir = -1;
        } else if (sansBoss.y <= cy - halfH) {
            sansBoss.y = cy - halfH;
            sansBoss.side = 0;
            sansBoss.moveDir = -1;
        }
    } else if (sansBoss.side === 2) {
        sansBoss.y = cy + halfH + margin;
        sansBoss.x += sansBoss.moveDir * moveSpd * dt;
        if (sansBoss.x <= cx - halfW) {
            sansBoss.x = cx - halfW;
            sansBoss.side = 3;
        } else if (sansBoss.x >= cx + halfW) {
            sansBoss.x = cx + halfW;
            sansBoss.side = 1;
        }
    } else {
        sansBoss.x = cx - halfW - margin;
        sansBoss.y += sansBoss.moveDir * moveSpd * dt;
        if (sansBoss.y <= cy - halfH) {
            sansBoss.y = cy - halfH;
            sansBoss.side = 0;
            sansBoss.moveDir = 1;
        } else if (sansBoss.y >= cy + halfH) {
            sansBoss.y = cy + halfH;
            sansBoss.side = 2;
            sansBoss.moveDir = 1;
        }
    }
    if (sansBoss.bluePullTimer > 0) {
        sansBoss.bluePullTimer -= dt;
        const jumpingAway =
            (sansBoss.bluePullDirY > 0 && (keys["KeyW"] || keys["ArrowUp"])) ||
            (sansBoss.bluePullDirY < 0 && (keys["KeyS"] || keys["ArrowDown"])) ||
            (sansBoss.bluePullDirX > 0 && (keys["KeyA"] || keys["ArrowLeft"])) ||
            (sansBoss.bluePullDirX < 0 && (keys["KeyD"] || keys["ArrowRight"]));
        const pullSpd = jumpingAway ? 0 : 155;
        player.x += sansBoss.bluePullDirX * pullSpd * dt;
        player.y += sansBoss.bluePullDirY * pullSpd * dt;
        const hitWall =
            (sansBoss.bluePullDirX > 0 && player.x >= cx + halfW - player.radius - 4) ||
            (sansBoss.bluePullDirX < 0 && player.x <= cx - halfW + player.radius + 4) ||
            (sansBoss.bluePullDirY > 0 && player.y >= cy + halfH - player.radius - 4) ||
            (sansBoss.bluePullDirY < 0 && player.y <= cy - halfH + player.radius + 4);
        if (hitWall && !sansBoss.slamDamageDone && player.alive) {
            sansBoss.slamDamageDone = true;
            if (sansBoss.multiSlamQueue) {
                for (let s = -3; s <= 3; s++) {
                    const bx = sansBoss.bluePullDirX !== 0 ? cx + sansBoss.bluePullDirX * (halfW - 14) : cx + s * 80;
                    const by = sansBoss.bluePullDirY !== 0 ? cy + sansBoss.bluePullDirY * (halfH - 14) : cy + s * 55;
                    enemyBullets.push({ x: bx, y: by, vx: -sansBoss.bluePullDirX * 140, vy: -sansBoss.bluePullDirY * 140, radius: 9, damage: 40, life: 0.7, color: "#ffffff", isBone: true, isKarma: true });
                }
            }
        }
        if (sansBoss.bluePullTimer <= 0) {
            if (sansBoss.multiSlamQueue && sansBoss.multiSlamQueue.length > 0) {
                const nextDir = sansBoss.multiSlamQueue.shift();
                sansBoss.bluePullDirX = nextDir.x;
                sansBoss.bluePullDirY = nextDir.y;
                sansBoss.bluePullTimer = 0.65;
                sansBoss.slamDamageDone = false;
            } else {
                sansBoss.multiSlamQueue = null;
                sansBoss.soulMode = "red";
            }
        }
    }
    if (sansBoss.spiralTimer > 0) {
        sansBoss.spiralTimer -= dt;
        sansBoss.spiralAngle += 1.65 * dt;
        sansBoss.spiralEmitAcc = (sansBoss.spiralEmitAcc || 0) + dt;
        if (sansBoss.spiralEmitAcc >= 0.24) {
            sansBoss.spiralEmitAcc = 0;
            for (let k = 0; k < 4; k++) {
                const ang = sansBoss.spiralAngle + (Math.PI * 2 * k) / 4;
                enemyBullets.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(ang) * 105,
                    vy: Math.sin(ang) * 105,
                    radius: 7,
                    damage: 20,
                    life: 6.0,
                    color: "#ffffff",
                    isBone: true
                });
            }
        }
    }
    for (let i = sansBoss.lasers.length - 1; i >= 0; i--) {
        const l = sansBoss.lasers[i];
        if ((l.appearDelay || 0) > 0) {
            l.appearDelay -= dt;
            continue;
        }
        if (l.warnTimer > 0) {
            l.warnTimer -= dt;
        } else {
            l.fireTimer -= dt;
            if (player.alive) {
                const d = distanceToSegment(player.x, player.y, l.x1, l.y1, l.x2, l.y2);
                if (d <= l.width * 0.5 + player.radius) {
                    damagePlayer(40);
                }
            }

            if (l.fireTimer <= 0) {
                sansBoss.lasers.splice(i, 1);
            }
        }
    }


    if (sansBoss.outroStarted) {
        sansBoss.outroTimer -= dt;
        const progress = Math.min(1, (sansBoss.outroMaxTimer - sansBoss.outroTimer) / 3.2);
        const charCount = Math.floor(sansBoss.outroText.length * progress);
        sansBoss.voiceTick = (sansBoss.voiceTick || 0) + dt;
        if (progress < 1 && sansBoss.voiceTick >= 0.125 && sansBoss.outroText[charCount] !== " ") {
            sansBoss.voiceTick = 0;
            sfx.sansVoice();
        }
        if (sansBoss.outroTimer <= 0) {
            sansBoss.hp = 0;
            applyDamageToSans(1);
        }
        return;
    }

    // Hiệu ứng KARMA (KR) rút máu tím từ từ khi dính chiêu Sans
    if ((sansBoss.karmaPool || 0) > 0 && player.alive) {
        sansBoss.karmaTick = (sansBoss.karmaTick || 0) + dt;
        if (sansBoss.karmaTick >= 0.35) {
            sansBoss.karmaTick = 0;
            sansBoss.karmaPool -= 1;
            if (player.hp > 1) {
                player.hp = Math.max(1, player.hp - 1);
                addFloatingText(player.x, player.y - 26, "-1 KR", "#c084fc");
            }
        }
    }

    // Hoạt cảnh né đòn (MISS!) & trạng thái mệt mỏi dưới 25% HP
    if ((sansBoss.dodgeAnim || 0) > 0) {
        sansBoss.dodgeAnim = Math.max(0, sansBoss.dodgeAnim - dt);
    }
    if (sansBoss.hp <= sansBoss.maxHp * 0.25 && !sansBoss.tiredNotified) {
        sansBoss.tiredNotified = true;
        showToast("💤 Sans đang thở dốc và bắt đầu mệt mỏi...", "#fde047");
    }

    sansBoss.attackTimer -= dt;
    if (sansBoss.attackTimer <= 0) {
        sansBoss.attackTimer = sansBoss.hp <= sansBoss.maxHp * 0.25 ? 1.45 : 1.75;
        triggerSansAttackPattern();
    }



}
/* =======================
   CẬP NHẬT NGƯỜI CHƠI
======================= */
function updatePlayer(dt) {
    if (!player.alive) return;

    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
    if (player.weaknessTimer > 0) player.weaknessTimer = Math.max(0, player.weaknessTimer - dt);
    if (combatState.clickCooldown > 0) combatState.clickCooldown = Math.max(0, combatState.clickCooldown - dt);

    if (combatState.vampireCooldown > 0) combatState.vampireCooldown = Math.max(0, combatState.vampireCooldown - dt);

    // Giảm thời gian hiển thị Chuỗi hạ gục (2 giây)
    if (combatState.killComboTimer > 0) {
        combatState.killComboTimer = Math.max(0, combatState.killComboTimer - dt);
        if (combatState.killComboTimer <= 0) {
            combatState.killComboCount = 0;
        }
    }
    // Chuỗi reset sau 1.5s nếu không giết quái
    if (combatState.streakTimer > 0) {
        combatState.streakTimer -= dt;
        if (combatState.streakTimer <= 0) {
            combatState.streakCount = 0;
        }
    }
    if (activeEffects.berserkTimer > 0) activeEffects.berserkTimer = Math.max(0, activeEffects.berserkTimer - dt);
    if (activeEffects.purifyActiveTimer > 0) activeEffects.purifyActiveTimer = Math.max(0, activeEffects.purifyActiveTimer - dt);
    if (activeEffects.purifyCooldown > 0) activeEffects.purifyCooldown = Math.max(0, activeEffects.purifyCooldown - dt);
        if (player.invertControlsTimer > 0) player.invertControlsTimer = Math.max(0, player.invertControlsTimer - dt);
    if (player.frostSlowTimer > 0) player.frostSlowTimer = Math.max(0, player.frostSlowTimer - dt);
    if (player.webSlowTimer > 0) player.webSlowTimer = Math.max(0, player.webSlowTimer - dt);
    if (player.chronoSlowTimer > 0) player.chronoSlowTimer = Math.max(0, player.chronoSlowTimer - dt);
    const purifyLvl = skillLevels.purify || 0;
    const hasDebuff = activeEffects.curseSealTimer > 0 || (player.weaknessTimer || 0) > 0 || (player.cageTimer || 0) > 0 || (player.invertControlsTimer || 0) > 0 || (player.frostSlowTimer || 0) > 0 || (player.webSlowTimer || 0) > 0;
    if (purifyLvl >= 3) {
        activeEffects.curseSealTimer = 0;
        player.weaknessTimer = 0;
        player.cageTimer = 0;
        player.invertControlsTimer = 0;
        player.frostSlowTimer = 0;
        player.webSlowTimer = 0;
        player.chronoHalfEffect = true;
    } else if (purifyLvl > 0) {
        if (activeEffects.purifyActiveTimer > 0) {
            activeEffects.curseSealTimer = 0;
            player.weaknessTimer = 0;
            player.cageTimer = 0;
            player.invertControlsTimer = 0;
            player.frostSlowTimer = 0;
            player.webSlowTimer = 0;
            player.chronoHalfEffect = true;
        } else if (hasDebuff && activeEffects.purifyCooldown <= 0) {
            activeEffects.purifyActiveTimer = purifyLvl === 1 ? 5.0 : 10.0;
            activeEffects.purifyCooldown = 20.0;
            activeEffects.curseSealTimer = 0;
            player.weaknessTimer = 0;
            player.cageTimer = 0;
            player.invertControlsTimer = 0;
            player.frostSlowTimer = 0;
            player.webSlowTimer = 0;
            player.chronoHalfEffect = true;
            addFloatingText(player.x, player.y - 32, "✨ THANH TẨY!", "#38bdf8");
        }
    }
    // Xử lý hiệu ứng Khóa kỹ năng từ Lời nguyền (5s)
    if (activeEffects.curseSealTimer > 0) {
        activeEffects.curseSealTimer -= dt;
        if (activeEffects.curseSealTimer <= 0) {
            activeEffects.curseSealTimer = 0;
            showToast("Đã giải trừ Khóa kỹ năng!", "#a855f7");
        }
    }


    const pactMult = getEffectiveSkillLevel("devil_pact") > 0 ? 2 : 1;

    // Màn 5000: cứ mỗi 10s xuất hiện 1 con Lời Nguyền
    if (score >= 5000 && !sansBoss && (!isOnline || isRoomHost)) {
        activeEffects.curseSpawnTimer = (activeEffects.curseSpawnTimer || 0) + dt;
        if (activeEffects.curseSpawnTimer >= 10.0) {
            activeEffects.curseSpawnTimer = 0;
            spawnEnemyOfType("curse");
        }
    }

    // Hồi máu từ Rèn luyện (không nhân đôi bởi Giao kèo với quỷ)
    if (trainingStats.regenRate > 0 && player.hp < player.maxHp) {
        const effectiveRegen = trainingStats.regenRate;
        player.hp = Math.min(player.maxHp, player.hp + effectiveRegen * dt);
        trainingStats.regenTimer += dt;
        if (trainingStats.regenTimer >= 1) {
            trainingStats.regenTimer = 0;
            addFloatingText(player.x, player.y - 20, `+${effectiveRegen} HP`, "#4ade80");
        }
    }

    // Hồi máu từ Phật tổ trường sinh
    if (activeEffects.buddhaTimer > 0) {
        activeEffects.buddhaTimer -= dt;
        player.hp = Math.min(player.maxHp, player.hp + activeEffects.buddhaHealRate * dt);
    }
    // Hồi máu nội tại Tăng máu (2 sao: 5 HP/giây, 3 sao: 10 HP/giây - không nhân bởi Giao kèo với quỷ)
    const maxHpLvl = getEffectiveSkillLevel("maxhp");
    if (maxHpLvl >= 2 && player.hp < player.maxHp) {
        const regenPerSec = maxHpLvl === 2 ? 5 : 10;
        player.hp = Math.min(player.maxHp, player.hp + regenPerSec * dt);
        combatState.maxHpRegenTimer += dt;
        if (combatState.maxHpRegenTimer >= 1.0) {
            combatState.maxHpRegenTimer = 0;
            addFloatingText(player.x, player.y - 20, `+${regenPerSec} HP`, "#2ed573");
        }
    }
    // Giảm thời gian các hiệu ứng chủ động
    if (activeEffects.clickToWin > 0) {
        activeEffects.clickToWin = Math.max(0, activeEffects.clickToWin - dt);
    }
    if (activeEffects.robotOverdrive > 0) {
        activeEffects.robotOverdrive = Math.max(0, activeEffects.robotOverdrive - dt);
    }
    const scPlayer = typeof getSupportCardStats === "function" ? getSupportCardStats() : {};
    const jackpotFireBonus = characterCombatState.hakariJackpotTimer > 0 ? 3.0 : 0;
    const debuffFirePenalty = (player.frostSlowTimer > 0 ? 0.30 : 0) + (player.webSlowTimer > 0 ? 0.25 : 0) + (player.chronoSlowTimer > 0 ? (player.chronoHalfEffect ? 0.20 : 0.40) : 0);
    const fireRateMult = Math.max(0.2, 1 + (scPlayer.fireRateBonus || 0) + (trainingStats.bonusFireRate || 0) + jackpotFireBonus - debuffFirePenalty);
    if (activeEffects.gatling > 0) {
        activeEffects.gatling -= dt;
        combatState.gatlingShotTimer = (combatState.gatlingShotTimer || 0) + dt * fireRateMult;
        if (combatState.gatlingShotTimer >= 0.09) {
            combatState.gatlingShotTimer = 0;
            shootGatlingPattern();
        }
    } else {
        combatState.autoShootTimer = (combatState.autoShootTimer || 0) + dt * fireRateMult;
        if (combatState.autoShootTimer >= 0.5) {
            combatState.autoShootTimer = 0;
            shootBullet();
        }
    }

    if (activeEffects.god > 0) activeEffects.god -= dt;
    if (activeEffects.timestop > 0) activeEffects.timestop -= dt;
    if (activeEffects.shield > 0) {
        activeEffects.shield -= dt;
        activeEffects.shieldAngle += 3.6 * dt;
    }

    // Nội tại Hộ vệ: triệu hồi Robot vàng mỗi 3s & hồi sinh Robot băng sau 10s
    const guardLvl = getEffectiveSkillLevel("guard");
    if (guardLvl > 0) {
        combatState.guardSpawnTimer += dt;
        if (combatState.guardSpawnTimer >= 3.0) {
            combatState.guardSpawnTimer = 0;
            const spawnCount = guardLvl >= 2 ? 2 : 1;
            for (let k = 0; k < spawnCount; k++) {
                spawnGoldenRobotNearPlayer();
            }
        }
        if (guardLvl >= 2 && !freezeBot) {
            combatState.freezeBotRespawnTimer -= dt;
            if (combatState.freezeBotRespawnTimer <= 0) {
                spawnFreezeBotUnderPlayer();
                showToast("Robot Băng đã hồi sinh dưới chân bạn!", "#38bdf8");
            }
        }
        if (guardLvl >= 3 && !drone) {
            drone = { x: player.x - 32, y: player.y - 32, shootTimer: 0, immortal: true };
        }
    }

    // Hết thời gian Nước tăng lực thì hoàn trả HP cộng thêm
    if (activeEffects.juice > 0) {
        activeEffects.juice -= dt;
        if (activeEffects.juice <= 0) {
            if (activeEffects.juiceBonusHp > 0) {
                player.maxHp = Math.max(10, player.maxHp - activeEffects.juiceBonusHp);
                player.hp = Math.min(player.hp, player.maxHp);
                activeEffects.juiceBonusHp = 0;
            }
            activeEffects.juiceMult = 1;
        }
    }
    // Xử lý Lãnh địa Tọa Sát Bát Đồ, Quay Pachinko & Trạng thái Jackpot của Hakari
    if ((characterCombatState.hakariDomainIntroTimer || 0) > 0) {
        characterCombatState.hakariDomainIntroTimer = Math.max(0, characterCombatState.hakariDomainIntroTimer - dt);
    }
    if (characterCombatState.hakariGlassBreakTimer > 0) {
        characterCombatState.hakariGlassBreakTimer = Math.max(0, characterCombatState.hakariGlassBreakTimer - dt);
    }
    if (characterCombatState.hakariDomainTimer > 0) {
        characterCombatState.hakariDomainTimer -= dt;

        if (characterCombatState.hakariDomainTimer <= 0 && characterCombatState.hakariJackpotTimer <= 0) {
            characterCombatState.hakariDomainTimer = 0;
            characterCombatState.hakariGlassBreakTimer = 0.75;
            sfx.glassBreak();
            showToast("💥 Hết 90s! Lãnh địa Tọa Sát Bát Đồ vỡ tan!", "#ef4444");
        }

    }
    if (characterCombatState.hakariSpinTimer > 0) {
        characterCombatState.hakariSpinTimer -= dt;
        const p = 1 - Math.max(0, characterCombatState.hakariSpinTimer / 2.4);
        const tgt = characterCombatState.hakariSpinTargetNumbers;
        characterCombatState.hakariSpinNumbers = [
            p >= 0.35 ? tgt[0] : 1 + Math.floor(Math.random() * 9),
            p >= 0.68 ? tgt[1] : 1 + Math.floor(Math.random() * 9),
            p >= 0.95 ? tgt[2] : 1 + Math.floor(Math.random() * 9)
        ];
        if (characterCombatState.hakariSpinIsJackpot && !hakariMusic.paused) {
            hakariMusic.volume = Math.min(0.35, 0.05 + p * 0.3);
        }
        if (characterCombatState.hakariSpinTimer <= 0) {
            characterCombatState.hakariSpinTimer = 0;
            if (characterCombatState.hakariSpinIsJackpot) {
                const dur = characterCombatState.hakariSpinRollCount <= 2 ? 40.0 : 20.0;
                characterCombatState.hakariDomainTimer = 0;
                characterCombatState.hakariJackpotTimer = dur;
                if (activeStates.hakari_domain) {
                    activeStates.hakari_domain.cooldown = 0;
                }
                const bonusHp = Math.round(player.maxHp * 2.0);
                characterCombatState.hakariJackpotBonusHp = bonusHp;
                player.maxHp += bonusHp;
                player.hp = player.maxHp;
                const userHakariVol = gameSettings.hakariMusicEnabled ? Math.pow(gameSettings.hakariMusicVolume, 2) : 0;
                hakariMusic.volume = userHakariVol;
                showToast(`🎰 JACKPOT! Hồi ngay Tọa Sát Bát Đồ, bất tử 100 HP/s & Vô hạn NL trong ${dur}s!`, "#22c55e");

            } else if (characterCombatState.hakariRollCount >= 3) {

                characterCombatState.hakariDomainTimer = 0;
                characterCombatState.hakariGlassBreakTimer = 0.75;
                sfx.glassBreak();
                showToast("💥 Trượt cả 3 lần quay! Lãnh địa vỡ tan!", "#ef4444");

            } else {
                showToast(`🎲 Trượt lần ${characterCombatState.hakariRollCount}/3! Dùng tiếp 3 chiêu để quay!`, "#facc15");
            }
        }
    }
    if (characterCombatState.hakariJackpotTimer > 0) {
        characterCombatState.hakariJackpotTimer -= dt;
        player.hp = Math.min(player.maxHp, player.hp + 100 * dt);
        player.energy = player.maxEnergy;
        for (const e of enemies) {
            if (e.dead || e.ghostInvisible) continue;
            if (Math.hypot(e.x - player.x, e.y - player.y) <= player.radius + e.radius + 14) {
                const pushAng = Math.atan2(e.y - player.y, e.x - player.x);
                e.x += Math.cos(pushAng) * 135;
                e.y += Math.sin(pushAng) * 135;
                if (!e.jpRamCd || e.jpRamCd <= 0) {
                    e.jpRamCd = 0.35;
                    applyDamageToEnemy(e, 20, false, pushAng);
                }
            }
            if (e.jpRamCd > 0) e.jpRamCd -= dt;
        }
        for (const b of bosses) {
            if (Math.hypot(b.x - player.x, b.y - player.y) <= player.radius + b.radius + 14) {
                const pushAng = Math.atan2(b.y - player.y, b.x - player.x);
                if (b.tier !== 4) {
                    b.x += Math.cos(pushAng) * 95;
                    b.y += Math.sin(pushAng) * 95;
                }
                if (!b.jpRamCd || b.jpRamCd <= 0) {
                    b.jpRamCd = 0.35;
                    applyDamageToBoss(b, 20);
                }
            }
            if (b.jpRamCd > 0) b.jpRamCd -= dt;
        }
        screenShakeTimer = Math.max(screenShakeTimer, 0.12);

        screenShakeIntensity = Math.max(screenShakeIntensity, 9);
        const maxHakariVol = gameSettings.hakariMusicEnabled ? Math.pow(gameSettings.hakariMusicVolume, 2) : 0;
        const targetVol = characterCombatState.hakariJackpotTimer <= 3.0
            ? Math.max(0, (characterCombatState.hakariJackpotTimer / 3.0) * maxHakariVol)
            : maxHakariVol;



        if (!hakariMusic.paused) {
            hakariMusic.volume = targetVol;
        } else if (window._hakariSynthFallback && typeof audioCtx !== "undefined") {
            window._hakariBeatTimer = (window._hakariBeatTimer || 0) - dt;
            if (window._hakariBeatTimer <= 0) {
                window._hakariBeatTimer = 0.24;
                const notes = [330, 392, 440, 523.25, 493.88, 392, 330, 293.66];
                const step = (window._hakariBeatStep = ((window._hakariBeatStep || 0) + 1) % notes.length);
                try {
                    if (audioCtx.state === "suspended") audioCtx.resume();
                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();
                    osc.type = step % 2 === 0 ? "sawtooth" : "triangle";
                    osc.frequency.setValueAtTime(notes[step], audioCtx.currentTime);
                    gain.gain.setValueAtTime(0.14 * targetVol, audioCtx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.21);
                    osc.connect(gain);
                    gain.connect(audioCtx.destination);
                    osc.start();
                    osc.stop(audioCtx.currentTime + 0.22);
                } catch (_) {}
            }
        }
        if (characterCombatState.hakariJackpotTimer <= 0) {
            characterCombatState.hakariJackpotTimer = 0;
            window._hakariSynthFallback = false;
            if (characterCombatState.hakariJackpotBonusHp > 0) {
                player.maxHp = Math.max(10, player.maxHp - characterCombatState.hakariJackpotBonusHp);
                player.hp = Math.min(player.hp, player.maxHp);
                characterCombatState.hakariJackpotBonusHp = 0;
            }
            hakariMusic.pause();
            hakariMusic.currentTime = 0;
        }

    }

    // Hồi chiêu các kỹ năng chủ động (tạm dừng khi bị khóa kỹ năng, giảm 50% hồi chiêu khi Jackpot)
    const cdSpeedMult = characterCombatState.hakariJackpotTimer > 0 ? 2.0 : 1.0;
    if (activeEffects.curseSealTimer <= 0) {
        for (const id of Object.keys(activeStates)) {
            if (activeStates[id].cooldown > 0) {
                if (
                    id === "hakari_domain" &&
                    (characterCombatState.hakariDomainTimer > 0 || characterCombatState.hakariJackpotTimer > 0)
                ) {
                    continue;
                }
                activeStates[id].cooldown = Math.max(0, activeStates[id].cooldown - dt * cdSpeedMult);
            }
        }


        const dashLvl = getEffectiveSkillLevel("dash");
        if (dashLvl > 0 && dashState.charges < dashState.maxCharges) {
            dashState.recharge += dt;
            if (dashState.recharge >= dashState.cooldown) {
                dashState.recharge = 0;
                dashState.charges += 1;
            }
        }
        if (getEffectiveSkillLevel("meteor") > 0 && meteorState.charges < meteorState.maxCharges) {
            meteorState.recharge += dt;
            if (meteorState.recharge >= meteorState.cooldown) {
                meteorState.recharge = 0;
                meteorState.charges += 1;
            }
        }
    }

    // TỰ ĐỘNG KÍCH HOẠT KỸ NĂNG CHỦ ĐỘNG (NẾU BẬT TRONG SETTING)
    if (gameSettings.autoActiveSkills && activeEffects.curseSealTimer <= 0 && player.alive) {
        const hasNearbyTarget = Boolean(findNearestEnemy(player.x, player.y, 650));
        if (hasNearbyTarget && player.energy >= 20) {
            const autoIds = getOwnedActiveIds().concat(getSpecialSkills().map((s) => s.id));
            for (const aid of autoIds) {
                if (aid === "click" || aid === "dash") continue;
                if (aid === "god" && player.hp > player.maxHp * 0.45) continue;
                if (aid === "meteor") {
                    if (meteorState.charges > 0) {
                        const tgt = findNearestEnemy(player.x, player.y, 600);
                        if (tgt) {
                            mouse.worldX = tgt.x;
                            mouse.worldY = tgt.y;
                            useActive("meteor");
                            break;
                        }
                    }
                    continue;
                }
                const st = activeStates[aid];
                if (st && st.cooldown <= 0) {
                    useActive(aid);
                    break;
                }
            }
        }
    }

    // TỰ ĐỘNG DASH NÉ ĐẠN / QUÁI ÁP SÁT
    if (gameSettings.autoDashOnDanger && getEffectiveSkillLevel("dash") > 0 && dashState.charges > 0 && dashState.active <= 0) {
        const dangerBullet = enemyBullets.some((eb) => Math.hypot(eb.x - player.x, eb.y - player.y) <= 75);
        const dangerEnemy = enemies.some((e) => !e.dead && !e.ghostInvisible && Math.hypot(e.x - player.x, e.y - player.y) <= (e.radius || 15) + player.radius + 18);
        if (dangerBullet || dangerEnemy) {
            useDashSkill();
        }
    }

    updateActiveEntities(dt);

    const activeChar = getActiveCharacterId();

    // Kẻ điên: miễn mất máu 60s đầu, sau đó mất 5 máu mỗi giây
    if (activeChar === "madman" && player.alive) {
        if (characterCombatState.madmanSafeTimer > 0) {
            characterCombatState.madmanSafeTimer = Math.max(0, characterCombatState.madmanSafeTimer - dt);
        } else {
            characterCombatState.madmanDrainAcc += dt;
            if (characterCombatState.madmanDrainAcc >= 1.0) {
                characterCombatState.madmanDrainAcc -= 1.0;
                player.hp = Math.max(1, Math.round((player.hp - 5) * 100) / 100);
                addFloatingText(player.x, player.y - 24, "-5 HP (Điên loạn)", "#ef4444");
            }
        }
    }

    // Ninja: mỗi 10s triệu hồi 1 bản sao
    if (activeChar === "ninja" && player.alive) {
        characterCombatState.ninjaCloneTimer += dt;
        if (characterCombatState.ninjaCloneTimer >= 10.0) {
            characterCombatState.ninjaCloneTimer = 0;
            const cloneHp = Math.max(5, Math.round(player.maxHp * 0.5 * 10) / 10);
            if (clones.length >= 5) clones.shift();
            const ang = Math.random() * Math.PI * 2;
            clones.push({
                x: player.x + Math.cos(ang) * 45,
                y: player.y + Math.sin(ang) * 45,
                hp: cloneHp,
                maxHp: cloneHp,
                radius: 15,
                angle: player.angle,
                shootTimer: 0.25,
                skillTimer: 4.5,
                dashTimer: 0,
                dashVx: 0,
                dashVy: 0,
                shieldTimer: 0
            });
            addFloatingText(player.x, player.y - 28, "🥷 PHÂN THÂN NINJA!", "#818cf8");
        }
    }
    // Gojo: tụ lực Hư Thức Tử 3 giây -> bắn cầu tím khổng lồ
    if (characterCombatState.purpleChargeTimer > 0) {
        characterCombatState.purpleChargeTimer -= dt;
        if (characterCombatState.purpleChargeTimer <= 0) {
            characterCombatState.purpleChargeTimer = 0;

            const ang = player.angle;
            sfx.dragonCataclysm();
            const hpLvl = getEffectiveSkillLevel("hollow_purple");
            if (hpLvl >= 3) voidState.repel = 5;
            hollowPurples.push({
                dmg: (hpLvl >= 3 ? 5000 : hpLvl === 2 ? 1000 : 500) * powerMul(),
                x: player.x + Math.cos(ang) * 45,
                y: player.y + Math.sin(ang) * 45,
                vx: Math.cos(ang) * 340,
                vy: Math.sin(ang) * 340,
                radius: hpLvl >= 3 ? 130 : hpLvl === 2 ? 68 : 36,
                rot: 0,
                life: 4.5,
                hitEnemyIds: new Set()
            });
            showToast("🟣 HƯ THỨC TỬ!", "#c084fc");
        }
    }
    // Tính tốc độ di chuyển (nhân đôi nếu có Giao kèo với quỷ / Thiên tài / Ninja, giảm 10% nếu Baby)
    const charSpdMult = activeChar === "baby" ? 0.9 : (activeChar === "genius" || activeChar === "ninja") ? 2 : 1;
    let moveSpeed = (player.baseSpeed + trainingStats.bonusSpeed) * pactMult * charSpdMult * (1 + (scPlayer.moveSpeedBonus || 0));
    moveSpeed += countEffectiveEquip("common_boots") * 45;
    if (activeEffects.juice > 0) moveSpeed *= activeEffects.juiceMult;
    if (characterCombatState.hakariJackpotTimer > 0) moveSpeed *= 3.0;
    if (isLN() && ln.speedT > 0) moveSpeed *= 1.3;

    if (player.cageTimer > 0 && (scPlayer.slowResist || 0) > 0) {
        player.cageTimer = Math.max(0, player.cageTimer - dt * scPlayer.slowResist);
    }
    // Áp dụng giảm tốc chạy từ Tinh linh băng giá (-35%), Nhện (-50%), Pháp sư thời gian (-40% hoặc -20% nếu Thanh tẩy)
    if (player.frostSlowTimer > 0) moveSpeed *= 0.65;
    if (player.webSlowTimer > 0) moveSpeed *= 0.50;
    if (player.chronoSlowTimer > 0) moveSpeed *= player.chronoHalfEffect ? 0.80 : 0.60;

    // Chạy nhanh chuột phải tiêu hao 20 năng lượng mỗi giây (tốc độ x1.5), hồi 20 NL/s
    let isSprinting = false;
    if (mouse.right && !player.exhausted && player.energy > 0) {
        isSprinting = true;
        moveSpeed *= 1.5;
        player.energy = Math.max(0, player.energy - 20 * dt);
        if (player.energy <= 0) player.exhausted = true;
    } else {
        player.energy = Math.min(player.maxEnergy, player.energy + 20 * dt);
        if (player.energy >= 25) player.exhausted = false;
    }



    // Ác quỷ 1 sao: hồi 0.25 HP mỗi 10s khi đang chạy nhanh
    if ((skillLevels.demon || 0) >= 1 && isSprinting) {
        combatState.demonRegenTimer += dt;
        if (combatState.demonRegenTimer >= 10) {
            combatState.demonRegenTimer = 0;
            if (player.hp < player.maxHp) {
                player.hp = Math.min(player.maxHp, player.hp + 0.25);
                addFloatingText(player.x, player.y - 20, "+0.25 HP", "#a855f7");
            }
        }
    }

    // Di chuyển nhân vật
    let moveX = 0;
    let moveY = 0;
    if (keys["KeyW"] || keys["ArrowUp"]) moveY -= 1;
    if (keys["KeyS"] || keys["ArrowDown"]) moveY += 1;
    if (keys["KeyA"] || keys["ArrowLeft"]) moveX -= 1;
    if (keys["KeyD"] || keys["ArrowRight"]) moveX += 1;
    if (player.invertControlsTimer > 0) {
        moveX = -moveX;
        moveY = -moveY;
    }


    if (moveX !== 0 || moveY !== 0) {
        const len = Math.hypot(moveX, moveY);
        moveX /= len;
        moveY /= len;
        dashState.dirX = moveX;
        dashState.dirY = moveY;
    }

    if (dashState.active > 0) {
        dashState.active -= dt;
        const dashSpd = (skillLevels.dash || 0) === 3 ? 980 : 780;
        player.x += dashState.dirX * dashSpd * dt;
        player.y += dashState.dirY * dashSpd * dt;
    } else {
        player.x += moveX * moveSpeed * dt;
        player.y += moveY * moveSpeed * dt;
    }

    // Ràng buộc lồng sắt của Giáo mục (2 giây, không thể ra khỏi lồng)
    if (player.cageTimer > 0) {
        player.cageTimer -= dt;
        const distFromCage = Math.hypot(player.x - player.cageX, player.y - player.cageY);
        const maxDist = player.cageRadius - player.radius;
        if (distFromCage > maxDist && distFromCage > 0) {
            const ang = Math.atan2(player.y - player.cageY, player.x - player.cageX);
            player.x = player.cageX + Math.cos(ang) * maxDist;
            player.y = player.cageY + Math.sin(ang) * maxDist;
        }
    }

    // Ràng buộc 4 cạnh đấu trường khi đấu với Boss Sans
    if (sansBoss && sansArena) {
        const minX = sansArena.cx - sansArena.halfW + player.radius;
        const maxX = sansArena.cx + sansArena.halfW - player.radius;
        const minY = sansArena.cy - sansArena.halfH + player.radius;
        const maxY = sansArena.cy + sansArena.halfH - player.radius;
        player.x = Math.max(minX, Math.min(maxX, player.x));
        player.y = Math.max(minY, Math.min(maxY, player.y));
    }

    // Góc ngắm theo chuột
    const zoom = getCameraZoom();
    mouse.worldX = player.x + (mouse.x - canvas.width * 0.5) / zoom;
    mouse.worldY = player.y + (mouse.y - canvas.height * 0.5) / zoom;


        if (!isTouchDevice) {
        player.angle = Math.atan2(mouse.worldY - player.y, mouse.worldX - player.x);
    }


    // Trang bị Súng Phụ: tự bắn 1 viên đạn mỗi giây
    const autoGunCount = countEffectiveEquip("common_gun");
    if (autoGunCount > 0) {
        combatState.equipGunTimer += dt;
        if (combatState.equipGunTimer >= 1.0 / autoGunCount) {
            combatState.equipGunTimer = 0;
            const nearest = findNearestEnemy(player.x, player.y, 600);
            const aim = nearest ? Math.atan2(nearest.y - player.y, nearest.x - player.x) : player.angle;
            shootBullet(aim, true);
        }
    }
    // Cập nhật bãi tơ nhện & trứng nhện trên mặt đất
    for (let i = spiderWebs.length - 1; i >= 0; i--) {
        const w = spiderWebs[i];
        w.life -= dt;
        if (w.life <= 0) { spiderWebs.splice(i, 1); continue; }
        if (player.alive && Math.hypot(player.x - w.x, player.y - w.y) <= w.radius + player.radius) {
            player.webSlowTimer = Math.max(player.webSlowTimer || 0, 2.0);
        }
    }
    for (let i = spiderEggs.length - 1; i >= 0; i--) {
        const eg = spiderEggs[i];
        eg.timer -= dt;
        if (eg.timer <= 0) {
            const spiderCount = enemies.filter((en) => !en.dead && en.type === "web_weaver").length;
            for (let k = 0; k < 3; k++) {
                if (spiderCount + k >= 18) break;
                spawnEnemyOfType("web_weaver");
                const lastSpider = enemies[enemies.length - 1];
                if (lastSpider) {
                    lastSpider.x = eg.x + (Math.random() - 0.5) * 30;
                    lastSpider.y = eg.y + (Math.random() - 0.5) * 30;
                }
            }
            spiderEggs.splice(i, 1);
        }
    }


    // Cập nhật & Nhặt đồng xu rơi trên mặt đất

    const scPick = typeof getSupportCardStats === "function" ? getSupportCardStats() : {};
    const pickupRadius = 45 * (1 + (scPick.pickupRadiusBonus || 0));
    for (let i = groundCoins.length - 1; i >= 0; i--) {
        const coin = groundCoins[i];
        coin.life -= dt;
        coin.spin += 6 * dt;
        if (coin.life <= 0) {
            groundCoins.splice(i, 1);
            continue;
        }
        const dist = Math.hypot(player.x - coin.x, player.y - coin.y);
        if (dist <= pickupRadius + 55) {
            coin.magnetized = true;
        }
        if (coin.magnetized) {
            coin.life = Math.max(coin.life, 5);
            coin.chaseSpeed = Math.min(1400, (coin.chaseSpeed || 380) + 680 * dt);
            const ang = Math.atan2(player.y - coin.y, player.x - coin.x);
            coin.x += Math.cos(ang) * coin.chaseSpeed * dt;
            coin.y += Math.sin(ang) * coin.chaseSpeed * dt;
        }
        if (dist <= player.radius + 14) {
            playerCoins += coin.value;
            addFloatingText(coin.x, coin.y - 10, `+${coin.value} Xu`, "#facc15");
            if (typeof updateCoinHudUI === "function") updateCoinHudUI();
            if (isOnline && socket && coin.id) {
                socket.emit("coinPickedUp", { coinId: coin.id });
            }
            groundCoins.splice(i, 1);
        }

    }
    // Nhặt rương khi chạm vào
    for (let i = chests.length - 1; i >= 0; i--) {

        const c = chests[i];
        c.life -= dt;
        if (c.life <= 0) {
            chests.splice(i, 1);
            continue;
        }
        if (Math.hypot(player.x - c.x, player.y - c.y) <= player.radius + c.radius + 6) {
            openChest(c);
        }
    }
}
/* =======================
   ĐỒNG MINH & SÉT / ÁO GIÁP ZEUS / CÁI CHẾT
======================= */
function findNearestEnemy(x, y, maxRange = 750) {
    let best = null;
    let bestDist = maxRange;

    for (const e of enemies) {
        if (e.dead || e.ghostInvisible) continue;
        const d = Math.hypot(e.x - x, e.y - y);
        if (d < bestDist) {
            bestDist = d;
            best = e;
        }
    }
    for (const b of bosses) {
        const d = Math.hypot(b.x - x, b.y - y);
        if (d < bestDist) {
            bestDist = d;
            best = b;
        }
    }
    if (sansBoss) {
        const d = Math.hypot(sansBoss.x - x, sansBoss.y - y);
        if (d < bestDist) {
            bestDist = d;
            best = sansBoss;
        }
    }
    return best;
}

function getAllValidTargets(cx, cy, maxRange = 650) {
    const list = [];
    for (const e of enemies) {
        if (e.dead || e.ghostInvisible) continue;
        if (Math.hypot(e.x - cx, e.y - cy) <= maxRange) list.push({ kind: "enemy", ref: e });
    }
    for (const b of bosses) {
        if (Math.hypot(b.x - cx, b.y - cy) <= maxRange) list.push({ kind: "boss", ref: b });
    }
    if (sansBoss && Math.hypot(sansBoss.x - cx, sansBoss.y - cy) <= maxRange + 250) {
        list.push({ kind: "sans", ref: sansBoss });
    }
    return list;
}

function canStrikeWithLightning(refObj) {
    if (!refObj) return false;
    if (typeof refObj.lastLightningHitAt === "number" && elapsedTime - refObj.lastLightningHitAt < 1.0) {
        return false;
    }
    return true;
}



// ===== 5 hiệu ứng sprite: đạn nổ, chí mạng, đạn quái, đạn người chơi, ngưng đọng thời gian =====
// Đặt 5 file danno.png, chimang.png, danquai.png, dan.png, slowed.png cùng thư mục với index.html.
// Chưa tải được ảnh thì game tự dùng hình cũ, không bị lỗi.
let lastCritRolled = false;
const FX5 = (() => {
    const mk = (src, cols, cw, ch) => {
        const sh = { img: new Image(), ready: false, cols, cw, ch };
        sh.img.onload = () => { sh.ready = true; };
        sh.img.onerror = () => console.warn("Không tải được " + src + " - dùng hiệu ứng cũ");
        sh.img.src = src;
        return sh;
    };
    return {
        boom: mk("danno.png", 12, 300, 240),
        crit: mk("chimang.png", 5, 216, 136),
        enemyShot: mk("danquai.png", 4, 136, 56),
        playerShot: mk("dan.png", 2, 200, 40),
        clock: mk("slowed.png", 10, 64, 76)
    };
})();
const FX_CFG = {
    boom: { sheet: "boom", fps: 64, frames: 96, ax: 150, ay: 170 },
    crit: { sheet: "crit", fps: 44, frames: 20, ax: 84, ay: 82 }
};
const spriteFx = [];
const timeStopFx = { prev: false, rings: [], t: 0 };
let fxLayerClock = 0;

// ===== 7 hiệu ứng sprite mới: vụ nổ thiên thạch (tròn), bất tử, mở rương 1/2/3 sao, hút máu, vòng hồi phục bác sĩ =====
// Đặt các file ảnh cùng thư mục với index.html: vunothienthach.png, battu.png, ruong1sao.png, ruong2sao.png,
// ruong3sao.png, hutmau.png, bacsihoiphuc.png. Thiếu ảnh nào thì hiệu ứng đó tự dùng cách vẽ cũ, game không lỗi.
function fx7AnalyzeRing(sh, opt) {
    const W = sh.img.width, H = sh.img.height;
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const g = cv.getContext("2d", { willReadFrequently: true });
    g.drawImage(sh.img, 0, 0);
    const d = g.getImageData(0, 0, W, H);
    const p = d.data;
    sh.a = new Float32Array(opt.frames);
    sh.discA = new Float32Array(opt.frames);
    for (let f = 0; f < opt.frames; f++) {
        const col = f % sh.cols, row = Math.floor(f / sh.cols);
        let x0 = 1e9, x1 = -1;
        for (let y = 0; y < sh.ch; y++) {
            const base = ((row * sh.ch + y) * W + col * sh.cw) * 4 + 3;
            for (let x = 0; x < sh.cw; x++) {
                if (p[base + x * 4] > 60) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
            }
        }
        sh.a[f] = x1 > x0 ? (x1 - x0) / 2 : 0;
        const ci = ((row * sh.ch + Math.round(opt.cy)) * W + col * sh.cw + Math.round(opt.cx)) * 4 + 3;
        sh.discA[f] = p[ci] / 255;
    }
    if (opt.declutter) {
        // Bỏ mảng xám của nền đất (sẽ vẽ lại bằng hình tròn), chỉ giữ lửa và ánh sáng
        for (let i = 0; i < p.length; i += 4) {
            const mx = Math.max(p[i], p[i + 1], p[i + 2]), mn = Math.min(p[i], p[i + 1], p[i + 2]);
            if ((mx - mn < 34 && mx < 215) || p[i + 3] < 80) p[i + 3] = 0;
        }
        g.putImageData(d, 0, 0);
        sh.clean = cv;
    }
}
const FX7 = (() => {
    const mk = (src, cols, cw, ch, opt) => {
        const sh = { img: new Image(), ready: false, cols, cw, ch, a: null, discA: null, clean: null };
        sh.img.onload = () => {
            if (opt) { try { fx7AnalyzeRing(sh, opt); } catch (e) { sh.a = null; sh.discA = null; sh.clean = null; } }
            sh.ready = true;
        };
        sh.img.onerror = () => console.warn("Không tải được " + src + " - dùng hiệu ứng cũ");
        sh.img.src = src;
        return sh;
    };
    return {
        meteor: mk("vunothienthach.png", 9, 224, 128, { frames: 103, cx: 112, cy: 91.5, declutter: true }),
        heal: mk("bacsihoiphuc.png", 7, 256, 136, { frames: 69, cx: 127.5, cy: 97, declutter: false }),
        battu: mk("battu.png", 11, 192, 160),
        vamp: mk("hutmau.png", 7, 184, 100),
        chest1: mk("ruong1sao.png", 10, 176, 112),
        chest2: mk("ruong2sao.png", 10, 176, 112),
        chest3: mk("ruong3sao.png", 10, 176, 112)
    };
})();
// Hình học vòng elip trong sprite (tâm, tỉ lệ cao/rộng, chiều cao lửa phía trên/dưới vòng)
const FX7_RING = {
    meteor: { cx: 112, cy: 91.5, ratio: 0.19, up: 56, down: 8, aMax: 96, F0: 9, F1: 102, defA: (f) => (f < 20 ? 40 + (f - 9) * 5 : 96) },
    heal: { cx: 127.5, cy: 97, ratio: 0.257, up: 16, down: 6, aMax: 105, F0: 3, F1: 68, defA: (f) => Math.min(105, 30 + f * 4.5) }
};
const FX7_CFG = {
    battu: { sh: "battu", f0: 10, f1: 130, fps: 40, ax: 96, ay: 138, follow: true },
    chest1: { sh: "chest1", f0: 20, f1: 124, fps: 40, ax: 87, ay: 88 },
    chest2: { sh: "chest2", f0: 20, f1: 124, fps: 40, ax: 87, ay: 88 },
    chest3: { sh: "chest3", f0: 20, f1: 124, fps: 40, ax: 87, ay: 88 },
    vamp: { sh: "vamp", f0: 40, f1: 54, fps: 40, ax: 35, ay: 72 },
    heal: { sh: "heal", f0: 3, f1: 68, fps: 44, ring: true }
};

// ===== Hồi máu thường: nhân vật phát sáng xanh + dấu cộng bay lên (không tính hút máu ma cà rồng, tăng máu tối đa, Phật tổ, Jackpot) =====
const healFx = { suppress: 0, last: -99, ring: -99, maxSeen: 0, plus: [], spawnAcc: 0 };
(function hookPlayerHp() {
    let hpVal = player.hp;
    healFx.maxSeen = player.maxHp || 0;
    Object.defineProperty(player, "hp", {
        enumerable: true,
        configurable: true,
        get() { return hpVal; },
        set(v) {
            const old = hpVal;
            hpVal = v;
            if (typeof v === "number" && typeof old === "number" && v > old) onPlayerHealed(v - old);
        }
    });
})();
function onPlayerHealed(amount) {
    if (healFx.suppress > 0 || !player.alive) return;
    if (player.maxHp > healFx.maxSeen + 0.01) return;     // tăng máu tối đa không phải hồi máu
    if (amount >= player.maxHp * 0.6) return;              // reset ván / hồi sinh
    if (activeEffects.buddhaTimer > 0 || characterCombatState.hakariJackpotTimer > 0) return;
    const now = performance.now() / 1000;
    healFx.last = now;
    if (amount >= 3 && now - healFx.ring > 1.2) {
        healFx.ring = now;
        spawnFx7("heal", player.x, player.y + 6, { radius: 46, follow: true });
    }
}
function updateHealPlus(dt) {
    healFx.maxSeen = player.maxHp || healFx.maxSeen;
    const now = performance.now() / 1000;
    if (now - healFx.last < 0.45 && !gamePaused) {
        healFx.spawnAcc += dt;
        while (healFx.spawnAcc > 0.11) {
            healFx.spawnAcc -= 0.11;
            healFx.plus.push({ x: player.x + (Math.random() - 0.5) * 26, y: player.y - 4 + (Math.random() - 0.5) * 10, life: 0.9, max: 0.9 });
        }
    }
    if (!healFx.plus.length) return;
    ctx.save();
    for (let i = healFx.plus.length - 1; i >= 0; i--) {
        const p = healFx.plus[i];
        p.life -= dt;
        if (p.life <= 0) { healFx.plus.splice(i, 1); continue; }
        p.y -= 34 * dt;
        const px = Math.round(p.x), py = Math.round(p.y);
        ctx.globalAlpha = Math.min(1, (p.life / p.max) * 1.4);
        ctx.fillStyle = "#14532d";
        ctx.fillRect(px - 2, py - 5, 5, 11);
        ctx.fillRect(px - 5, py - 2, 11, 5);
        ctx.fillStyle = "#bbf7d0";
        ctx.fillRect(px - 1, py - 4, 3, 9);
        ctx.fillRect(px - 4, py - 1, 9, 3);
    }
    ctx.restore();
}
const heroTintCache = new WeakMap();
function getHeroTint(spr, color) {
    let m = heroTintCache.get(spr);
    if (!m) { m = {}; heroTintCache.set(spr, m); }
    if (!m[color]) {
        const c = document.createElement("canvas");
        c.width = spr.width; c.height = spr.height;
        const g = c.getContext("2d");
        g.drawImage(spr, 0, 0);
        g.globalCompositeOperation = "source-in";
        g.fillStyle = color;
        g.fillRect(0, 0, c.width, c.height);
        m[color] = c;
    }
    return m[color];
}
function heroHealStrength() {
    const since = performance.now() / 1000 - healFx.last;
    return since > 0.55 ? 0 : 1 - since / 0.55;
}
// Viền sáng xanh phía sau nhân vật (gọi trước khi vẽ thân)
function drawHeroHealBack(spr, cell) {
    const k = heroHealStrength();
    if (k <= 0) return;
    const tint = getHeroTint(spr, "#4ade80");
    const w = spr.width * cell, h = spr.height * cell;
    ctx.save();
    ctx.globalAlpha = 0.75 * k;
    for (const [dx, dy] of [[-cell, 0], [cell, 0], [0, -cell], [0, cell], [-cell, -cell], [cell, -cell]]) ctx.drawImage(tint, -w / 2 + dx, -h + dy, w, h);
    ctx.restore();
}
// Phủ xanh nhấp nháy lên thân nhân vật (gọi sau khi vẽ thân)
function drawHeroHealFront(spr, cell) {
    const k = heroHealStrength();
    if (k <= 0) return;
    const pulse = 0.5 + 0.5 * Math.sin(elapsedTime * 16);
    ctx.save();
    ctx.globalAlpha = (0.14 + 0.24 * pulse) * k;
    ctx.drawImage(getHeroTint(spr, "#86efac"), -(spr.width * cell) / 2, -spr.height * cell, spr.width * cell, spr.height * cell);
    ctx.restore();
}

// ===== Lướt (Dash): bóng mờ xanh để lại phía sau, vạch tốc độ, bụi đất, thân nhân vật kéo giãn và nghiêng theo hướng lướt =====
const dashFx = { ghosts: [], dust: [], lastGhost: 0, prev: false, clock: 0 };
function dashFxSpawnDust(big, dx, dy) {
    const n = big ? 8 : 2;
    for (let i = 0; i < n; i++) {
        dashFx.dust.push({
            x: player.x - dx * 8 + (Math.random() - 0.5) * 14, y: player.y + 15 + (Math.random() - 0.5) * 5,
            vx: -dx * (20 + Math.random() * 40) + (Math.random() - 0.5) * 40, vy: -8 - Math.random() * 22,
            life: 0.5, max: 0.5, size: 4 + Math.floor(Math.random() * 3) * 2
        });
    }
}
function dashFxStep(spr, faceLeft, pObj) {
    const nowT = performance.now() / 1000;
    const dashing = dashState.active > 0;
    const dx = dashState.dirX || 1, dy = dashState.dirY || 0;
    if (dashing) {
        if (!dashFx.prev) dashFxSpawnDust(true, dx, dy);
        if (nowT - dashFx.lastGhost > 0.02) {
            dashFx.lastGhost = nowT;
            const horiz = Math.abs(dx) >= Math.abs(dy);
            dashFx.ghosts.push({ x: pObj.x, y: pObj.y, spr, faceLeft, life: 0.34, max: 0.34, sx: horiz ? 1.3 : 0.86, sy: horiz ? 0.84 : 1.22, lean: 0.16 * Math.sign(dx || 1) });
            if (dashFx.ghosts.length > 24) dashFx.ghosts.shift();
            dashFxSpawnDust(false, dx, dy);
        }
    }
    dashFx.prev = dashing;
}
function drawDashEffects() {
    const now = performance.now();
    const dt = dashFx.clock ? Math.min(0.05, Math.max(0, (now - dashFx.clock) / 1000)) : 0.016;
    dashFx.clock = now;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (let i = dashFx.ghosts.length - 1; i >= 0; i--) {
        const g = dashFx.ghosts[i];
        g.life -= dt;
        if (g.life <= 0) { dashFx.ghosts.splice(i, 1); continue; }
        const k = g.life / g.max;
        ctx.save();
        ctx.translate(g.x, g.y + 18);
        ctx.rotate(g.lean);
        ctx.scale((g.faceLeft ? -1 : 1) * g.sx, g.sy);
        const w = g.spr.width * 2, h = g.spr.height * 2;
        ctx.globalAlpha = 0.6 * k;
        ctx.drawImage(getHeroTint(g.spr, "#67e8f9"), -w / 2, -h, w, h);
        ctx.globalAlpha = 0.3 * k;
        ctx.drawImage(g.spr, -w / 2, -h, w, h);
        ctx.restore();
    }
    // Vạch tốc độ sau lưng khi đang lướt
    if (dashState.active > 0) {
        const dx = dashState.dirX || 1, dy = dashState.dirY || 0;
        const px = -dy, py = dx;
        ctx.lineCap = "butt";
        for (let k = 0; k < 5; k++) {
            const off = (k - 2) * 8 + Math.sin(elapsedTime * 50 + k * 2) * 2;
            const len = 44 + (k % 2) * 26 + Math.sin(elapsedTime * 37 + k) * 8;
            const sx0 = player.x - dx * 16 + px * off, sy0 = player.y + 4 - dy * 16 + py * off;
            ctx.strokeStyle = k % 2 ? "rgba(186, 230, 253, 0.55)" : "rgba(255, 255, 255, 0.5)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(Math.round(sx0), Math.round(sy0));
            ctx.lineTo(Math.round(sx0 - dx * len), Math.round(sy0 - dy * len));
            ctx.stroke();
        }
    }
    // Bụi đất pixel
    for (let i = dashFx.dust.length - 1; i >= 0; i--) {
        const d = dashFx.dust[i];
        d.life -= dt;
        if (d.life <= 0) { dashFx.dust.splice(i, 1); continue; }
        d.x += d.vx * dt; d.y += d.vy * dt; d.vx *= 0.94;
        const k = d.life / d.max;
        const sz = Math.round(d.size * (1.4 - 0.5 * k));
        ctx.globalAlpha = 0.7 * k;
        ctx.fillStyle = k > 0.5 ? "#d6d3d1" : "#a8a29e";
        ctx.fillRect(Math.round(d.x - sz / 2), Math.round(d.y - sz / 2), sz, sz);
    }
    ctx.restore();
}

// ===== Bản đồ pixel: nền cỏ dựng từ ô vuông + đốm đất, hoa, bụi cỏ, đá, nấm rải theo từng ô lớn (cố định theo toạ độ) =====
const mapArt = { pattern: null, deco: null };
function mapMakeSprite(rows, pal, cell) {
    const c = document.createElement("canvas");
    c.width = rows[0].length * cell; c.height = rows.length * cell;
    const g = c.getContext("2d");
    rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) { const col = pal[r[x]]; if (col) { g.fillStyle = col; g.fillRect(x * cell, y * cell, cell, cell); } } });
    return c;
}
const MAP_THEMES = {
    grass: {},
    snow: { "#3f7a52": "#c9dbe8", "#468559": "#d5e5f0", "#38704b": "#bccfde", "#4f9162": "#e3eef6", "#6fb56f": "#f4f9fd", "#8fd07f": "#ffffff", "#5aa35f": "#9fb8cc", "#3f8f4f": "#7f9db5", "#8a6a45": "#9aa9b8", "#9c7a50": "#adbac7", "#2f7d46": "#2f6b66", "#46a35a": "#e8f1f7", "#6fcf72": "#ffffff", "#2a86ad": "#8fc6e0", "#3ba3c9": "#b4dcee" },
    lava: { "#3f7a52": "#4a2c2a", "#468559": "#54302c", "#38704b": "#3f2423", "#4f9162": "#5e3a33", "#6fb56f": "#8a4a35", "#8fd07f": "#c2603a", "#5aa35f": "#6e3b30", "#3f8f4f": "#7a2f22", "#8a6a45": "#241716", "#9c7a50": "#2e1d1a", "#2f7d46": "#3a2a2a", "#46a35a": "#4d3632", "#6fcf72": "#6b4a40", "#2a86ad": "#e4571e", "#3ba3c9": "#ff9f2e" }
};
const mapSelectEl = document.getElementById("mapSelect");
const mc = (color) => MAP_THEMES[mapSelectEl ? mapSelectEl.value : "grass"][color] || color;
if (mapSelectEl) mapSelectEl.addEventListener("change", () => { mapArt.pattern = null; });

function buildMapArt() {
    const T = 256, P = 4, cells = T / P;
    const c = document.createElement("canvas");
    c.width = c.height = T;
    const g = c.getContext("2d");
    for (let y = 0; y < cells; y++) {
        for (let x = 0; x < cells; x++) {
            const h = fx7Hash(x * 131 + y, 21);
            g.fillStyle = h < 0.56 ? mc("#3f7a52") : h < 0.8 ? mc("#468559") : h < 0.93 ? mc("#38704b") : mc("#4f9162");
            g.fillRect(x * P, y * P, P, P);
        }
    }
    for (let i = 0; i < 70; i++) {
        const x = 1 + Math.floor(fx7Hash(i, 22) * (cells - 3)), y = 2 + Math.floor(fx7Hash(i, 23) * (cells - 4));
        g.fillStyle = mc("#6fb56f");
        g.fillRect(x * P, y * P, P, P);
        g.fillRect(x * P, (y - 1) * P, P, P);
        if (i % 3 === 0) { g.fillStyle = mc("#8fd07f"); g.fillRect((x + 1) * P, (y - 1) * P, P, P); }
    }
    mapArt.pattern = ctx.createPattern(c, "repeat");
    const C = 3;
    const flower = (pc) => mapMakeSprite([".p.", "pyp", ".p.", ".s."], { p: pc, y: mc("#facc15"), s: mc("#3f8f4f") }, C);
    mapArt.deco = {
        tuft: mapMakeSprite(["h..h..h", "gh.gh.g", "ggggggg"], { g: mc("#5aa35f"), h: mc("#8fd07f") }, C),
        rock: mapMakeSprite(["..bbbb...", ".bhhhaab.", "bhhaaaaab", "baaaaaadb", ".bddddd.."], { b: mc("#232a35"), h: mc("#7b8794"), a: mc("#566170"), d: mc("#3f4753") }, C),
        mush: mapMakeSprite([".rrr.", "rwrwr", ".sss.", "..s.."], { r: mc("#b91c1c"), w: mc("#f5f5f4"), s: mc("#d6d3d1") }, C),
        flowers: [flower(mc("#f1f5f9")), flower(mc("#f9a8d4")), flower(mc("#93c5fd"))],
        dirt: [0, 1].map((v) => {
            const w = 22 + v * 6, h = 12 + v * 3;
            const cv = document.createElement("canvas");
            cv.width = w * C; cv.height = h * C;
            const gg = cv.getContext("2d");
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                const nx = (x - w / 2) / (w / 2), ny = (y - h / 2) / (h / 2);
                const d = nx * nx + ny * ny + (fx7Hash(x * 37 + y + v * 91, 61) - 0.5) * 0.45;
                if (d < 1) { gg.fillStyle = d < 0.55 ? mc("#8a6a45") : mc("#9c7a50"); gg.fillRect(x * C, y * C, C, C); }
            }
            return cv;
        })
    };
}
function drawPixelMap(camX, camY, viewW, viewH) {
    if (!mapArt.pattern) buildMapArt();
    ctx.save();
    ctx.fillStyle = mapArt.pattern;
    ctx.fillRect(camX - 8, camY - 8, viewW + 16, viewH + 16);
    ctx.imageSmoothingEnabled = false;
    const D = mapArt.deco;
    const snap = (v) => Math.round(v / 3) * 3;
    const theme = mapSelectEl ? mapSelectEl.value : "grass";
    const soft = theme === "snow" ? ["rgba(125,165,200,0.22)", "rgba(255,255,255,0.35)"] : theme === "lava" ? ["rgba(10,0,0,0.3)", "rgba(255,110,40,0.14)"] : ["rgba(10,60,40,0.28)", "rgba(200,255,140,0.15)"];
    for (let cy = Math.floor(camY / 420) - 1; cy <= Math.floor((camY + viewH) / 420) + 1; cy++) {
        for (let cx = Math.floor(camX / 420) - 1; cx <= Math.floor((camX + viewW) / 420) + 1; cx++) {
            const h = Math.imul(cx, 374761393) ^ Math.imul(cy, 668265263);
            const x = cx * 420 + fx7Hash(h, 3) * 420, y = cy * 420 + fx7Hash(h, 4) * 420;
            artOrb(x, y, 150 + fx7Hash(h, 5) * 130, soft[fx7Hash(h, 6) < 0.5 ? 0 : 1], "rgba(0,0,0,0)");
        }
    }
    // hai lối mòn uốn lượn
    for (let gx = snap(camX) - 30; gx < camX + viewW + 30; gx += 18) {
        for (let k = Math.floor((camY - 200) / 900); k <= Math.floor((camY + viewH + 200) / 900); k++) {
            const gy = k * 900 + Math.sin(gx / 260 + k) * 90 + Math.sin(gx / 97) * 22;
            ctx.fillStyle = mc("#8a6a45");
            ctx.fillRect(gx, snap(gy), 18, 48);
            ctx.fillStyle = mc("#9c7a50");
            ctx.fillRect(gx + (gx % 36 ? 3 : 9), snap(gy) + 9 + Math.abs(gx % 27), 9, 6);
        }
    }
    // Đốm đất (ô lớn 360px)
    const DB = 360;
    for (let cy = Math.floor(camY / DB) - 1; cy <= Math.floor((camY + viewH) / DB) + 1; cy++) {
        for (let cx = Math.floor(camX / DB) - 1; cx <= Math.floor((camX + viewW) / DB) + 1; cx++) {
            const base = Math.imul(cx, 73856093) ^ Math.imul(cy, 19349663);
            if (fx7Hash(base, 71) < 0.45) continue;
            const spr = D.dirt[fx7Hash(base, 72) < 0.5 ? 0 : 1];
            ctx.drawImage(spr, snap(cx * DB + fx7Hash(base, 73) * (DB - 90)), snap(cy * DB + fx7Hash(base, 74) * (DB - 50)));
        }
    }
    // Đồ vật nhỏ (ô 150px)
    const CH = 150;
    for (let cy = Math.floor(camY / CH) - 1; cy <= Math.floor((camY + viewH) / CH) + 1; cy++) {
        for (let cx = Math.floor(camX / CH) - 1; cx <= Math.floor((camX + viewW) / CH) + 1; cx++) {
            const base = Math.imul(cx, 73856093) ^ Math.imul(cy, 19349663);
            const h = fx7Hash(base, 31);
            if (h < 0.22) continue;
            const n = h < 0.55 ? 1 : h < 0.88 ? 2 : 3;
            for (let k = 0; k < n; k++) {
                const t = fx7Hash(base, 40 + k);
                const spr = t < 0.42 ? D.tuft : t < 0.64 ? D.flowers[Math.floor(fx7Hash(base, 90 + k) * 3) % 3] : t < 0.84 ? D.rock : D.mush;
                ctx.drawImage(spr, snap(cx * CH + fx7Hash(base, 50 + k) * (CH - 30)), snap(cy * CH + fx7Hash(base, 60 + k) * (CH - 20)));
            }
        }
    }
    // Cảnh lớn (ô 520px): hồ sen, cây cổ thụ, đèn đá
    const BIG = 520;
    for (let cy = Math.floor(camY / BIG) - 1; cy <= Math.floor((camY + viewH) / BIG) + 1; cy++) {
        for (let cx = Math.floor(camX / BIG) - 1; cx <= Math.floor((camX + viewW) / BIG) + 1; cx++) {
            const base = Math.imul(cx, 73856093) ^ Math.imul(cy, 19349663);
            const h = fx7Hash(base, 111);
            const x = snap(cx * BIG + 110 + fx7Hash(base, 112) * 300);
            const y = snap(cy * BIG + 110 + fx7Hash(base, 113) * 300);
            const blob = (ox, oy, rx, ry, col) => {
                ctx.fillStyle = col;
                for (let j = -ry; j <= ry; j += 6) {
                    const w = snap(rx * Math.sqrt(Math.max(0, 1 - (j * j) / (ry * ry))));
                    ctx.fillRect(x + ox - w, y + oy + j, w * 2, 6);
                }
            };
            if (h < 0.25) {
                blob(0, 0, 96, 54, mc("#4b5563"));
                blob(0, 0, 87, 48, mc("#2a86ad"));
                blob(-6, -3, 60, 30, mc("#3ba3c9"));
                blob(-30, 6, 12, 6, mc("#3f8f5a"));
                blob(33, -12, 12, 6, mc("#3f8f5a"));
                blob(33, -15, 6, 6, mc("#f9a8d4"));
                ctx.fillStyle = mc("#7dd3fc");
                ctx.fillRect(x - 24 + snap(Math.sin(elapsedTime * 2 + cx) * 9), y - 18, 18, 3);
            } else if (h < 0.55) {
                blob(6, 36, 45, 15, "rgba(0,0,0,0.35)");
                ctx.fillStyle = mc("#4a3426");
                ctx.fillRect(x - 9, y, 18, 39);
                blob(0, -12, 54, 36, mc("#2f7d46"));
                blob(-9, -24, 39, 24, mc("#46a35a"));
                blob(-15, -33, 18, 12, mc("#6fcf72"));
            } else if (h < 0.72) {
                blob(0, 0, 54, 30, "rgba(251,191,36,0.10)");
                ctx.fillStyle = mc("#6b7280");
                ctx.fillRect(x - 6, y - 6, 12, 27);
                ctx.fillRect(x - 15, y - 24, 30, 6);
                ctx.fillRect(x - 12, y + 21, 24, 6);
                ctx.fillStyle = mc("#fbbf24");
                ctx.fillRect(x - 9, y - 18, 18, 12);
            }
        }
    }
    // bụi hoa, cột đá đổ, cụm pha lê
    for (let cy = Math.floor(camY / 300) - 1; cy <= Math.floor((camY + viewH) / 300) + 1; cy++) {
        for (let cx = Math.floor(camX / 300) - 1; cx <= Math.floor((camX + viewW) / 300) + 1; cx++) {
            const base = Math.imul(cx, 2246822519) ^ Math.imul(cy, 3266489917);
            const h = fx7Hash(base, 7);
            const x = snap(cx * 300 + 40 + fx7Hash(base, 8) * 220), y = snap(cy * 300 + 40 + fx7Hash(base, 9) * 220);
            if (h < 0.3) {
                const col = ["#f472b6", "#fde047", "#c4b5fd", "#ffffff"][Math.floor(fx7Hash(base, 10) * 4)];
                for (let i = 0; i < 9; i++) {
                    const fx = x + snap((fx7Hash(base, 20 + i) - 0.5) * 84), fy = y + snap((fx7Hash(base, 40 + i) - 0.5) * 60);
                    const sway = Math.round(Math.sin(elapsedTime * 2 + i + cx)) * 2;
                    ctx.fillStyle = mc("#2f7d46");
                    ctx.fillRect(fx, fy, 3, 9);
                    ctx.fillStyle = col;
                    ctx.fillRect(fx - 3 + sway, fy - 6, 9, 6);
                    ctx.fillStyle = "#f59e0b";
                    ctx.fillRect(fx + sway, fy - 3, 3, 3);
                }
            } else if (h < 0.42) {
                for (const [dx, tall] of [[-36, 48], [0, 27], [36, 60]]) {
                    ctx.fillStyle = "rgba(0,0,0,0.3)";
                    ctx.fillRect(x + dx - 12, y - 3, 36, 12);
                    ctx.fillStyle = "#8b93a1";
                    ctx.fillRect(x + dx - 9, y - tall, 18, tall);
                    ctx.fillStyle = "#c3c9d4";
                    ctx.fillRect(x + dx - 12, y - tall - 6, 24, 9);
                    ctx.fillRect(x + dx - 6, y - tall, 3, tall);
                }
            } else if (h < 0.52) {
                artOrb(x, y - 12, 54 + Math.sin(elapsedTime * 2 + cx) * 6, "rgba(103,232,249,0.4)", "rgba(103,232,249,0)");
                for (const [dx, tall, wd] of [[-18, 27, 12], [0, 48, 18], [18, 33, 12]]) {
                    artShape([x + dx - wd / 2, y, x + dx - wd / 2, y - tall * 0.7, x + dx, y - tall, x + dx + wd / 2, y - tall * 0.7, x + dx + wd / 2, y], artGrad(x + dx - 9, y - tall, x + dx + 9, y, "#ecfeff", "#22d3ee", "#155e75"), "#083344", 1.5);
                }
            }
        }
    }
    // hạt bay theo chủ đề
    for (let i = 0; i < 46; i++) {
        const speed = 18 + (i % 7) * 6, rise = theme === "lava" ? -1 : 1;
        const wrap = (v, size) => ((v % size) + size) % size;
        const px = camX + wrap(i * 197.3 + elapsedTime * speed * 0.6 - camX, viewW);
        const py = camY + wrap(i * 131.7 + elapsedTime * speed * rise - camY, viewH);
        ctx.fillStyle = theme === "snow" ? "#ffffff" : theme === "lava" ? (i % 2 ? "#ff9f2e" : "#fde047") : (i % 2 ? "#bbf7a0" : "#fbcfe8");
        ctx.fillRect(px + Math.sin(elapsedTime * 2 + i) * 9, py, i % 3 ? 4 : 6, 4);
    }
    ctx.restore();
}

const fx7List = [];
const fx7State = { god: false };
const bloodDrops = [];
// Máu bay thẳng từ chỗ quái chết về người chơi, tới nơi thì loé hiệu ứng hấp thụ trên người
function spawnBloodDrain(x, y) {
    if (bloodDrops.length > 60) bloodDrops.splice(0, 20);
    const n = 9;
    for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 110;
        bloodDrops.push({
            x: x + (Math.random() - 0.5) * 12, y: y + (Math.random() - 0.5) * 12,
            vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, delay: i * 0.035, size: 3 + Math.random() * 2.5,
            speed: 120, trail: [], first: i === 0
        });
    }
}
function updateBloodDrops(dt) {
    for (let i = bloodDrops.length - 1; i >= 0; i--) {
        const d = bloodDrops[i];
        if (d.delay > 0) { d.delay -= dt; continue; }
        const dx = player.x - d.x, dy = player.y - d.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist <= player.radius + 6) {
            if (d.first || Math.random() < 0.15) spawnFx7("vamp", player.x, player.y, { scale: 0.9 });
            bloodDrops.splice(i, 1);
            continue;
        }
        d.speed = Math.min(1250, d.speed + 2400 * dt);
        const k = Math.min(1, dt * 9);
        d.vx += ((dx / dist) * d.speed - d.vx) * k;
        d.vy += ((dy / dist) * d.speed - d.vy) * k;
        d.trail.push(d.x, d.y);
        if (d.trail.length > 10) d.trail.splice(0, 2);
        d.x += d.vx * dt; d.y += d.vy * dt;
        // vệt máu
        ctx.save();
        ctx.lineCap = "round";
        for (let t = 0; t + 3 < d.trail.length; t += 2) {
            const al = (t / d.trail.length) * 0.7;
            ctx.strokeStyle = `rgba(220, 38, 38, ${al})`;
            ctx.lineWidth = d.size * (0.4 + t / d.trail.length);
            ctx.beginPath(); ctx.moveTo(d.trail[t], d.trail[t + 1]); ctx.lineTo(d.trail[t + 2], d.trail[t + 3]); ctx.stroke();
        }
        ctx.fillStyle = "#b91c1c";
        ctx.beginPath(); ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(254, 202, 202, 0.85)";
        ctx.beginPath(); ctx.arc(d.x - d.size * 0.3, d.y - d.size * 0.3, d.size * 0.35, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }
}

// Vẽ vòng elip của sprite thành VÒNG TRÒN: lấy các mảnh lửa từ viền elip gốc (giữ nguyên hình ngọn lửa, đứng thẳng như bản gốc)
// rồi xếp quanh đường tròn: nửa sau vẽ trước, nửa trước vẽ sau nên nhìn như bức tường lửa dựng quanh vòng
function fx7Hash(i, s) {
    let h = Math.imul(i + 7, 374761393) ^ Math.imul((s | 0) + 13, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function fx7DrawRingCircle(sh, key, f, x, y, R, kf) {
    const geo = FX7_RING[key];
    const src = sh.clean || sh.img;
    const a = Math.max(10, (sh.a ? sh.a[f] : geo.defA(f)) - 2);
    const b = a * geo.ratio;
    const col = f % sh.cols, row = Math.floor(f / sh.cols);
    const k = R / a;
    const hs = Math.min(k, Math.max(0.8, kf * 1.4));
    const sw = 6;
    const sH = geo.up + geo.down;
    const w = sw * hs;
    const ga = ctx.globalAlpha;
    const layers = [{ rr: R, n: 1, al: 1, off: 0 }, { rr: R * 0.8, n: 0.6, al: 0.8, off: 0.4 }];
    for (const L of layers) {
        const N = Math.min(420, Math.max(48, Math.round(((Math.PI * 2 * L.rr) / (w * 0.5)) * L.n)));
        for (let pass = 0; pass < 2; pass++) {
            for (let i = 0; i < N; i++) {
                const th = (i / N) * Math.PI * 2 + L.off;
                const sn = Math.sin(th);
                if ((sn >= 0) !== (pass === 1)) continue;
                const hh = fx7Hash(i, key === "heal" ? 3 : 5);
                let u = Math.cos(th) * 0.55 + (hh * 2 - 1) * 0.45;
                u = Math.max(-0.96, Math.min(0.96, u));
                if (key === "heal" && Math.abs(u) < 0.22) u = u < 0 ? -0.22 : 0.22; // tránh lấy cột sáng ở giữa ảnh gốc
                const ex = geo.cx + a * u;
                const ey = geo.cy + (sn >= 0 ? 1 : -1) * b * Math.sqrt(1 - u * u);
                ctx.globalAlpha = ga * L.al;
                ctx.drawImage(src, col * sh.cw + ex - sw / 2, row * sh.ch + ey - geo.up, sw, sH, x + L.rr * Math.cos(th) - w / 2, y + L.rr * sn - geo.up * hs, w, sH * hs);
            }
        }
    }
    ctx.globalAlpha = ga;
}

// Vụ nổ thiên thạch hình tròn: bán kính vòng lửa = bán kính sát thương
function drawMeteorBlastCircle(ex, p) {
    const sh = FX7.meteor;
    if (!sh.ready) return false;
    const geo = FX7_RING.meteor;
    const f = Math.min(geo.F1, geo.F0 + Math.floor(p * (geo.F1 - geo.F0 + 1)));
    const a = sh.a ? sh.a[f] : geo.defA(f);
    const R = Math.max(14, ex.radius * Math.min(1, a / geo.aMax));
    const kf = Math.min(2.0, Math.max(0.75, ex.radius / 115));
    ctx.save();
    // Mặt đất cháy xém hình tròn (độ đậm lấy theo ảnh gốc, nhạt hơn để không thành "lỗ đen")
    const da = (sh.discA ? sh.discA[f] : Math.max(0, 1 - p * 1.2)) * 0.55;
    const fire = f < 70 ? 1 : Math.max(0, (geo.F1 - f) / (geo.F1 - 70));
    if (da > 0.01) {
        const gr = ctx.createRadialGradient(ex.x, ex.y, R * 0.1, ex.x, ex.y, R * 1.02);
        gr.addColorStop(0, `rgba(46, 38, 34, ${da * 0.85})`);
        gr.addColorStop(0.8, `rgba(58, 48, 42, ${da * 0.6})`);
        gr.addColorStop(1, "rgba(70, 58, 50, 0)");
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(ex.x, ex.y, R * 1.02, 0, Math.PI * 2); ctx.fill();
    }
    // Quầng sáng lửa quanh vòng
    if (fire > 0.02) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const og = ctx.createRadialGradient(ex.x, ex.y, R * 0.55, ex.x, ex.y, R * 1.25);
        og.addColorStop(0, "rgba(251, 146, 60, 0)");
        og.addColorStop(0.7, `rgba(251, 146, 60, ${0.22 * fire})`);
        og.addColorStop(1, "rgba(220, 38, 38, 0)");
        ctx.fillStyle = og;
        ctx.beginPath(); ctx.arc(ex.x, ex.y, R * 1.25, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }
    // Chớp sáng lúc chạm đất
    if (f < geo.F0 + 20) {
        const t = (f - geo.F0) / 20;
        const fr = R * (0.6 + t * 0.5);
        const fg = ctx.createRadialGradient(ex.x, ex.y, 0, ex.x, ex.y, fr);
        fg.addColorStop(0, `rgba(255, 252, 235, ${0.95 * (1 - t)})`);
        fg.addColorStop(0.4, `rgba(253, 186, 80, ${0.6 * (1 - t)})`);
        fg.addColorStop(1, "rgba(249, 115, 22, 0)");
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(ex.x, ex.y, fr, 0, Math.PI * 2); ctx.fill();
    }
    // Các khung đầu chỉ là quầng sáng nên mờ dần vào, tránh vệt sọc dọc
    ctx.globalAlpha = Math.max(0, Math.min(1, (f - (geo.F0 + 5)) / 9));
    if (ctx.globalAlpha > 0.01) fx7DrawRingCircle(sh, "meteor", f, ex.x, ex.y, R, kf);
    ctx.restore();
    return true;
}

function spawnFx7(kind, x, y, o) {
    const cfg = FX7_CFG[kind];
    if (!cfg || !FX7[cfg.sh] || !FX7[cfg.sh].ready) return;
    if (fx7List.length > 40) fx7List.shift();
    fx7List.push(Object.assign({ kind, x, y, age: 0 }, o || {}));
}

function drawFx7Layer(dt) {
    updateBloodDrops(dt);
    updateHealPlus(dt);
    // Bất tử: phát hoạt ảnh một lần ngay khi vừa bật
    const godOn = activeEffects.god > 0 || activeEffects.buddhaTimer > 0;
    fx7State.god = godOn;

    for (let i = fx7List.length - 1; i >= 0; i--) {
        const fx = fx7List[i];
        const cfg = FX7_CFG[fx.kind];
        const sh = FX7[cfg.sh];
        fx.age += dt;
        const f = cfg.f0 + Math.floor(fx.age * cfg.fps);
        if (f > cfg.f1) { fx7List.splice(i, 1); continue; }
        const tail = cfg.f1 - f;
        const alpha = tail < 8 ? tail / 8 : 1;
        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        if (cfg.ring) {
            const geo = FX7_RING[cfg.sh];
            if (fx.follow) { fx.x = player.x; fx.y = player.y + 6; }
            const a = sh.a ? sh.a[f] : geo.defA(f);
            const R = Math.max(10, fx.radius * Math.min(1, a / geo.aMax));
            const kf = Math.min(1.7, Math.max(0.8, fx.radius / 100));
            // Nền ánh sáng xanh trong vòng tròn
            const gr = ctx.createRadialGradient(fx.x, fx.y, 0, fx.x, fx.y, R);
            gr.addColorStop(0, "rgba(134, 239, 172, 0.04)");
            gr.addColorStop(0.8, "rgba(74, 222, 128, 0.12)");
            gr.addColorStop(1, "rgba(74, 222, 128, 0.02)");
            ctx.fillStyle = gr;
            ctx.beginPath(); ctx.arc(fx.x, fx.y, R, 0, Math.PI * 2); ctx.fill();
            fx7DrawRingCircle(sh, cfg.sh, f, fx.x, fx.y, R, kf);
            // Dấu cộng pixel bay lên trong vòng hồi phục
            if (f > cfg.f0 + 6) {
                ctx.fillStyle = "#dcfce7";
                for (let j = 0; j < 9; j++) {
                    const ang = fx7Hash(j, 11) * Math.PI * 2;
                    const rr = Math.sqrt(fx7Hash(j, 12)) * R * 0.85;
                    const rise = ((fx.age * 26 + fx7Hash(j, 13) * 60) % 60);
                    const px = Math.round(fx.x + Math.cos(ang) * rr), py = Math.round(fx.y + Math.sin(ang) * rr * 0.9 - rise);
                    ctx.globalAlpha = Math.max(0, alpha * (1 - rise / 60) * 0.95);
                    ctx.fillRect(px - 1, py - 4, 3, 9);
                    ctx.fillRect(px - 4, py - 1, 9, 3);
                }
                ctx.globalAlpha = Math.max(0, alpha);
            }
            // Cột sáng ở giữa lúc bắt đầu
            if (f <= 22) {
                const bh = 70 * kf * (1 - (f - cfg.f0) / 24);
                const bg = ctx.createLinearGradient(0, fx.y - bh, 0, fx.y);
                bg.addColorStop(0, "rgba(187, 247, 208, 0)");
                bg.addColorStop(1, "rgba(220, 252, 231, 0.85)");
                ctx.fillStyle = bg;
                ctx.fillRect(fx.x - 3 * kf, fx.y - bh, 6 * kf, bh);
            }
        } else {
            if (cfg.follow) { fx.x = player.x; fx.y = player.y + player.radius * 0.9; }
            const col = f % sh.cols, row = Math.floor(f / sh.cols);
            const s = fx.scale || 1;
            ctx.translate(fx.x, fx.y);
            if (fx.flip) ctx.scale(-1, 1);
            if (fx.tilt) ctx.rotate(fx.tilt);
            ctx.drawImage(sh.img, col * sh.cw, row * sh.ch, sh.cw, sh.ch, -cfg.ax * s, -cfg.ay * s, sh.cw * s, sh.ch * s);
        }
        ctx.restore();
    }
}

// Rương đứng yên: vẽ khung đầu của sprite (rương gỗ có viền vàng / xanh / tím) cho khớp hoạt ảnh mở rương
function drawChestSprite(c) {
    const sh = FX7["chest" + (c.tier || 1)];
    if (!sh || !sh.ready) return false;
    const f = Math.floor(elapsedTime * 10 + c.x * 0.01) % 20;
    const col = f % sh.cols, row = Math.floor(f / sh.cols);
    const k = (c.radius * 2.2) / 26;
    ctx.drawImage(sh.img, col * sh.cw + 59, row * sh.ch + 66, 56, 44, c.x - 28 * k, c.y - 22 * k, 56 * k, 44 * k);
    return true;
}

function drawFxFrame(sh, f, ax, ay, x, y, scale, rot, alpha) {
    const col = f % sh.cols;
    const row = Math.floor(f / sh.cols);
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    if (alpha !== undefined && alpha < 1) ctx.globalAlpha = Math.max(0, alpha);
    ctx.drawImage(sh.img, col * sh.cw, row * sh.ch, sh.cw, sh.ch, -ax * scale, -ay * scale, sh.cw * scale, sh.ch * scale);
    ctx.restore();
}

function spawnSpriteFx(kind, x, y, scale) {
    const cfg = FX_CFG[kind];
    if (!cfg || !FX5[cfg.sheet].ready) return;
    if (spriteFx.length > 70) spriteFx.shift();
    spriteFx.push({ kind, x, y, scale, age: 0 });
}

function drawEnemyShotSprite(eb) {
    const ang = Math.atan2(eb.vy || 0, eb.vx || 1);
    const f = (Math.floor(elapsedTime * 30) + Math.floor(Math.abs(eb.x) * 0.05)) % 36;
    const dw = Math.max(118, (eb.radius || 5) * 19);
    drawFxFrame(FX5.enemyShot, f, 112, 28, eb.x, eb.y, dw / 136, ang);
}

function drawPlayerShotSprite(b) {
    const ang = Math.atan2(b.vy || 0, b.vx || 1);
    const f = (Math.floor(elapsedTime * 30) + Math.floor(Math.abs(b.y) * 0.05)) % 18;
    const dw = Math.max(140, (b.radius || 5) * 28);
    drawFxFrame(FX5.playerShot, f, 186, 21, b.x, b.y, dw / 200, ang);
}

// Vẽ hiệu ứng nổ / chí mạng + vòng ngưng đọng thời gian + đồng hồ
function drawSpriteFxLayer() {
    const now = performance.now();
    const dt = fxLayerClock ? Math.min(0.05, Math.max(0, (now - fxLayerClock) / 1000)) : 0.016;
    fxLayerClock = now;

    drawFx7Layer(dt);
    for (let i = spriteFx.length - 1; i >= 0; i--) {
        const fx = spriteFx[i];
        const cfg = FX_CFG[fx.kind];
        fx.age += dt;
        const f = Math.floor(fx.age * cfg.fps);
        if (f >= cfg.frames) { spriteFx.splice(i, 1); continue; }
        const tail = cfg.frames - f;
        drawFxFrame(FX5[cfg.sheet], f, cfg.ax, cfg.ay, fx.x, fx.y, fx.scale, 0, tail < 8 ? tail / 8 : 1);
    }

    // Ngưng đọng thời gian: vòng tròn toả ra từ người chơi để ai cũng thấy thời gian đã dừng
    if (getActiveCharacterId() === "gojo") return drawVoidFx();
    const on = activeEffects.timestop > 0;
    if (on && !timeStopFx.prev) timeStopFx.rings.push({ x: player.x, y: player.y, age: 0, dur: 1.15, maxR: 880, resume: false });
    if (!on && timeStopFx.prev) timeStopFx.rings.push({ x: player.x, y: player.y, age: 0, dur: 0.7, maxR: 300, resume: true });
    timeStopFx.prev = on;
    for (let i = timeStopFx.rings.length - 1; i >= 0; i--) {
        const rg = timeStopFx.rings[i];
        rg.age += dt;
        const t = rg.age / rg.dur;
        if (t >= 1) { timeStopFx.rings.splice(i, 1); continue; }
        const e = 1 - Math.pow(1 - t, 3);
        const R = 24 + e * rg.maxR;
        const col = rg.resume ? "253, 224, 71" : "103, 232, 249";
        ctx.save();
        const band = Math.min(R, 90 + (rg.resume ? 0 : 60));
        const g = ctx.createRadialGradient(rg.x, rg.y, Math.max(0, R - band), rg.x, rg.y, R);
        g.addColorStop(0, `rgba(${col}, 0)`);
        g.addColorStop(1, `rgba(${col}, ${(1 - t) * 0.28})`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, R, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(${col}, ${(1 - t) * 0.95})`;
        ctx.lineWidth = 7 * (1 - t) + 1.5;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, R, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - t) * 0.7})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, R * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }
    // Đồng hồ xoay trên đầu người chơi suốt thời gian ngưng đọng
    if (on && FX5.clock.ready) {
        timeStopFx.t += dt;
        const blink = activeEffects.timestop < 1 && Math.floor(timeStopFx.t * 8) % 2 === 0 ? 0.35 : 1;
        drawFxFrame(FX5.clock, Math.floor(timeStopFx.t * 24) % 72, 32, 32, player.x, player.y - player.radius - 38, 1.05, 0, blink);
    }
}

// ===== Chiêu phun lửa pixel theo video: 1 Phun nón - 2 Lõi nhiệt - 3 Sóng cuộn - 4 Sáng & khói - 5 Bám cháy - 6 Hóa tro =====
const FLAME_TIERS = ["#ffffff", "#fff4b8", "#ffd23f", "#ff9a1f", "#ea4a14", "#8c1d0e"];
function flameHash(i, j, t) {
    let h = Math.imul(i + 11, 73856093) ^ Math.imul(j + 57, 19349663) ^ Math.imul(t + 3, 83492791);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) % 1000 / 1000;
}

// Vẽ trong hệ toạ độ đã xoay theo hướng phun (trục x = hướng lửa)
function drawPixelFlame(x0, x1, hw0, hw1, cell, age) {
    const cols = Math.ceil((x1 - x0) / cell);
    const tms = Math.floor(elapsedTime * 14);
    ctx.save();
    ctx.imageSmoothingEnabled = false;

    // 4. Ánh sáng cam toả quanh luồng lửa
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const f of [0.16, 0.42, 0.72]) {
        const gx = x0 + (x1 - x0) * f;
        const gr = hw0 + (hw1 - hw0) * f + 46;
        const g = ctx.createRadialGradient(gx, 0, 4, gx, 0, gr * 1.5);
        g.addColorStop(0, "rgba(255, 150, 40, 0.30)");
        g.addColorStop(1, "rgba(255, 90, 10, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(gx, 0, gr * 1.5, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    // 1. Khai hoả: vòng xung kích pixel mở rộng ở miệng phun
    if (age < 0.4) {
        const rr = 10 + (age / 0.4) * (hw0 + 40);
        ctx.fillStyle = "#fff1a8";
        ctx.globalAlpha = 1 - age / 0.4;
        const steps = 22;
        for (let k = 0; k < steps; k++) {
            const a = -Math.PI * 0.5 + (Math.PI * k) / (steps - 1);
            ctx.fillRect(x0 + Math.cos(a) * rr - cell / 2, Math.sin(a) * rr - cell / 2, cell, cell);
        }
        ctx.globalAlpha = 1;
    }

    // 2. Lõi nhiệt 6 tầng (trắng -> đỏ sẫm) + 3. Sóng cuộn lượn theo dòng khí
    for (let i = 0; i < cols; i++) {
        const t = i / cols;
        const hw = hw0 + (hw1 - hw0) * t;
        const wave = Math.sin(elapsedTime * 10 - i * 0.32) * (3 + 15 * t) + Math.sin(elapsedTime * 17 - i * 0.7) * (1.5 + 5 * t);
        const rows = Math.ceil(hw / cell);
        const px = x0 + i * cell;
        ctx.globalAlpha = 1 - t * 0.35;
        for (let j = -rows; j <= rows; j++) {
            const yy = j * cell;
            const d = Math.abs(yy) / hw;
            if (d > 1.05) continue;
            const h = flameHash(i, j, tms);
            if (d + (h - 0.5) * 0.45 + Math.pow(t, 3) * 0.9 > 1.0) continue;
            const heat = (1 - d * 0.95) * (1 - t * 0.72) + (h - 0.5) * 0.2;
            const idx = heat > 0.8 ? 0 : heat > 0.64 ? 1 : heat > 0.48 ? 2 : heat > 0.34 ? 3 : heat > 0.2 ? 4 : 5;
            ctx.fillStyle = FLAME_TIERS[idx];
            ctx.fillRect(px, yy + wave * (0.35 + t * 0.65) - cell / 2, cell, cell);
        }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
}

// Lửa bám lên người (dùng khi trúng chiêu phun lửa)
function drawBurningOverlay(radius, power) {
    const tms = Math.floor(elapsedTime * 12);
    const cell = 3.5;
    ctx.save();
    for (let f = -2; f <= 2; f++) {
        const baseX = f * 5.5;
        const hgt = (10 + flameHash(f, 1, tms) * 10) * power;
        for (let k = 0; k < hgt / cell; k++) {
            const t = k / Math.max(1, hgt / cell);
            ctx.fillStyle = FLAME_TIERS[Math.min(5, Math.floor(1 + t * 4.4))];
            const w = Math.max(1, 3 - Math.floor(t * 3));
            ctx.fillRect(baseX - (w * cell) / 2, -radius * 0.2 - k * cell, w * cell, cell);
        }
    }
    ctx.restore();
}

// ===== Tia sét theo video: 1 Zigzag - 2 Taper - 3 Glow - 4 White core - 5 Flicker =====
function buildBoltPoints(x1, y1, x2, y2, amp) {
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const nx = -(y2 - y1) / len;
    const ny = (x2 - x1) / len;
    const n = Math.max(6, Math.round(len / 34));
    const pts = [{ x: x1, y: y1 }];
    let side = Math.random() < 0.5 ? 1 : -1;
    for (let i = 1; i < n; i++) {
        const t = i / n;
        // Gấp khúc: đổi bên liên tục, góc nhọn, không dùng đường cong mềm
        side = Math.random() < 0.8 ? -side : side;
        const off = side * amp * (0.45 + Math.random() * 0.75) * (0.4 + Math.sin(Math.PI * t) * 0.8);
        pts.push({ x: x1 + (x2 - x1) * t + nx * off, y: y1 + (y2 - y1) * t + ny * off });
    }
    pts.push({ x: x2, y: y2 });
    return pts;
}

function fillTaperedPath(pts, maxW) {
    // Dày ở giữa, nhọn hai đầu
    const L = [];
    const Rr = [];
    const n = pts.length;
    for (let i = 0; i < n; i++) {
        const a = pts[Math.max(0, i - 1)];
        const b = pts[Math.min(n - 1, i + 1)];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const w = maxW * Math.pow(Math.sin(Math.PI * (i / (n - 1))), 0.75) * 0.5 + 0.2;
        L.push({ x: pts[i].x - (dy / d) * w, y: pts[i].y + (dx / d) * w });
        Rr.push({ x: pts[i].x + (dy / d) * w, y: pts[i].y - (dx / d) * w });
    }
    ctx.beginPath();
    ctx.moveTo(L[0].x, L[0].y);
    for (let i = 1; i < n; i++) ctx.lineTo(L[i].x, L[i].y);
    for (let i = n - 1; i >= 0; i--) ctx.lineTo(Rr[i].x, Rr[i].y);
    ctx.closePath();
    ctx.fill();
}

function drawLightningBolt(lx) {
    const maxLife = lx.maxLife || lx.life;
    const lifeP = Math.max(0, lx.life / maxLife);
    const now = performance.now();
    // 5. Flicker: đổi hình liên tục (khoảng mỗi 45ms), tắt sau chừng 1/4 giây
    if (!lx.pts || now - (lx.lastGen || 0) > 45) {
        const len = Math.hypot(lx.x2 - lx.x1, lx.y2 - lx.y1);
        lx.pts = buildBoltPoints(lx.x1, lx.y1, lx.x2, lx.y2, Math.min(40, 8 + len * 0.09));
        lx.lastGen = now;
        lx.branches = [];
        const bc = lx.isWitchStrike ? 3 : (len > 120 ? 2 : 1);
        for (let k = 0; k < bc; k++) {
            const base = lx.pts[1 + Math.floor(Math.random() * (lx.pts.length - 2))];
            const ang = Math.atan2(lx.y2 - lx.y1, lx.x2 - lx.x1) + (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.6);
            const bl = 36 + Math.random() * Math.min(110, len * 0.3);
            lx.branches.push(buildBoltPoints(base.x, base.y, base.x + Math.cos(ang) * bl, base.y + Math.sin(ang) * bl, 9));
        }
    }
    const flick = lifeP > 0.3 ? 1 : lifeP / 0.3;
    const alpha = (Math.random() < 0.18 ? 0.55 : 1) * flick;
    const col = lx.color || "#38bdf8";
    const baseW = lx.isWitchStrike ? 15 : 9;
    const wScale = lx.widthScale || 1;

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    // 3. Glow: lớp ngoài rộng mờ + lớp trong hẹp sáng hơn
    ctx.fillStyle = col;
    ctx.globalAlpha = 0.16 * alpha;
    fillTaperedPath(lx.pts, baseW * 4.2 * wScale);
    ctx.globalAlpha = 0.42 * alpha;
    fillTaperedPath(lx.pts, baseW * 2.0 * wScale);
    ctx.globalAlpha = 0.95 * alpha;
    fillTaperedPath(lx.pts, baseW * 0.95 * wScale);
    // Nhánh phụ
    ctx.globalAlpha = 0.7 * alpha;
    for (const br of lx.branches) fillTaperedPath(br, baseW * 0.5 * wScale);
    // 4. Lõi trắng sáng nhất
    ctx.fillStyle = "#ffffff";
    ctx.globalAlpha = alpha;
    fillTaperedPath(lx.pts, baseW * 0.4 * wScale);
    for (const br of lx.branches) fillTaperedPath(br, baseW * 0.18 * wScale);

    // Điểm chạm: loé sáng + tia lửa điện toả ra
    const ir = (lx.isWitchStrike ? 30 : 16) * (0.5 + lifeP * 0.5);
    const ig = ctx.createRadialGradient(lx.x2, lx.y2, 1, lx.x2, lx.y2, ir);
    ig.addColorStop(0, `rgba(255,255,255,${alpha})`);
    ig.addColorStop(0.45, col);
    ig.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.85 * alpha;
    ctx.fillStyle = ig;
    ctx.beginPath();
    ctx.arc(lx.x2, lx.y2, ir, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = alpha * 0.9;
    for (let k = 0; k < 6; k++) {
        const a = Math.random() * Math.PI * 2;
        const r0 = ir * 0.4;
        const r1 = ir * (0.9 + Math.random() * 0.9);
        ctx.beginPath();
        ctx.moveTo(lx.x2 + Math.cos(a) * r0, lx.y2 + Math.sin(a) * r0);
        ctx.lineTo(lx.x2 + Math.cos(a) * r1, lx.y2 + Math.sin(a) * r1);
        ctx.stroke();
    }
    ctx.restore();
}

function spawnCharredCorpse(x, y, radius) {
    // Bonus: hết máu thì bị giật điện, cháy đen và bốc khói
    dragonEffects.push({ type: "char_corpse", x, y, r: Math.max(8, radius || 14), life: 1.5, maxLife: 1.5 });
}

function strikeTargetWithLightning(target, rawDmg, color = "#38bdf8", isSkillLightning = false) {
    if (!target || !target.ref) return;
    if (!canStrikeWithLightning(target.ref)) return;
    target.ref.lastLightningHitAt = elapsedTime;

    const dmg = computePlayerDamage(rawDmg);
    lightningFX.push({
        x1: player.x,
        y1: player.y - 12,
        x2: target.ref.x + (Math.random() - 0.5) * 18,
        y2: target.ref.y + (Math.random() - 0.5) * 18,
        life: 0.26,
        maxLife: 0.26,
        color
    });
    sfx.lightning();

    if (target.kind === "enemy") {
        const wasAlive = !target.ref.dead && target.ref.hp > 0;
        applyDamageToEnemy(target.ref, dmg);
        if (wasAlive && (target.ref.dead || target.ref.hp <= 0)) spawnCharredCorpse(target.ref.x, target.ref.y, target.ref.radius);
        if (isSkillLightning && wasAlive && (target.ref.dead || target.ref.hp <= 0)) {
            if ((skillLevels.lightning || 0) >= 3) {
                combatState.lightningKills = (combatState.lightningKills || 0) + 1;
                if (combatState.lightningKills >= 10) {
                    combatState.lightningKills = 0;
                    strikeHighestHpTargetWithLightning();
                }
            }
        }
    } else if (target.kind === "boss") {
        applyDamageToBoss(target.ref, dmg);
    } else if (target.kind === "sans") {
        applyDamageToSans(dmg);
    }
}


function strikeHighestHpTargetWithLightning() {
    const pool = getAllValidTargets(player.x, player.y, 1200);
    if (pool.length === 0) return;

    pool.sort((a, b) => (b.ref.hp || 0) - (a.ref.hp || 0));
    const highest = pool[0];
    const dmg = computePlayerDamage(5); // 5 * 10 = 50 sát thương

    lightningFX.push({
        x1: highest.ref.x,
        y1: highest.ref.y - 340,
        x2: highest.ref.x,
        y2: highest.ref.y,
        life: 0.35,
        maxLife: 0.35,
        color: "#facc15",
        isWitchStrike: true
    });
    sfx.lightning();
    addFloatingText(highest.ref.x, highest.ref.y - 24, `⚡ SÉT TỐI THƯỢNG -${dmg}`, "#facc15");

    if (highest.kind === "enemy") applyDamageToEnemy(highest.ref, dmg);
    else if (highest.kind === "boss") applyDamageToBoss(highest.ref, dmg);
    else if (highest.kind === "sans") applyDamageToSans(dmg);
}
function fireInstantLaserLine(ox, oy, ang, len, width, dmg) {
    const ex = ox + Math.cos(ang) * len;
    const ey = oy + Math.sin(ang) * len;
    for (const e of enemies) {
        if (e.dead || e.ghostInvisible) continue;
        if (distanceToSegment(e.x, e.y, ox, oy, ex, ey) <= width * 0.5 + e.radius) {
            applyDamageToEnemy(e, dmg, false, ang);
        }
    }
    for (const b of bosses) {
        if (distanceToSegment(b.x, b.y, ox, oy, ex, ey) <= width * 0.5 + b.radius) {
            applyDamageToBoss(b, dmg);
        }
    }
    if (sansBoss && distanceToSegment(sansBoss.x, sansBoss.y, ox, oy, ex, ey) <= width * 0.5 + sansBoss.radius) {
        applyDamageToSans(dmg);
    }
}

function updateActiveEntities(dt) {
    // 0a. Nam châm (hút quái & nổ 30 dame ở cấp 3 sao)
    for (let i = magnetDevices.length - 1; i >= 0; i--) {
        const m = magnetDevices[i];
        m.timer -= dt;
        for (const e of enemies) {
            if (e.dead || e.ghostInvisible) continue;
            const d = Math.hypot(m.x - e.x, m.y - e.y);
            if (d <= m.radius && d > 8) {
                e.x += ((m.x - e.x) / d) * 265 * dt;
                e.y += ((m.y - e.y) / d) * 265 * dt;
            }
        }
        if (m.timer <= 0) {
            if (m.level >= 3) {
                explosions.push({ x: m.x, y: m.y, radius: 150, timer: 0.45, maxTimer: 0.45, type: "bomb" });
                damageEnemiesInRadius(m.x, m.y, 150, 30);
            }
            magnetDevices.splice(i, 1);
        }
    }

    // 0b. Lazer (tích 3 lần mỗi 5s; đủ 3 tích giữ 3s bắn đại pháo xoay theo người chơi 3s)
    const laserLv = getEffectiveSkillLevel("charge_laser");
    if (laserLv > 0) {
        if (laserSkillState.charges < 3) {
            laserSkillState.regenTimer += dt;
            if (laserSkillState.regenTimer >= 5.0) {
                laserSkillState.regenTimer = 0;
                laserSkillState.charges += 1;
            }
        }
        if (laserLv >= 3 && laserSkillState.holdingKey && laserSkillState.charges >= 3) {
            laserSkillState.holdTimer += dt;
            if (laserSkillState.holdTimer >= 3.0) {
                laserSkillState.holdTimer = 0;
                laserSkillState.holdingKey = false;
                laserSkillState.charges = 0;
                laserSkillState.beamTimer = 3.0;
                laserSkillState.isMega = true;
                laserSkillState.beamWidth = 64;
                laserSkillState.megaTick = 0;
                sfx.dragonCataclysm();
                addFloatingText(player.x, player.y - 36, "⚡ ĐẠI PHÁO LAZER!", "#38bdf8");
            }
        }
        if (laserSkillState.beamTimer > 0) {
            laserSkillState.beamTimer -= dt;
            if (laserSkillState.isMega) {
                laserSkillState.megaTick = (laserSkillState.megaTick || 0) - dt;
                if (laserSkillState.megaTick <= 0) {
                    laserSkillState.megaTick = 0.12;
                    fireInstantLaserLine(player.x, player.y, player.angle, 1350, laserSkillState.beamWidth, computePlayerDamage(5));
                }
            }
            if (laserSkillState.beamTimer <= 0) {
                laserSkillState.beamTimer = 0;
                laserSkillState.isMega = false;
            }
        }
    }

    // 0c. Robot gom vàng (túi 250 / 1000 / 2500 vàng, tự mang về hoặc chạm để lấy)
    const goldBotLv = getEffectiveSkillLevel("gold_collector_bot");
    if (goldBotLv >= 3) {
        // 3 sao: robot biến mất, vàng tự bay về người chơi
        if (goldCollectorBot) {
            playerCoins += goldCollectorBot.gold;
            goldCollectorBot = null;
            if (typeof updateCoinHudUI === "function") updateCoinHudUI();
        }
        for (let i = groundCoins.length - 1; i >= 0; i--) {
            const c = groundCoins[i];
            const d = Math.hypot(player.x - c.x, player.y - c.y);
            const step = 750 * dt;
            if (d <= player.radius + 14 + step) {
                playerCoins += c.value || 1;
                groundCoins.splice(i, 1);
                if (typeof updateCoinHudUI === "function") updateCoinHudUI();
            } else {
                c.x += ((player.x - c.x) / d) * step;
                c.y += ((player.y - c.y) / d) * step;
            }
        }
    } else if (goldBotLv > 0) {
        const cap = goldBotLv === 1 ? 250 : goldBotLv === 2 ? 1000 : 2500;
        const spd = goldBotLv >= 3 ? 310 : 190;
        if (!goldCollectorBot) goldCollectorBot = { x: player.x + 32, y: player.y + 32, gold: 0, capacity: cap };
        goldCollectorBot.capacity = cap;
        let nearestCoin = null, bestD = 800;
        if (goldCollectorBot.gold < goldCollectorBot.capacity) {
            for (const c of groundCoins) {
                const d = Math.hypot(c.x - goldCollectorBot.x, c.y - goldCollectorBot.y);
                if (d < bestD) { bestD = d; nearestCoin = c; }
            }
        }
        const dest = (goldCollectorBot.gold >= goldCollectorBot.capacity || !nearestCoin) ? player : nearestCoin;
        const dDest = Math.hypot(dest.x - goldCollectorBot.x, dest.y - goldCollectorBot.y);
        if (dDest > 6) {
            goldCollectorBot.x += ((dest.x - goldCollectorBot.x) / dDest) * spd * dt;
            goldCollectorBot.y += ((dest.y - goldCollectorBot.y) / dDest) * spd * dt;
        }
        for (let i = groundCoins.length - 1; i >= 0; i--) {
            if (goldCollectorBot.gold >= goldCollectorBot.capacity) break;
            const c = groundCoins[i];
            if (Math.hypot(c.x - goldCollectorBot.x, c.y - goldCollectorBot.y) <= 105) {
                goldCollectorBot.gold = Math.min(goldCollectorBot.capacity, goldCollectorBot.gold + (c.value || 1));
                groundCoins.splice(i, 1);
            }
        }
        if (goldCollectorBot.gold > 0 && Math.hypot(player.x - goldCollectorBot.x, player.y - goldCollectorBot.y) <= player.radius + 24) {
            playerCoins += goldCollectorBot.gold;
            addFloatingText(player.x, player.y - 28, `+${goldCollectorBot.gold} Xu 💰`, "#facc15");
            if (typeof updateCoinHudUI === "function") updateCoinHudUI();
            goldCollectorBot.gold = 0;
        }
    }
    // 1. Thiên thạch (rơi sau 0.75s và nổ gây 50 sát thương theo bán kính)
    for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.timer -= dt;
        if (m.timer <= 0) {
            sfx.bossSpawn();
            damageEnemiesInRadius(m.x, m.y, m.radius, m.damage * powerMul());
            { const bt = meteorBlastTime(0.55); explosions.push({ x: m.x, y: m.y, radius: m.radius, timer: bt, maxTimer: bt, type: "meteor", sheet: bt > 1 }); }
            meteors.splice(i, 1);
        }
    }

    // 2. Đặt bom (tồn tại 10s/12s, quái chạm vào nổ bán kính 50/100/200px)
    for (let i = landmines.length - 1; i >= 0; i--) {
        const lm = landmines[i];
        lm.life -= dt;
        if (lm.life <= 0) { landmines.splice(i, 1); continue; }
        const triggered = enemies.some((e) => !e.dead && !e.ghostInvisible && Math.hypot(e.x - lm.x, e.y - lm.y) <= e.radius + 14)
            || bosses.some((b) => Math.hypot(b.x - lm.x, b.y - lm.y) <= b.radius + 14);
        if (triggered) {
            sfx.bossSpawn();
            damageEnemiesInRadius(lm.x, lm.y, lm.radius, lm.damage * powerMul());
            spawnDetailedMineExplosion(lm.x, lm.y, lm.radius);
            landmines.splice(i, 1);
        }
    }

    if (explosionFlashTimer > 0) explosionFlashTimer = Math.max(0, explosionFlashTimer - dt);
    for (const se of enemies) {
        if (se.kbVx || se.kbVy) {
            se.x += (se.kbVx || 0) * dt;
            se.y += (se.kbVy || 0) * dt;
            const damp = Math.pow(0.02, dt);
            se.kbVx *= damp;
            se.kbVy *= damp;
            if (Math.abs(se.kbVx) < 4 && Math.abs(se.kbVy) < 4) { se.kbVx = 0; se.kbVy = 0; }
        }
        if (se.scorchTimer > 0) {
            se.scorchTimer = Math.max(0, se.scorchTimer - dt);
            se.scorchPuff = (se.scorchPuff || 0) - dt;
            if (se.scorchPuff <= 0 && !se.dead) {
                se.scorchPuff = 0.28;
                dragonEffects.push({ type: "char_smoke", x: se.x + (Math.random() - 0.5) * se.radius, y: se.y - se.radius * 0.4, vx: (Math.random() - 0.5) * 14, vy: -26 - Math.random() * 16, r: 3 + Math.random() * 3, life: 0.9, maxLife: 0.9 });
            }
        }
    }
    for (let i = scorchMarks.length - 1; i >= 0; i--) {
        scorchMarks[i].life -= dt;
        if (scorchMarks[i].life <= 0) scorchMarks.splice(i, 1);
    }
    for (let i = explosions.length - 1; i >= 0; i--) {
        const ex = explosions[i];
        ex.timer -= dt;
        if (ex.debris) {
            ex.debris.forEach((d) => {
                d.x += d.vx * dt;
                d.y += d.vy * dt;
                d.z += d.vz * dt;
                d.vz -= 520 * dt;
                if (d.z <= 0) {
                    d.z = 0;
                    d.vz = Math.abs(d.vz) * 0.42;
                    d.vx *= 0.65;
                    d.vy *= 0.65;
                }
            });
        }
        if (ex.timer <= 0) explosions.splice(i, 1);
    }

    // Thiên thạch Boss 4 rơi xuống (50 dame + 5 quái ngẫu nhiên)
    for (let i = enemyMeteors.length - 1; i >= 0; i--) {
        const em = enemyMeteors[i];
        em.timer -= dt;
        if (em.timer <= 0) {
            sfx.bossSpawn();
            { const bt = meteorBlastTime(0.45); explosions.push({ x: em.x, y: em.y, radius: em.radius, timer: bt, maxTimer: bt, type: "meteor", sheet: bt > 1 }); }
            if (player.alive && Math.hypot(player.x - em.x, player.y - em.y) <= em.radius + player.radius) {
                damagePlayer(em.damage, null, true);
            }
            const pool = ["normal", "gunner", "reaper", "tanker", "witch", "cowboy", "knight", "slime", "wolf"];
            for (let s = 0; s < 5; s++) {
                const pick = pool[Math.floor(Math.random() * pool.length)];
                spawnEnemyOfType(pick);
                const lastE = enemies[enemies.length - 1];
                if (lastE) {
                    lastE.x = em.x + (Math.random() - 0.5) * 60;
                    lastE.y = em.y + (Math.random() - 0.5) * 60;
                }
            }
            enemyMeteors.splice(i, 1);
        }
    }

    // Nội tại Phi tiêu (bắn tỏa đều xung quanh 360 độ, xuyên quái)
    const shurikenLvl = getEffectiveSkillLevel("shuriken");
    if (shurikenLvl > 0 && player.alive) {
        const cd = shurikenLvl === 3 ? 1.5 : 3.0;
        const baseShurikenCount = shurikenLvl === 1 ? 3 : shurikenLvl === 2 ? 5 : 6;
        const count = baseShurikenCount * (getActiveCharacterId() === "ninja" ? 2 : 1);

        combatState.shurikenTimer = (combatState.shurikenTimer || 0) + dt;
        if (combatState.shurikenTimer >= cd) {
            combatState.shurikenTimer = 0;
            for (let k = 0; k < count; k++) {
                const ang = player.angle + (Math.PI * 2 * k) / count;
                shurikens.push({
                    x: player.x, y: player.y,
                    vx: Math.cos(ang) * 560, vy: Math.sin(ang) * 560,
                    rot: 0, life: 2.2, damage: computePlayerDamage(5), hitIds: new Set()
                });
            }
        }
    }


    for (let i = shurikens.length - 1; i >= 0; i--) {
        const sh = shurikens[i];
        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;
        sh.rot += 16 * dt;
        sh.life -= dt;
        if (sh.life <= 0) { shurikens.splice(i, 1); continue; }
        for (const e of enemies) {
            if (e.dead || e.ghostInvisible || sh.hitIds.has(e.id)) continue;
            if (Math.hypot(sh.x - e.x, sh.y - e.y) <= e.radius + 13) {
                sh.hitIds.add(e.id);
                applyDamageToEnemy(e, sh.damage);
            }
        }
        for (const b of bosses) {
            if (sh.hitIds.has(b.id)) continue;
            if (Math.hypot(sh.x - b.x, sh.y - b.y) <= b.radius + 13) {
                sh.hitIds.add(b.id);
                applyDamageToBoss(b, sh.damage);
            }
        }
    }

    // Kỹ năng Năng lượng bảo vệ
    for (let i = energyOrbs.length - 1; i >= 0; i--) {
        const orb = energyOrbs[i];
        orb.life -= dt;
        orb.angle += 4.2 * dt;
        if (orb.life <= 0) { energyOrbs.splice(i, 1); continue; }
        const ox = player.x + Math.cos(orb.angle) * orb.radius;
        const oy = player.y + Math.sin(orb.angle) * orb.radius;
        let hitTarget = null;
        for (const e of enemies) {
            if (!e.dead && !e.ghostInvisible && Math.hypot(ox - e.x, oy - e.y) <= e.radius + 11) {
                hitTarget = { kind: "enemy", ref: e }; break;
            }
        }
        if (!hitTarget) {
            for (const b of bosses) {
                if (Math.hypot(ox - b.x, oy - b.y) <= b.radius + 11) {
                    hitTarget = { kind: "boss", ref: b }; break;
                }
            }
        }
        if (hitTarget) {
            if (hitTarget.kind === "enemy") applyDamageToEnemy(hitTarget.ref, orb.damage);
            else applyDamageToBoss(hitTarget.ref, orb.damage);
            energyOrbs.splice(i, 1);

            if (orb.groupId === activeEffects.orbGroupId) {
                activeEffects.orbHitsDone += 1;
                if (activeEffects.orbHitsDone >= activeEffects.orbHitsNeeded) {
                    activeEffects.orbGroupId = 0;
                    const stunSec = activeEffects.orbStunDuration || 1.0;
                    enemies.forEach((en) => { if (!en.dead) en.stunTimer = Math.max(en.stunTimer || 0, stunSec); });
                    bosses.forEach((bo) => { bo.stunTimer = Math.max(bo.stunTimer || 0, stunSec); });
                    explosions.push({ x: player.x, y: player.y, radius: 650, timer: 0.5, maxTimer: 0.5, type: "meteor" });
                    addFloatingText(player.x, player.y - 35, `⚡ TRƯỜNG LỰC CHOÁNG TOÀN MAP (${stunSec}s)!`, "#38bdf8");
                }
            }
        }
    }

    // Linh hồn hắc ám (50% máu gốc + giữ lại kỹ năng bản gốc)
    for (let i = soulAllies.length - 1; i >= 0; i--) {
        const sa = soulAllies[i];
        if (sa.hp <= 0) { soulAllies.splice(i, 1); continue; }
        sa.skillTimer = (sa.skillTimer || 0) - dt;
        const target = findNearestEnemy(sa.x, sa.y, 680);

        // --- KỸ NĂNG CÓ LỢI CHO NGƯỜI CHƠI & ĐỒNG MINH ---
        if (sa.type === "doctor") {
            if (sa.skillTimer <= 0) {
                sa.skillTimer = 1.0;
                if (player.alive && player.hp < player.maxHp && Math.hypot(player.x - sa.x, player.y - sa.y) <= 220) {
                    player.hp = Math.min(player.maxHp, player.hp + 5);
                    addFloatingText(player.x, player.y - 22, "+5 HP (Linh hồn Bác sĩ)", "#10b981");
                    spawnFx7("heal", sa.x, sa.y, { radius: 220 });
                }
                soulAllies.forEach((ally) => {
                    if (ally.hp < ally.maxHp && Math.hypot(ally.x - sa.x, ally.y - sa.y) <= 220) {
                        ally.hp = Math.min(ally.maxHp, ally.hp + 10);
                    }
                });
            }
        } else if (sa.type === "enchanter" && !sa.buffApplied) {
            sa.buffApplied = true;
            soulAllies.forEach((ally) => {
                if (ally !== sa) { ally.maxHp *= 2; ally.hp *= 2; ally.damage *= 2; }
            });
            addFloatingText(sa.x, sa.y - 22, "✨ CƯỜNG HÓA LINH HỒN!", "#e879f9");
        } else if (sa.type === "bishop" && target && sa.skillTimer <= 0) {
            sa.skillTimer = 4.5;
            target.stunTimer = Math.max(target.stunTimer || 0, 2.0);
            addFloatingText(target.x, target.y - 22, "⛓️ LỒNG SẮT (2s)", "#facc15");
        } else if (sa.type === "weakness_seeker" && target && sa.skillTimer <= 0) {
            sa.skillTimer = 4.0;
            const bonusDmg = Math.max(sa.damage, Math.round((target.maxHp || 20) * 0.25));
            if (typeof target.tier === "number") applyDamageToBoss(target, Math.min(50, bonusDmg));
            else applyDamageToEnemy(target, bonusDmg);
            addFloatingText(target.x, target.y - 24, "🎯 PHÁ ĐIỂM YẾU!", "#f43f5e");
        }

        // --- KỸ NĂNG GÂY SÁT THƯƠNG LÊN QUÁI & BOSS ---
        if (target && sa.skillTimer <= 0) {
            const aim = Math.atan2(target.y - sa.y, target.x - sa.x);
            const fireSoulBullet = (ang, spd, dmg, r = 5, color = "#c084fc") => {
                const techMult = 1 + (trainingStats.techPoints || 0);
                const isEng = getActiveCharacterId() === "engineer";
                const skillBounce = getEffectiveSkillLevel("bounce");
                const hasInfBounce = hasEffectiveEquip("myth_bounce");
                bullets.push({
                    x: sa.x, y: sa.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
                    radius: r, damage: dmg * techMult,
                    bouncesLeft: isEng ? (hasInfBounce ? 999 : skillBounce) : 0,
                    infiniteBounce: isEng ? hasInfBounce : false,
                    poison: isEng ? hasEffectiveEquip("common_poison") : false,
                    life: 2.2, hitIds: new Set(), color
                });
            };
            if (sa.type === "gunner" || sa.type === "cowboy") {
                sa.skillTimer = 1.6;
                fireSoulBullet(aim, 540, sa.damage, 5, "#38bdf8");
                if (sa.type === "cowboy") fireSoulBullet(aim + 0.14, 540, sa.damage, 5, "#facc15");
            } else if (sa.type === "tank" || sa.type === "atk_tower") {
                sa.skillTimer = sa.type === "atk_tower" ? 0.45 : 2.5;
                fireSoulBullet(aim, 480, sa.type === "tank" ? 50 : sa.damage, sa.type === "tank" ? 10 : 5, "#f97316");
            } else if (sa.type === "destroyer" || sa.isBoss) {
                sa.skillTimer = 1.3;
                sa.spinAngle = (sa.spinAngle || 0) + 0.6;
                const count = sa.isBoss ? 8 : 6;
                for (let k = 0; k < count; k++) {
                    fireSoulBullet(sa.spinAngle + (Math.PI * 2 * k) / count, 460, sa.damage, 6, "#a855f7");
                }
            } else if (sa.type === "witch" || sa.type === "reaper") {
                sa.skillTimer = 2.4;
                const rSplash = sa.type === "reaper" ? 85 : 65;
                reaperSlashes.push({ x: target.x, y: target.y, radius: rSplash, alpha: 0.95, color: "#c084fc" });
                damageEnemiesInRadius(target.x, target.y, rSplash, sa.damage * 1.5);
            }
        }

        // Di chuyển & đánh cận chiến
        if (target) {
            const a = Math.atan2(target.y - sa.y, target.x - sa.x);
            sa.x += Math.cos(a) * sa.speed * dt;
            sa.y += Math.sin(a) * sa.speed * dt;
            sa.attackTimer -= dt;
            if (Math.hypot(target.x - sa.x, target.y - sa.y) <= sa.radius + (target.radius || 16) + 6 && sa.attackTimer <= 0) {
                sa.attackTimer = 0.65;
                if (typeof target.tier === "number") applyDamageToBoss(target, sa.damage);
                else applyDamageToEnemy(target, sa.damage);
            }
        } else {
            const toP = Math.atan2(player.y - sa.y, player.x - sa.x);
            if (Math.hypot(player.x - sa.x, player.y - sa.y) > 75) {
                sa.x += Math.cos(toP) * sa.speed * dt;
                sa.y += Math.sin(toP) * sa.speed * dt;
            }
        }
    }


    // Minidrone trang bị (tự bay quanh & bắn)
    equipExtraDrones.forEach((dr, idx) => {
        const ang = elapsedTime * 3.1 + (Math.PI * 2 * idx) / Math.max(1, equipExtraDrones.length);
        dr.x = player.x + Math.cos(ang) * 44;
        dr.y = player.y + Math.sin(ang) * 44;
        dr.shootTimer -= dt;
        const target = findNearestEnemy(dr.x, dr.y, 440);
        if (target && dr.shootTimer <= 0) {
            dr.shootTimer = 0.6;
            const aim = Math.atan2(target.y - dr.y, target.x - dr.x);
            bullets.push({
                id: Date.now() + Math.random(), x: dr.x, y: dr.y,
                vx: Math.cos(aim) * 620, vy: Math.sin(aim) * 620,
                radius: 4.5, damage: computePlayerDamage(2),
                life: 1.5, bouncesLeft: 0, infiniteBounce: false, poison: false,
                hitIds: new Set(), color: "#22c55e"
            });
        }
    });

    // Robot băng trang bị (làm chậm 50% quái xung quanh)
    if (equipFreezeBot) {
        const ang = elapsedTime * 1.4;
        const tx = player.x + Math.cos(ang) * 52;
        const ty = player.y + Math.sin(ang) * 52;
        equipFreezeBot.x += (tx - equipFreezeBot.x) * Math.min(1, 6 * dt);
        equipFreezeBot.y += (ty - equipFreezeBot.y) * Math.min(1, 6 * dt);
        for (const e of enemies) {
            if (!e.dead && Math.hypot(e.x - equipFreezeBot.x, e.y - equipFreezeBot.y) <= equipFreezeBot.slowRadius) {
                e.slowTimer = Math.max(e.slowTimer || 0, 0.35);
            }
        }
    }

    // 3 Robot vàng trang bị (tự bắn quái)
    equipGoldBots.forEach((gb, idx) => {
        const ang = elapsedTime * 1.8 + (Math.PI * 2 * idx) / Math.max(1, equipGoldBots.length);
        const tx = player.x + Math.cos(ang) * 68;
        const ty = player.y + Math.sin(ang) * 68;
        gb.x += (tx - gb.x) * Math.min(1, 5 * dt);
        gb.y += (ty - gb.y) * Math.min(1, 5 * dt);
        gb.shootTimer -= dt;
        const target = findNearestEnemy(gb.x, gb.y, 450);
        if (target && gb.shootTimer <= 0) {
            gb.shootTimer = 0.7;
            const aim = Math.atan2(target.y - gb.y, target.x - gb.x);
            bullets.push({
                id: Date.now() + Math.random(), x: gb.x, y: gb.y,
                vx: Math.cos(aim) * 580, vy: Math.sin(aim) * 580,
                radius: 5, damage: computePlayerDamage(2.5),
                life: 1.5, bouncesLeft: 0, infiniteBounce: false, poison: false,
                hitIds: new Set(), color: "#facc15"
            });
        }
    });



    // 3. Phân thân AI (tự bắn, tự né đạn, tự dùng chiêu)
    for (let i = clones.length - 1; i >= 0; i--) {
        const cl = clones[i];
        if (cl.hp <= 0) { clones.splice(i, 1); continue; }
        if (cl.shieldTimer > 0) cl.shieldTimer -= dt;
        const target = findNearestEnemy(cl.x, cl.y, 700);
        let moveX = 0, moveY = 0;

        // Né đạn quái bay tới gần
        for (const eb of enemyBullets) {
            const d = Math.hypot(eb.x - cl.x, eb.y - cl.y);
            if (d < 95) {
                const perp = Math.atan2(eb.vy || 0, eb.vx || 1) + Math.PI * 0.5;
                moveX += Math.cos(perp) * 1.6;
                moveY += Math.sin(perp) * 1.6;
            }
        }
        if (target) {
            cl.angle = Math.atan2(target.y - cl.y, target.x - cl.x);
            const dist = Math.hypot(target.x - cl.x, target.y - cl.y);
            if (dist > 230) { moveX += Math.cos(cl.angle); moveY += Math.sin(cl.angle); }
            else if (dist < 140) { moveX -= Math.cos(cl.angle); moveY -= Math.sin(cl.angle); }
        } else {
            const toP = Math.atan2(player.y - cl.y, player.x - cl.x);
            if (Math.hypot(player.x - cl.x, player.y - cl.y) > 90) { moveX += Math.cos(toP); moveY += Math.sin(toP); }
        }
        const mLen = Math.hypot(moveX, moveY) || 1;
        if (moveX !== 0 || moveY !== 0) {
            cl.x += (moveX / mLen) * 230 * dt;
            cl.y += (moveY / mLen) * 230 * dt;
        }
        cl.shootTimer -= dt;
        if (cl.shootTimer <= 0 && target) {
            cl.shootTimer = 0.5;
            const skillBounce = getEffectiveSkillLevel("bounce");
            const hasInfiniteBounce = hasEffectiveEquip("myth_bounce");
            const hasPoison = hasEffectiveEquip("common_poison");
            const dmg = computePlayerDamage(1);
            const barrelLvl = getEffectiveSkillLevel("barrels");

            let fireAngles = [cl.angle];
            if (barrelLvl === 1) {
                fireAngles = [cl.angle - 0.08, cl.angle + 0.08];
            } else if (barrelLvl === 2) {
                fireAngles = [cl.angle - 0.16, cl.angle, cl.angle + 0.16];
            } else if (barrelLvl >= 3) {
                fireAngles = [];
                for (let k = 0; k < 6; k++) fireAngles.push(cl.angle + (Math.PI * 2 * k) / 6);
            }


            fireAngles.forEach((ang) => {
                bullets.push({
                    x: cl.x + Math.cos(ang) * 20,
                    y: cl.y + Math.sin(ang) * 20,
                    vx: Math.cos(ang) * 640,
                    vy: Math.sin(ang) * 640,
                    radius: 5,
                    damage: dmg,
                    bouncesLeft: hasInfiniteBounce ? 999 : skillBounce,
                    infiniteBounce: hasInfiniteBounce,
                    poison: hasPoison,
                    isCloneBullet: true,
                    life: hasInfiniteBounce ? 3.2 : 2.0,
                    hitIds: new Set(),
                    color: hasInfiniteBounce ? "#ff4757" : hasPoison ? "#22c55e" : "#00f0ff"
                });
            });

        }

        cl.skillTimer -= dt;
        if (cl.skillTimer <= 0 && target) {
            cl.skillTimer = 5.0;
            if ((skillLevels.shield || 0) > 0) cl.shieldTimer = 3.0;
            else if ((skillLevels.landmine || 0) > 0) landmines.push({ x: cl.x, y: cl.y, radius: 80, life: 10, damage: computePlayerDamage(6) });
            else if ((skillLevels.meteor || 0) > 0) meteors.push({ x: target.x, y: target.y, radius: 120, timer: 0.75, maxTimer: 0.75, damage: computePlayerDamage(5) });
        }
    }

    // Cập nhật quả cầu Hư Thức Tử (Gojo)
    for (let i = hollowPurples.length - 1; i >= 0; i--) {
        const hpOrb = hollowPurples[i];
        hpOrb.x += hpOrb.vx * dt;
        hpOrb.y += hpOrb.vy * dt;
        hpOrb.rot += 10 * dt;
        hpOrb.life -= dt;
        if (hpOrb.life <= 0) {
            hollowPurples.splice(i, 1);
            continue;
        }

        for (const e of enemies) {
            if (e.dead || e.ghostInvisible || hpOrb.hitEnemyIds.has(e.id)) continue;
            if (Math.hypot(hpOrb.x - e.x, hpOrb.y - e.y) <= hpOrb.radius + e.radius) {
                hpOrb.hitEnemyIds.add(e.id);
                applyDamageToEnemy(e, hpOrb.dmg);
            }
        }

        let hitBossObj = null;
        for (const b of bosses) {
            if (Math.hypot(hpOrb.x - b.x, hpOrb.y - b.y) <= hpOrb.radius + b.radius) {
                hitBossObj = b;
                break;
            }
        }
        if (!hitBossObj && sansBoss && Math.hypot(hpOrb.x - sansBoss.x, hpOrb.y - sansBoss.y) <= hpOrb.radius + sansBoss.radius) {
            hitBossObj = sansBoss;
        }
        if (hitBossObj) {
            sfx.dragonCataclysm();
            screenShakeTimer = 0.6;
            screenShakeIntensity = 12;
            explosions.push({ x: hpOrb.x, y: hpOrb.y, radius: 190, timer: 0.6, maxTimer: 0.6, type: "meteor" });
            damageEnemiesInRadius(hpOrb.x, hpOrb.y, Math.max(190, hpOrb.radius * 2), hpOrb.dmg);
            hollowPurples.splice(i, 1);
        }
    }
}

function updateAlliesAndLightning(dt) {
    const overdriveMult = activeEffects.robotOverdrive > 0 ? 3.0 : 1.0;
    const skillsLocked = activeEffects.curseSealTimer > 0;

    // 1. Robot vàng
    for (let i = goldenRobots.length - 1; i >= 0; i--) {
        const bot = goldenRobots[i];
        if (bot.hp <= 0) {
            goldenRobots.splice(i, 1);
            continue;
        }
        if (skillsLocked) continue;
        bot.shootTimer += dt * overdriveMult;
        if (bot.shootTimer >= 0.85) {
            const target = findNearestEnemy(bot.x, bot.y, 550);
            if (target) {
                bot.shootTimer = 0;
                const ang = Math.atan2(target.y - bot.y, target.x - bot.x);
                const techMult = 1 + (trainingStats.techPoints || 0);
                const isEng = getActiveCharacterId() === "engineer";
                const skillBounce = getEffectiveSkillLevel("bounce");
                const hasInfBounce = hasEffectiveEquip("myth_bounce");
                bullets.push({
                    x: bot.x,
                    y: bot.y,
                    vx: Math.cos(ang) * 560,
                    vy: Math.sin(ang) * 560,
                    radius: 4,
                    damage: (computePlayerDamage(1) * techMult / powerMul()) * (hasStone("mind") ? 10 : 1),
                    bouncesLeft: isEng ? (hasInfBounce ? 999 : skillBounce) : 0,
                    infiniteBounce: isEng ? hasInfBounce : false,
                    poison: isEng ? hasEffectiveEquip("common_poison") : false,
                    life: 1.8,
                    hitIds: new Set()
                });
            }
        }
    }

    // 2. Robot băng
    if (freezeBot) {
        if (freezeBot.hp <= 0) {
            freezeBot = null;
            combatState.freezeBotRespawnTimer = 10.0;
        } else if (!skillsLocked) {
            freezeBot.shootTimer += dt * overdriveMult;
            if (freezeBot.shootTimer >= 0.85) {
                const target = findNearestEnemy(freezeBot.x, freezeBot.y, 580);
                if (target) {
                    freezeBot.shootTimer = 0;
                    const ang = Math.atan2(target.y - freezeBot.y, target.x - freezeBot.x);
                    const techMult = 1 + (trainingStats.techPoints || 0);
                    const isEng = getActiveCharacterId() === "engineer";
                    const skillBounce = getEffectiveSkillLevel("bounce");
                    const hasInfBounce = hasEffectiveEquip("myth_bounce");
                    bullets.push({
                        x: freezeBot.x,
                        y: freezeBot.y,
                        vx: Math.cos(ang) * 540,
                        vy: Math.sin(ang) * 540,
                        radius: 5,
                        damage: computePlayerDamage(1) * techMult,
                        bouncesLeft: isEng ? (hasInfBounce ? 999 : skillBounce) : 0,
                        infiniteBounce: isEng ? hasInfBounce : false,
                        poison: isEng ? hasEffectiveEquip("common_poison") : false,
                        freeze: true,
                        life: 1.8,
                        hitIds: new Set()
                    });
                }
            }
        }
    }

    // 3. Mini Drone (Hộ vệ 3 sao) & Minidrone (extraDrones)
    if (drone) {
        const desiredX = player.x + Math.cos(elapsedTime * 2.6) * 44;
        const desiredY = player.y + Math.sin(elapsedTime * 2.6) * 44;
        drone.x += (desiredX - drone.x) * 8 * dt;
        drone.y += (desiredY - drone.y) * 8 * dt;

        if (!skillsLocked) {
            drone.shootTimer += dt * overdriveMult;
            if (drone.shootTimer >= 0.6) {
                const target = findNearestEnemy(drone.x, drone.y, 560);
                if (target) {
                    drone.shootTimer = 0;
                    const ang = Math.atan2(target.y - drone.y, target.x - drone.x);
                    bullets.push({
                        x: drone.x,
                        y: drone.y,
                        vx: Math.cos(ang) * 580,
                        vy: Math.sin(ang) * 580,
                        radius: 4,
                        damage: computePlayerDamage(1),
                        bouncesLeft: 0,
                        infiniteBounce: false,
                        poison: false,
                        life: 1.6,
                        hitIds: new Set()
                    });
                }
            }
        }
    }

    if (extraDrones.length > 0) {
        extraDrones.forEach((ed, idx) => {
            const orbitAng = elapsedTime * 2.8 + (Math.PI * 2 * idx) / extraDrones.length;
            const targetX = player.x + Math.cos(orbitAng) * 58;
            const targetY = player.y + Math.sin(orbitAng) * 58;
            ed.x += (targetX - ed.x) * 10 * dt;
            ed.y += (targetY - ed.y) * 10 * dt;

            if (!skillsLocked) {
                ed.shootTimer = (ed.shootTimer || 0) + dt * overdriveMult;
                if (ed.shootTimer >= 0.65) {
                    const target = findNearestEnemy(ed.x, ed.y, 560);
                    if (target) {
                        ed.shootTimer = 0;
                        const ang = Math.atan2(target.y - ed.y, target.x - ed.x);
                        bullets.push({
                            x: ed.x,
                            y: ed.y,
                            vx: Math.cos(ang) * 580,
                            vy: Math.sin(ang) * 580,
                            radius: 4,
                            damage: computePlayerDamage(1),
                            bouncesLeft: 0,
                            infiniteBounce: false,
                            poison: false,
                            life: 1.6,
                            hitIds: new Set()
                        });
                    }
                }
            }
        });
    }


    // 4. Robot Máu (20 HP, mỗi 3s hồi 1 HP nếu người chơi trong phạm vi)
    for (let i = bloodRobots.length - 1; i >= 0; i--) {
        const rb = bloodRobots[i];
        rb.healTimer += dt;
        if (rb.healTimer >= 3.0) {
            const dist = Math.hypot(player.x - rb.x, player.y - rb.y);
            if (dist <= 320 && player.alive && player.hp < player.maxHp) {
                rb.healTimer = 0;
                const actualHeal = Math.round(10 * (1 + (trainingStats.techPoints || 0)) * 10) / 10;
                player.hp = Math.min(player.maxHp, player.hp + actualHeal);
                addFloatingText(player.x, player.y - 24, `+${actualHeal} HP (Robot Máu)`, "#22c55e");
                lightningFX.push({
                    x1: rb.x,
                    y1: rb.y,
                    x2: player.x,
                    y2: player.y,
                    life: 0.25,
                    color: "#22c55e"
                });
            }
        }
        if (rb.hp <= 0) {
            bloodRobots.splice(i, 1);
        }
    }

    // 5. Kỹ năng Sét: tối đa 1 tia sét / 1 giây trên mỗi quái
    const lightLvl = getEffectiveSkillLevel("lightning");

    if (lightLvl > 0) {
        const interval = lightLvl >= 2 ? 1.0 : 3.0;
        combatState.lightningTimer += dt;
        if (combatState.lightningTimer >= interval) {
            combatState.lightningTimer = 0;
            const eligiblePool = getAllValidTargets(player.x, player.y, 680).filter((t) =>
                canStrikeWithLightning(t.ref)
            );
            const pickedTargets = eligiblePool.sort(() => Math.random() - 0.5).slice(0, 3);
            pickedTargets.forEach((target) => {
                strikeTargetWithLightning(target, 2, "#38bdf8", true);
            });
        }
    }



    // 6. Trang bị Tia Sét Nhỏ: đánh ngẫu nhiên 1 kẻ địch mỗi 3 giây (tối đa 1 sét/1s/quái)
    const equipLightCount = countEffectiveEquip("common_lightning");
    if (equipLightCount > 0) {
        combatState.equipLightningTimer += dt;
        if (combatState.equipLightningTimer >= 3.0) {
            combatState.equipLightningTimer = 0;
            const pool = getAllValidTargets(player.x, player.y, 650)
                .filter((t) => canStrikeWithLightning(t.ref))
                .sort(() => Math.random() - 0.5)
                .slice(0, equipLightCount);
            pool.forEach((picked) => strikeTargetWithLightning(picked, 1, "#facc15"));
        }
    }

    // 7. Trang bị Áo Giáp Thần Zeus: 5 tia sét đánh mỗi 3 giây (tối đa 1 sét/1s/quái)
    const zeusCount = countEffectiveEquip("myth_zeus");
    if (zeusCount > 0) {
        combatState.zeusLightningTimer += dt;
        if (combatState.zeusLightningTimer >= 3.0) {
            combatState.zeusLightningTimer = 0;
            const targets = getAllValidTargets(player.x, player.y, 700)
                .filter((t) => canStrikeWithLightning(t.ref))
                .sort(() => Math.random() - 0.5)
                .slice(0, 5 * zeusCount);
            targets.forEach((t) => strikeTargetWithLightning(t, 2, "#ef4444"));
        }
    }


    // 8. Trang bị Cái Chết: gây 5 sát thương lên 1 quái ngẫu nhiên mỗi 2 giây
    const deathCount = countEffectiveEquip("uncommon_death");
    if (deathCount > 0) {
        combatState.equipDeathTimer += dt;
        if (combatState.equipDeathTimer >= 2.0) {
            combatState.equipDeathTimer = 0;
            const pool = getAllValidTargets(player.x, player.y, 680);
            if (pool.length > 0) {
                const picked = pool[Math.floor(Math.random() * pool.length)];
                strikeTargetWithLightning(picked, 5 * deathCount, "#a855f7");
            }
        }
    }
}

/* =======================
   CẬP NHẬT ĐẠN NGƯỜI CHƠI, ĐẠN QUÁI & AI 13 LOẠI QUÁI
======================= */
function findNextBounceTarget(x, y, excludeSet, maxRange = 420) {
    let best = null;
    let bestDist = maxRange;
    for (const e of enemies) {
        if (e.dead || e.ghostInvisible || excludeSet.has(e.id)) continue;
        const d = Math.hypot(e.x - x, e.y - y);
        if (d < bestDist) {
            bestDist = d;
            best = e;
        }
    }
    for (const b of bosses) {
        if (excludeSet.has(b.id)) continue;
        const d = Math.hypot(b.x - x, b.y - y);
        if (d < bestDist) {
            bestDist = d;
            best = b;
        }
    }
    if (sansBoss && !excludeSet.has("sans")) {
        const d = Math.hypot(sansBoss.x - x, sansBoss.y - y);
        if (d < bestDist) {
            bestDist = d;
            best = sansBoss;
        }
    }
    return best;
}
function updateBullets(dt) {
    const homingLv = getEffectiveSkillLevel("homing_ammo");
    for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        if (homingLv > 0 && !b.isRemote) {
            if (!b.homingScaled) {
                b.homingScaled = true;
                if (homingLv === 2) b.damage *= 1.5;
                else if (homingLv >= 3) b.damage *= 2.0;
            }
            let target = null, bestD = Infinity;
            for (const boss of bosses) {
                const d = Math.hypot(boss.x - b.x, boss.y - b.y);
                if (d < bestD) { bestD = d; target = boss; }
            }
            if (!target && sansBoss) {
                target = sansBoss;
            }
            if (!target) {
                for (const e of enemies) {
                    if (e.dead || e.ghostInvisible) continue;
                    const d = Math.hypot(e.x - b.x, e.y - b.y);
                    if (d < bestD) { bestD = d; target = e; }
                }
            }
            if (target) {
                const spd = Math.hypot(b.vx, b.vy) || 640;
                const ang = Math.atan2(target.y - b.y, target.x - b.x);
                b.vx = Math.cos(ang) * spd;
                b.vy = Math.sin(ang) * spd;
            }
        }
        if (b.seek) {
            const t = findNearestEnemy(b.x, b.y, 420);
            if (t) {
                const a = Math.atan2(t.y - b.y, t.x - b.x);
                b.vx = b.vx * 0.85 + Math.cos(a) * 560 * 0.15;
                b.vy = b.vy * 0.85 + Math.sin(a) * 560 * 0.15;
            }
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;

        b.life -= dt;
        if (b.life <= 0) {
            bullets.splice(i, 1);
            continue;
        }
        if (b.isRemote) continue;
        let hitSomething = false;
        // 1. Va chạm quái thường & quái đặc biệt
        for (let j = enemies.length - 1; j >= 0; j--) {
            const e = enemies[j];
            if (e.dead || e.ghostInvisible) continue;
            if (!b.infiniteBounce && b.hitIds.has(e.id)) continue;
              if (Math.hypot(b.x - e.x, b.y - e.y) <= b.radius + e.radius) {
                if (e.mirrorActive) {
                    const backAng = Math.atan2(player.y - b.y, player.x - b.x);
                    enemyBullets.push({
                        x: b.x, y: b.y,
                        vx: Math.cos(backAng) * 520, vy: Math.sin(backAng) * 520,
                        radius: 6, damage: Math.min(25, b.damage), life: 2.5, color: "#e2e8f0"
                    });
                    bullets.splice(i, 1);
                    hitSomething = false;
                    break;
                }
                if (getActiveCharacterId() === "hakari") {
                    const kbAng = Math.atan2(e.y - player.y, e.x - player.x);
                    e.x += Math.cos(kbAng) * 18;
                    e.y += Math.sin(kbAng) * 18;
                }
                if (b.freeze) e.slowTimer = 2.5;
                const hitAng = Math.atan2(b.y - e.y, b.x - e.x);
                applyDamageToEnemy(e, b.damage, b.poison, hitAng);
                if (b.seek && isLN()) lnStick(e, b.damage);
                if (b.isCrit) {
                    spawnSpriteFx("crit", e.x, e.y - e.radius * 0.2, Math.min(1.5, Math.max(0.6, e.radius / 26)));
                    addFloatingText(e.x, e.y - e.radius - 14, "CHÍ MẠNG!", "#fbbf24");
                }
                if (isOnline && !isRoomHost) {
                    e.hp -= b.damage;
                    addFloatingText(e.x, e.y - 8, `-${Math.round(b.damage * 100) / 100}`, "#ffd166");
                    if (e.hp <= 0) {
                        e.dead = true;
                        e.pendingKillAt = performance.now();
                        // Sửa lỗi: biến killCombo/killComboTimer/bestKillCombo và sfx.combo không tồn tại (gây crash khi khách online hạ quái)
                        combatState.killComboCount = combatState.killComboTimer > 0 ? (combatState.killComboCount || 0) + 1 : 1;
                        combatState.killComboTimer = combatState.killComboMaxTime;
                        const guestCombo = combatState.killComboCount;
                        if (guestCombo === 5 || guestCombo === 10 || (guestCombo >= 15 && guestCombo % 5 === 0)) {
                            addFloatingText(player.x, player.y - 34, `🔥 CHUỖI ${guestCombo}!`, "#ffbe0b");
                        }
                    }
                }

                if (b.isCloneBullet && getEffectiveSkillLevel("vampire") > 0) {

                    const heal = Math.max(0.5, Math.round(b.damage * 0.05 * 10) / 10);
                    healFx.suppress++;
                    player.hp = Math.min(player.maxHp, player.hp + heal);
                    healFx.suppress--;
                }

                const expLvl = getEffectiveSkillLevel("explosive_bullet");
                if (expLvl > 0) {
                    const expR = expLvl === 1 ? 55 : expLvl === 2 ? 95 : 145;
                    const expD = expLvl === 3 ? 10 : 5;
                    explosions.push({ x: b.x, y: b.y, radius: expR, timer: 0.25, maxTimer: 0.25, type: "bomb", spriteBoom: true });
                    spawnSpriteFx("boom", b.x, b.y, expR / 82);
                    damageEnemiesInRadius(b.x, b.y, expR, expD);
                }
                b.hitIds.add(e.id);
                hitSomething = true;
                break;
            }


        }

        // 1b. Va chạm Ụ Pháo Vệ Tinh (Pháo Đài Dị Giới)
        if (!hitSomething) {
            for (let tIdx = fortressTurrets.length - 1; tIdx >= 0; tIdx--) {
                const tr = fortressTurrets[tIdx];
                if (!b.infiniteBounce && b.hitIds.has(tr.id)) continue;
                if (Math.hypot(b.x - tr.x, b.y - tr.y) <= b.radius + tr.radius) {
                    tr.hp -= b.damage;
                    sfx.hit();
                    addFloatingText(tr.x, tr.y - 18, `-${Math.round(b.damage * 100) / 100}`, "#38bdf8");
                    if (tr.hp <= 0) {
                        addFloatingText(tr.x, tr.y - 26, "PHÁ HỦY Ụ PHÁO!", "#22c55e");
                        fortressTurrets.splice(tIdx, 1);
                    }
                    b.hitIds.add(tr.id);
                    hitSomething = true;
                    break;
                }
            }
        }

        // 1c. Va chạm Bóng Phân Thân Ninja
        if (!hitSomething) {
            for (let cIdx = ninjaClones.length - 1; cIdx >= 0; cIdx--) {
                const cl = ninjaClones[cIdx];
                if (!b.infiniteBounce && b.hitIds.has(cl.id)) continue;
                if (Math.hypot(b.x - cl.x, b.y - cl.y) <= b.radius + cl.radius) {
                    if (cl.isPhase2Clone) {
                        handleNinjaPhase2CloneHit(cl);
                    } else {
                        cl.hp -= b.damage;
                        sfx.hit();
                        addFloatingText(cl.x, cl.y - 18, `-${Math.round(b.damage * 100) / 100}`, "#c084fc");
                        if (cl.hp <= 0) {
                            addFloatingText(cl.x, cl.y - 26, "TAN BIẾN!", "#a855f7");
                            ninjaClones.splice(cIdx, 1);
                        }
                    }
                    b.hitIds.add(cl.id);
                    hitSomething = true;
                    break;
                }
            }
        }

        // 1d. Va chạm Rồng Con (bay giảm 50% sát thương, chết trên không rơi xuống đất mới nổ)
        if (!hitSomething) {
            for (let dIdx = babyDragons.length - 1; dIdx >= 0; dIdx--) {
                const bd = babyDragons[dIdx];
                if (bd.spawnDelay > 0 || bd.fleeing || bd.fallingDead) continue;
                if (!b.infiniteBounce && b.hitIds.has(bd.id)) continue;
                if (Math.hypot(b.x - bd.x, b.y - bd.y) <= b.radius + bd.radius) {
                    const actualDmg = bd.mode === "air" ? b.damage * 0.5 : b.damage;
                    bd.hp -= actualDmg;
                    sfx.hit();
                    addFloatingText(bd.x, bd.y - 18, `-${Math.round(actualDmg * 10) / 10}`, "#fb923c");
                    if (bd.hp <= 0) {
                        recordMonsterKill("baby_dragon");
                        if (bd.mode === "air") {
                            bd.fallingDead = true;
                            bd.fallTimer = 0.45;
                        } else {
                            sfx.kill();
                            explosions.push({ x: bd.x, y: bd.y, radius: 42, timer: 0.35, maxTimer: 0.35, type: "bomb" });
                            babyDragons.splice(dIdx, 1);
                        }
                    }

                    b.hitIds.add(bd.id);
                    hitSomething = true;
                    break;
                }
            }
        }

        // 2. Va chạm Boss thường
        if (!hitSomething) {
            for (let j = bosses.length - 1; j >= 0; j--) {


                const boss = bosses[j];
                if (!b.infiniteBounce && b.hitIds.has(boss.id)) continue;
                if (Math.hypot(b.x - boss.x, b.y - boss.y) <= b.radius + boss.radius) {
                    applyDamageToBoss(boss, b.damage);
                    if (b.seek && isLN()) lnStick(boss, b.damage);
                    b.hitIds.add(boss.id);
                    hitSomething = true;
                    break;
                }
            }
        }
        // 3. Va chạm Boss Sans (có xác suất né ngẫu nhiên)
        if (!hitSomething && sansBoss) {
            if (Math.hypot(b.x - sansBoss.x, b.y - sansBoss.y) <= b.radius + sansBoss.radius) {
                if (isOnline && !isRoomHost) {
                    applyDamageToSans(b.damage, true);
                } else if (!trySansDodgeBullet(b)) {
                    applyDamageToSans(b.damage, false);
                }
                b.hitIds.add("sans");
                hitSomething = true;
            }
        }
        if (hitSomething) {
            if (b.bouncesLeft > 0) {
                b.bouncesLeft -= 1;
                if (b.infiniteBounce && b.hitIds.size > 12) {
                    b.hitIds.clear();
                }
                const nextTarget = findNextBounceTarget(b.x, b.y, b.hitIds, 420);
                if (nextTarget) {
                    const spd = Math.hypot(b.vx, b.vy) || 640;
                    const ang = Math.atan2(nextTarget.y - b.y, nextTarget.x - b.x);
                    b.vx = Math.cos(ang) * spd;
                    b.vy = Math.sin(ang) * spd;
                    // Giữ thời gian sống tối đa hợp lý để đạn nảy vô hạn không tồn tại vĩnh viễn gây lag
                    b.life = Math.min(b.life, 1.4);
                } else {
                    bullets.splice(i, 1);
                }
            } else {
                bullets.splice(i, 1);
            }
        }
    }
}

function updateEnemyBullets(dt) {
    if ((!isOnline || isRoomHost) && activeEffects.timestop > 0) return;

    for (let i = enemyBullets.length - 1; i >= 0; i--) {
        const eb = enemyBullets[i];
        eb.life = (eb.life ?? 3.0) - dt;
        if (eb.life <= 0) { enemyBullets.splice(i, 1); continue; }

        if (eb.zigzag) {
            eb.zigPhase = (eb.zigPhase || 0) + dt * 10;
            const perp = (eb.baseAngle || 0) + Math.PI * 0.5;
            const wave = Math.cos(eb.zigPhase) * 190;
            eb.x += (eb.vx + Math.cos(perp) * wave) * dt;
            eb.y += (eb.vy + Math.sin(perp) * wave) * dt;
        } else {
            eb.x += (eb.vx || 0) * dt;
            eb.y += (eb.vy || 0) * dt;
        }

        // Tháp hấp thụ hút đạn quái vật trong bán kính 500px và bắn ra đạn 3x sát thương
        if (!eb.fromAbsorbTower) {
            let absorbedByTower = false;
            for (const tw of enemies) {
                if (tw.dead || tw.type !== "absorb_tower") continue;
                const dTw = Math.hypot(tw.x - eb.x, tw.y - eb.y);
                if (dTw <= 500) {
                    if (dTw <= tw.radius + (eb.radius || 5) + 8) {
                        const angPlayer = Math.atan2(player.y - tw.y, player.x - tw.x);
                        enemyBullets.push({ x: tw.x, y: tw.y, vx: Math.cos(angPlayer) * 420, vy: Math.sin(angPlayer) * 420, radius: 8, damage: Math.round((eb.damage || 10) * 3), color: "#a855f7", life: 3.2, fromAbsorbTower: true });
                        enemyBullets.splice(i, 1);
                        absorbedByTower = true;
                        break;
                    }
                    const pullAng = Math.atan2(tw.y - eb.y, tw.x - eb.x);
                    eb.vx = (eb.vx || 0) + Math.cos(pullAng) * 1300 * dt;
                    eb.vy = (eb.vy || 0) + Math.sin(pullAng) * 1300 * dt;
                }
            }
            if (absorbedByTower) continue;
        }


        if (player.alive && activeEffects.shield > 0 && activeEffects.shieldHp > 0) {
            const distP = Math.hypot(eb.x - player.x, eb.y - player.y);
            if (activeEffects.shieldType === 3 && distP <= 36 + eb.radius) {
                activeEffects.shieldHp = Math.max(0, activeEffects.shieldHp - (eb.damage || 1));
                if (activeEffects.shieldHp <= 0) activeEffects.shield = 0;
                enemyBullets.splice(i, 1); continue;
            }
            if (activeEffects.shieldType === 1 && distP <= 28 + eb.radius) {
                const diff = Math.abs(Math.atan2(Math.sin(Math.atan2(eb.y - player.y, eb.x - player.x) - player.angle), Math.cos(Math.atan2(eb.y - player.y, eb.x - player.x) - player.angle)));
                if (diff <= 0.7) {
                    activeEffects.shieldHp = Math.max(0, activeEffects.shieldHp - (eb.damage || 1));
                    if (activeEffects.shieldHp <= 0) activeEffects.shield = 0;
                    enemyBullets.splice(i, 1); continue;
                }
            }
            if (activeEffects.shieldType === 2) {
                let blocked = false;
                for (let k = 0; k < 3; k++) {
                    const ang = activeEffects.shieldAngle + (Math.PI * 2 * k) / 3;
                    if (Math.hypot(eb.x - (player.x + Math.cos(ang) * 34), eb.y - (player.y + Math.sin(ang) * 34)) <= 10 + eb.radius) { blocked = true; break; }
                }
                                if (blocked) { enemyBullets.splice(i, 1); continue; }
            }
        }

        let hitAlly = false;
        for (let cIdx = clones.length - 1; cIdx >= 0; cIdx--) {
            const cl = clones[cIdx];
            if (Math.hypot(eb.x - cl.x, eb.y - cl.y) <= (eb.radius || 5) + (cl.radius || 15)) {
                cl.hp -= eb.damage || 10;
                addFloatingText(cl.x, cl.y - 18, `-${eb.damage || 10}`, "#38bdf8");
                if (cl.hp <= 0) clones.splice(cIdx, 1);
                enemyBullets.splice(i, 1);
                hitAlly = true;
                break;
            }
        }
        if (hitAlly) continue;

        for (let saIdx = soulAllies.length - 1; saIdx >= 0; saIdx--) {
            const sa = soulAllies[saIdx];
            if (Math.hypot(eb.x - sa.x, eb.y - sa.y) <= (eb.radius || 5) + (sa.radius || 16)) {
                sa.hp -= eb.damage || 10;
                addFloatingText(sa.x, sa.y - 18, `-${eb.damage || 10}`, "#c084fc");
                if (sa.hp <= 0) soulAllies.splice(saIdx, 1);
                enemyBullets.splice(i, 1);
                hitAlly = true;
                break;
            }
        }
        if (hitAlly) continue;

        let hitBot = false;
        for (let bIdx = goldenRobots.length - 1; bIdx >= 0; bIdx--) {

            const bot = goldenRobots[bIdx];
            if (Math.hypot(eb.x - bot.x, eb.y - bot.y) <= (eb.radius || 5) + (bot.radius || 14)) {
                bot.hp -= eb.damage || 1;
                addFloatingText(bot.x, bot.y - 16, `-${eb.damage || 1}`, "#facc15");
                if (bot.hp <= 0) {
                    goldenRobots.splice(bIdx, 1);
                    showToast("Robot Vàng đã bị phá hủy!", "#f59e0b");
                }
                enemyBullets.splice(i, 1);
                hitBot = true;
                break;
            }
        }
        if (hitBot) continue;

        if (freezeBot && Math.hypot(eb.x - freezeBot.x, eb.y - freezeBot.y) <= (eb.radius || 5) + (freezeBot.radius || 16)) {
            freezeBot.hp -= eb.damage || 1;
            addFloatingText(freezeBot.x, freezeBot.y - 16, `-${eb.damage || 1}`, "#38bdf8");
            if (freezeBot.hp <= 0) {
                freezeBot = null;
                combatState.freezeBotRespawnTimer = 10.0;
                showToast("Robot Băng đã bị phá hủy (hồi sinh sau 10s)!", "#38bdf8");
            }
            enemyBullets.splice(i, 1);
            continue;
        }
        if (player.alive && Math.hypot(eb.x - player.x, eb.y - player.y) <= (eb.radius || 5) + player.radius) {
            const isStandingStill = !keys["KeyW"] && !keys["KeyS"] && !keys["KeyA"] && !keys["KeyD"] && !keys["ArrowUp"] && !keys["ArrowDown"] && !keys["ArrowLeft"] && !keys["ArrowRight"] && dashState.active <= 0;
            if (eb.isBlueBone && isStandingStill) continue;
            if (eb.isOrangeBone && !isStandingStill) continue;
            if (sansBoss && (eb.isBone || eb.isKarma)) {
                sansBoss.karmaPool = Math.min(18, (sansBoss.karmaPool || 0) + 5);
            }
            const hasPurifyImmune = (skillLevels.purify || 0) >= 3 || activeEffects.purifyActiveTimer > 0;
            if (eb.isJesterOrb && !hasPurifyImmune) {
                player.invertControlsTimer = 2.5;
                addFloatingText(player.x, player.y - 28, "🃏 ĐẢO NGƯỢC PHÍM (2.5s)!", "#ec4899");
            }
            if (eb.isChronoOrb) {
                player.chronoHalfEffect = hasPurifyImmune;
                player.chronoSlowTimer = 3.0;

                const penaltyMult = player.chronoHalfEffect ? 1.15 : 1.30;
                for (const aid of Object.keys(activeStates)) {
                    if (activeStates[aid].cooldown > 0) activeStates[aid].cooldown *= penaltyMult;
                }
                addFloatingText(player.x, player.y - 28, "⏳ LÀM CHẬM THỜI GIAN (3s)!", "#0d9488");
            }
            damagePlayer(eb.damage || 1);
            enemyBullets.splice(i, 1);
        }
    }
}




/* =======================
   CẬP NHẬT AI 13 LOẠI QUÁI
======================= */
function findEnemyMoveTarget(e) {
    let targetX = null;
    let targetY = null;
    let bestDist = Infinity;

    if (player.alive) {
        bestDist = Math.hypot(player.x - e.x, player.y - e.y);
        targetX = player.x;
        targetY = player.y;
    }

    // Ưu tiên đuổi theo đồng đội Online đang còn sống nếu gần hơn
    if (isOnline) {
        for (const rp of Object.values(remotePlayers)) {
            if (!rp || !rp.alive || (rp.hp !== undefined && rp.hp <= 0)) continue;
            const d = Math.hypot(rp.x - e.x, rp.y - e.y);
            if (d < bestDist) {
                bestDist = d;
                targetX = rp.x;
                targetY = rp.y;
            }
        }
    }


    // Bù nhìn thu hút mọi quái trong tầm 850px ưu tiên lao vào tấn công trước tiên
    let nearestScarecrow = null;
    let bestScarecrowDist = 850;
    for (const sc of scarecrows) {
        if (sc.hp <= 0) continue;
        const d = Math.hypot(sc.x - e.x, sc.y - e.y);
        if (d < bestScarecrowDist) {
            bestScarecrowDist = d;
            nearestScarecrow = sc;
        }
    }
    if (nearestScarecrow) {
        return { x: nearestScarecrow.x, y: nearestScarecrow.y };
    }

    // Quái ưu tiên lao vào đánh Phân thân, Linh hồn, Robot vàng hoặc Robot băng nếu gần hơn người chơi
    for (const cl of clones) {
        if (cl.hp <= 0) continue;
        const d = Math.hypot(cl.x - e.x, cl.y - e.y);
        if (d < bestDist) {
            bestDist = d;
            targetX = cl.x;
            targetY = cl.y;
        }
    }
    for (const sa of soulAllies) {
        if (sa.hp <= 0) continue;
        const d = Math.hypot(sa.x - e.x, sa.y - e.y);
        if (d < bestDist) {
            bestDist = d;
            targetX = sa.x;
            targetY = sa.y;
        }
    }
    for (const bot of goldenRobots) {
        const d = Math.hypot(bot.x - e.x, bot.y - e.y);
        if (d < bestDist) {
            bestDist = d;
            targetX = bot.x;
            targetY = bot.y;
        }
    }
    if (freezeBot) {
        const d = Math.hypot(freezeBot.x - e.x, freezeBot.y - e.y);
        if (d < bestDist) {
            bestDist = d;
            targetX = freezeBot.x;
            targetY = freezeBot.y;
        }
    }

    // Nếu không còn ai sống để đuổi, quái tản ra xa xác người chơi chứ không bu quanh xác
    if (targetX === null || targetY === null) {
        const awayAng = Math.atan2(e.y - player.y, e.x - player.x);
        targetX = e.x + Math.cos(awayAng) * 200;
        targetY = e.y + Math.sin(awayAng) * 200;
    }
    return { x: targetX, y: targetY };
}



function updateEnemies(dt) {
    if (isOnline && !isRoomHost) {
        const smooth = 1 - Math.exp(-18 * dt);
        for (let i = enemies.length - 1; i >= 0; i--) {
            const e = enemies[i];
            if (typeof e.targetX === "number") {
                e.x += (e.targetX - e.x) * smooth;
                e.y += (e.targetY - e.y) * smooth;
            }
            if (player.alive && Math.hypot(e.x - player.x, e.y - player.y) <= (e.radius || 14) + player.radius) {
                damagePlayer(e.damage || 1);
            }
        }
        return;
    }


    if (activeEffects.timestop > 0) return;


    const hasIceCastle = hasEffectiveEquip("rare_icecastle");
    const cameraRadius = Math.hypot(canvas.width * 0.5, canvas.height * 0.5);

    for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (!e || e.dead) continue;
        if (e.angelInvulnTimer > 0) e.angelInvulnTimer -= dt;
        if (e.stunTimer > 0) {
            e.stunTimer -= dt;
            continue;
        }



        if (e.poisonTimer > 0) {
            e.poisonTimer -= dt;
            e.poisonTick -= dt;
            if (e.poisonTick <= 0) {
                e.poisonTick = 1.0;
                e.hp -= 2.5;
                addFloatingText(e.x, e.y - 12, "-2.5", "#22c55e");
                if (e.hp <= 0) {
                    killEnemy(e);
                    continue;
                }
            }

        }

        if (e.type === "ghost") {
            e.ghostTimer -= dt;
            if (e.ghostTimer <= 0) {
                e.ghostInvisible = !e.ghostInvisible;
                e.ghostTimer = 5.0;
            }
        }

        const dxPlayer = player.x - e.x;
        const dyPlayer = player.y - e.y;
        const distPlayer = Math.hypot(dxPlayer, dyPlayer) || 1;
        const nxPlayer = dxPlayer / distPlayer;
        const nyPlayer = dyPlayer / distPlayer;

        // Hướng di chuyển: ưu tiên Robot vàng / Robot băng nếu gần hơn
        const moveTarget = findEnemyMoveTarget(e);
        const dxMove = moveTarget.x - e.x;
        const dyMove = moveTarget.y - e.y;
        const distMove = Math.hypot(dxMove, dyMove) || 1;
        const nxMove = dxMove / distMove;
        const nyMove = dyMove / distMove;
        e.facingAngle = Math.atan2(dyMove, dxMove);


        // Tính tốc độ di chuyển (Robot băng giảm 50% tốc độ quái trong phạm vi)
        let spd = e.speed;
        if (e.type === "ghost" && e.ghostInvisible) spd *= 1.85;
        if (e.slowTimer > 0) {
            e.slowTimer -= dt;
            spd *= 0.65;
        }
        if (hasStone("time")) spd = Math.max(e.speed * 0.25, spd * 0.5);
        if (freezeBot && Math.hypot(e.x - freezeBot.x, e.y - freezeBot.y) <= (freezeBot.slowRadius || 210)) {
            spd *= 0.5;
        }
        if (hasIceCastle && distPlayer <= cameraRadius) {
            spd *= 0.75;
        }
        if (e.type === "mirror_enemy") {
            e.mirrorTimer = (e.mirrorTimer || 4.0) - dt;
            if (e.mirrorTimer <= 0) {
                e.mirrorActive = !e.mirrorActive;
                e.mirrorTimer = e.mirrorActive ? 6.0 : 4.0;
            }
        } else if (e.type === "suicide_bomber") {
            if (!e.bomberTriggered && distPlayer <= 45 + player.radius) {
                e.bomberTriggered = true;
                e.bomberCountdown = 1.0;
            }
            if (e.bomberTriggered) {
                spd = 0;
                e.bomberCountdown -= dt;
                if (e.bomberCountdown <= 0) {
                    sfx.bossSpawn();
                    explosions.push({ x: e.x, y: e.y, radius: 110, timer: 0.45, maxTimer: 0.45, type: "bomb" });
                    if (player.alive && Math.hypot(player.x - e.x, player.y - e.y) <= 110 + player.radius) {
                        damagePlayer(70, e, false);
                    }
                    enemies.forEach((other) => {
                        if (other !== e && !other.dead && Math.hypot(other.x - e.x, other.y - e.y) <= 110 + other.radius) {
                            other.hp -= 70;
                            if (other.hp <= 0) killEnemy(other);
                        }
                    });
                    killEnemy(e);
                    continue;
                }
            }
        } else if (e.type === "coin_thief") {
            let bestCoin = null;
            let bestCoinDist = Infinity;
            for (const c of groundCoins) {
                const dc = Math.hypot(c.x - e.x, c.y - e.y);
                if (dc < bestCoinDist) { bestCoinDist = dc; bestCoin = c; }
            }
            if (bestCoin) {
                const ca = Math.atan2(bestCoin.y - e.y, bestCoin.x - e.x);
                e.x += Math.cos(ca) * spd * dt;
                e.y += Math.sin(ca) * spd * dt;
                if (bestCoinDist <= e.radius + 12) {
                    const cIdx = groundCoins.indexOf(bestCoin);
                    if (cIdx !== -1) groundCoins.splice(cIdx, 1);
                }
                continue;
            }
        } else if (e.type === "frost_wisp") {
            if (player.alive && distPlayer <= 440 + player.radius) {
                player.frostSlowTimer = Math.max(player.frostSlowTimer || 0, 0.25);
            }
        } else if (e.type === "web_weaver") {

            e.webTimer = (e.webTimer || 4.0) - dt;
            if (e.webTimer <= 0) {
                e.webTimer = 4.0;
                spiderWebs.push({ x: e.x, y: e.y, radius: 48, life: 5.0 });
            }
            e.eggTimer = (e.eggTimer || 3.0) - dt;
            if (e.eggTimer <= 0) {
                e.eggTimer = 3.0;
                spiderEggs.push({ x: e.x, y: e.y, timer: 3.0 });
            }
        } else if (e.type === "chaos_jester") {
            e.jesterTimer = (e.jesterTimer || 2.8) - dt;
            if (e.jesterTimer <= 0 && distPlayer <= 560) {
                e.jesterTimer = 2.8;
                enemyBullets.push({
                    x: e.x, y: e.y, vx: nxPlayer * 270, vy: nyPlayer * 270,
                    radius: 7, damage: 10, life: 3.2, color: "#ec4899", isJesterOrb: true
                });
            }
        } else if (e.type === "chrono_mage") {
            e.chronoTimer = (e.chronoTimer || 3.4) - dt;
            if (e.chronoTimer <= 0 && distPlayer <= 620) {
                e.chronoTimer = 3.4;
                enemyBullets.push({
                    x: e.x, y: e.y, vx: nxPlayer * 250, vy: nyPlayer * 250,
                    radius: 8, damage: 15, life: 3.5, color: "#0d9488", isChronoOrb: true
                });
            }
        } else if (e.type === "mother_slime" || e.type === "mid_slime" || e.type === "mini_slime") {
            e.shootTimer -= dt;
            if (e.shootTimer <= 0 && distPlayer <= 650) {
                e.shootTimer = 1.0;
                const baseAng = Math.atan2(dyPlayer, dxPlayer);
                for (let s = -2; s <= 2; s++) {
                    const a = baseAng + s * 0.24;
                    enemyBullets.push({
                        x: e.x, y: e.y,
                        vx: Math.cos(a) * 235, vy: Math.sin(a) * 235,
                        radius: 5, damage: 20, life: 3.5, color: "#4ade80"
                    });
                }
            }
        } else if (e.type === "fallen_angel") {
            const orbitR = 175;
            const curAng = Math.atan2(e.y - player.y, e.x - player.x);
            const nextAng = curAng + 1.15 * dt;
            const tx = player.x + Math.cos(nextAng) * orbitR;
            const ty = player.y + Math.sin(nextAng) * orbitR;
            const dOrbit = Math.hypot(tx - e.x, ty - e.y);
            if (dOrbit > 1) {
                e.x += ((tx - e.x) / dOrbit) * spd * dt;
                e.y += ((ty - e.y) / dOrbit) * spd * dt;
            }
            e.angelPulseTimer = (e.angelPulseTimer ?? 7.0) - dt;
            if (e.angelPulseTimer <= 0) {
                e.angelPulseTimer = 7.0;
                explosions.push({ x: e.x, y: e.y, radius: 220, timer: 0.35, maxTimer: 0.35, type: "angel" });
                for (const ally of enemies) {
                    if (!ally.dead && Math.hypot(ally.x - e.x, ally.y - e.y) <= 220) {
                        ally.angelInvulnTimer = 5.0;
                    }
                }
            }
            continue;
        }

        if (e.type === "doctor") {
            // Mỗi 1,5 giây phát một vòng hồi phục (luôn hiện vòng), +10 máu cho quái bị thương trong 180px
            e.healTimer = (e.healTimer ?? 0) - dt;
            const hurt = [];
            for (const ally of enemies) {
                if (ally === e || ally.dead) continue;
                if (ally.hp < ally.maxHp && Math.hypot(ally.x - e.x, ally.y - e.y) <= 180) hurt.push(ally);
            }
            if (e.healTimer <= 0) {
                e.healTimer = 1.5;
                for (const ally of hurt) ally.hp = Math.min(ally.maxHp, ally.hp + 10);
                if (Math.hypot(player.x - e.x, player.y - e.y) <= 1100) spawnFx7("heal", e.x, e.y, { radius: 180 });
            }
            const healedSomeone = hurt.length > 0;
            e.isHealing = healedSomeone;
            if (healedSomeone) spd = 0;
        }
        const aimTarget = getNearestAlivePlayer(e.x, e.y);
        const dxAim = aimTarget.x - e.x;
        const dyAim = aimTarget.y - e.y;
        const distAim = Math.hypot(dxAim, dyAim) || 1;
        const nxAim = dxAim / distAim;
        const nyAim = dyAim / distAim;

        if (e.type === "bishop") {
            if (e.cageCooldown > 0) e.cageCooldown -= dt;
            if (e.cageCooldown <= 0 && distAim <= 340 && aimTarget === player && player.alive && player.cageTimer <= 0) {
                e.cageCooldown = 5.0;
                player.cageTimer = 2.0;
                player.cageX = player.x;
                player.cageY = player.y;
                player.cageRadius = 68;
                addFloatingText(player.x, player.y - 26, "BỊ NHỐT LỒNG SẮT!", "#facc15");
            }
        }


        if (e.type === "reaper") {
            if (e.dashDuration > 0) {
                e.dashDuration -= dt;
                e.x += e.dashVx * dt;
                e.y += e.dashVy * dt;
                if (e.dashDuration <= 0) {
                    const slashRadius = 78;
                    reaperSlashes.push({
                        x: e.x,
                        y: e.y,
                        radius: slashRadius,
                        alpha: 1,
                        color: "#c084fc"
                    });
                    if (player.alive && Math.hypot(player.x - e.x, player.y - e.y) <= slashRadius + player.radius) {
                        damagePlayer(e.damage);
                    }
                }
            } else {
                e.dashTimer -= dt;
                if (e.dashTimer <= 0 && distMove <= 380) {
                    e.dashTimer = 2.6;
                    e.dashDuration = 0.34;
                    e.dashVx = nxMove * 620;
                    e.dashVy = nyMove * 620;
                } else {
                    e.x += nxMove * spd * dt;
                    e.y += nyMove * spd * dt;
                }
            }
        } else if (e.type === "weakness_seeker") {
            const fleeDir = distPlayer < 520 ? -1 : 0.35;
            e.x += nxPlayer * spd * fleeDir * dt;
            e.y += nyPlayer * spd * fleeDir * dt;
        } else {
            e.x += nxMove * spd * dt;
            e.y += nyMove * spd * dt;
        }


        // Lời nguyền: khóa toàn bộ kỹ năng người chơi trong 5s (kỹ năng vẫn giữ nguyên trên thanh)
        if (e.type === "curse" && player.alive) {
            e.shootTimer -= dt;
            if (e.shootTimer <= 0) {
                e.shootTimer = 10.0;
                activeEffects.curseSealTimer = 5.0;
                activeEffects.gatling = 0;
                activeEffects.god = 0;
                activeEffects.shield = 0;
                addFloatingText(player.x, player.y - 30, "🔒 KHÓA KỸ NĂNG (5s)!", "#c084fc");
                showToast("Lời nguyền đã khóa toàn bộ kỹ năng trong 5 giây!", "#a855f7");
            }
        }
        // Quái bắn xa nhắm về phía người chơi còn sống gần nhất
        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && distAim <= 650) {
            if (e.type === "tank") {
                e.shootTimer = 3.0;
                enemyBullets.push({
                    x: e.x + nxAim * (e.radius + 8),
                    y: e.y + nyAim * (e.radius + 8),
                    vx: nxAim * 230,
                    vy: nyAim * 230,
                    radius: 13,
                    damage: 100,
                    life: 5.0,
                    color: "#f97316"
                });
            } else if (e.type === "gunner") {
                e.shootTimer = 2.2;
                enemyBullets.push({
                    x: e.x,
                    y: e.y,
                    vx: nxAim * 240,
                    vy: nyAim * 240,
                    radius: 5,
                    damage: 2.5,
                    life: 3.0,
                    color: "#fb923c"
                });
            } else if (e.type === "cowboy") {
                e.shootTimer = 2.0;
                const aim = Math.atan2(dyAim, dxAim);
                enemyBullets.push({
                    x: e.x,
                    y: e.y,
                    vx: Math.cos(aim) * 260,
                    vy: Math.sin(aim) * 260,
                    baseAngle: aim,
                    zigPhase: 0,
                    zigzag: true,
                    radius: 6,
                    damage: 20,
                    life: 3.4,
                    color: "#facc15"
                });
            } else if (e.type === "witch") {
                e.shootTimer = 2.6;
                witchMarks.push({ x: aimTarget.x, y: aimTarget.y, timer: 1.1, radius: 52 });

            } else if (e.type === "destroyer") {
                e.shootTimer = 0.5;
                e.spinAngle = (e.spinAngle || 0) + 1.4;
                for (let k = 0; k < 6; k++) {
                    const a = e.spinAngle + (Math.PI * 2 * k) / 6;
                    enemyBullets.push({
                        x: e.x + Math.cos(a) * e.radius,
                        y: e.y + Math.sin(a) * e.radius,
                        vx: Math.cos(a) * 290,
                        vy: Math.sin(a) * 290,
                        radius: 6,
                        damage: e.damage || 10,
                        life: 3.0,
                        color: "#ef4444"
                    });
                }
            } else if (e.type === "enchanter") {
                e.shootTimer = 3.0;
                for (const ally of enemies) {
                    if (ally === e || ally.dead || ally.enchanted) continue;
                    if (Math.hypot(ally.x - e.x, ally.y - e.y) <= 260) {
                        ally.enchanted = true;
                        ally.maxHp *= 2;
                        ally.hp *= 2;
                        ally.damage *= 2;
                    }
                }
            } else if (e.type === "atk_tower") {
                e.shootTimer = 0.25;
                enemyBullets.push({
                    x: e.x,
                    y: e.y,
                    vx: nxPlayer * 410,
                    vy: nyPlayer * 410,
                    radius: 5,
                    damage: e.damage || 10,
                    life: 2.5,
                    color: "#f97316"
                });
            } else if (e.type === "weakness_seeker") {
                e.shootTimer = 5.0;
                player.weaknessTimer = 4.0;
                addFloatingText(player.x, player.y - 34, "YẾU ĐIỂM! (50% HP/đòn)", "#f43f5e");
            } else if (e.type === "summoner") {

                e.shootTimer = 4.5;
                if (enemies.length < 90) {
                    const r = Math.random();
                    const summonedType = r < 1 / 3 ? "knight" : r < 2 / 3 ? "cowboy" : "destroyer";
                    spawnEnemyOfType(summonedType);
                }
            }

        }

        // Kỹ năng Khiên 1 sao & 2 sao (kích thước nhỏ hơn) đẩy lùi quái chạm vào
        if (activeEffects.shield > 0 && player.alive) {
            if (activeEffects.shieldType === 1 && distPlayer <= 34 + e.radius) {
                e.x -= nxPlayer * 80;
                e.y -= nyPlayer * 80;
            } else if (activeEffects.shieldType === 2) {
                for (let k = 0; k < 3; k++) {
                    const ang = activeEffects.shieldAngle + (Math.PI * 2 * k) / 3;
                    const sx = player.x + Math.cos(ang) * 34;
                    const sy = player.y + Math.sin(ang) * 34;
                    if (Math.hypot(e.x - sx, e.y - sy) <= 10 + e.radius) {
                        e.x -= nxPlayer * 75;
                        e.y -= nyPlayer * 75;
                    }
                }
            }
        }

        // Va chạm tấn công Phân thân
        for (let cIdx = clones.length - 1; cIdx >= 0; cIdx--) {
            const cl = clones[cIdx];
            const dCl = Math.hypot(e.x - cl.x, e.y - cl.y);
            const minDC = e.radius + (cl.radius || 15);
            if (dCl <= minDC) {
                const pushAng = Math.atan2(e.y - cl.y, e.x - cl.x);
                e.x = cl.x + Math.cos(pushAng) * (minDC + 2);
                e.y = cl.y + Math.sin(pushAng) * (minDC + 2);
                const dmgCl = e.damage || 10;
                cl.hp -= dmgCl;
                addFloatingText(cl.x, cl.y - 20, `-${dmgCl}`, "#38bdf8");
                if (cl.hp <= 0) {
                    clones.splice(cIdx, 1);
                    showToast("Phân thân đã bị tiêu diệt!", "#f59e0b");
                }
                break;
            }
        }

        // Va chạm tấn công Linh hồn hắc ám (Thu phục linh hồn)
        for (let saIdx = soulAllies.length - 1; saIdx >= 0; saIdx--) {
            const sa = soulAllies[saIdx];
            const dSa = Math.hypot(e.x - sa.x, e.y - sa.y);
            const minDSa = e.radius + (sa.radius || 16);
            if (dSa <= minDSa) {
                const pushAng = Math.atan2(e.y - sa.y, e.x - sa.x);
                e.x = sa.x + Math.cos(pushAng) * (minDSa + 2);
                e.y = sa.y + Math.sin(pushAng) * (minDSa + 2);
                const dmgSa = e.damage || 10;
                sa.hp -= dmgSa;
                addFloatingText(sa.x, sa.y - 20, `-${dmgSa}`, "#c084fc");
                if (sa.hp <= 0) {
                    soulAllies.splice(saIdx, 1);
                    showToast("Linh hồn hắc ám đã tan biến!", "#a855f7");
                }
                break;
            }
        }

        // Va chạm phá hủy Bù nhìn (đẩy lùi quái & trừ máu bù nhìn)
        for (let sIdx = scarecrows.length - 1; sIdx >= 0; sIdx--) {

            const sc = scarecrows[sIdx];
            const dSc = Math.hypot(e.x - sc.x, e.y - sc.y);
            const minDS = e.radius + (sc.radius || 18);
            if (dSc <= minDS) {
                const pushAng = Math.atan2(e.y - sc.y, e.x - sc.x);
                e.x = sc.x + Math.cos(pushAng) * (minDS + 2);
                e.y = sc.y + Math.sin(pushAng) * (minDS + 2);
                const dmgSc = e.damage || 10;
                sc.hp -= dmgSc;
                addFloatingText(sc.x, sc.y - 22, `-${dmgSc}`, "#facc15");
                if (sc.hp <= 0) {
                    scarecrows.splice(sIdx, 1);
                    showToast("Bù nhìn đã bị quái phá hủy!", "#f59e0b");
                }
                break;
            }
        }

        // Va chạm phá hủy Robot vàng & Robot băng (đẩy lùi quái & trừ máu chuẩn)
        for (let bIdx = goldenRobots.length - 1; bIdx >= 0; bIdx--) {

            const bot = goldenRobots[bIdx];
            const dBot = Math.hypot(e.x - bot.x, e.y - bot.y);
            const minD = e.radius + (bot.radius || 14);
            if (dBot <= minD) {
                const pushAng = Math.atan2(e.y - bot.y, e.x - bot.x);
                e.x = bot.x + Math.cos(pushAng) * (minD + 2);
                e.y = bot.y + Math.sin(pushAng) * (minD + 2);
                bot.hp -= e.damage || 1;
                addFloatingText(bot.x, bot.y - 16, `-${e.damage || 1}`, "#facc15");
                if (bot.hp <= 0) {
                    goldenRobots.splice(bIdx, 1);
                    showToast("Robot Vàng đã bị phá hủy!", "#f59e0b");
                }
                break;
            }
        }
        if (freezeBot) {
            const dFreeze = Math.hypot(e.x - freezeBot.x, e.y - freezeBot.y);
            const minDF = e.radius + (freezeBot.radius || 16);
            if (dFreeze <= minDF) {
                const pushAng = Math.atan2(e.y - freezeBot.y, e.x - freezeBot.x);
                e.x = freezeBot.x + Math.cos(pushAng) * (minDF + 2);
                e.y = freezeBot.y + Math.sin(pushAng) * (minDF + 2);
                freezeBot.hp -= e.damage || 1;
                addFloatingText(freezeBot.x, freezeBot.y - 16, `-${e.damage || 1}`, "#38bdf8");
                if (freezeBot.hp <= 0) {
                    freezeBot = null;
                    combatState.freezeBotRespawnTimer = 10.0;
                    showToast("Robot Băng đã bị phá hủy (hồi sinh sau 10s)!", "#38bdf8");
                }
            }
        }

        if (player.alive && distPlayer <= e.radius + player.radius) {
            damagePlayer(e.damage || 1);
        }
    }

    for (let i = witchMarks.length - 1; i >= 0; i--) {
        const wm = witchMarks[i];
        wm.timer -= dt;
        if (wm.timer <= 0) {
            // Tạo 3 tia sét giật thẳng từ trên trời xuống tâm vòng phép + sóng xung kích nổ
            sfx.lightning();
            for (let b = 0; b < 3; b++) {
                lightningFX.push({
                    x1: wm.x + (Math.random() - 0.5) * 34,
                    y1: wm.y - 340,
                    x2: wm.x + (Math.random() - 0.5) * 14,
                    y2: wm.y,
                    life: 0.3,
                    maxLife: 0.3,
                    widthScale: b === 0 ? 1 : 0.7,
                    color: b === 0 ? "#f0abfc" : b === 1 ? "#e879f9" : "#7dd3fc",
                    isWitchStrike: true
                });
            }
            reaperSlashes.push({
                x: wm.x,
                y: wm.y,
                radius: wm.radius,
                alpha: 0.95,
                color: "#e879f9"
            });

            if (player.alive && Math.hypot(player.x - wm.x, player.y - wm.y) <= wm.radius + player.radius) {
                damagePlayer(3);
            }
            witchMarks.splice(i, 1);
        }
    }

}
function getNearestAlivePlayer(x, y) {
    let best = player.alive ? player : null;
    let bestDist = best ? Math.hypot(player.x - x, player.y - y) : Infinity;

    if (isOnline) {
        for (const rp of Object.values(remotePlayers)) {
            if (!rp || !rp.alive || (rp.hp !== undefined && rp.hp <= 0)) continue;
            const d = Math.hypot(rp.x - x, rp.y - y);
            if (d < bestDist) {
                bestDist = d;
                best = rp;
            }
        }
    }
    return best || player;
}

function updateBoss8AncientWeapon(b, dx, dy, nx, ny, dist, dt, targetPlayer = player) {
    const enraged = b.hp <= b.maxHp * 0.5;
    const rateMult = enraged ? 1.25 : 1.0;
    b.facingAngle = Math.atan2(dy, dx);
    b.recoilLeft = Math.max(0, (b.recoilLeft || 0) - dt * 40);
    b.recoilRight = Math.max(0, (b.recoilRight || 0) - dt * 40);

    // 1. Năng lượng hủy diệt: gồng 2.2s rồi bắn chùm tia 10.000 dame
    if ((b.ancientBeamCharge || 0) > 0) {
        b.ancientBeamCharge -= dt;
        const desired = Math.atan2(targetPlayer.y - b.y, targetPlayer.x - b.x);
        const diff = Math.atan2(Math.sin(desired - b.ancientBeamAngle), Math.cos(desired - b.ancientBeamAngle));
        b.ancientBeamAngle += diff * Math.min(1, 1.4 * dt);
        b.facingAngle = b.ancientBeamAngle;

        if (b.ancientBeamCharge <= 0) {
            sfx.dragonCataclysm();
            screenShakeTimer = 0.75;
            screenShakeIntensity = 14;
            ancientBeams.push({
                x: b.x,
                y: b.y,
                angle: b.ancientBeamAngle,
                life: 0.75,
                maxLife: 0.75,
                hitPlayers: new Set()
            });
        }
        return;
    }

    // 2. Xung lực cánh thần: lướt nhanh & để lại vệt điện làm chậm
    if ((b.ancientDashTimer || 0) > 0) {
        b.ancientDashTimer -= dt;
        b.x += b.ancientDashVx * dt;
        b.y += b.ancientDashVy * dt;
        b.ancientTrailTick = (b.ancientTrailTick || 0) - dt;
        if (b.ancientTrailTick <= 0) {
            b.ancientTrailTick = 0.06;
            ancientTrails.push({ x: b.x, y: b.y, radius: 52, life: 2.2, maxLife: 2.2 });
        }
        return;
    }

    // Di chuyển giữ khoảng cách tầm trung
    const moveSpd = b.speed * rateMult;
    if (dist > 260) {
        b.x += nx * moveSpd * dt;
        b.y += ny * moveSpd * dt;
    } else if (dist < 170) {
        b.x -= nx * moveSpd * 0.6 * dt;
        b.y -= ny * moveSpd * 0.6 * dt;
    }

    // Song pháo Plasma (3 loạt cầu năng lượng)
    b.ancientPlasmaTimer = (b.ancientPlasmaTimer ?? 1.8) - dt * rateMult;
    if (b.ancientPlasmaTimer <= 0 && targetPlayer.alive) {
        b.ancientPlasmaTimer = 2.4;
        b.ancientBurstLeft = 3;
        b.ancientBurstTick = 0;
    }
    if ((b.ancientBurstLeft || 0) > 0) {
        b.ancientBurstTick -= dt;
        if (b.ancientBurstTick <= 0) {
            b.ancientBurstTick = 0.14;
            const useLeft = b.ancientBurstLeft % 2 === 1;
            b.ancientBurstLeft -= 1;
            if (useLeft) b.recoilLeft = 10;
            else b.recoilRight = 10;

            const aim = Math.atan2(targetPlayer.y - b.y, targetPlayer.x - b.x);
            const sideSign = useLeft ? -1 : 1;
            const perp = aim + Math.PI * 0.5 * sideSign;
            const sx = b.x + Math.cos(aim) * 44 + Math.cos(perp) * 28;
            const sy = b.y + Math.sin(aim) * 44 + Math.sin(perp) * 28;
            sfx.sansLaser();

            const angles = enraged ? [aim - 0.18, aim, aim + 0.18] : [aim];
            angles.forEach((a) => {
                enemyBullets.push({
                    x: sx, y: sy,
                    vx: Math.cos(a) * 460, vy: Math.sin(a) * 460,
                    radius: 8, damage: 25, life: 3.2, color: "#38bdf8"
                });
            });
        }
    }

    // Lướt Xung Lực Cánh Thần
    b.ancientDashCd = (b.ancientDashCd ?? 6.5) - dt * rateMult;
    if (b.ancientDashCd <= 0 && targetPlayer.alive) {
        b.ancientDashCd = 8.0;
        b.ancientDashTimer = 0.34;
        b.ancientDashVx = nx * 740;
        b.ancientDashVy = ny * 740;
        sfx.dash();
    }

    // Mưa tên lửa: phóng lên trời rồi rơi ngẫu nhiên quanh sân
    b.ancientMissileCd = (b.ancientMissileCd ?? 9.5) - dt * rateMult;
    if (b.ancientMissileCd <= 0 && targetPlayer.alive) {
        b.ancientMissileCd = 11.0;
        sfx.dragonTakeoff();
        showToast("🚀 VŨ KHÍ CỔ ĐẠI PHÓNG MƯA TÊN LỬA!", "#38bdf8");
        const count = enraged ? 10 : 8;
        for (let m = 0; m < count; m++) {
            const rAng = Math.random() * Math.PI * 2;
            const rDist = 40 + Math.random() * 340;
            ancientMissiles.push({
                x: targetPlayer.x + Math.cos(rAng) * rDist,
                y: targetPlayer.y + Math.sin(rAng) * rDist,
                radius: 72,
                timer: 1.0 + m * 0.12,
                maxTimer: 1.0 + m * 0.12,
                damage: 45
            });
        }
    }

    // Năng lượng hủy diệt (10.000 dame)
    b.ancientBeamCd = (b.ancientBeamCd ?? 15.0) - dt * rateMult;
    if (b.ancientBeamCd <= 0 && targetPlayer.alive) {
        b.ancientBeamCd = 18.0;
        b.ancientBeamCharge = 2.2;
        b.ancientBeamAngle = Math.atan2(targetPlayer.y - b.y, targetPlayer.x - b.x);
        sfx.dragonRoar();
        showToast("⚠️ NĂNG LƯỢNG HỦY DIỆT (10.000 DAME) — NÉ NGAY!", "#ef4444");
    }
}

function updateAncientWeaponEntities(dt) {
    for (let i = ancientTrails.length - 1; i >= 0; i--) {
        const tr = ancientTrails[i];
        tr.life -= dt;
        if (tr.life <= 0) { ancientTrails.splice(i, 1); continue; }
        if (player.alive && Math.hypot(player.x - tr.x, player.y - tr.y) <= tr.radius + player.radius) {
            player.frostSlowTimer = Math.max(player.frostSlowTimer || 0, 1.5);
        }
    }
    for (let i = ancientMissiles.length - 1; i >= 0; i--) {
        const ms = ancientMissiles[i];
        ms.timer -= dt;
        if (ms.timer <= 0) {
            sfx.bossSpawn();
            explosions.push({ x: ms.x, y: ms.y, radius: ms.radius, timer: 0.45, maxTimer: 0.45, type: "meteor" });
            if (player.alive && Math.hypot(player.x - ms.x, player.y - ms.y) <= ms.radius + player.radius) {
                damagePlayer(ms.damage, null, true);
            }
            ancientMissiles.splice(i, 1);
        }
    }
    for (let i = ancientBeams.length - 1; i >= 0; i--) {
        const bm = ancientBeams[i];
        bm.life -= dt;
        const endX = bm.x + Math.cos(bm.angle) * 1600;
        const endY = bm.y + Math.sin(bm.angle) * 1600;
        if (player.alive && !bm.hitPlayers.has("self") && distanceToSegment(player.x, player.y, bm.x, bm.y, endX, endY) <= 44 + player.radius) {
            bm.hitPlayers.add("self");
            player.invuln = 0;
            damagePlayer(10000, null, true);
        }
        if (bm.life <= 0) ancientBeams.splice(i, 1);
    }
}

function updateBosses(dt) {
    if (isOnline && !isRoomHost) return;

    for (const b of bosses) {
        if (activeEffects.timestop > 0 && b.tier !== 9 && b.tier !== 4) continue;

        if (b.stunTimer > 0) {
            b.stunTimer -= dt;
            continue;
        }
        const targetPlayer = getNearestAlivePlayer(b.x, b.y);
        const dx = targetPlayer.x - b.x;

        const dy = targetPlayer.y - b.y;
        const dist = Math.hypot(dx, dy) || 1;
        const nx = dx / dist;
        const ny = dy / dist;


        // === BOSS 1: Đuổi theo, gồng/rặn 2s khi trong tầm, lướt & bắn 5 đạn trái + 5 đạn phải ===
        if (b.tier === 1) {
            if (b.dashTimer > 0) {
                // Đang lướt nhanh
                b.dashTimer -= dt;
                b.x += b.dashVx * dt;
                b.y += b.dashVy * dt;

                // Bắn 5 đợt đạn hai bên trái/phải suốt đường lướt (tổng 5 trái + 5 phải)
                b.dashBulletTimer -= dt;
                if (b.dashBulletTimer <= 0 && b.dashSideVolleysLeft > 0) {
                    b.dashBulletTimer = 0.08;
                    b.dashSideVolleysLeft -= 1;
                    const dashAng = Math.atan2(b.dashVy, b.dashVx);
                    const leftAng = dashAng - Math.PI * 0.5;
                    const rightAng = dashAng + Math.PI * 0.5;

                    enemyBullets.push(
                        {
                            x: b.x,
                            y: b.y,
                            vx: Math.cos(leftAng) * 260,
                            vy: Math.sin(leftAng) * 260,
                            radius: 6,
                            damage: 10,
                            life: 3.0,
                            color: "#f87171"
                        },
                        {
                            x: b.x,
                            y: b.y,
                            vx: Math.cos(rightAng) * 260,
                            vy: Math.sin(rightAng) * 260,
                            radius: 6,
                            damage: 10,
                            life: 3.0,
                            color: "#f87171"
                        }
                    );
                }
            } else if (b.chargeTimer > 0) {
                // Đang gồng/rặn 2s (đứng yên khóa hướng)
                b.chargeTimer -= dt;
                if (b.chargeTimer <= 0) {
                    b.dashTimer = 0.45;
                    b.dashVx = Math.cos(b.lockedDashAngle) * 760;
                    b.dashVy = Math.sin(b.lockedDashAngle) * 760;
                    b.dashBulletTimer = 0.02;
                    b.dashSideVolleysLeft = 5;
                    b.dashCooldown = 1.0;
                }
            } else {
                // Di chuyển đuổi theo người chơi
                b.x += nx * b.speed * dt;
                b.y += ny * b.speed * dt;

                if (b.dashCooldown > 0) b.dashCooldown -= dt;
                if (b.dashCooldown <= 0 && dist <= 420 && player.alive) {
                    b.chargeTimer = 1.0;
                    b.lockedDashAngle = Math.atan2(dy, dx);
                    addFloatingText(b.x, b.y - 44, "GỒNG LƯỚT!", "#ef4444");
                }
            }
        }
        // === BOSS 2: Triệu hồi summoner mỗi 3s; dưới 50% máu chạy trốn khỏi người chơi tốc độ 60 ===
        else if (b.tier === 2) {
            b.summonTimer = (b.summonTimer ?? 3.0) - dt;
            if (b.summonTimer <= 0) {
                b.summonTimer = 3.0;
                if (enemies.length < 50) spawnEnemyOfType("summoner");
            }

            if (b.hp <= b.maxHp * 0.5) {
                // Hết nửa cây máu: chạy ngược khỏi người chơi, tốc độ giảm còn 60
                b.x -= nx * 60 * dt;
                b.y -= ny * 60 * dt;
            } else {
                b.x += nx * b.speed * dt;
                b.y += ny * b.speed * dt;
            }
        }
        // === BOSS 3 & TOÀN BỘ BẢN SAO ===
        else if (b.tier === 3) {
            b.summonTimer = (b.summonTimer ?? 3.0) - dt;
            if (b.summonTimer <= 0) {
                b.summonTimer = 3.0;
                if (enemies.length < 55) spawnEnemyOfType("summoner");
            }
            b.x += nx * b.speed * dt;
            b.y += ny * b.speed * dt;
        }
        // === BOSS 4: PHÁO ĐÀI DỊ GIỚI ===
        else if (b.tier === 4) {
            updateBoss4Fortress(b, dx, dy, nx, ny, dist, dt);
        }
        // === BOSS 5: NINJA – ẢNH SÁT ===
        else if (b.tier === 5) {
            updateBoss5Ninja(b, dx, dy, nx, ny, dt);
        }
        // === BOSS 6: LONG THẦN HỦY DIỆT - APOCALYPSE ===
        else if (b.tier === 6) {
            updateBoss6Apocalypse(b, dx, dy, nx, ny, dt);
        }
        // === BOSS 7: KING ===
        else if (b.tier === 7) {
            b.x += nx * b.speed * dt;
            b.y += ny * b.speed * dt;

            // Bắn 1 thanh kiếm mỗi giây về phía người chơi (30 dame)
            b.swordTimer = (b.swordTimer ?? 1.0) - dt;
            if (b.swordTimer <= 0 && player.alive) {
                b.swordTimer = 1.0;
                const aim = Math.atan2(player.y - b.y, player.x - b.x);
                sfx.clickSlash();
                enemyBullets.push({
                    x: b.x + Math.cos(aim) * (b.radius + 10),
                    y: b.y + Math.sin(aim) * (b.radius + 10),
                    vx: Math.cos(aim) * 460,
                    vy: Math.sin(aim) * 460,
                    angle: aim,
                    radius: 10,
                    damage: 30,
                    life: 4.0,
                    color: "#facc15",
                    isKingSword: true
                });
            }

            // Cứ mỗi 15s triệu hồi 3 Boss 1, 2, 3
            b.kingSummonTimer = (b.kingSummonTimer ?? 15.0) - dt;
            if (b.kingSummonTimer <= 0) {
                b.kingSummonTimer = 15.0;
                sfx.bossSpawn();
                spawnKingSummonedBosses(b);
            }
        }
        // === BOSS 8: VŨ KHÍ CỔ ĐẠI ===
        else if (b.tier === 8) {
            updateBoss8AncientWeapon(b, dx, dy, nx, ny, dist, dt, targetPlayer);
        }
        // === BOSS 9: HIỀN TRIẾT TỐI CAO ===
        else if (b.tier === 9) {
            updateBoss9SupremeSage(b, dx, dy, nx, ny, dist, dt, targetPlayer);
        }

        // Bắn đạn vòng tròn định kỳ (chỉ dành cho Boss 1-3)
        if (b.tier <= 3) {
            b.shootTimer -= dt;
            if (b.shootTimer <= 0) {
                b.shootTimer = 1.6;
                const count = b.tier === 1 ? 8 : b.tier === 2 ? 10 : 12;
                for (let k = 0; k < count; k++) {
                    const ang = (Math.PI * 2 * k) / count + elapsedTime;
                    enemyBullets.push({
                        x: b.x,
                        y: b.y,
                        vx: Math.cos(ang) * 240,
                        vy: Math.sin(ang) * 240,
                        radius: 6,
                        damage: 10,
                        life: 3.5,
                        color: b.color
                    });
                }
            }
        }

        const ninjaHidden = b.tier === 5 && ninjaCloneMode && ninjaCloneMode.active;
        const dragonOffscreen = b.tier === 6 && b.flightState === "offscreen";
        if (!ninjaHidden && !dragonOffscreen && player.alive && dist <= b.radius + player.radius) {
            b.contactDamageTimer = (b.contactDamageTimer || 0) + dt;
            if (b.contactDamageTimer >= 0.2) {
                b.contactDamageTimer -= 0.2;
                player.invuln = 0;
                damagePlayer(10, b, false);
            }
        } else {
            b.contactDamageTimer = 0;
        }

    }

    updateFortressAndNinjaEntities(dt);
    updateDragonEntities(dt);
    updateAncientWeaponEntities(dt);
    updateSupremeSageEntities(dt);
}

function eraseRandomPlayerSkillBySage() {
    const ownedP = getOwnedPassiveIds();
    const ownedA = getOwnedActiveIds();
    const allIds = [...ownedP, ...ownedA];
    if (allIds.length === 0) {
        addFloatingText(player.x, player.y - 34, "🔮 KHÔNG CÒN KỸ NĂNG ĐỂ XÓA!", "#c084fc");
        return;
    }
    const targetId = allIds[Math.floor(Math.random() * allIds.length)];
    const def = PASSIVE_SKILLS.find((s) => s.id === targetId) || ACTIVE_SKILLS.find((s) => s.id === targetId);
    delete skillLevels[targetId];
    delete activeStates[targetId];
    if (targetId === "guard") goldenRobots.length = 0;
    if (targetId === "minidrone_skill") extraDrones.length = 0;
    if (targetId === "robot") { freezeBot = null; drone = null; }
    updateSlots();
    sfx.playerHit();
    addFloatingText(player.x, player.y - 38, `💀 XÓA VĨNH VIỄN: ${def ? def.name : targetId}!`, "#e879f9");
    showToast(`🔮 ẤN NGUYỀN HƯ KHÔNG: Đã xóa vĩnh viễn [${def ? def.name : targetId}] (Xuyên Thanh Tẩy)!`, "#e879f9");
}

function updateBoss9SupremeSage(b, dx, dy, nx, ny, dist, dt, targetPlayer = player) {
    b.stunTimer = 0;
    b.slowTimer = 0;
    b.facingAngle = Math.atan2(dy, dx);

    // 1. Di chuyển lả lướt quỹ đạo hình sin giữ khoảng cách tầm trung
    b.sageWavePhase = (b.sageWavePhase || 0) + dt * 4.5;
    const strafeDir = Math.cos(b.sageWavePhase);
    const perpX = -ny * strafeDir;
    const perpY = nx * strafeDir;
    let radial = 0;
    if (dist > 340) radial = 0.85;
    else if (dist < 210) radial = -0.9;
    b.x += (nx * radial + perpX * 1.15) * b.speed * dt;
    b.y += (ny * radial + perpY * 1.15) * b.speed * dt;

    // 2. Bước nhảy không gian lả lướt (mỗi 3.2s hoặc khi bị áp sát)
    b.sageBlinkCd = (b.sageBlinkCd ?? 3.2) - dt;
    if (b.sageBlinkCd <= 0 || dist < 135) {
        b.sageBlinkCd = 3.2;
        const oldX = b.x;
        const oldY = b.y;
        const blinkAng = Math.random() * Math.PI * 2;
        const blinkDist = 230 + Math.random() * 130;
        b.x = targetPlayer.x + Math.cos(blinkAng) * blinkDist;
        b.y = targetPlayer.y + Math.sin(blinkAng) * blinkDist;
        explosions.push({ x: oldX, y: oldY, radius: 55, timer: 0.35, maxTimer: 0.35, type: "meteor" });
        for (let k = 0; k < 6; k++) {
            const a = (Math.PI * 2 * k) / 6;
            enemyBullets.push({
                x: oldX, y: oldY,
                vx: Math.cos(a) * 340, vy: Math.sin(a) * 340,
                radius: 7, damage: 25, life: 3.0, color: "#c084fc"
            });
        }
    }

    // 3. Triệu hồi quái theo mốc máu (75%, 50%, 25%) & định kỳ
    b.sageSummonStage = b.sageSummonStage || 0;
    const hpPct = b.hp / b.maxHp;
    if ((b.sageSummonStage === 0 && hpPct <= 0.75) || (b.sageSummonStage === 1 && hpPct <= 0.50) || (b.sageSummonStage === 2 && hpPct <= 0.25)) {
        b.sageSummonStage += 1;
        const pool = ["witch", "reaper", "knight", "destroyer", "soul_linker", "chrono_mage"];
        for (let s = 0; s < 6; s++) {
            spawnEnemyOfType(pool[Math.floor(Math.random() * pool.length)]);
            const lastE = enemies[enemies.length - 1];
            if (lastE) {
                const a = (Math.PI * 2 * s) / 6;
                lastE.x = b.x + Math.cos(a) * 120;
                lastE.y = b.y + Math.sin(a) * 120;
            }
        }
        showToast("🌀 HIỀN TRIẾT TỐI CAO TRIỆU HỒI BINH ĐOÀN TINH TÚ!", "#a855f7");
    }

    // 4. Chuỗi ma pháp liên hoàn: Sét -> Thiên thạch -> Cầu năng lượng
    b.sageComboTimer = (b.sageComboTimer ?? 1.1) - dt;
    if (b.sageComboTimer <= 0 && targetPlayer.alive) {
        b.sageComboTimer = 1.25;
        b.sageStep = ((b.sageStep || 0) + 1) % 3;
        if (b.sageStep === 0) {
            sfx.dragonLightning();
            const strikes = [];
            for (let i = 0; i < 4; i++) {
                const a = Math.random() * Math.PI * 2;
                const r = i === 0 ? 0 : 60 + Math.random() * 140;
                strikes.push({
                    x: targetPlayer.x + Math.cos(a) * r,
                    y: targetPlayer.y + Math.sin(a) * r,
                    radius: 65,
                    warn: 0.55,
                    flash: 0
                });
            }
            dragonEffects.push({ type: "lightning_zone", strikes });
        } else if (b.sageStep === 1) {
            for (let m = 0; m < 4; m++) {
                const a = Math.random() * Math.PI * 2;
                const d = m === 0 ? 0 : 75 + Math.random() * 180;
                enemyMeteors.push({
                    x: targetPlayer.x + Math.cos(a) * d,
                    y: targetPlayer.y + Math.sin(a) * d,
                    radius: 78,
                    timer: 0.7 + m * 0.1,
                    maxTimer: 0.7 + m * 0.1,
                    damage: 35
                });
            }
        } else {
            const aim = Math.atan2(targetPlayer.y - b.y, targetPlayer.x - b.x);
            for (let k = -2; k <= 2; k++) {
                const a = aim + k * 0.22;
                enemyBullets.push({
                    x: b.x, y: b.y,
                    vx: Math.cos(a) * 410, vy: Math.sin(a) * 410,
                    radius: 8, damage: 28, life: 3.2, color: "#facc15"
                });
            }
        }
    }
    // 5. Ấn Nguyền Hư Không (Hồi chiêu 4s — triệu hồi 5 vòng pháp thuật khổng lồ tại vị trí mục tiêu)
    b.sageEraseCd = (b.sageEraseCd ?? 4.0) - dt;
    if (b.sageEraseCd <= 0 && targetPlayer.alive) {
        b.sageEraseCd = 4.0;
        sfx.sansLaser();
        const bigRadius = 112;
        sageOrbs.push({
            x: targetPlayer.x,
            y: targetPlayer.y,
            radius: bigRadius,
            timer: 0,
            duration: 1.5,
            hitDone: false,
            burstDone: false
        });
        for (let k = 0; k < 4; k++) {
            const ang = (Math.PI * 2 * k) / 4 + Math.PI * 0.25;
            sageOrbs.push({
                x: targetPlayer.x + Math.cos(ang) * 165,
                y: targetPlayer.y + Math.sin(ang) * 165,
                radius: bigRadius,
                timer: 0,
                duration: 1.5,
                hitDone: false,
                burstDone: false
            });
        }
    }

}

function updateSupremeSageEntities(dt) {
    for (let i = sageOrbs.length - 1; i >= 0; i--) {
        const orb = sageOrbs[i];
        orb.timer += dt;
        const progress = orb.timer / orb.duration;
        // Cột sáng bùng nổ từ khung 46 -> 80 trong sprite (khoảng 43% -> 75% thời gian hoạt ảnh)
        if (!orb.burstDone && progress >= 0.43) {
            orb.burstDone = true;
            sfx.dragonLightning();
            screenShakeTimer = Math.max(screenShakeTimer, 0.18);
            screenShakeIntensity = Math.max(screenShakeIntensity, 5);
        }
        if (!orb.hitDone && progress >= 0.43 && progress <= 0.75) {
            if (player.alive && Math.hypot(player.x - orb.x, player.y - orb.y) <= orb.radius + player.radius) {
                orb.hitDone = true;
                if (dashState.active <= 0) {
                    eraseRandomPlayerSkillBySage();
                }
            }
        }
        if (orb.timer >= orb.duration) {
            sageOrbs.splice(i, 1);
        }
    }
}



let spawnTimer = 0;
// Nhịp wave: 22s quái đông (x1.2) -> 6s quái thưa (x0.33), trung bình ~x1.0
const WAVE_SURGE_TIME = 22;
const WAVE_CALM_TIME = 6;
let waveClock = 0;
let wavePrevSurge = true;
let weaknessSpawnTimer = 0;
function updateSpawning(dt) {
    if (sansBoss) return;
    if (bosses.some((b) => b.tier === 6)) return;
    if (bossSpawned.boss_20000 && !victoryAchieved && enemies.length > 0) return;
    if (isOnline && !isRoomHost) return;


    // Kẻ tìm điểm yếu: tối đa 1 con trên bản đồ, 10s sau khi chết mới có con mới
    if (score >= 4200) {
        const hasWeakness = enemies.some((e) => !e.dead && e.type === "weakness_seeker");
        if (!hasWeakness) {
            weaknessSpawnTimer -= dt;
            if (weaknessSpawnTimer <= 0) {
                spawnEnemyOfType("weakness_seeker");
                weaknessSpawnTimer = 10.0;
            }
        }
    }


    // Rương tự xuất hiện độc lập mỗi 10 giây (Kẻ đào mỏ x2 tỉ lệ)
    combatState.autoChestTimer += dt;
    if (combatState.autoChestTimer >= 10.0) {
        combatState.autoChestTimer = 0;
        const ang = Math.random() * Math.PI * 2;
        const dist = 160 + Math.random() * 240;
        const cx = player.x + Math.cos(ang) * dist;
        const cy = player.y + Math.sin(ang) * dist;
        const chestMult = getActiveCharacterId() === "miner" ? 2 : 1;

        if (Math.random() < 0.05 * chestMult) {
            spawnChest(cx, cy, 2);
        } else if (Math.random() < 0.20 * chestMult) {
            spawnChest(cx, cy, 1);
        }
    }
    const mult = getDifficultyMultiplier();
    const flagFactor = Math.max(0.3, 1 - countEffectiveEquip("common_whiteflag") * 0.10);
    const negotiatorFactor = getActiveCharacterId() === "negotiator" ? 0.70 : getActiveCharacterId() === "baby" ? 0.75 : 1.0;
    const easyFactor = (hasEffectiveEquip("uncommon_easy") ? 0.75 : 1.0) * flagFactor * negotiatorFactor;


    const endlessSteps = score > 20000 ? Math.floor((score - 20000) / 1000) : 0;
    const endlessSpawnMult = Math.pow(1.5, endlessSteps);
    const pactSpawnMult = getEffectiveSkillLevel("devil_pact") > 0 ? 2 : 1;
    const baseRate = Math.max(0.14, (1.15 - elapsedTime * 0.004) * 0.5);
    const spawnInterval = Math.max(0.02, baseRate / (mult * easyFactor * pactSpawnMult * endlessSpawnMult));



    waveClock += dt;
    const wavePos = waveClock % (WAVE_SURGE_TIME + WAVE_CALM_TIME);
    const inSurge = wavePos < WAVE_SURGE_TIME;
    if (inSurge && !wavePrevSurge && waveClock > 1) {
        showToast("Đợt quái mới!", "#f97316");
    }
    wavePrevSurge = inSurge;
    const waveRate = inSurge ? 1.2 : 0.33;

    spawnTimer += dt;
    if (spawnTimer < spawnInterval / waveRate) return;
    spawnTimer = 0;

    // Tỷ lệ quái tự do: giảm dần & ngừng sinh quái đầu game ở mốc cao để nhường chỗ cho quái cuối game
    const highTierFactor = Math.min(0.65, score / 4000);
    const weights = [];
    if (score <= 15000) {
        const normalWeight = Math.max(15, 100 - highTierFactor * 100);
        weights.push({ type: "normal", w: normalWeight });
    }

    const addPool = (type, minScore, maxW, maxScore = Infinity) => {
        if (score >= minScore && score <= maxScore) {
            const w = maxW * (0.5 + highTierFactor);
            weights.push({ type: type, w: w });
        }
    };

    addPool("gunner", 20, 26, 16000);
    addPool("reaper", 60, 22, 18000);
    addPool("tanker", 150, 18, 18000);
    addPool("doctor", 300, 18, 20000);
    addPool("slime", 400, 22, 20000);
    addPool("witch", 550, 18, 22000);
    addPool("cowboy", 750, 20, 22000);
    addPool("bishop", 1000, 16, 23000);
    addPool("knight", 1200, 18, 24000);
    addPool("ghost", 1400, 18, 24000);
    addPool("coin_thief", 1500, 16);
    addPool("chaos_jester", 1500, 16);
    addPool("summoner", 1700, 16);
    addPool("destroyer", 2000, 15);
    addPool("enchanter", 2300, 15);
    addPool("atk_tower", 2500, 14);
    addPool("tank", 2700, 14);
    addPool("def_tower", 3100, 10);
    addPool("wolf", 3500, 18);
    addPool("absorb_tower", 3800, 12);
    addPool("suicide_bomber", 6000, 18);
    addPool("frost_wisp", 7000, 18);
    addPool("mother_slime", 8000, 24);
    addPool("web_weaver", 9000, 18);
    addPool("soul_linker", 21000, 24);
    addPool("mirror_enemy", 22000, 24);
    addPool("fallen_angel", 25000, 28);
    addPool("chrono_mage", 25000, 28);


    let totalW = 0;


    for (let i = 0; i < weights.length; i++) {
        totalW += weights[i].w;
    }

    let r = Math.random() * totalW;
    let chosenType = "normal";
    for (let i = 0; i < weights.length; i++) {
        r -= weights[i].w;
        if (r <= 0) {
            chosenType = weights[i].type;
            break;
        }
    }

    spawnEnemyOfType(chosenType);
}

/* =======================
   VẼ ĐỒ HỌA CANVAS (PHẦN 1: NỀN, ĐẤU TRƯỜNG SANS, NHÂN VẬT & HIỆU ỨNG)
======================= */
function drawGunBarrel(angle, length = 21, width = 6, color = "#94a3b8") {
    ctx.save();
    ctx.rotate(angle);
    // Bóng nòng súng
    ctx.fillStyle = "rgba(15, 23, 42, 0.45)";
    ctx.beginPath();
    ctx.roundRect(7, -width * 0.5 + 2, length, width, 2);
    ctx.fill();

    // Thân nòng súng hình học vát đầu
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(7, -width * 0.5, length, width, 2);
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = "#0f172a";
    ctx.stroke();

    // Miệng nòng tối giản
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(7 + length - 4, -width * 0.5 + 1, 3, width - 2);
    ctx.restore();
}


// ===== Nhân vật pixel (thời xưa): thân người dựng từ nhiều ô vuông nhỏ =====
const heroSpriteCache = new Map();
const heroMoveTrack = new Map();

function heroShade(hex, f) {
    if (typeof hex !== "string" || !/^#[0-9a-f]{6}$/i.test(hex)) return hex;
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const t = f < 0 ? 0 : 255;
    const p = Math.abs(f);
    r = Math.round((t - r) * p + r);
    g = Math.round((t - g) * p + g);
    b = Math.round((t - b) * p + b);
    return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
}

function buildHeroSprite(id, accent, frame) {
    const W = 16, H = 20;
    const cv = document.createElement("canvas");
    cv.width = W + 2;
    cv.height = H + 2;
    const c = cv.getContext("2d");
    const P = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x + 1, y + 1, w, h); };

    let skin = "#f2c6a0", hair = "#4a2f1a", shirt = accent, pants = "#1e293b", boots = "#0b1020";
    switch (id) {
        case "miner": shirt = "#a16207"; pants = "#44403c"; break;
        case "baby": skin = "#ffd9c7"; hair = "#ffd9c7"; pants = "#ffffff"; boots = "#fda4af"; break;
        case "engineer": shirt = "#9ca3af"; pants = heroShade(accent, -0.1); hair = "#78350f"; break;
        case "bigbag": hair = "#78350f"; break;
        case "genius": hair = "#e879f9"; shirt = "#f8fafc"; break;
        case "negotiator": hair = "#111827"; shirt = heroShade(accent, -0.5); pants = "#0f172a"; break;
        case "ninja": shirt = "#312e81"; pants = "#1e1b4b"; hair = "#111827"; skin = "#d9a477"; break;
        case "madman": hair = "#1c1917"; skin = "#e8b896"; break;
        case "hakari": hair = "#0f0f12"; skin = "#d9a477"; pants = "#1c1917"; break;
        case "gojo": hair = "#f8fafc"; shirt = "#1e1b4b"; pants = "#0f172a"; skin = "#fde8d7"; break;
        case "luongnghi": hair = "#1f2937"; shirt = "#0f766e"; pants = "#134e4a"; break;
    }
    const dark = heroShade(shirt, -0.35);
    const light = heroShade(shirt, 0.3);
    const dk = "#0f172a";

    // Chân (2 khung bước đi)
    const lL = frame === 1 ? 1 : 0;
    const lR = frame === 2 ? 1 : 0;
    P(5, 15, 2, 3 - lL, pants);
    P(5, 18 - lL, 3, 1, boots);
    P(9, 15, 2, 3 - lR, pants);
    P(9, 18 - lR, 3, 1, boots);
    // Thân + tay
    P(4, 9, 8, 6, shirt);
    P(4, 13, 8, 2, dark);
    P(4, 9, 8, 1, light);
    P(3, 10, 1, 3, shirt);
    P(3, 13, 1, 1, skin);
    P(12, 10, 1, 3, shirt);
    P(12, 13, 1, 1, skin);
    // Đầu
    P(4, 2, 8, 7, skin);
    P(4, 8, 8, 1, heroShade(skin, -0.14));
    P(4, 2, 8, 2, hair);
    P(4, 4, 1, 2, hair);
    // Mắt nhìn sang phải
    P(8, 5, 1, 2, dk);
    P(10, 5, 1, 2, dk);
    P(8, 5, 1, 1, "#ffffff");
    P(10, 5, 1, 1, "#ffffff");

    switch (id) {
        case "normal":
            P(7, 10, 2, 2, light);
            break;
        case "miner":
            P(5, 9, 1, 5, "#facc15"); P(10, 9, 1, 5, "#facc15");
            P(3, 1, 10, 3, "#facc15"); P(2, 3, 12, 1, "#ca8a04");
            P(10, 0, 2, 2, "#fef9c3"); P(12, 2, 1, 1, "#fff7ae");
            break;
        case "baby":
            P(3, 1, 10, 3, accent); P(4, 0, 8, 1, accent); P(4, 8, 1, 2, heroShade(accent, -0.2));
            P(11, 8, 2, 2, "#60a5fa"); P(7, 7, 1, 1, "#fda4af");
            P(4, 14, 8, 1, "#ffffff");
            break;
        case "engineer":
            P(5, 9, 1, 5, pants); P(10, 9, 1, 5, pants);
            P(3, 1, 10, 3, "#ff9f1c"); P(2, 3, 12, 1, "#b45309");
            P(4, 5, 8, 2, dk); P(8, 5, 1, 2, "#22d3ee"); P(10, 5, 1, 2, "#22d3ee");
            P(12, 12, 1, 3, "#cbd5e1"); P(12, 11, 2, 1, "#94a3b8");
            break;
        case "bigbag":
            P(0, 8, 4, 8, "#c2410c"); P(0, 8, 4, 1, "#fdba74"); P(1, 11, 2, 2, "#fdba74");
            P(3, 9, 1, 6, "#7c2d12"); P(4, 9, 1, 4, "#7c2d12");
            break;
        case "genius":
            P(4, 1, 2, 2, hair); P(6, 0, 2, 3, hair); P(8, 0, 2, 3, hair); P(10, 1, 2, 2, hair); P(3, 3, 1, 2, hair);
            P(7, 4, 2, 3, "#bae6fd"); P(10, 4, 2, 3, "#bae6fd"); P(9, 5, 1, 1, "#e2e8f0");
            P(8, 5, 1, 2, dk); P(11, 5, 1, 2, dk);
            P(7, 10, 2, 4, accent); P(4, 9, 1, 6, "#e2e8f0");
            break;
        case "negotiator":
            P(6, 9, 4, 1, "#f8fafc"); P(7, 9, 2, 5, "#ef4444"); P(6, 10, 1, 1, "#f8fafc"); P(9, 10, 1, 1, "#f8fafc");
            P(4, 2, 8, 1, hair);
            break;
        case "ninja": {
            P(3, 1, 10, 3, "#312e81"); P(4, 4, 8, 5, "#312e81");
            P(5, 4, 7, 2, skin); P(8, 5, 1, 1, "#ffffff"); P(10, 5, 1, 1, "#ffffff");
            P(3, 3, 10, 1, "#ef4444");
            if (frame === 1) { P(0, 2, 3, 1, "#ef4444"); P(1, 4, 2, 1, "#dc2626"); }
            else if (frame === 2) { P(0, 4, 3, 1, "#ef4444"); P(1, 2, 2, 1, "#dc2626"); }
            else { P(0, 3, 3, 1, "#ef4444"); P(1, 4, 2, 1, "#dc2626"); }
            break;
        }
        case "madman":
            P(3, 1, 2, 3, hair); P(5, 0, 2, 3, hair); P(8, 0, 2, 3, hair); P(10, 1, 2, 3, hair);
            P(7, 4, 2, 3, "#ffffff"); P(10, 4, 2, 3, "#ffffff");
            P(8, 5, 1, 1, "#dc2626"); P(11, 5, 1, 1, "#dc2626");
            P(8, 8, 3, 1, "#ffffff"); P(5, 5, 1, 3, "#be123c");
            P(4, 11, 1, 1, "#7f1d1d"); P(9, 12, 2, 1, "#7f1d1d");
            break;
        case "hakari":
            P(4, 1, 8, 1, "#facc15"); P(4, 0, 1, 1, "#facc15"); P(6, 0, 1, 1, "#facc15"); P(8, 0, 1, 1, "#facc15"); P(10, 0, 1, 1, "#facc15");
            P(7, 1, 1, 1, "#ef4444"); P(9, 1, 1, 1, "#34d399");
            P(8, 4, 2, 1, hair); P(10, 4, 2, 1, hair);
            P(8, 7, 4, 1, "#facc15");
            P(4, 9, 1, 6, "#facc15"); P(11, 9, 1, 6, "#facc15");
            break;
        case "gojo":
            P(4, 1, 2, 1, hair); P(6, 0, 2, 2, hair); P(8, 0, 2, 2, hair); P(10, 1, 2, 1, hair); P(3, 3, 1, 2, hair);
            P(4, 5, 8, 2, "#09090b");
            P(4, 9, 8, 1, accent);
            break;
        case "luongnghi":
            // nón lá rộng, mặt nạ nửa trắng nửa đen, áo choàng tím dài, quạt giấy
            P(7, 0, 2, 1, "#fde68a"); P(5, 1, 6, 1, "#fcd34d"); P(3, 2, 10, 1, "#fde68a"); P(0, 3, 16, 1, "#d97706");
            P(4, 6, 4, 3, "#f8fafc"); P(8, 6, 4, 3, "#111827"); P(5, 7, 1, 1, "#111827"); P(10, 7, 1, 1, "#f8fafc");
            P(2, 10, 2, 9, "#6d28d9"); P(12, 10, 2, 9, "#6d28d9");
            P(4, 12, 4, 1, "#f8fafc"); P(8, 12, 4, 1, "#111827");
            P(13, 8, 3, 1, "#fde68a"); P(13, 9, 3, 2, "#f8fafc"); P(14, 11, 1, 2, "#92400e");
            break;
    }
    if (id === "hakari") {
        // con bạc: mũ chóp đỏ, nơ vàng, ghi lê, đồng xu trên tay
        P(5, 0, 6, 3, "#b91c1c"); P(5, 2, 6, 1, "#fde047"); P(3, 3, 10, 1, "#7f1d1d");
        P(4, 10, 2, 5, "#14532d"); P(10, 10, 2, 5, "#14532d");
        P(6, 10, 4, 1, "#fde047"); P(7, 11, 2, 3, "#f8fafc");
        P(13, 10, 3, 3, "#f59e0b"); P(14, 11, 1, 1, "#fef08a");
    }

    // Viền ngoài 1 ô vuông cho nhân vật nổi bật trên nền
    const outlineCol = id === "hakari" ? [52, 211, 153] : [11, 16, 32];
    const w = cv.width, h = cv.height;
    const src = c.getImageData(0, 0, w, h);
    const out = c.createImageData(w, h);
    out.data.set(src.data);
    const A = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? 0 : src.data[(y * w + x) * 4 + 3];
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            if (A(x, y) === 0 && (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1))) {
                const o = (y * w + x) * 4;
                out.data[o] = outlineCol[0]; out.data[o + 1] = outlineCol[1]; out.data[o + 2] = outlineCol[2]; out.data[o + 3] = 255;
            }
        }
    }
    c.putImageData(out, 0, 0);
    return cv;
}

function getHeroSprite(id, accent, frame) {
    const key = `${id}|${accent}|${frame}`;
    let spr = heroSpriteCache.get(key);
    if (!spr) {
        if (heroSpriteCache.size > 160) heroSpriteCache.clear();
        spr = buildHeroSprite(id, accent, frame);
        heroSpriteCache.set(key, spr);
    }
    return spr;
}

function getHeroWalkFrame(pObj, isSelf) {
    const key = isSelf ? "self" : (pObj.id || pObj.socketId || null);
    if (key === null) return 0;
    let tr = heroMoveTrack.get(key);
    if (!tr) { tr = { x: pObj.x, y: pObj.y, until: 0 }; heroMoveTrack.set(key, tr); }
    if (Math.hypot(pObj.x - tr.x, pObj.y - tr.y) > 0.3) tr.until = elapsedTime + 0.14;
    tr.x = pObj.x;
    tr.y = pObj.y;
    return elapsedTime < tr.until ? (Math.floor(elapsedTime * 9) % 2) + 1 : 0;
}

function drawPlayerEntity(pObj, isSelf = true) {
    ctx.save();
    ctx.translate(pObj.x, pObj.y);

    // 1. Vùng Lâu đài băng quanh người chơi
    const showIceCastle = isSelf ? hasEffectiveEquip("rare_icecastle") : Boolean(pObj.iceCastle);
    if (showIceCastle) {
        const camR = Math.hypot(canvas.width * 0.5, canvas.height * 0.5);
        ctx.beginPath();
        ctx.arc(0, 0, camR, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.05)";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 8]);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
        ctx.stroke();
        ctx.setLineDash([]);
    }

    // 2. Xác nhân vật khi ngã xuống ở chế độ Online + vòng hồi sinh 500px (10s)
    if (!pObj.alive) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, 500, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(34, 197, 94, 0.06)";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 8]);
        ctx.strokeStyle = "rgba(34, 197, 94, 0.65)";
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(239, 68, 68, 0.25)";
        ctx.fill();
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 11px Arial";
        ctx.textAlign = "center";
        ctx.fillText("✕ NGÃ XUỐNG", 0, -24);

        const prog = pObj.reviveProgress || 0;
        if (prog > 0) {
            ctx.fillStyle = "rgba(0,0,0,0.7)";
            ctx.fillRect(-28, 22, 56, 7);
            ctx.fillStyle = "#22c55e";
            ctx.fillRect(-28, 22, 56 * Math.min(1, prog / 10), 7);
        }
        ctx.restore();
        return;
    }


    // 3. Bóng đổ tối giản dưới chân
    ctx.fillStyle = "rgba(2, 6, 23, 0.38)";
    ctx.beginPath();
    ctx.ellipse(0, 15, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // 4. Vẽ nòng súng (1 / 2 / 3 / 6 nòng)
    const barrelAngles = isSelf
        ? getBarrelAngles()
        : (() => {
              const cnt = pObj.barrels || 1;
              if (cnt === 1) return [pObj.angle];
              if (cnt === 2) return [pObj.angle - 0.08, pObj.angle + 0.08];
              if (cnt === 3) return [pObj.angle - 0.16, pObj.angle, pObj.angle + 0.16];
              const arr = [];
              for (let k = 0; k < 6; k++) arr.push(pObj.angle + (Math.PI * 2 * k) / 6);
              return arr;
          })();

    const gunColor = isSelf && activeEffects.gatling > 0 ? "#f59e0b" : "#94a3b8";
    barrelAngles.forEach((ang) => drawGunBarrel(ang, 20, 6, gunColor));

    // 5. Vòng định hướng & màu chuẩn theo nhân vật đang chọn
    const drawCharId = isSelf ? getActiveCharacterId() : (pObj.charId || "normal");
    const charMeta = CHARACTERS_DB.find((c) => c.id === drawCharId);
    let accentColor = isSelf
        ? (isOnline ? onlineProfile.color : (charMeta ? charMeta.color : "#38bdf8"))
        : (pObj.color || (charMeta ? charMeta.color : "#22d3ee"));
    if (isSelf && sansBoss) {
        accentColor = sansBoss.soulMode === "blue" ? "#3b82f6" : "#ef4444";
    } else if ((isSelf && activeEffects.juice > 0) || pObj.juiceActive) {
        accentColor = "#f59e0b";
    } else if ((isSelf && (activeEffects.god > 0 || activeEffects.buddhaTimer > 0)) || pObj.godMode) {
        accentColor = "#facc15";
    }

    // 5. Chấm định hướng pixel theo hướng ngắm (màu theo nhân vật)
    {
        const ca = Math.cos(pObj.angle);
        const sa = Math.sin(pObj.angle);
        ctx.fillStyle = accentColor;
        for (let k = 0; k < 3; k++) {
            const d = 25 + k * 4;
            const ps = k === 0 ? 4 : 3;
            ctx.fillRect(Math.round((ca * d) / 2) * 2 - ps / 2, Math.round((sa * d) / 2) * 2 - ps / 2, ps, ps);
        }
    }

    // 6. Thân người dựng từ nhiều ô vuông nhỏ (pixel art), quay mặt theo hướng ngắm + 2 khung bước đi
    {
        const frame = getHeroWalkFrame(pObj, isSelf);
        const spr = getHeroSprite(drawCharId, accentColor, frame);
        const cell = 2;
        const bob = frame === 0 ? (Math.floor(elapsedTime * 2.4) % 2 === 0 ? 0 : -1) * 0 : (frame === 1 ? -2 : 0);
        const faceLeft = Math.cos(pObj.angle) < -0.05;
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (drawCharId === "gojo") {
            ctx.strokeStyle = "rgba(192, 132, 252, 0.85)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, 23, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.translate(0, 18 + bob);
        // Lướt: thân kéo giãn và nghiêng theo hướng lướt, để lại bóng mờ phía sau
        if (isSelf) {
            dashFxStep(spr, faceLeft, pObj);
            if (dashState.active > 0) {
                const ddx = dashState.dirX || 1, ddy = dashState.dirY || 0;
                const horiz = Math.abs(ddx) >= Math.abs(ddy);
                ctx.rotate(0.16 * Math.sign(ddx || 1));
                ctx.scale(horiz ? 1.3 : 0.86, horiz ? 0.84 : 1.22);
            }
        }
        if (faceLeft) ctx.scale(-1, 1);
        if (isSelf) drawHeroHealBack(spr, cell);
        ctx.drawImage(spr, -(spr.width * cell) / 2, -spr.height * cell, spr.width * cell, spr.height * cell);
        if (isSelf) drawHeroHealFront(spr, cell);
        ctx.restore();
        if (isSelf && player.burnFxTimer > 0) {
            ctx.save();
            ctx.translate(0, 10);
            drawBurningOverlay(16, Math.min(1, player.burnFxTimer));
            ctx.restore();
        }
    }

    // Ngọn lửa chú lực xanh bùng nổ mạnh quanh người chơi khi đạt Jackpot (mờ dần 3s cuối)
    if (isSelf && characterCombatState.hakariJackpotTimer > 0) {
        const jpFade = Math.min(1, characterCombatState.hakariJackpotTimer / 3.0);
        ctx.save();
        ctx.globalAlpha = jpFade;
        const auraR = (58 + Math.sin(elapsedTime * 16) * 8) * (0.4 + 0.6 * jpFade);

        const grad = ctx.createRadialGradient(0, 0, 10, 0, 0, auraR);
        grad.addColorStop(0, "rgba(52, 211, 153, 0.75)");
        grad.addColorStop(0.55, "rgba(16, 185, 129, 0.38)");
        grad.addColorStop(1, "rgba(5, 150, 105, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, auraR, 0, Math.PI * 2);
        ctx.fill();

        for (let f = 0; f < 14; f++) {
            const fa = elapsedTime * 6.5 + (Math.PI * 2 * f) / 14;
            const dist = 24 + ((elapsedTime * 70 + f * 17) % 28);
            const fx = Math.cos(fa) * dist;
            const fy = Math.sin(fa) * dist - 4;
            ctx.fillStyle = f % 2 === 0 ? "rgba(110, 231, 183, 0.88)" : "rgba(16, 185, 129, 0.72)";
            ctx.beginPath();
            ctx.arc(fx, fy, 8 + Math.sin(elapsedTime * 20 + f) * 3, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    // 7. Vòng hào quang Bất tử / Phật tổ
    if ((isSelf && (activeEffects.god > 0 || activeEffects.buddhaTimer > 0)) || pObj.godMode) {
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2.5;
        ctx.stroke();
    }

    // 8. Kỹ năng chủ động Khiên
    if (isSelf && activeEffects.shield > 0) {
        if (activeEffects.shieldType === 1) {
            ctx.save();
            ctx.rotate(player.angle);
            ctx.beginPath();
            ctx.arc(0, 0, 26, -0.65, 0.65);
            ctx.lineWidth = 4.5;
            ctx.strokeStyle = "#38bdf8";
            ctx.stroke();
            ctx.restore();
        } else if (activeEffects.shieldType === 2) {
            for (let k = 0; k < 3; k++) {
                const ang = activeEffects.shieldAngle + (Math.PI * 2 * k) / 3;
                const sx = Math.cos(ang) * 34;
                const sy = Math.sin(ang) * 34;
                ctx.beginPath();
                ctx.arc(sx, sy, 7, 0, Math.PI * 2);
                ctx.fillStyle = "#38bdf8";
                ctx.fill();
                ctx.strokeStyle = "#ffffff";
                ctx.lineWidth = 1.2;
                ctx.stroke();
            }
        } else if (activeEffects.shieldType === 3) {
            ctx.beginPath();
            ctx.arc(0, 0, 35, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(56, 189, 248, 0.2)";
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = "#38bdf8";
            ctx.stroke();
        }
    }

    if (!isSelf && pObj.name) {
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 11px Arial";
        ctx.textAlign = "center";
        ctx.fillText(pObj.name, 0, -25);
    }

    ctx.restore();
}



function drawDetailedAllies() {
    // 1. Robot vàng (giống ngoại hình robot xanh cũ nhưng màu vàng kim + mắt + nòng súng)
    for (const bot of goldenRobots) {
        ctx.save();
        ctx.translate(bot.x, bot.y);
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(-10, 10, 7, 5);
        ctx.fillRect(3, 10, 7, 5);

        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fillStyle = "#facc15";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#fef08a";
        ctx.stroke();

        // Kính mắt robot
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(-8, -5, 16, 5);
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(-5, -4, 4, 3);
        ctx.fillRect(1, -4, 4, 3);
        ctx.restore();
    }

    // 2. Robot băng (cố định + vòng hào quang làm chậm 50% bán kính 210px)
    if (freezeBot) {
        const r = freezeBot.level === 3 ? 19 : 15;
        const slowR = freezeBot.slowRadius || 210;
        ctx.save();
        ctx.translate(freezeBot.x, freezeBot.y);

        // Vòng hiệu ứng băng làm chậm
        const iceGrad = ctx.createRadialGradient(0, 0, r, 0, 0, slowR);
        iceGrad.addColorStop(0, "rgba(56, 189, 248, 0.22)");
        iceGrad.addColorStop(0.75, "rgba(56, 189, 248, 0.08)");
        iceGrad.addColorStop(1, "rgba(186, 230, 253, 0.25)");
        ctx.beginPath();
        ctx.arc(0, 0, slowR, 0, Math.PI * 2);
        ctx.fillStyle = iceGrad;
        ctx.fill();

        ctx.save();
        ctx.rotate(elapsedTime * 0.6);
        ctx.setLineDash([12, 8]);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(125, 211, 252, 0.75)";
        ctx.stroke();
        ctx.restore();

        // Sóng băng lan tỏa nhẹ
        const pulseIce = r + ((elapsedTime * 75) % (slowR - r));
        ctx.beginPath();
        ctx.arc(0, 0, pulseIce, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(186, 230, 253, ${0.45 * (1 - pulseIce / slowR)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Thân Robot băng
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = "#0284c7";
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#bae6fd";
        ctx.stroke();

        ctx.fillStyle = "#e0f2fe";
        ctx.fillRect(-r * 0.55, -4, r * 1.1, 5);
        ctx.restore();
    }

    // 3. Mini Drone (đi theo nhân vật, có cánh quạt xoay)
    if (drone) {
        ctx.save();
        ctx.translate(drone.x, drone.y);
        ctx.rotate(elapsedTime * 12);
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.lineTo(14, 0);
        ctx.moveTo(0, -14);
        ctx.lineTo(0, 14);
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(drone.x, drone.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = "#22d3ee";
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }

    for (const ed of extraDrones) {
        ctx.save();
        ctx.translate(ed.x, ed.y);
        ctx.rotate(elapsedTime * 12);
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(12, 0);
        ctx.moveTo(0, -12);
        ctx.lineTo(0, 12);
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(ed.x, ed.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = "#38bdf8";
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }

    // 4. Robot Máu (20 HP + vòng hiệu ứng hồi máu bán kính 320px)

    for (const rb of bloodRobots) {
        const healR = 320;
        ctx.save();
        ctx.translate(rb.x, rb.y);

        // Vòng hiệu ứng hồi máu xanh lá
        const healGrad = ctx.createRadialGradient(0, 0, 15, 0, 0, healR);
        healGrad.addColorStop(0, "rgba(34, 197, 94, 0.2)");
        healGrad.addColorStop(0.75, "rgba(34, 197, 94, 0.06)");
        healGrad.addColorStop(1, "rgba(134, 239, 172, 0.22)");
        ctx.beginPath();
        ctx.arc(0, 0, healR, 0, Math.PI * 2);
        ctx.fillStyle = healGrad;
        ctx.fill();

        ctx.save();
        ctx.rotate(-elapsedTime * 0.5);
        ctx.setLineDash([10, 8]);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(74, 222, 128, 0.7)";
        ctx.stroke();
        ctx.restore();

        // Nhịp sóng hồi phục theo chu kỳ 3s
        const healWave = 15 + ((rb.healTimer || 0) / 3.0) * (healR - 15);
        ctx.beginPath();
        ctx.arc(0, 0, healWave, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(134, 239, 172, ${0.55 * (1 - healWave / healR)})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Thân Robot máu
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fillStyle = "#16a34a";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#bbf7d0";
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-2.5, -7, 5, 14);
        ctx.fillRect(-7, -2.5, 14, 5);
        ctx.restore();
    }

}

function drawPolygon(sides, radius, rotation = 0) {
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
        const a = rotation + (Math.PI * 2 * i) / sides;
        const px = Math.cos(a) * radius;
        const py = Math.sin(a) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
}


// ===== Quái pixel: vẽ quái thu nhỏ rồi phóng to bằng các ô vuông (kiểu game thời xưa) + viền tối =====
let enemyHudSkip = false;
const ENEMY_PIXEL_MAX = 96;
const enemyPixelCv = document.createElement("canvas");
const enemyPixelSilCv = document.createElement("canvas");
enemyPixelCv.width = enemyPixelCv.height = ENEMY_PIXEL_MAX;
enemyPixelSilCv.width = enemyPixelSilCv.height = ENEMY_PIXEL_MAX;
const enemyPixelCtx = enemyPixelCv.getContext("2d");
const enemyPixelSilCtx = enemyPixelSilCv.getContext("2d");


// ===== Hiệu ứng từ sprite sheet PNG: thiên thạch, cổng dịch chuyển, vòng bất tử, laser đầy nạp =====
const FX_METEOR_IMPACT = 19;   // khung thiên thạch chạm đất
const FX_METEOR_END = 140;     // khung cuối (khói tan hết)
function fxFrameRect(s, f) {
    const cw = s.img.width / s.cols, ch = s.img.height / s.rows;
    return [(f % s.cols) * cw, Math.floor(f / s.cols) * ch, cw, ch];
}
// Vẽ 1 khung thiên thạch: điểm chạm đất trong ảnh (150,193) đặt đúng tại (x,y)
function drawMeteorSheet(x, y, radius, frame) {
    const s = window._fxSheets && window._fxSheets.meteor;
    if (!s || !s.ready) return false;
    const k = Math.min(2.6, Math.max(0.5, radius * 2 / 170));
    const r = fxFrameRect(s, frame);
    ctx.drawImage(s.img, r[0], r[1], r[2], r[3], x - 150 * k, y - 193 * k, r[2] * k, r[3] * k);
    return true;
}
function meteorBlastTime(base) {
    if (FX7.meteor && FX7.meteor.ready) return 1.9;
    const s = window._fxSheets && window._fxSheets.meteor;
    return s && s.ready ? 1.9 : base;
}

// ===== Sprite quái pixel 16x16 (mỗi quái một hình riêng, có đổ bóng & đặc điểm nhận diện) =====
// 16x16, '.' = trong suốt. Viền tối được game tự thêm.
const ENEMY_SPRITE_DEFS = {
normal:{anim:'hop',p:{h:'#14532d',g:'#44ef69',G:'#22a84a',w:'#f8fafc',e:'#09090b',m:'#3b0a0a',t:'#fef9c3',r:'#64748b',R:'#475569',D:'#334155',b:'#b91c1c'},r:[
"................",
".....hh.hhh.....",
"....hggggggh....",
"....gggggggg....",
"....gwwggwwg....",
"....gwegggew....",
"....gggGGggg....",
"....gmmmmmmg....",
".....mtmtmtm....",
"..gg.rrrrrr.gg..",
"..gg.rRbrrR.gg..",
"..g..rrrrbr..g..",
"......rRRRr.....",
".....DD..DD.....",
".....DD..DD.....",
"....DDD..DDD...."]},
gunner:{anim:'hop',p:{h:'#1e293b',H:'#0f172a',s:'#fcd5b0',S:'#e8b48a',v:'#38bdf8',V:'#0ea5e9',e:'#09090b',c:'#0e7490',C:'#155e75',d:'#1e293b',m:'#94a3b8',M:'#475569',y:'#fde047'},r:[
"................",
"....hhhhhhhh....",
"...hHhhhhhhHh...",
"...hvvvvvvvvh...",
"....sevsssevs...",
"....sssSSsss....",
".....sssssss....",
"...cccccccc.....",
"..ccCccccCcmmmmm",
"..sccCccCccMMMMy",
"..s.ccccccc.mm..",
"....cCccccC.....",
".....cccccc.....",
".....dd..dd.....",
".....dd..dd.....",
"....ddd..ddd...."]},
reaper:{anim:'float',p:{h:'#27272a',H:'#18181b',a:'#3f3f46',y:'#fef08a',Y:'#facc15',m:'#e2e8f0',M:'#94a3b8',w:'#78350f',b:'#f1f5f9'},r:[
"..........mmmm..",
".....hhhh.mMMMm.",
"....hHHHHhwm....",
"...hHHHHHHhw....",
"...hHyyHHyyhw...",
"...hHYyHHYyhw...",
"...hHHHHHHhhw...",
"....hHbbbbHhw...",
"...hhHHHHHHhw...",
"..hhhhaHHahhhw..",
"..hhhhhaahhhhw..",
"..hHhhhhhhhhHh..",
".hHhhhhhhhhhhHh.",
".hhHhhhhhhhhHhh.",
"hhHhhhHhhHhhhHhh",
"h.hh.hhh.hhh.hh."]},
tanker:{anim:'hop',p:{h:'#64748b',H:'#94a3b8',D:'#334155',s:'#fcd5b0',e:'#09090b',o:'#f97316',O:'#c2410c',m:'#cbd5e1',k:'#475569'},r:[
"................",
".....hhhhhh.....",
"....hHHHHHHh....",
"...hhHHHHHHhh...",
"...hDDDDDDDDh...",
"...hDsesssesDh..",
"...hhssssssshh..",
"....hhhhhhhhh...",
".mmhhhHHHHhhhmm.",
"mmHhhhhooohhhHmm",
"mHHhhhhoOohhhHHm",
"mmHhhhhhooohhHmm",
".mm.hhhhhhhh.mm.",
"....kkk..kkk....",
"...hhhh..hhhh...",
"..DDDDD..DDDDD.."]},
witch:{anim:'float',p:{h:'#7c3aed',H:'#5b21b6',B:'#3b0764',y:'#facc15',s:'#fbcfe8',S:'#f9a8d4',e:'#09090b',c:'#ec4899',C:'#be185d',z:'#fef08a',w:'#92400e',a:'#38bdf8'},r:[
"......hh........",
".....hHhh.......",
"....hHhhh.......",
"....hhhyhh......",
"...hHHHHHHh.....",
"..BhhhhhhhhB....",
"..BBBBBBBBBB....",
"....sesssesS....",
".....sssSsS.....",
"....cccccccc.zw.",
"...ccCccccCcczw.",
"...ccccccccccw..",
"..ccCcccccccCcw.",
"..ccccccccccccw.",
".cCccccCccccCccw",
".BBBBBBBBBBBBBBB"]},
cowboy:{anim:'hop',p:{h:'#92400e',H:'#78350f',Y:'#fbbf24',s:'#fcd5b0',S:'#e8b48a',e:'#09090b',c:'#b9731e',C:'#92400e',d:'#44403c',b:'#7c2d12',g:'#94a3b8',G:'#475569',r:'#dc2626'},r:[
"................",
".....hhhhh......",
"....hhHHHhh.....",
"....hhYYYhh.....",
"hhhhhhhhhhhhhhh.",
".HHHHHHHHHHHHH..",
"....sesssesS....",
"....sssSSsss....",
"....SSSSSSSS....",
"...rrrrrrrr.....",
"..cccCccCccc....",
".gGccCccCccGg...",
".gG.ccccccc.gG..",
"....dd....dd....",
"....dd....dd....",
"...bbb....bbb..."]},
knight:{anim:'hop',p:{r:'#ef4444',R:'#b91c1c',h:'#cbd5e1',H:'#f8fafc',D:'#64748b',k:'#1e293b',e:'#fde047',c:'#94a3b8',C:'#64748b',s:'#e2e8f0',b:'#475569',y:'#facc15'},r:[
".......rr.......",
"......rRr.......",
".....hhhhhh.....",
"....hHHHHHHh....",
"....hHhhhhhh....",
"....hkkkkkkh....",
"....hkeekeeh....",
"....hhhhhhhh....",
".s..cCHHHHCc....",
".ss.cccyycc.c...",
".ss.cCcyycCc....",
".sD.cccccccc....",
"..D.cCccccCc....",
"....bbb..bbb....",
"....hhh..hhh....",
"...DDDD..DDDD..."]},
destroyer:{anim:'wobble',p:{a:'#dc2626',A:'#991b1b',e:'#fde047',E:'#f59e0b',k:'#1c1917',g:'#78716c',G:'#44403c',w:'#fecaca'},r:[
".g....gg....g...",
"..g..gAAg..g....",
"..gg.AaaA.gg....",
"...gAaaaaAg.....",
"..gAaaaaaaAg....",
".ggAaeEaaEeAgg..",
"gGAaaeEaaEeaAGg.",
".ggAaaaaaaaAgg..",
"..gAaakkkkaAg...",
"...AAwkwkwAA....",
"..gAaakkkkaAg...",
".ggAaaaaaaaAgg..",
"gG.gAaaaaaAg.Gg.",
"g...gAAAAAAg...g",
"......GGGG......",
".....GG..GG....."]},
summoner:{anim:'float',p:{g:'#e9d5ff',G:'#c084fc',h:'#8b5cf6',H:'#6d28d9',s:'#fcd5b0',e:'#09090b',c:'#7c3aed',C:'#4c1d95',y:'#fde047',o:'#a78bfa',w:'#78350f'},r:[
".....gGGg.......",
"......yy.....o..",
".....hhhh...oOo.",
"....hHHHHh...o..",
"...hhhhhhhh.w...",
"...hhssssshhw...",
"....sessesw.w...",
".....ssssS..w...",
"....cccccccsw...",
"...ccCccccCcs...",
"..cccCccccCcc...",
"..ccccyyyccc....",
".cCcccyyycccCc..",
".ccCcccccccCcc..",
"cCcccCccccCcccC.",
"CCCCCCCCCCCCCCCC"]},
slime:{anim:'squash',p:{a:'#4f4ade',A:'#3730a3',w:'#c7d2fe',e:'#09090b',E:'#f8fafc',m:'#1e1b4b',b:'#818cf8'},r:[
"................",
"................",
"................",
"................",
".......bb.......",
".....aaaaaa.....",
"....awwaaaaa....",
"...aawaaaaaaa...",
"..aaaEEaaEEaaa..",
"..aaaEeaaEeaaa..",
".aaaaaaaaaaaaaa.",
".aabaaammaaaabaa",
".aaaaaammmaaaaaA",
".AaaaaaaaaaaaaAA",
"AAAAaaaaaaaaAAAA",
".AAAAAAAAAAAAAA."]},
ghost:{anim:'float',p:{w:'#f1f5f9',W:'#cbd5e1',s:'#94a3b8',e:'#1e293b',o:'#334155',b:'#fda4af'},r:[
"................",
".....wwwwww.....",
"....wwwwwwww....",
"...wwwwwwwwww...",
"...wwWwwwwWww...",
"...wweewweeww...",
"...wweewweeww...",
"..wwwwwwwwwwww..",
"..wbwwooooowbw..",
"..wwwwoooowwww..",
"..WwwwwooowwwW..",
"..WwwwwwwwwwwW..",
".sWwwwwwwwwwwWs.",
".sWWwwWWwwWWwWs.",
"..sWWwswWwsWWs..",
"...sss.ss.sss..."]},
bishop:{anim:'float',p:{y:'#facc15',Y:'#ca8a04',h:'#fef08a',s:'#fcd5b0',e:'#09090b',c:'#fefce8',C:'#e7e5a1',r:'#dc2626',w:'#fff'},r:[
"......yy........",
".....yyyy.......",
"......yy........",
".....hyyh.......",
"....hhyyhh......",
"...hhhyyhhh.....",
"....ssssss......",
"....sessess.....",
".....ssSss......",
"...cccrrcccc....",
"..ccCcrrcCccc...",
"..ccccrrccccc...",
".yccCccccccCccy.",
".yccccccccccccy.",
"..CccccCcccccC..",
"..yyyyyyyyyyyy.."]},
doctor:{anim:'hop',p:{w:'#f8fafc',W:'#cbd5e1',s:'#fcd5b0',e:'#09090b',m:'#7dd3fc',r:'#ef4444',g:'#10b981',G:'#047857',h:'#78350f',k:'#1e293b'},r:[
"................",
"....hhhhhhhh....",
"...hhhhhhhhhh...",
"....rrrrrrrr....",
"....wwwrrwww....",
"....wwwrrwww....",
"....sesssesS....",
"....ssssssss....",
".....sssSss.....",
"...wwwwwwwwww...",
"..wWwwwrrwwwWw..",
"..wWwwrrrrwwWw..",
"..sWwwwrrwwwWs..",
"...wwwgggwwww...",
"....kk....kk....",
"...kkk....kkk..."]},
tank:{anim:'still',p:{a:'#4d7c0f',A:'#65a30d',b:'#365314',B:'#1a2e05',m:'#a3e635',k:'#27272a',K:'#52525b',y:'#fde047',w:'#d9f99d',r:'#dc2626'},r:[
"................",
"................",
".......bbbb.....",
"......bAAAbmmmmm",
"......bAyAbmwwwm",
".....bbAAAbbmmmm",
"....bAAAAAAAb...",
"..bbbbbbbbbbbbb.",
".baaaaAaaaaAaaab",
".baarraaaaaaarab",
"bbbbbbbbbbbbbbbb",
"KkKkKkKkKkKkKkKk",
"kKKkKKkKKkKKkKKk",
"KkKkKkKkKkKkKkKk",
".kKkKkKkKkKkKkk.",
"................"]},
wolf:{anim:'run',p:{a:'#a16207',A:'#713f12',L:'#d6a65a',e:'#fde047',k:'#1c1917',w:'#ffffff',r:'#be123c',n:'#292524'},r:[
"................",
"................",
"..A..........A..",
"..AA........AA..",
".AaA.aaaaaa.AaA.",
".AaaaaaaaaaaaaA.",
"..aaaaaaaaaaaa..",
"..aaekaaaaekaa..",
"..aaeeaaaaeeaa..",
"..aaaaLLLLaaaa..",
"...aaLLnnLLaa...",
"...aLLnnnnLLa...",
"....LwrrrrwL....",
"....Lw.rr.wL....",
".....wL..Lw.....",
"................"]},
curse:{anim:'float',p:{a:'#7c3aed',A:'#4c1d95',b:'#c084fc',B:'#e9d5ff',e:'#fde047',k:'#1e1b4b',m:'#f0abfc'},r:[
".....A....A.....",
"....AAA..AAA....",
"...AaAA..AAaA...",
"..AaabAAAAbaaA..",
".AaabbaaaabbaaA.",
".AabBbaaaabBbaA.",
"AaabeeAaaAeebaaA",
"AaabeekaakeebaaA",
"AaabbbaaaabbbaaA",
".AaabaakkaabaaA.",
".AaabakmmkabaaA.",
"..AaabaaaabaaA..",
"...AaabbbbaaA...",
"....AAaaaaAA....",
".....AA..AA.....",
"......A..A......"]},
enchanter:{anim:'float',p:{g:'#fef08a',G:'#facc15',h:'#e11d48',H:'#9f1239',s:'#fcd5b0',e:'#09090b',c:'#e11d48',C:'#be123c',y:'#fde047',w:'#78350f',m:'#fb7185'},r:[
"......gg........",
".....gGGg....m..",
"......hh....mMm.",
".....hhhh....m..",
"....hHHHHh...w..",
"...hhhhhhhh..w..",
"..hHHHHHHHHh.w..",
"....sesssesS.w..",
".....ssSss...w..",
"...cccyyccc.sw..",
"..ccCcyycCccs...",
"..ccccccccccc...",
".cCccccCccccCc..",
".ccCcccccccCcc..",
"cCccccCccCccccC.",
"HHHHHHHHHHHHHHHH"]},
atk_tower:{anim:'still',p:{a:'#f97316',A:'#c2410c',b:'#9a3412',B:'#7c2d12',y:'#fde047',Y:'#f59e0b',k:'#1c1917',r:'#ef4444',s:'#78716c',S:'#44403c'},r:[
"....y..yy..y....",
"....y..yy..y....",
"...yYyyYYyyYy...",
"...bbbbbbbbbb...",
"..bAAAaaaaAAAb..",
"..bAaaaaaaaaAb..",
"..bAaakkkkaaAb..",
"..bAaakyykaaAb..",
"..bAaakkkkaaAb..",
"..bAaaaaaaaaAb..",
"..bAAaaaaaaAAb..",
".sSbbbbbbbbbbSs.",
".sSbAAaaaaAAbSs.",
".sSbAaaaaaaAbSs.",
"SSSSbAAAAAAbSSSS",
"SSSSSSSSSSSSSSSS"]},
def_tower:{anim:'still',p:{a:'#0284c7',A:'#075985',b:'#0c4a6e',w:'#e0f2fe',W:'#7dd3fc',s:'#94a3b8',S:'#64748b',k:'#1e293b',c:'#38bdf8'},r:[
"..s.s..ss..s.s..",
"..sSsSSssSSsS...",
"..ssssssssssss..",
"...bbbbbbbbbb...",
"..bAAAAAAAAAAb..",
"..bAwwwwwwwwAb..",
"..bAwWWWWWWwAb..",
"..bAwWccccWwAb..",
"..bAwWcwwcWwAb..",
"..bAwWccccWwAb..",
"..bAwWWWWWWwAb..",
"..bAAwwwwwwAAb..",
".SSbbAAAAAAbbSS.",
"SSssbAaaaaAbssSS",
"SSSSbAAAAAAbSSSS",
"SSSSSSSSSSSSSSSS"]},
absorb_tower:{anim:'still',p:{a:'#7c3aed',A:'#4c1d95',b:'#2e1065',p:'#e879f9',P:'#f5d0fe',m:'#a855f7',s:'#6d28d9',k:'#0f0720'},r:[
".....pP..pP.....",
"....pPP..PPp....",
".....pPPPPp.....",
".....mmmmmm.....",
"....mppPPppm....",
"...bmpPPPPpmb...",
"...bAmppppmAb...",
"..bAAAmmmmAAAb..",
"..bAaaAAAAaaAb..",
"..bAaakkkkaaAb..",
"..bAaakPPkaaAb..",
"..bAaakkkkaaAb..",
".sbAAaaaaaaAAbs.",
"sssbAAAAAAAAbsss",
"ssssbbbbbbbbssss",
"kkkkkkkkkkkkkkkk"]},
weakness_seeker:{anim:'float',p:{a:'#f43f5e',A:'#be123c',B:'#881337',w:'#ffffff',W:'#fecdd3',p:'#09090b',y:'#fde047',r:'#fb7185'},r:[
".......y........",
"......yyy.......",
"....AAAAAA......",
"...AaaaaaaA.....",
"..AaaWwwwWaaA...",
".AaaWwwwwwwWaaA.",
".AaWwwppppwwWaA.",
"AaaWwwppppwwWaaA",
"AaaWwwppyppwWaaA",
".AaWwwppppwwWaA.",
".AaaWwwwwwwWaaA.",
"..AaaWwwwwWaaA..",
"...AaaaaaaaaA...",
"....AAaaaaAA....",
".....rAAAAr.....",
"......r..r......"]},
mirror_enemy:{anim:'hop',p:{s:'#cbd5e1',S:'#94a3b8',D:'#475569',c:'#e0f2fe',C:'#bae6fd',w:'#ffffff',e:'#0369a1',m:'#38bdf8',k:'#1e293b'},r:[
"................",
"..sssssssssss...",
".sSSSSSSSSSSSs..",
".sSwwcccccCCSs..",
".sSwcccccccCSs..",
".sScceeccceeSs..",
".sSccceccceeSs..",
".sSccccccccCSs..",
".sSwcccccccCSs..",
".sSccccccccCSs..",
".sSSSSSSSSSSSs..",
"..sssssssssss...",
"....SS....SS....",
"....SS....SS....",
"...DDD....DDD...",
"................"]},
suicide_bomber:{anim:'run',p:{a:'#f97316',A:'#c2410c',w:'#fed7aa',e:'#09090b',y:'#fde047',Y:'#ef4444',m:'#78716c',k:'#18181b',K:'#3f3f46',r:'#dc2626',s:'#fcd5b0'},r:[
"........y.Y.....",
".......yYy......",
"......mm........",
".....kkkk.......",
"....kKkkkk......",
"...kkkkkkkk.....",
"...kKkkkkkk.....",
"....kkkkkk......",
"..rr.ssss.rr....",
"..rr.sese.rr....",
"..aa.sssss.aa...",
"..aaaaaaaaaa....",
"...aAaaaaAaa....",
"...ar.rrr.ra....",
"....AA...AA.....",
"...AAA...AAA...."]},
coin_thief:{anim:'run',p:{h:'#1f2937',H:'#111827',s:'#fcd5b0',e:'#fde047',E:'#09090b',c:'#374151',C:'#1f2937',y:'#fde047',Y:'#ca8a04',b:'#a16207',B:'#eab308',d:'#111827',t:'#6b7280'},r:[
"................",
"....hhhhhhhh....",
"...hHhhhhhhHh...",
"...hhhhhhhhhh...",
"...hHHHHHHHHh...",
"...hHeEHHeEHh...",
"....hHHHHHHh....",
"....ss....ss....",
"..yy.cccccc.....",
".yYYycCccCcc.bb.",
".yYyycccccc.bBBb",
"..yy.cCccCc.bBYb",
"......cccc..bBBb",
"....dd....dd.bb.",
"....dd....dd....",
"...ddd....ddd..."]},
soul_linker:{anim:'float',p:{a:'#a855f7',A:'#7e22ce',b:'#581c87',m:'#e9d5ff',M:'#c084fc',e:'#fde047',k:'#1e1b4b',w:'#f5d0fe'},r:[
"................",
"....AAAAAAAA....",
"...AaaaaaaaaA...",
"..AaabaaaabaaA..",
"..AaaeeaaeeaaA..",
"..AaaekaaekaaA..",
"..AaaaaaaaaaaA..",
"..AaabkkkkbaaA..",
"...AaakwwkaaA...",
".m..AaaaaaaA..m.",
"MmM..AAaaAA..MmM",
".mw..aAaaAa..wm.",
"..M..a.AA.a..M..",
"...M.A.aa.A.M...",
"....M..AA..M....",
".....M.AA.M....."]},
chaos_jester:{anim:'hop',p:{y:'#fde047',Y:'#f59e0b',h:'#ec4899',H:'#9d174d',v:'#7c3aed',V:'#4c1d95',s:'#fcd5b0',e:'#09090b',r:'#dc2626',w:'#ffffff'},r:[
".yy........yy...",
".yYh......hYy...",
"..hHh....hHh....",
"...hHhhhhHh.....",
"...hvhvhvhvh....",
"....ssssssss....",
"....sesssses....",
"....rssrrssr....",
".....swwwws.....",
"..yy.hvhvhv.yy..",
".yYyhvvhhvvhyYy.",
"..ss.hvvhhvv.ss.",
"....VhhvvhhV....",
"....hh....vv....",
"....hh....vv....",
"...yyy....yyy..."]},
frost_wisp:{anim:'float',p:{a:'#38bdf8',A:'#0284c7',w:'#e0f2fe',W:'#f8fafc',c:'#7dd3fc',e:'#0c4a6e',s:'#bae6fd',k:'#1e3a8a'},r:[
".....W....W.....",
"....wWw..wWw....",
".W...W....W...W.",
"wWw..AAAAAA..wWw",
".W..AaaaaaaA..W.",
"ssw.AaWwwWaA.wss",
"scwAaawwwwaaAwcs",
"sccAaaeewweaAccs",
".scAaaeeaaeeaAcs",
"..sAaaaaaaaaAs..",
"...AAaaccaaAA...",
"....AaacccaA....",
".....AacccA.....",
"......AccA......",
".......AA.......",
"................"]},
web_weaver:{anim:'scuttle',p:{a:'#475569',A:'#1e293b',s:'#94a3b8',r:'#ef4444',R:'#b91c1c',e:'#f87171',w:'#f1f5f9',y:'#fde047'},r:[
"s..............s",
".s............s.",
"..s..AAAAAA..s..",
"s.s.AaaaaaaA.s.s",
".s.AaaRRRRaaA.s.",
"..sAaRrrrrRaAs..",
"s.sAaRrAArRaAs.s",
".ssAaRrAArRaAss.",
"..sAaaRrrRaaAs..",
".s..AaaRRaaA..s.",
"s...sAAeeAAs...s",
"s..s.AaeeaA.s..s",
".s.s..AAAA..s.s.",
"..s.s......s.s..",
"...s..........s.",
"................"]},
chrono_mage:{anim:'float',p:{h:'#115e59',H:'#134e4a',a:'#99f6e4',e:'#09090b',c:'#0d9488',C:'#0f766e',y:'#fde047',Y:'#ca8a04',g:'#e2e8f0',m:'#5eead4',s:'#f0fdfa'},r:[
".....hhhhhh.....",
"....hHHHHHHh....",
"...hHhhhhhhHh...",
"..hHhaaaaaahHh..",
"..hHhaeaaeahHh..",
"..hHhaaaaaahHh..",
"..hHhhaaaahhHh..",
"...hhHhhhhHhh.gg",
"..cccCcmmcCccgyg",
".ccCccmmmmccCgYg",
".ccccCcmmcCcc.gg",
".cCccccccccCc.yy",
".ccCcccccccCc.Yy",
"cCcccCccccCcccC.",
"CCcccccccccccCC.",
"CCCCCCCCCCCCCCC."]},
mother_slime:{anim:'squash',p:{a:'#22c55e',A:'#15803d',l:'#86efac',w:'#dcfce7',y:'#facc15',Y:'#a16207',e:'#09090b',E:'#f8fafc',m:'#052e16',b:'#4ade80',B:'#bef264'},r:[
"..y..y..y..y....",
"..yYyyYyyYyy....",
"..yyyyyyyyyy....",
"...bbbbbbbb.....",
"..aaaawwaaaaa...",
".aaaaawaaaaaaa..",
".aaaEEaaaEEaaa..",
".aaaEeaaaEeaaa..",
"aaaaaaaaaaaaaaaa",
"aabaaaaaaaaaabaa",
"aaaaammmmmmaaaaa",
"aaBaaammmmaaaBaA",
"aaaalllllllllaaA",
"AaalllllllllllaA",
"AAAlllllllllllAA",
".AAAAAAAAAAAAAA."]},
fallen_angel:{anim:'float',p:{y:'#fde047',Y:'#ca8a04',a:'#c4b5fd',A:'#8b5cf6',u:'#4c1d95',U:'#2e1065',e:'#09090b',s:'#ede9fe',r:'#dc2626',k:'#1e1b4b'},r:[
"....yyyyyy......",
"...yY....Yy.....",
"....YyyyyY......",
"................",
".u....AAAA....u.",
"uUu..AaaaaA..uUu",
"uUUu.AseaesA.uUUu",
"uUUuuAaaaaaAuuUu",
".uUUuAarraaAuUu.",
".uUUuuAaaaAuuUu.",
"..uUUuAAAAAuUu..",
"...uUuuaaaauUu..",
"....uUuAaaAuu...",
".....u.AaaA.u...",
"........AA......",
"................"]},
};
// trộm xu / vài biến thể
ENEMY_SPRITE_DEFS.mid_slime=ENEMY_SPRITE_DEFS.mother_slime;
ENEMY_SPRITE_DEFS.mini_slime=ENEMY_SPRITE_DEFS.slime;

const enemySpriteCache = new Map();
function enemySpriteBlend(hex, to, f) {
    const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
    const mix = (s) => Math.round(((a >> s) & 255) * (1 - f) + ((b >> s) & 255) * f);
    return "rgb(" + mix(16) + "," + mix(8) + "," + mix(0) + ")";
}
// variant: 0 = bình thường, 1 = trúng độc (ngả xanh lá), 2 = nhấp nháy đỏ (bom sắp nổ)
function getEnemySprite(type, variant) {
    const key = type + "|" + variant;
    let cv = enemySpriteCache.get(key);
    if (cv) return cv;
    const def = ENEMY_SPRITE_DEFS[type];
    cv = document.createElement("canvas");
    cv.width = cv.height = 18;
    const c = cv.getContext("2d");
    const grid = Array.from({ length: 18 }, () => Array(18).fill(null));
    const off = 16 - def.r.length;
    def.r.forEach((row, y) => {
        for (let x = 0; x < 16; x++) {
            const ch = row[x];
            if (!ch || ch === ".") continue;
            let col = def.p[ch] || "#ff00ff";
            if (variant === 1) col = enemySpriteBlend(col, "#22c55e", 0.45);
            else if (variant === 2) col = enemySpriteBlend(col, "#ef4444", 0.55);
            grid[y + off + 1][x + 1] = col;
        }
    });
    for (let y = 0; y < 18; y++) {
        for (let x = 0; x < 18; x++) {
            let col = grid[y][x];
            if (!col) {
                const nb = (y > 0 && grid[y - 1][x]) || (y < 17 && grid[y + 1][x]) || (x > 0 && grid[y][x - 1]) || (x < 17 && grid[y][x + 1]);
                if (nb) col = "#0b1020";
            }
            if (col) { c.fillStyle = col; c.fillRect(x, y, 1, 1); }
        }
    }
    enemySpriteCache.set(key, cv);
    return cv;
}

function drawEnemySprite(e) {
    const def = ENEMY_SPRITE_DEFS[e.type];
    const R = e.radius;
    const cell = Math.max(2, Math.round(R * 2.3 / 16));
    const dw = 18 * cell;
    const t = elapsedTime;
    const phase = e.x * 0.03 + e.y * 0.02;
    const moving = (e.speed || 0) > 0;

    ctx.save();
    if (e.type === "ghost" && e.ghostInvisible) ctx.globalAlpha = 0.2;
    ctx.translate(e.x, e.y);

    // Hướng nhìn: lật sprite theo hướng người chơi (hiệp sĩ theo hướng khiên)
    let fx = Math.cos(e.type === "knight" ? (e.facingAngle ?? Math.atan2(player.y - e.y, player.x - e.x)) : Math.atan2(player.y - e.y, player.x - e.x));
    if (Math.abs(fx) > 0.12) e.sprFlip = fx >= 0 ? 1 : -1;
    const flip = e.sprFlip || 1;

    const feetY = 7.5 * cell;

    // Vòng phạm vi / hiệu ứng nền (giữ nguyên lối chơi)
    if (e.type === "def_tower" || e.type === "absorb_tower") {
        ctx.beginPath();
        ctx.arc(0, 0, 500, 0, Math.PI * 2);
        ctx.strokeStyle = e.type === "def_tower" ? "rgba(56,189,248,0.28)" : "rgba(168,85,247,0.32)";
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 8]);
        ctx.stroke();
        ctx.setLineDash([]);
    } else if (e.type === "summoner" || e.type === "curse") {
        ctx.save();
        ctx.rotate(t * (e.type === "curse" ? 3 : 2.5));
        ctx.strokeStyle = "#c084fc";
        ctx.lineWidth = e.type === "curse" ? 3 : 2;
        ctx.setLineDash(e.type === "curse" ? [7, 5] : [6, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, R + 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }

    // Bóng đổ
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(0, feetY, R * 0.9, R * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Chuyển động theo từng loại
    let ox = 0, oy = 0, sx = 1, sy = 1;
    switch (def.anim) {
        case "float": oy = Math.round(Math.sin(t * 3 + phase) * cell * 1.2) - cell; break;
        case "squash": { const s = Math.sin(t * 5 + phase); sx = 1 - 0.07 * s; sy = 1 + 0.09 * s; break; }
        case "run": if (moving && Math.floor(t * 14 + phase) % 2 === 0) oy = -cell; break;
        case "scuttle": if (moving) { ox = Math.floor(t * 18 + phase) % 2 === 0 ? cell * 0.5 : -cell * 0.5; } break;
        case "wobble": ox = Math.round(Math.sin(t * 2 + phase) * cell * 0.6); break;
        case "still": break;
        default: if (moving && Math.floor(t * 7 + phase) % 2 === 0) oy = -cell;
    }

    let variant = e.poisonTimer > 0 ? 1 : 0;
    if (e.type === "suicide_bomber" && e.bomberTriggered && Math.floor(t * 12) % 2 === 0) variant = 2;
    const spr = getEnemySprite(e.type, variant);

    if (e.type === "mirror_enemy" && e.mirrorActive) ctx.globalAlpha *= 0.3;

    ctx.imageSmoothingEnabled = false;
    ctx.save();
    ctx.translate(ox, oy + feetY + cell * 1.5);
    ctx.scale(flip * sx, sy);
    ctx.drawImage(spr, -dw / 2, -dw, dw, dw);
    ctx.restore();

    if (e.type === "mirror_enemy") {
        ctx.globalAlpha = e.type === "ghost" && e.ghostInvisible ? 0.2 : 1;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = e.mirrorActive ? 3.5 : 2;
        ctx.strokeRect(-8 * cell + cell * 0.5, -8 * cell + cell, 16 * cell - cell, 14 * cell);
        if (e.mirrorActive) {
            ctx.strokeStyle = "rgba(255,255,255,0.9)";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(-8, -9); ctx.lineTo(-1, -1); ctx.lineTo(7, -7);
            ctx.moveTo(-1, -1); ctx.lineTo(-6, 8);
            ctx.moveTo(2, 2); ctx.lineTo(10, 6);
            ctx.stroke();
        }
    }

    // Khiên hiệp sĩ (vẫn là hộp chặn đạn phía trước như cũ)
    if (e.type === "knight") {
        const faceAng = e.facingAngle ?? Math.atan2(player.y - e.y, player.x - e.x);
        if ((e.shieldHp || 0) > 0) {
            ctx.save();
            ctx.rotate(faceAng);
            ctx.fillStyle = "#38bdf8";
            ctx.strokeStyle = "#0f172a";
            ctx.lineWidth = 2;
            ctx.fillRect(R + 2, -16, 7, 32);
            ctx.strokeRect(R + 2, -16, 7, 32);
            ctx.restore();
            if (e.maxShieldHp > 0) {
                const sw = R * 2;
                ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
                ctx.fillRect(-R, -R - 16, sw, 4);
                ctx.fillStyle = "#38bdf8";
                ctx.fillRect(-R, -R - 16, sw * (e.shieldHp / e.maxShieldHp), 4);
            }
        }
    }

    if (e.enchanted) {
        ctx.beginPath();
        ctx.arc(0, 0, R + 5, 0, Math.PI * 2);
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 3;
        ctx.stroke();
    }
    if (e.angelInvulnTimer > 0) {
        const as = window._fxSheets && window._fxSheets.angel;
        if (as && as.ready) {
            const f = Math.floor(elapsedTime * 32) % as.frames;
            const fr = fxFrameRect(as, f);
            // Quả cầu trong ảnh chiếm ~68% khung, tâm tại (43.5, 44.5) / (88 x 84)
            const dwA = (R + 9) * 2 / 0.68;
            const dhA = dwA * fr[3] / fr[2];
            ctx.save();
            ctx.drawImage(as.img, fr[0], fr[1], fr[2], fr[3], -dwA * (43.5 / 88), -dhA * (44.5 / 84), dwA, dhA);
            ctx.restore();
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, R + 7, 0, Math.PI * 2);
            ctx.strokeStyle = "#facc15";
            ctx.lineWidth = 3;
            ctx.setLineDash([6, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    }

    // Thanh máu rõ nét
    if (e.maxHp > 1 && !(e.type === "ghost" && e.ghostInvisible)) {
        const w = R * 2;
        const by = Math.min(-R - 11, -8 * cell - 9);
        ctx.globalAlpha = 1;
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(-R, by, w, 4);
        ctx.fillStyle = "#22c55e";
        ctx.fillRect(-R, by, w * Math.max(0, e.hp / e.maxHp), 4);
    }
    ctx.restore();
}

function drawDetailedEnemy(e) {
    if (ENEMY_SPRITE_DEFS[e.type]) { drawEnemySprite(e); return; }
    // Quá đông quái hoặc quái quá to thì vẽ kiểu cũ để game không bị giật
    if (enemies.length > 150) { drawDetailedEnemyVector(e); return; }
    const cell = e.radius > 20 ? 3 : 2;
    const half = Math.ceil((e.radius * 1.9 + 34) / cell);
    const size = half * 2;
    if (size > ENEMY_PIXEL_MAX) { drawDetailedEnemyVector(e); return; }

    const real = ctx;
    enemyPixelCtx.setTransform(1, 0, 0, 1, 0, 0);
    enemyPixelCtx.clearRect(0, 0, ENEMY_PIXEL_MAX, ENEMY_PIXEL_MAX);
    enemyPixelCtx.setTransform(1 / cell, 0, 0, 1 / cell, half - e.x / cell, half - e.y / cell);
    ctx = enemyPixelCtx;
    enemyHudSkip = true;
    try {
        drawDetailedEnemyVector(e);
    } catch (err) {
        ctx = real;
        enemyHudSkip = false;
        enemyPixelCv.width = ENEMY_PIXEL_MAX; // đặt lại trạng thái canvas phụ
        throw err;
    }
    ctx = real;
    enemyHudSkip = false;

    // Bóng viền: bản sao tô màu tối của chính quái
    const sc = enemyPixelSilCtx;
    sc.setTransform(1, 0, 0, 1, 0, 0);
    sc.globalCompositeOperation = "source-over";
    sc.clearRect(0, 0, ENEMY_PIXEL_MAX, ENEMY_PIXEL_MAX);
    sc.drawImage(enemyPixelCv, 0, 0);
    sc.globalCompositeOperation = "source-in";
    sc.fillStyle = "#0b1020";
    sc.fillRect(0, 0, ENEMY_PIXEL_MAX, ENEMY_PIXEL_MAX);
    sc.globalCompositeOperation = "source-over";

    // Nhún nhẹ theo nhịp bước cho quái biết di chuyển
    const hop = (e.speed || 0) > 0 && Math.floor(elapsedTime * 7 + e.x * 0.03 + e.y * 0.02) % 2 === 0 ? -cell : 0;
    const dx = e.x - half * cell;
    const dy = e.y - half * cell + hop;
    const dw = size * cell;
    real.save();
    real.imageSmoothingEnabled = false;
    real.drawImage(enemyPixelSilCv, 0, 0, size, size, dx - cell, dy, dw, dw);
    real.drawImage(enemyPixelSilCv, 0, 0, size, size, dx + cell, dy, dw, dw);
    real.drawImage(enemyPixelSilCv, 0, 0, size, size, dx, dy - cell, dw, dw);
    real.drawImage(enemyPixelSilCv, 0, 0, size, size, dx, dy + cell, dw, dw);
    real.drawImage(enemyPixelCv, 0, 0, size, size, dx, dy, dw, dw);

    // Thanh máu vẽ rõ nét, không bị pixel hóa
    if (e.maxHp > 1 && !(e.type === "ghost" && e.ghostInvisible)) {
        const w = e.radius * 2;
        real.fillStyle = "rgba(15, 23, 42, 0.85)";
        real.fillRect(e.x - e.radius, e.y - e.radius - 11, w, 4);
        real.fillStyle = "#22c55e";
        real.fillRect(e.x - e.radius, e.y - e.radius - 11, w * Math.max(0, e.hp / e.maxHp), 4);
    }
    real.restore();
}

function drawDetailedEnemyVector(e) {
    ctx.save();
    if (e.type === "ghost" && e.ghostInvisible) {
        ctx.globalAlpha = 0.2;
    }

    const angToPlayer = Math.atan2(player.y - e.y, player.x - e.x);
    const bodyColor = e.poisonTimer > 0 ? "#22c55e" : e.color;
    ctx.translate(e.x, e.y);

    // Bóng đổ dưới chân
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.beginPath();
    ctx.ellipse(0, e.radius * 0.85, e.radius * 0.9, e.radius * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    // 1. VŨ KHÍ & ĐẶC ĐIỂM NHẬN DIỆN TỪNG CON
    if (e.type === "tank") {
        // Xe tăng: thân bọc thép vuông lớn + nòng pháo dày
        ctx.save();
        ctx.rotate(angToPlayer);
        ctx.fillStyle = "#1a2e05";
        ctx.fillRect(-e.radius * 0.85, -e.radius * 0.85, e.radius * 1.7, e.radius * 1.7);
        ctx.fillStyle = "#65a30d";
        ctx.fillRect(0, -7, e.radius + 16, 14);
        ctx.restore();
    } else if (e.type === "wolf") {
        // Sói: 2 tai nhọn hung dữ
        ctx.fillStyle = "#451a03";
        ctx.beginPath();
        ctx.moveTo(-11, -8);
        ctx.lineTo(-5, -22);
        ctx.lineTo(0, -9);
        ctx.moveTo(11, -8);
        ctx.lineTo(5, -22);
        ctx.lineTo(0, -9);
        ctx.fill();
    } else if (e.type === "curse") {
        // Lời nguyền: vòng xoáy tím ma quái
        ctx.save();
        ctx.rotate(elapsedTime * 3);
        ctx.strokeStyle = "#c084fc";
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.arc(0, 0, e.radius + 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    } else if (e.type === "gunner") {

        // Xạ thủ: Súng trường xanh dương dài
        ctx.save();
        ctx.rotate(angToPlayer);
        ctx.fillStyle = "#334155";
        ctx.fillRect(0, -3.5, e.radius + 14, 7);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(e.radius + 8, -3.5, 6, 7);
        ctx.restore();
    } else if (e.type === "cowboy") {
        // Cao bồi: 2 khẩu súng lục nâu hai bên
        ctx.save();
        ctx.rotate(angToPlayer);
        ctx.fillStyle = "#78350f";
        ctx.fillRect(2, -11, e.radius + 10, 4.5);
        ctx.fillRect(2, 6.5, e.radius + 10, 4.5);
        ctx.restore();
    } else if (e.type === "destroyer") {
        // Kẻ hủy diệt: 6 nòng pháo xoay tròn
        const spin = e.spinAngle || elapsedTime * 2.2;
        ctx.save();
        ctx.rotate(spin);
        for (let k = 0; k < 6; k++) {
            const a = (Math.PI * 2 * k) / 6;
            ctx.save();
            ctx.rotate(a);
            ctx.fillStyle = "#0f172a";
            ctx.fillRect(e.radius * 0.35, -3.5, e.radius * 0.85, 7);
            ctx.fillStyle = "#ef4444";
            ctx.fillRect(e.radius * 1.05, -3.5, 5, 7);
            ctx.restore();
        }
        ctx.restore();
    } else if (e.type === "def_tower" || e.type === "absorb_tower") {
        // Vòng phạm vi 500px của Tháp phòng thủ & Tháp hấp thụ
        ctx.beginPath();
        ctx.arc(0, 0, 500, 0, Math.PI * 2);
        ctx.strokeStyle = e.type === "def_tower" ? "rgba(56,189,248,0.28)" : "rgba(168,85,247,0.32)";
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 8]);
        ctx.stroke();
        ctx.setLineDash([]);

    } else if (e.type === "reaper") {
        // Thần chết: Lưỡi hái tử thần to bản
        ctx.save();
        ctx.rotate(angToPlayer + Math.sin(elapsedTime * 7) * 0.4);
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-6, 12);
        ctx.lineTo(18, -14);
        ctx.stroke();
        ctx.strokeStyle = "#f43f5e";
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(14, -8, 15, -1.3, 0.9);
        ctx.stroke();
        ctx.restore();
    } else if (e.type === "knight") {
        // Hiệp sĩ: Khiên sắt 1000 HP ngay trước mặt + Kiếm bạc
        const faceAng = e.facingAngle ?? angToPlayer;
        ctx.save();
        ctx.rotate(faceAng);
        if ((e.shieldHp || 0) > 0) {
            ctx.fillStyle = "#38bdf8";
            ctx.strokeStyle = "#0f172a";
            ctx.lineWidth = 2;
            ctx.fillRect(e.radius + 2, -16, 7, 32);
            ctx.strokeRect(e.radius + 2, -16, 7, 32);
        }
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.moveTo(e.radius * 0.5, 6);
        ctx.lineTo(e.radius + 18, 9);
        ctx.lineTo(e.radius * 0.5, 12);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        if ((e.shieldHp || 0) > 0 && e.maxShieldHp > 0) {
            const sw = e.radius * 2;
            ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
            ctx.fillRect(-e.radius, -e.radius - 16, sw, 4);
            ctx.fillStyle = "#38bdf8";
            ctx.fillRect(-e.radius, -e.radius - 16, sw * (e.shieldHp / e.maxShieldHp), 4);
        }

    } else if (e.type === "summoner") {
        // Triệu hồi sư: Vòng triệu hồi tím xoay
        ctx.save();
        ctx.rotate(elapsedTime * 2.5);
        ctx.strokeStyle = "#c084fc";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, e.radius + 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }

    // 2. THÂN QUÁI TÔ MÀU ĐẶC TRƯNG TƯƠI SÁNG (DỄ NHÌN TỪ XA)
    if (e.type === "tanker") {
        // Giáp nặng: Khối vuông bo góc dày cộp màu xám thép
        ctx.beginPath();
        ctx.roundRect(-e.radius, -e.radius, e.radius * 2, e.radius * 2, 6);
        ctx.fillStyle = bodyColor;
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#1e293b";
        ctx.stroke();
        // Lõi cam cảnh báo ở ngực
        ctx.fillStyle = "#f97316";
        ctx.fillRect(-5, -5, 10, 10);
    } else if (e.type === "destroyer") {
        // Kẻ hủy diệt: Phi tiêu 7 cánh xoay tròn
        const spin = e.spinAngle || elapsedTime * 2.2;
        ctx.save();
        ctx.rotate(spin);
        ctx.beginPath();
        for (let k = 0; k < 14; k++) {
            const rad = k % 2 === 0 ? e.radius * 1.18 : e.radius * 0.55;
            const a = (Math.PI * 2 * k) / 14;
            if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fillStyle = "#991b1b";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#fca5a5";
        ctx.stroke();
        ctx.restore();
    } else if (e.type === "atk_tower" || e.type === "def_tower" || e.type === "absorb_tower") {
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(-e.radius, -e.radius, e.radius * 2, e.radius * 2);
        ctx.strokeStyle = e.type === "atk_tower" ? "#f97316" : e.type === "def_tower" ? "#38bdf8" : "#a855f7";
        ctx.lineWidth = 3.5;
        ctx.strokeRect(-e.radius, -e.radius, e.radius * 2, e.radius * 2);
        ctx.beginPath();
        ctx.arc(0, 0, e.radius * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fill();
    } else if (e.type === "weakness_seeker") {
        drawPolygon(4, e.radius * 1.15, 0);
        ctx.fillStyle = "#f43f5e";
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#ffe4e6";
        ctx.stroke();

    } else if (e.type === "slime") {
        // Slime: Giọt thạch xanh tím nảy tưng tưng + bọt khí
        const wobble = Math.sin(elapsedTime * 9 + e.x) * 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 2, e.radius + wobble, e.radius - wobble * 0.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = bodyColor;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#a5b4fc";
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.beginPath();
        ctx.arc(-4, -4, 3.5, 0, Math.PI * 2);
        ctx.fill();
    } else if (e.type === "ghost") {
        // Bóng ma: Hình hồn ma trắng bạc có đuôi lượn sóng
        ctx.beginPath();
        ctx.arc(0, -2, e.radius, Math.PI, 0);
        ctx.lineTo(e.radius, e.radius * 0.9);
        ctx.lineTo(e.radius * 0.35, e.radius * 0.5);
        ctx.lineTo(0, e.radius * 0.9);
        ctx.lineTo(-e.radius * 0.35, e.radius * 0.5);
        ctx.lineTo(-e.radius, e.radius * 0.9);
        ctx.closePath();
        ctx.fillStyle = "#e2e8f0";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#64748b";
        ctx.stroke();
    } else if (e.type === "frost_wisp") {
        // Tinh linh băng giá: Đôi cánh tiên nhỏ + thân băng + 4 bông tuyết xoay quanh
        const flap = Math.sin(elapsedTime * 11) * 3;
        ctx.fillStyle = "rgba(186, 230, 253, 0.78)";
        ctx.strokeStyle = "#e0f2fe";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(-e.radius - 4, -3 + flap * 0.4, 8, 4.5, -0.45, 0, Math.PI * 2);
        ctx.ellipse(-e.radius - 2, 4 - flap * 0.3, 6, 3.5, 0.35, 0, Math.PI * 2);
        ctx.ellipse(e.radius + 4, -3 + flap * 0.4, 8, 4.5, 0.45, 0, Math.PI * 2);
        ctx.ellipse(e.radius + 2, 4 - flap * 0.3, 6, 3.5, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#38bdf8";
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = "#e0f2fe";
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.3;
        for (let s = 0; s < 4; s++) {
            const sa = elapsedTime * 1.8 + (Math.PI * 0.5 * s);
            const sx = Math.cos(sa) * (e.radius + 11);
            const sy = Math.sin(sa) * (e.radius + 11);
            ctx.beginPath();
            ctx.moveTo(sx - 3.5, sy); ctx.lineTo(sx + 3.5, sy);
            ctx.moveTo(sx, sy - 3.5); ctx.lineTo(sx, sy + 3.5);
            ctx.moveTo(sx - 2.4, sy - 2.4); ctx.lineTo(sx + 2.4, sy + 2.4);
            ctx.moveTo(sx - 2.4, sy + 2.4); ctx.lineTo(sx + 2.4, sy - 2.4);
            ctx.stroke();
        }
    } else if (e.type === "web_weaver") {
        // Nhện: 8 chân cong 2 bên + bụng sau lớn có hoa văn đỏ + đầu nhỏ
        const legWiggle = Math.sin(elapsedTime * 14) * 2.2;
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2.4;
        for (let side of [-1, 1]) {
            for (let l = 0; l < 4; l++) {
                const baseY = -6 + l * 4.5;
                const bend = (l % 2 === 0 ? legWiggle : -legWiggle);
                ctx.beginPath();
                ctx.moveTo(side * 6, baseY);
                ctx.lineTo(side * (e.radius + 7), baseY - 4 + bend);
                ctx.lineTo(side * (e.radius + 12), baseY + 5 + bend);
                ctx.stroke();
            }
        }
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#09090b";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 5, e.radius * 0.78, e.radius * 0.92, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.moveTo(0, 1); ctx.lineTo(3.5, 5.5); ctx.lineTo(0, 10); ctx.lineTo(-3.5, 5.5);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.arc(0, -5, e.radius * 0.56, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    } else if (e.type === "mirror_enemy") {
        // Quái phản đòn: Luôn có viền trắng nhận diện; khi bật phản đòn cơ thể trong suốt + vết rạn kính
        ctx.beginPath();
        ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
        ctx.fillStyle = e.mirrorActive ? "rgba(224, 242, 254, 0.24)" : bodyColor;
        ctx.fill();
        ctx.lineWidth = e.mirrorActive ? 3.5 : 2.8;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();

        if (e.mirrorActive) {
            ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(-8, -9); ctx.lineTo(-1, -1); ctx.lineTo(7, -7);
            ctx.moveTo(-1, -1); ctx.lineTo(-6, 8);
            ctx.moveTo(2, 2); ctx.lineTo(10, 6);
            ctx.stroke();
        }
    } else {
        // Các quái còn lại: Thân tròn tô đầy màu đặc trưng + viền đậm
        ctx.beginPath();
        ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
        ctx.fillStyle = bodyColor;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#0f172a";
        ctx.stroke();
    }
    // 3. MŨ & BIỂU TƯỢNG TRÊN ĐẦU ĐỂ PHÂN BIỆT NGAY LẬP TỨC
    if (e.type === "doctor") {
        // Bác sĩ: Chữ thập y tế trắng-đỏ cực rõ trên thân xanh ngọc
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-3, -8, 6, 16);
        ctx.fillRect(-8, -3, 16, 6);
    } else if (e.type === "witch") {
        // Phù thủy: Mũ chóp nhọn màu tím đậm
        ctx.fillStyle = "#581c87";
        ctx.beginPath();
        ctx.moveTo(-14, -e.radius + 3);
        ctx.lineTo(14, -e.radius + 3);
        ctx.lineTo(0, -e.radius - 15);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#facc15";
        ctx.fillRect(-6, -e.radius, 12, 3);
    } else if (e.type === "cowboy") {
        // Cao bồi: Mũ rộng vành nâu vàng
        ctx.fillStyle = "#78350f";
        ctx.fillRect(-16, -e.radius + 1, 32, 4);
        ctx.fillRect(-9, -e.radius - 7, 18, 8);
    } else if (e.type === "bishop") {
        // Giáo mục: Mũ tế vàng kim + thánh giá
        ctx.fillStyle = "#fef08a";
        ctx.strokeStyle = "#854d0e";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-9, -e.radius + 2);
        ctx.lineTo(9, -e.radius + 2);
        ctx.lineTo(0, -e.radius - 13);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (e.type === "reaper") {
        // Thần chết: Mũ trùm đầu đen kín
        ctx.fillStyle = "#09090b";
        ctx.beginPath();
        ctx.arc(0, -2, e.radius + 1, Math.PI, 0);
        ctx.fill();
    } else if (e.type === "coin_thief") {
        // Kẻ cắp xu: Mang túi tiền vàng lớn sau lưng
        ctx.fillStyle = "#ca8a04";
        ctx.strokeStyle = "#fef08a";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(-e.radius * 0.78, 3, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#854d0e";
        ctx.fillRect(-e.radius * 0.78 - 3.5, -7, 7, 3);
        ctx.fillStyle = "#fef08a";
        ctx.font = "bold 9px Arial";
        ctx.textAlign = "center";
        ctx.fillText("$", -e.radius * 0.78, 6);
    } else if (e.type === "chaos_jester") {
        // Hề hỗn loạn: Mũ hề 2 chỏm có chuông vàng
        ctx.fillStyle = "#be185d";
        ctx.beginPath();
        ctx.moveTo(-11, -e.radius + 3);
        ctx.quadraticCurveTo(-18, -e.radius - 13, -7, -e.radius - 15);
        ctx.lineTo(0, -e.radius + 1);
        ctx.lineTo(7, -e.radius - 15);
        ctx.quadraticCurveTo(18, -e.radius - 13, 11, -e.radius + 3);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(-7, -e.radius - 15, 2.6, 0, Math.PI * 2);
        ctx.arc(7, -e.radius - 15, 2.6, 0, Math.PI * 2);
        ctx.fill();
    } else if (e.type === "suicide_bomber") {
        // Bom cảm tử: Ôm quả bom đen to trước ngực + dây cháy chậm rực lửa
        ctx.fillStyle = "#09090b";
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 5, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(4, -3);
        ctx.quadraticCurveTo(10, -9, 13, -6);
        ctx.stroke();
        ctx.fillStyle = Math.sin(elapsedTime * 24) > 0 ? "#ef4444" : "#fef08a";
        ctx.beginPath();
        ctx.arc(13, -6, 3.2, 0, Math.PI * 2);
        ctx.fill();
    } else if (e.type === "soul_linker") {
        // Pháp sư liên kết: Mũ pháp sư tím & quyền trượng ngọc tím
        ctx.fillStyle = "#581c87";
        ctx.beginPath();
        ctx.moveTo(-15, -e.radius + 3);
        ctx.lineTo(15, -e.radius + 3);
        ctx.lineTo(0, -e.radius - 16);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#c084fc";
        ctx.fillRect(-7, -e.radius, 14, 3);
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(e.radius + 5, 14);
        ctx.lineTo(e.radius + 5, -14);
        ctx.stroke();
        ctx.fillStyle = "#e879f9";
        ctx.beginPath();
        ctx.arc(e.radius + 5, -16, 4.5, 0, Math.PI * 2);
        ctx.fill();
    } else if (e.type === "fallen_angel") {
        // Thiên thần sa ngã: Đôi cánh dơi tím đen viền vàng + vòng hào quang gãy trên đầu
        const flap = Math.sin(elapsedTime * 11) * 5;
        ctx.fillStyle = "#1e1b4b";
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-8, -2);
        ctx.lineTo(-e.radius - 16, -14 + flap);
        ctx.lineTo(-e.radius - 8, 2 + flap * 0.5);
        ctx.lineTo(-e.radius - 13, 10);
        ctx.lineTo(-6, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(8, -2);
        ctx.lineTo(e.radius + 16, -14 + flap);
        ctx.lineTo(e.radius + 8, 2 + flap * 0.5);
        ctx.lineTo(e.radius + 13, 10);
        ctx.lineTo(6, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Vòng hào quang nứt gãy lơ lửng trên đỉnh đầu
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(0, -e.radius - 7, 11, 3.8, 0, 0.25, Math.PI * 1.85);
        ctx.stroke();
    } else if (e.type === "chrono_mage") {
        // Pháp sư thời gian: Áo choàng trùm đầu kín & đồng hồ cát vàng bên cạnh

        ctx.fillStyle = "#115e59";
        ctx.strokeStyle = "#5eead4";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, -1, e.radius + 2.5, Math.PI * 0.85, Math.PI * 2.15);
        ctx.lineTo(e.radius + 3, e.radius * 0.85);
        ctx.lineTo(-e.radius - 3, e.radius * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        const hx = e.radius + 7;
        ctx.fillStyle = "#fef08a";
        ctx.strokeStyle = "#b45309";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(hx - 5, -8); ctx.lineTo(hx + 5, -8);
        ctx.lineTo(hx - 5, 6); ctx.lineTo(hx + 5, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
    if (e.type === "mother_slime") {
        ctx.fillStyle = "#86efac";
        ctx.beginPath();
        ctx.arc(0, 2, e.radius * 0.56, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#facc15";
        ctx.strokeStyle = "#a16207";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-10, -e.radius + 2); ctx.lineTo(-10, -e.radius - 9); ctx.lineTo(-3, -e.radius - 3);
        ctx.lineTo(0, -e.radius - 11); ctx.lineTo(3, -e.radius - 3); ctx.lineTo(10, -e.radius - 9); ctx.lineTo(10, -e.radius + 2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    if (e.type === "enchanter") {
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.moveTo(0, -e.radius - 9);
        ctx.lineTo(-10, -e.radius + 3);
        ctx.lineTo(10, -e.radius + 3);
        ctx.closePath();
        ctx.fill();
    }

    if (e.enchanted) {
        ctx.beginPath();
        ctx.arc(0, 0, e.radius + 5, 0, Math.PI * 2);
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 3;
        ctx.stroke();
    }
    if (e.angelInvulnTimer > 0) {
        ctx.beginPath();
        ctx.arc(0, 0, e.radius + 7, 0, Math.PI * 2);
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 3;
        ctx.setLineDash([6, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
    }


    // 4. ĐÔI MẮT BIỂU CẢM (Không vẽ lên Bác sĩ vì có chữ thập ở giữa)
    if (e.type !== "doctor") {
        if (e.type === "chaos_jester") {
            ctx.strokeStyle = "#dc2626";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(-4.5, -2, 3.4, 0, Math.PI * 2);
            ctx.arc(4.5, -2, 3.4, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = e.type === "reaper" || e.type === "destroyer" ? "#fef08a" : "#ffffff";
        ctx.beginPath();
        ctx.arc(-4.5, -2, 2.6, 0, Math.PI * 2);
        ctx.arc(4.5, -2, 2.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#09090b";
        ctx.beginPath();
        ctx.arc(-4.5, -2, 1.3, 0, Math.PI * 2);
        ctx.arc(4.5, -2, 1.3, 0, Math.PI * 2);
        ctx.fill();

        if (e.type === "chaos_jester") {
            ctx.fillStyle = "#ef4444";
            ctx.beginPath();
            ctx.arc(0, 2.2, 3.4, 0, Math.PI * 2);
            ctx.fill();
        }
    }


    // Thanh máu gọn cho quái nhiều máu
    if (e.maxHp > 1 && !(e.type === "ghost" && e.ghostInvisible) && !enemyHudSkip) {
        const w = e.radius * 2;
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(-e.radius, -e.radius - 11, w, 4);
        ctx.fillStyle = "#22c55e";
        ctx.fillRect(-e.radius, -e.radius - 11, w * Math.max(0, e.hp / e.maxHp), 4);
    }

    ctx.restore();
}


function drawDetailedBoss(b) {
    if (b.tier === 5 && ninjaCloneMode && ninjaCloneMode.active) return;

    if (b.tier === 4 && b.shockwaveWarn > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(b.x, b.y, 280, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
        ctx.fill();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
    }

    if (b.tier === 5 && b.shadowSlashWarn > 0) {
        ctx.save();
        ctx.strokeStyle = "rgba(192, 132, 252, 0.9)";
        ctx.lineWidth = 5;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x + Math.cos(b.shadowSlashAngle) * 900, b.y + Math.sin(b.shadowSlashAngle) * 900);
        ctx.stroke();
        ctx.restore();
    }

    if (b.tier === 1 && b.chargeTimer > 0) {

        ctx.save();
        ctx.strokeStyle = "rgba(239, 68, 68, 0.75)";
        ctx.lineWidth = 4;
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x + Math.cos(b.lockedDashAngle) * 350, b.y + Math.sin(b.lockedDashAngle) * 350);
        ctx.stroke();
        ctx.restore();
    }

    ctx.save();
    ctx.translate(b.x, b.y);
    if ([1, 2, 3, 4, 5, 7, 8].includes(b.tier)) {
        if (!(b.tier === 4 && b.offscreen)) {
            bossAnim(b);
            drawNewBoss(b);
        }
        ctx.restore();
        return;
    }

    if (b.tier === 1) {
        // BOSS 1: Ác Quỷ Đỏ Rực có 2 sừng lớn
        ctx.fillStyle = "#991b1b";
        ctx.beginPath();
        ctx.moveTo(-18, -b.radius + 6);
        ctx.lineTo(-28, -b.radius - 16);
        ctx.lineTo(-6, -b.radius + 2);
        ctx.moveTo(18, -b.radius + 6);
        ctx.lineTo(28, -b.radius - 16);
        ctx.lineTo(6, -b.radius + 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#ef4444";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#450a0a";
        ctx.stroke();
    } else if (b.tier === 2) {
        // BOSS 2: Đại Pháp Sư Tím Lục Giác + Vòng cổ ngữ
        ctx.save();
        ctx.rotate(elapsedTime * 1.5);
        ctx.strokeStyle = "#e879f9";
        ctx.lineWidth = 3;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, b.radius + 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        drawPolygon(6, b.radius, 0);
        ctx.fillStyle = "#9333ea";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#f3e8ff";
        ctx.stroke();
    } else if (b.tier === 3) {
        drawPolygon(4, b.radius * 1.18, Math.PI / 4);
        ctx.fillStyle = "#0284c7";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#bae6fd";
        ctx.stroke();
    } else if (b.tier === 4) {
        if (b.offscreen) {
            ctx.restore();
            return;
        }
        const r = b.radius;

        // Hào quang khói tím đen xung quanh
        const aura = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 1.45);
        aura.addColorStop(0, "rgba(168, 85, 247, 0.35)");
        aura.addColorStop(0.6, "rgba(88, 28, 135, 0.18)");
        aura.addColorStop(1, "rgba(15, 23, 42, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
        ctx.fill();

        // Vòng xích đen & 5 mảnh đá thiên thạch nứt đỏ xoay quanh
        ctx.save();
        ctx.rotate(elapsedTime * 0.35);
        ctx.strokeStyle = "#09090b";
        ctx.lineWidth = 6;
        ctx.setLineDash([10, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.05, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        for (let m = 0; m < 5; m++) {
            const ma = (Math.PI * 2 * m) / 5;
            const mx = Math.cos(ma) * (r * 1.12);
            const my = Math.sin(ma) * (r * 1.12);
            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(ma);
            ctx.fillStyle = "#18181b";
            ctx.strokeStyle = "#ef4444";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-18, -12);
            ctx.lineTo(14, -16);
            ctx.lineTo(22, 6);
            ctx.lineTo(-8, 18);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        ctx.restore();

        // Thân Pháo Đài Đá Cổ Ngữ 4 mũi nhọn (Trên/Dưới dài nhọn)
        ctx.fillStyle = "#27272a";
        ctx.strokeStyle = "#09090b";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.32);
        ctx.lineTo(r * 0.42, -r * 0.58);
        ctx.lineTo(r * 0.96, 0);
        ctx.lineTo(r * 0.42, r * 0.58);
        ctx.lineTo(0, r * 1.32);
        ctx.lineTo(-r * 0.42, r * 0.58);
        ctx.lineTo(-r * 0.96, 0);
        ctx.lineTo(-r * 0.42, -r * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Hố sâu vũ trụ & Lõi xoáy năng lượng tím hồng ở giữa
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2);
        ctx.fillStyle = "#090d16";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#a855f7";
        ctx.stroke();

        ctx.save();
        ctx.rotate(-elapsedTime * 2.4);
        const coreGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, r * 0.48);
        coreGrad.addColorStop(0, "#ffffff");
        coreGrad.addColorStop(0.35, "#f0abfc");
        coreGrad.addColorStop(0.75, "#9333ea");
        coreGrad.addColorStop(1, "rgba(88, 28, 135, 0)");
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Khiên năng lượng bảo vệ ở Giai đoạn 1
        if (b.hasShield) {
            ctx.beginPath();
            ctx.arc(0, 0, r * 1.18, Math.PI * 0.45, Math.PI * 1.55);
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 7;
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = 18;
            ctx.stroke();
            ctx.shadowBlur = 0;
        }
    } else if (b.tier === 6) {
        if (b.flightState === "offscreen") {
            ctx.restore();
            return;
        }

        // Hiệu ứng cổng phép sao 6 cánh & thu phóng lúc Long Thần mới xuất hiện
        if ((b.introTimer || 0) > 0) {
            const progress = 1 - Math.max(0, b.introTimer / 3.2);
            const portalAlpha = progress < 0.75 ? Math.min(1, progress * 3) : Math.max(0, (1 - progress) * 4);
            const portalRadius = (95 + Math.sin(progress * Math.PI) * 35) * 2.2;


            ctx.save();
            ctx.globalAlpha = portalAlpha * 0.85;
            ctx.rotate(progress * Math.PI * 3);
            ctx.strokeStyle = "#f97316";
            ctx.shadowColor = "#ef4444";
            ctx.shadowBlur = 20;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, 0, portalRadius, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = "#fef08a";
            ctx.lineWidth = 2;
            for (let i = 0; i < 6; i++) {
                const a1 = (i * Math.PI) / 3;
                const a2 = ((i + 2) * Math.PI) / 3;
                ctx.beginPath();
                ctx.moveTo(Math.cos(a1) * portalRadius, Math.sin(a1) * portalRadius);
                ctx.lineTo(Math.cos(a2) * portalRadius, Math.sin(a2) * portalRadius);
                ctx.stroke();
            }
            ctx.restore();

            const introScale = progress < 0.45
                ? 0.15 + (progress / 0.45) * 0.97
                : 1.12 - ((progress - 0.45) / 0.55) * 0.12;
            ctx.scale(introScale, introScale);
        }

        dragonSpriteSystem.init();

        let animState = "idle";
        if (b.hp <= 0) animState = "death";
        else if (b.activeSkill) animState = "attack";
        else if (b.flightState === "airborne") animState = "fly";
        else if (b.flightState === "landing") animState = "land";
        else animState = "move";
        // Hào quang cổ ngữ + Hiệu ứng cuồng nộ dưới 50% HP
        const isEnraged = b.hp <= b.maxHp * 0.5;
        if (isEnraged) {
            const ragePulse = 150 + Math.sin(elapsedTime * 10) * 14;
            const rageGrad = ctx.createRadialGradient(0, 0, 40, 0, 0, ragePulse + 25);
            rageGrad.addColorStop(0, "rgba(239, 68, 68, 0)");
            rageGrad.addColorStop(0.65, "rgba(220, 38, 38, 0.24)");
            rageGrad.addColorStop(1, "rgba(239, 68, 68, 0)");
            ctx.fillStyle = rageGrad;
            ctx.beginPath();
            ctx.arc(0, 0, ragePulse + 25, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.save();
        ctx.rotate(elapsedTime * (isEnraged ? 2.1 : 1.1));
        ctx.strokeStyle = isEnraged ? "rgba(239, 68, 68, 0.78)" : "rgba(249, 115, 22, 0.42)";
        ctx.lineWidth = isEnraged ? 4.5 : 3.5;
        ctx.setLineDash([24, 14]);
        ctx.beginPath();
        ctx.arc(0, 0, 145, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        const frames = dragonSpriteSystem.apocalypse[animState] || dragonSpriteSystem.apocalypse.idle;
        const frameIdx = Math.floor((elapsedTime * 9)) % frames.length;
        const sprite = frames[frameIdx];
        const flyScale = b.flightState === "airborne" ? 1.7 : 1.45;

        ctx.save();
        ctx.rotate(b.facingAngle || 0);
        ctx.scale(flyScale, flyScale);
        drawNewDragon(isEnraged);
        ctx.restore();
        ctx.restore();

        // Vẽ bóng rồng khi đáp đất & khung cảnh báo chiêu thức chi tiết
        if (b.flightState === "landing") {
            const landProg = 1 - Math.max(0, b.flightTimer / 0.95);
            ctx.save();
            ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
            ctx.beginPath();
            ctx.ellipse(b.landingTargetX, b.landingTargetY, 185, 105, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#ef4444";
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.strokeStyle = "#facc15";
            ctx.beginPath();
            ctx.arc(b.landingTargetX, b.landingTargetY, 280 * Math.max(0.1, 1 - landProg), 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }
        if (b.activeSkill) {
            const sk = b.activeSkill;
            ctx.save();
            if (sk.charge > 0 && sk.type !== "cataclysm") {
                ctx.translate(b.x, b.y);
                ctx.rotate(sk.angle || b.facingAngle || 0);
                ctx.fillStyle = "rgba(239, 68, 68, 0.16)";
                ctx.strokeStyle = "rgba(248, 113, 113, 0.88)";
                ctx.lineWidth = 2.5;
                ctx.setLineDash([12, 7]);
                if (sk.type === "tail_sweep") {
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.arc(0, 0, 260, -1.05, 1.05);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                } else if (sk.type === "wing_gust") {
                    ctx.fillRect(20, -95, 430, 190);
                    ctx.strokeRect(20, -95, 430, 190);
                } else if (sk.type === "claw_slash") {
                    [-28, 0, 28].forEach((oy) => {
                        ctx.beginPath();
                        ctx.moveTo(24, oy * 0.6);
                        ctx.lineTo(240, oy);
                        ctx.stroke();
                    });
                } else {
                    ctx.beginPath();
                    ctx.moveTo(55, -24);
                    ctx.lineTo(480, -82);
                    ctx.lineTo(480, 82);
                    ctx.lineTo(55, 24);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                }
            } else if (sk.type === "flamethrower" && sk.charge <= 0) {
                ctx.translate(b.x, b.y);
                ctx.rotate(sk.angle);
                drawPixelFlame(55, 480, 22, 80, 8, 2.2 - sk.duration);
            } else if (sk.type === "cataclysm") {
                const prog = 1 - Math.max(0, sk.charge / 0.625);
                ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
                ctx.fillRect(player.x - canvas.width, player.y - canvas.height, canvas.width * 2, canvas.height * 2);
                ctx.strokeStyle = "#ef4444";
                ctx.lineWidth = 4;
                ctx.fillStyle = "rgba(220, 38, 38, 0.22)";
                ctx.beginPath();
                ctx.arc(sk.x, sk.y, sk.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.strokeStyle = "#facc15";
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(sk.x, sk.y, sk.radius * Math.max(0.08, 1 - prog), 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.restore();
        }

        return;
    } else if (b.tier === 7) {
        ctx.save();
        ctx.rotate(elapsedTime * 1.4);
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2.5;
        ctx.setLineDash([10, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, b.radius + 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = "#991b1b";
        ctx.beginPath();
        ctx.moveTo(-b.radius * 0.9, 6);
        ctx.lineTo(-b.radius * 1.25, b.radius * 1.15);
        ctx.lineTo(b.radius * 1.25, b.radius * 1.15);
        ctx.lineTo(b.radius * 0.9, 6);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#1e1b18";
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#facc15";
        ctx.stroke();

        ctx.fillStyle = "#facc15";
        ctx.fillRect(-4, -14, 8, 28);
        ctx.fillRect(-14, -4, 28, 8);
    } else if (b.tier === 8) {
        const enraged = b.hp <= b.maxHp * 0.5;
        const coreColor = enraged ? "#f97316" : "#38bdf8";
        const wingFlap = Math.sin(elapsedTime * 5) * 0.08;

        ctx.rotate(b.facingAngle || 0);

        // 2 cặp cánh năng lượng sau lưng
        [-1, 1].forEach((side) => {
            ctx.save();
            ctx.scale(1, side);
            ctx.rotate(wingFlap);
            ctx.fillStyle = enraged ? "rgba(249, 115, 22, 0.45)" : "rgba(56, 189, 248, 0.45)";
            ctx.beginPath();
            ctx.moveTo(-14, 18);
            ctx.lineTo(-46, 68);
            ctx.lineTo(-22, 54);
            ctx.lineTo(-34, 84);
            ctx.lineTo(-4, 42);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "#f8fafc";
            ctx.strokeStyle = "#b45309";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-10, 14);
            ctx.lineTo(-34, 52);
            ctx.lineTo(-14, 44);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        });

        // Hai cánh tay pháo trắng - đồng giật lùi khi bắn
        [-1, 1].forEach((side) => {
            const rec = side === -1 ? (b.recoilLeft || 0) : (b.recoilRight || 0);
            ctx.save();
            ctx.translate(10 - rec, side * 32);
            ctx.fillStyle = "#e2e8f0";
            ctx.strokeStyle = "#92400e";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(-8, -9, 44, 18, 5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = coreColor;
            ctx.fillRect(28, -6, 8, 12);
            ctx.restore();
        });

        // Thân giáp ngực & hai giáp vai trắng viền đồng
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-24, -30, 48, 60, 14);
        ctx.fill();
        ctx.stroke();

        // Lõi năng lượng giữa ngực
        ctx.shadowColor = coreColor;
        ctx.shadowBlur = 16;
        ctx.fillStyle = coreColor;
        ctx.beginPath();
        ctx.arc(4, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(4, 0, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Đầu robot có 2 ăng-ten & khe mắt phát sáng
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(16, 0, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillRect(10, -16, 12, 3);
        ctx.fillRect(10, 13, 12, 3);

        ctx.fillStyle = coreColor;
        ctx.fillRect(21, -6, 4, 12);

        // Vòng cảnh báo khi gồng Năng Lượng Hủy Diệt
        if ((b.ancientBeamCharge || 0) > 0) {
            ctx.strokeStyle = "#ef4444";
            ctx.lineWidth = 4;
            ctx.setLineDash([14, 8]);
            ctx.beginPath();
            ctx.moveTo(45, 0);
            ctx.lineTo(1500, 0);
            ctx.stroke();
            ctx.setLineDash([]);
        }
        ctx.restore();
        return;
    } else if (b.tier === 9) {
        bossAnim(b);
        drawNewSage();
        ctx.restore();
        return;
    } else {

        ctx.beginPath();
        ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#090d16";
        ctx.fill();

        ctx.lineWidth = 4;
        ctx.strokeStyle = "#a855f7";
        ctx.stroke();

        ctx.fillStyle = "#dc2626";
        ctx.fillRect(-b.radius * 0.85, -14, b.radius * 1.7, 9);
    }


    // Vương miện vàng nổi bật trên đỉnh
    ctx.fillStyle = "#facc15";
    ctx.strokeStyle = "#713f12";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-15, -b.radius + 2);
    ctx.lineTo(-9, -b.radius - 12);
    ctx.lineTo(0, -b.radius - 3);
    ctx.lineTo(9, -b.radius - 12);
    ctx.lineTo(15, -b.radius + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Đôi mắt Boss giận dữ
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.moveTo(-15, -7);
    ctx.lineTo(-4, -2);
    ctx.lineTo(-14, 1);
    ctx.closePath();
    ctx.moveTo(15, -7);
    ctx.lineTo(4, -2);
    ctx.lineTo(14, 1);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
}

function drawFortressAndNinjaEntities() {
    for (const tr of fortressTurrets) {
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, tr.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#1e293b";
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = "#f97316";
        ctx.stroke();

        const pct = Math.max(0, tr.hp / tr.maxHp);
        ctx.fillStyle = "rgba(0,0,0,0.75)";
        ctx.fillRect(tr.x - 24, tr.y - tr.radius - 11, 48, 5);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(tr.x - 24, tr.y - tr.radius - 11, 48 * pct, 5);
    }

    for (const lz of fortressLasers) {
        const endX = lz.x + Math.cos(lz.angle) * 1400;
        const endY = lz.y + Math.sin(lz.angle) * 1400;
        ctx.save();
        if (lz.warnTimer > 0) {
            ctx.strokeStyle = "rgba(251, 146, 60, 0.7)";
            ctx.lineWidth = 3;
            ctx.setLineDash([10, 10]);
        } else {
            ctx.strokeStyle = "#ef4444";
            ctx.lineWidth = 24;
            ctx.shadowColor = "#f97316";
            ctx.shadowBlur = 18;
        }
        ctx.beginPath();
        ctx.moveTo(lz.x, lz.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        if (lz.warnTimer <= 0) {
            ctx.strokeStyle = "#fef08a";
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.moveTo(lz.x, lz.y);
            ctx.lineTo(endX, endY);
            ctx.stroke();
        }
        ctx.restore();
    }

    for (const lw of lightningWalls) {
        ctx.save();
        ctx.strokeStyle = lw.warnTimer > 0 ? "rgba(56, 189, 248, 0.45)" : "#38bdf8";
        ctx.lineWidth = lw.warnTimer > 0 ? 3 : 8;
        if (lw.warnTimer > 0) ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.moveTo(lw.x1, lw.y1);
        ctx.lineTo(lw.x2, lw.y2);
        ctx.stroke();
        ctx.restore();
    }

    for (const cl of ninjaClones) {
        ctx.save();
        ctx.translate(cl.x, cl.y);

        ctx.beginPath();
        ctx.arc(0, 0, cl.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#090d16";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#a855f7";
        ctx.stroke();

        ctx.fillStyle = "#dc2626";
        ctx.fillRect(-cl.radius * 0.85, -14, cl.radius * 1.7, 9);

        ctx.fillStyle = "#facc15";
        ctx.strokeStyle = "#713f12";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-15, -cl.radius + 2);
        ctx.lineTo(-9, -cl.radius - 12);
        ctx.lineTo(0, -cl.radius - 3);
        ctx.lineTo(9, -cl.radius - 12);
        ctx.lineTo(15, -cl.radius + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.moveTo(-15, -7);
        ctx.lineTo(-4, -2);
        ctx.lineTo(-14, 1);
        ctx.closePath();
        ctx.moveTo(15, -7);
        ctx.lineTo(4, -2);
        ctx.lineTo(14, 1);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
    }

}

function drawDetailedSans() {

    if (!sansBoss) return;
    // 0. Khung thoại phong cách Undertale mở đầu & cuối trận của Sans
    let activeSpeech = null;
    let isDarkEyesMoment = false;
    if (sansBoss.outroStarted) {
        activeSpeech = {
            text: sansBoss.outroText,
            ratio: Math.min(1, ((sansBoss.outroMaxTimer || 4.2) - sansBoss.outroTimer) / 3.2)
        };
        isDarkEyesMoment = true;
    } else if ((sansBoss.introTimer || 0) > 0 && sansBoss.introLines) {
        const elapsedIntro = (sansBoss.introMaxTimer || 16.0) - sansBoss.introTimer;
        const curLine = sansBoss.introLines.find((l) => elapsedIntro >= l.start && elapsedIntro < l.end)
            || sansBoss.introLines[sansBoss.introLines.length - 1];
        if (curLine && elapsedIntro <= 15.3) {
            const lineDur = Math.max(0.1, curLine.end - curLine.start);
            activeSpeech = {
                text: curLine.text,
                ratio: Math.min(1, (elapsedIntro - curLine.start) / (lineDur * 0.78))
            };
            isDarkEyesMoment = Boolean(curLine.darkEyes);
        }
    }

    if (sansBoss.outroStarted) {
        ctx.save();
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(sansBoss.x - 16, sansBoss.y - 14);
        ctx.lineTo(sansBoss.x + 16, sansBoss.y + 18);
        ctx.stroke();
        ctx.restore();
    }

    if (activeSpeech) {
        ctx.save();
        const bw = 310;
        const bh = 74;
        const bx = sansBoss.x - bw * 0.5;
        const by = sansBoss.y - 118;
        ctx.fillStyle = "#000000";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.rect(bx, by, bw, bh);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 14px monospace";
        ctx.textAlign = "left";
        const visibleText = "* " + activeSpeech.text.slice(0, Math.max(1, Math.floor(activeSpeech.text.length * activeSpeech.ratio)));
        const words = visibleText.split(" ");
        let line = "";
        let ly = by + 24;
        for (const w of words) {
            const test = line + w + " ";
            if (ctx.measureText(test).width > bw - 22) {
                ctx.fillText(line, bx + 12, ly);
                line = w + " ";
                ly += 19;
            } else {
                line = test;
            }
        }
        ctx.fillText(line, bx + 12, ly);
        ctx.restore();
    }
    // 1. Tia Laser & Đầu Rồng Gaster Blaster

    for (const l of sansBoss.lasers) {
        if ((l.appearDelay || 0) > 0) continue;
        ctx.save();

        if (l.warnTimer > 0) {
            ctx.strokeStyle = "rgba(239, 68, 68, 0.75)";
            ctx.lineWidth = 3;
            ctx.setLineDash([10, 8]);
        } else {
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = l.width;
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = 22;
        }
        ctx.beginPath();
        ctx.moveTo(l.x1, l.y1);
        ctx.lineTo(l.x2, l.y2);
        ctx.stroke();
        ctx.restore();

        if (typeof l.blasterX === "number") {
            ctx.save();
            ctx.translate(l.blasterX, l.blasterY);
            ctx.rotate(l.blasterAngle || 0);
            ctx.fillStyle = "#f8fafc";
            ctx.strokeStyle = "#0f172a";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(22, 0);
            ctx.lineTo(-14, -18);
            ctx.lineTo(-8, 0);
            ctx.lineTo(-14, 18);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#38bdf8";
            ctx.beginPath();
            ctx.arc(4, -6, 3, 0, Math.PI * 2);
            ctx.arc(4, 6, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }


    // 2. Nhân vật Sans (Phong cách Vector chi tiết & sắc nét)
    ctx.save();
    const bobY = Math.sin(elapsedTime * 5) * 2;
    ctx.translate(sansBoss.x, sansBoss.y + bobY);

    // Bóng đổ dưới chân
    ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
    ctx.beginPath();
    ctx.ellipse(0, 26 - bobY, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Vòng hào quang linh hồn xanh cyan xoay nhẹ phía sau
    ctx.save();
    ctx.rotate(elapsedTime * 1.2);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Cổ lông mũ áo khoác màu xám nhạt
    ctx.fillStyle = "#cbd5e1";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 8, 21, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Áo khoác xanh dương đậm mở khóa giữa lộ áo thun trắng
    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.roundRect(-19, 8, 38, 17, 6);
    ctx.fill();
    ctx.stroke();

    // Áo thun trắng & Dây kéo khóa ở giữa
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(-5, 9, 10, 15);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-5, 9);
    ctx.lineTo(-5, 24);
    ctx.moveTo(5, 9);
    ctx.lineTo(5, 24);
    ctx.stroke();

    // Khối đầu lâu đặc trưng (Vòm sọ tròn + 2 gò má nhô nhẹ)
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -7, 16.5, Math.PI * 0.88, Math.PI * 2.12);
    ctx.quadraticCurveTo(20, 0, 15, 5);
    ctx.lineTo(10, 9);
    ctx.lineTo(-10, 9);
    ctx.lineTo(-15, 5);
    ctx.quadraticCurveTo(-20, 0, -16.5 * Math.cos(Math.PI * 0.12), -7 + 16.5 * Math.sin(Math.PI * 0.12));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Hốc mắt phải (Đen sâu + chấm trắng nhỏ)
    ctx.fillStyle = "#09090b";
    ctx.beginPath();
    ctx.ellipse(6.5, -6, 4.3, 4.8, -0.15, 0, Math.PI * 2);
    ctx.fill();
    if (!isDarkEyesMoment) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(6.5, -6, 1.3, 0, Math.PI * 2);
        ctx.fill();
    }

    // Hốc mắt trái (Tối đen ở câu thoại cuối, rực sáng xanh cyan / vàng khi vào trận)
    ctx.fillStyle = "#09090b";
    ctx.beginPath();
    ctx.ellipse(-6.5, -6, 4.5, 5, 0.15, 0, Math.PI * 2);
    ctx.fill();

    if (!isDarkEyesMoment) {
        const isSurging = sansBoss.soulMode === "blue" || (sansBoss.lasers && sansBoss.lasers.length > 0);
        const blinkBlue = Math.sin(elapsedTime * (isSurging ? 28 : 15)) > 0;
        const eyeGlowColor = blinkBlue ? "#38bdf8" : "#facc15";
        const pulse = (isSurging ? 5.2 : 4.2) + Math.sin(elapsedTime * 16) * 1.1;
        const flareLen = isSurging ? 22 + Math.sin(elapsedTime * 24) * 5 : 13 + Math.sin(elapsedTime * 14) * 3;

        ctx.save();
        ctx.translate(-6.5, -6);
        ctx.shadowColor = eyeGlowColor;
        ctx.shadowBlur = isSurging ? 24 : 16;
        ctx.fillStyle = eyeGlowColor;
        ctx.beginPath();
        ctx.arc(0, 0, pulse, 0, Math.PI * 2);
        ctx.fill();

        // Tia chữ thập lóe sáng nhấp nháy xanh/vàng
        ctx.globalAlpha = isSurging ? 0.92 : 0.68;
        ctx.beginPath();
        ctx.moveTo(-flareLen, 0);
        ctx.lineTo(0, -2.4);
        ctx.lineTo(flareLen, 0);
        ctx.lineTo(0, 2.4);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, -flareLen * 0.85);
        ctx.lineTo(2.4, 0);
        ctx.lineTo(0, flareLen * 0.85);
        ctx.lineTo(-2.4, 0);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;

        // Đuôi lửa năng lượng bay ngược lên từ mắt trái
        ctx.beginPath();
        ctx.moveTo(-3.5, 0);
        ctx.quadraticCurveTo(-11.5, -8 + Math.sin(elapsedTime * 18) * 3, -6.5, -16);
        ctx.quadraticCurveTo(-2.5, -8, 2.5, -2);
        ctx.closePath();
        ctx.fill();

        // Lõi mắt sáng trắng
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(0, 0, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    // Hốc mũi tam giác ngược
    ctx.fillStyle = "#09090b";
    ctx.beginPath();
    ctx.moveTo(0, -2.5);
    ctx.lineTo(-2.2, 1);
    ctx.lineTo(2.2, 1);
    ctx.closePath();
    ctx.fill();

    // Nụ cười nhe răng đặc trưng của Sans
    ctx.strokeStyle = "#09090b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, 3);
    ctx.quadraticCurveTo(0, 7.5, 10, 3);
    ctx.stroke();

    // Các kẻ răng dọc
    ctx.lineWidth = 1.4;
    [-6, -2, 2, 6].forEach((rx) => {
        ctx.beginPath();
        ctx.moveTo(rx, 3.2);
        ctx.lineTo(rx, 6.2);
        ctx.stroke();
    });

    ctx.restore();
}

function drawBossIndicators() {
    const targets = [];
    if (Array.isArray(enemies)) {
        enemies.forEach((e) => {
            if (!e || e.dead || e.hp <= 0) return;
            if (e.type === "curse") {
                targets.push({ x: e.x, y: e.y, name: "LỜI NGUYỀN", color: "#c084fc" });
            } else if (e.type === "weakness_seeker") {
                targets.push({ x: e.x, y: e.y, name: "TÌM ĐIỂM YẾU", color: "#f43f5e" });
            }
        });
    }

    if (Array.isArray(bosses)) {
        bosses.forEach((b) => {
            if (b) targets.push({ x: b.x, y: b.y, name: b.name || "BOSS", color: b.color || "#ef4444" });
        });
    }

     if (sansBoss) {
        targets.push({ x: sansBoss.x, y: sansBoss.y, name: sansBoss.name || "SANS", color: "#38bdf8" });
    }
    if (isOnline) {
        Object.values(remotePlayers).forEach((rp) => {
            if (!rp) return;
            const statusTag = rp.alive ? "" : " [CỨU!]";
            targets.push({
                x: rp.x,
                y: rp.y,
                name: `${rp.name || "Đồng đội"}${statusTag}`,
                color: rp.alive ? (rp.color || "#22c55e") : "#ef4444",
                isAlly: true
            });
        });
    }
    if (targets.length === 0) return;

    const zoom = getCameraZoom();
    const halfW = canvas.width * 0.5;
    const halfH = canvas.height * 0.5;
    const margin = 46;

    targets.forEach((bossObj) => {
        const dx = (bossObj.x - player.x) * zoom;
        const dy = (bossObj.y - player.y) * zoom;


        // Chỉ vẽ mũi tên khi Boss nằm ngoài khung hình camera hiện tại
        if (Math.abs(dx) <= halfW - 15 && Math.abs(dy) <= halfH - 15) return;

        const ang = Math.atan2(dy, dx);
        const cos = Math.cos(ang);
        const sin = Math.sin(ang);

        const maxX = halfW - margin;
        const maxY = halfH - margin;
        const scaleX = cos !== 0 ? Math.abs(maxX / cos) : Infinity;
        const scaleY = sin !== 0 ? Math.abs(maxY / sin) : Infinity;
        const t = Math.min(scaleX, scaleY);

        const ix = halfW + cos * t;
        const iy = halfH + sin * t;

        ctx.save();
        ctx.translate(ix, iy);

        // Vẽ mũi tên cảnh báo Boss xoay đúng hướng
        ctx.save();
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.moveTo(16, 0);
        ctx.lineTo(-11, -10);
        ctx.lineTo(-6, 0);
        ctx.lineTo(-11, 10);
        ctx.closePath();
        ctx.fillStyle = bossObj.color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#facc15";
        ctx.stroke();
        ctx.restore();

        // Nhãn tên & khoảng cách
        const distMeters = Math.round(Math.hypot(dx, dy) / 30);
        ctx.fillStyle = bossObj.isAlly ? bossObj.color : "#fef08a";
        ctx.font = "bold 11px Arial";
        ctx.textAlign = "center";
        const prefix = bossObj.isAlly ? "👤" : "⚠";
        ctx.fillText(`${prefix} ${bossObj.name} (${distMeters}m)`, 0, -16);


        ctx.restore();
    });
}
function drawInvertedBlueHeart(x, y, scale, crackStage) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, -scale); // Đảo ngược trái tim (đỉnh nhọn hướng lên trên)

    ctx.shadowColor = "#38bdf8";
    ctx.shadowBlur = 22;
    ctx.fillStyle = "#2563eb";
    ctx.strokeStyle = "#93c5fd";
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.bezierCurveTo(-24, 4, -26, -16, -11, -16);
    ctx.bezierCurveTo(-3, -16, 0, -9, 0, -6);
    ctx.bezierCurveTo(0, -9, 3, -16, 11, -16);
    ctx.bezierCurveTo(26, -16, 24, 4, 0, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    if (crackStage >= 1) {
        ctx.strokeStyle = "#020617";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(-4, 2);
        ctx.lineTo(3, 8);
        ctx.stroke();
    }
    if (crackStage >= 2) {
        ctx.beginPath();
        ctx.moveTo(-4, 2);
        ctx.lineTo(-13, -3);
        ctx.moveTo(3, 8);
        ctx.lineTo(11, 2);
        ctx.lineTo(15, 7);
        ctx.stroke();
    }
    if (crackStage >= 3) {
        ctx.beginPath();
        ctx.moveTo(0, 16);
        ctx.lineTo(-2, 10);
        ctx.lineTo(3, 8);
        ctx.moveTo(-9, -12);
        ctx.lineTo(-6, -4);
        ctx.stroke();
    }

    ctx.restore();
}

function drawSansDeathCutscene() {
    if (!sansDeathCutscene) return;
    const t = sansDeathCutscene.timer;
    const cx = canvas.width * 0.5;
    const cy = canvas.height * 0.5;

    // 1. Màn hình tối đen hoàn toàn từ 0s -> 4.3s, sau đó sáng dần từ 4.3s -> 5.8s
    let darkAlpha = 1;
    if (t < 0.35) {
        darkAlpha = t / 0.35;
    } else if (t > 4.3) {
        darkAlpha = Math.max(0, 1 - (t - 4.3) / 1.5);
    }

    ctx.save();
    ctx.fillStyle = `rgba(0, 0, 0, ${darkAlpha})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Sans hóa thành trái tim xanh dương đảo ngược bay ra giữa (0s -> 1.3s) và nứt dần (1.3s -> 3.1s)
    if (!sansDeathCutscene.shattered) {
        const moveRatio = Math.min(1, t / 1.3);
        const ease = 1 - Math.pow(1 - moveRatio, 3);
        const zoom = getCameraZoom();
        const startScreenX = canvas.width * 0.5 + (sansDeathCutscene.startX - player.x) * zoom;
        const startScreenY = canvas.height * 0.5 + (sansDeathCutscene.startY - player.y) * zoom;

        let hx = startScreenX + (cx - startScreenX) * ease;
        let hy = startScreenY + (cy - startScreenY) * ease;

        let crackStage = 0;
        if (t >= 1.3 && t < 1.9) crackStage = 1;
        else if (t >= 1.9 && t < 2.5) crackStage = 2;
        else if (t >= 2.5) crackStage = 3;

        if (crackStage > 0) {
            const shake = crackStage * 2.2;
            hx += (Math.random() - 0.5) * shake * 2;
            hy += (Math.random() - 0.5) * shake * 2;
        }

        drawInvertedBlueHeart(hx, hy, 1.35, crackStage);
    }

    // 3. Các mảnh vỡ trái tim xanh dương bay tỏa ra (3.1s -> 4.5s)
    if (sansDeathCutscene.shattered) {
        for (const sh of sansDeathCutscene.shards) {
            if (sh.alpha <= 0) continue;
            ctx.save();
            ctx.translate(sh.x, sh.y);
            ctx.rotate(sh.rot);
            ctx.globalAlpha = sh.alpha;
            ctx.fillStyle = sh.color;
            ctx.beginPath();
            ctx.moveTo(0, -sh.size);
            ctx.lineTo(sh.size * 0.85, sh.size * 0.7);
            ctx.lineTo(-sh.size * 0.85, sh.size * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
    }

    ctx.restore();
}

function getCameraZoom() {
    return isTouchDevice ? 0.68 : 1.0;
}

function drawWorld() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const zoom = getCameraZoom();
    const viewW = canvas.width / zoom;
    const viewH = canvas.height / zoom;
    const camX = player.x - viewW * 0.5;
    const camY = player.y - viewH * 0.5;

    ctx.save();
    const allowShake = gameSettings.screenShake && screenShakeTimer > 0;
    const shakeX = allowShake ? (Math.random() - 0.5) * screenShakeIntensity : 0;
    const shakeY = allowShake ? (Math.random() - 0.5) * screenShakeIntensity : 0;
    ctx.scale(zoom, zoom);
    ctx.translate(-camX + shakeX, -camY + shakeY);
    // Nền trắng Lãnh Địa Tọa Sát Bát Đồ (Hakari)
    if (characterCombatState.hakariDomainTimer > 0) {
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(camX - 100, camY - 100, viewW + 200, viewH + 200);
    }
    // Nền bản đồ: cỏ pixel có hoa, đá, nấm (tắt bằng gameSettings.prettyMap = false thì dùng lưới cũ)
    if (characterCombatState.hakariDomainTimer <= 0 && gameSettings.prettyMap !== false) {
        drawPixelMap(camX, camY, viewW, viewH);
    } else {
        // Lưới nền bản đồ
        const gridSize = 60;
        const startX = Math.floor(camX / gridSize) * gridSize;
        const startY = Math.floor(camY / gridSize) * gridSize;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
        ctx.lineWidth = 1;
        for (let x = startX; x < camX + canvas.width + gridSize; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, camY);
            ctx.lineTo(x, camY + canvas.height);
            ctx.stroke();
        }
        for (let y = startY; y < camY + canvas.height + gridSize; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(camX, y);
            ctx.lineTo(camX + canvas.width, y);
            ctx.stroke();
        }
    }

    // Đấu trường hình chữ nhật 4 cạnh của Sans
    if (sansArena) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 5;
        ctx.strokeRect(
            sansArena.cx - sansArena.halfW,
            sansArena.cy - sansArena.halfH,
            sansArena.halfW * 2,
            sansArena.halfH * 2
        );
    }

    // Đồng xu vàng rơi trên mặt đất
    for (const coin of groundCoins) {
        ctx.save();
        ctx.translate(coin.x, coin.y);
        const scaleX = Math.max(0.25, Math.abs(Math.cos(coin.spin)));
        ctx.scale(scaleX, 1);
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fillStyle = "#facc15";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#fef08a";
        ctx.stroke();
        ctx.restore();
    }

    // Rương kho báu (2 sao viền xanh dương, 3 sao viền đỏ)
    for (const c of chests) {
        if (drawChestSprite(c)) continue;
        ctx.fillStyle = c.tier === 3 ? "#b91c1c" : c.tier === 2 ? "#0284c7" : "#eab308";
        ctx.fillRect(c.x - c.radius, c.y - c.radius * 0.8, c.radius * 2, c.radius * 1.6);
        ctx.strokeStyle = c.tier === 3 ? "#ef4444" : c.tier === 2 ? "#38bdf8" : "#ffffff";
        ctx.lineWidth = c.tier >= 2 ? 3.5 : 2;
        ctx.strokeRect(c.x - c.radius, c.y - c.radius * 0.8, c.radius * 2, c.radius * 1.6);
        ctx.fillStyle = "#fef08a";
        ctx.fillRect(c.x - 3, c.y - 3, 6, 6);
    }



    // Đồng minh chi tiết
    drawDetailedAllies();

    // 1. Vẽ Bù nhìn (cọc gỗ, mũ rơm, thanh máu)
    for (const sc of scarecrows) {
        if (sc.hp <= 0) continue;
        ctx.save();
        ctx.translate(sc.x, sc.y);
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, 18); ctx.moveTo(-14, -4); ctx.lineTo(14, -4); ctx.stroke();
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath(); ctx.arc(0, -12, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#d97706";
        ctx.beginPath(); ctx.moveTo(-13, -15); ctx.lineTo(13, -15); ctx.lineTo(0, -25); ctx.closePath(); ctx.fill();
        const w = 34;
        ctx.fillStyle = "rgba(15,23,42,0.85)"; ctx.fillRect(-w * 0.5, -33, w, 4);
        ctx.fillStyle = "#facc15"; ctx.fillRect(-w * 0.5, -33, w * Math.max(0, sc.hp / sc.maxHp), 4);
        ctx.restore();
    }

    // 2. Vẽ Bom đặt dưới chân (nhấp nháy đỏ + vòng tầm nổ mờ)
    for (const lm of landmines) {
        const blink = Math.sin(elapsedTime * 16) > 0;
        ctx.save();
        ctx.beginPath(); ctx.arc(lm.x, lm.y, lm.radius, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(239, 68, 68, 0.22)"; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(lm.x, lm.y, 9, 0, Math.PI * 2);
        ctx.fillStyle = "#1e293b"; ctx.fill();
        ctx.beginPath(); ctx.arc(lm.x, lm.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = blink ? "#ef4444" : "#7f1d1d"; ctx.fill();
        ctx.restore();
    }

    // 3. Vẽ Phân thân (ngoại hình giống người chơi, tông xanh ngọc bán trong suốt)
    for (const cl of clones) {
        if (cl.hp <= 0) continue;
        ctx.save();
        ctx.globalAlpha = 0.85;
        drawPlayerEntity({ x: cl.x, y: cl.y, angle: cl.angle, alive: true, name: "Phân thân" }, false);
        ctx.restore();
    }

    // 4. Vẽ Thiên thạch đang lao từ trên trời xuống & Sóng nổ lửa (Thiên thạch + Bom)
    for (const m of meteors) {
        const prog = 1 - Math.max(0, m.timer / (m.maxTimer || 0.75));
        ctx.save();
        ctx.beginPath(); ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(249, 115, 22, ${0.12 + prog * 0.18})`; ctx.fill();
        ctx.strokeStyle = "#f97316"; ctx.lineWidth = 2; ctx.stroke();
        const ms = window._fxSheets && window._fxSheets.meteor;
        if (ms && ms.ready) {
            drawMeteorSheet(m.x, m.y, m.radius, Math.min(FX_METEOR_IMPACT - 1, Math.floor(prog * FX_METEOR_IMPACT)));
        } else {
            const dropY = m.y - (1 - prog) * 380;
            const dropX = m.x + (1 - prog) * 140;
            ctx.beginPath(); ctx.arc(dropX, dropY, 16, 0, Math.PI * 2);
            ctx.fillStyle = "#ea580c"; ctx.fill();
        }
        ctx.restore();
    }
    // Vết cháy đen trên sàn sau khi nổ mìn
    for (const sm of scorchMarks) {
        const a = Math.min(0.68, (sm.life / sm.maxLife) * 0.75);
        ctx.save();
        const sg = ctx.createRadialGradient(sm.x, sm.y, 4, sm.x, sm.y, sm.radius * 0.85);
        sg.addColorStop(0, `rgba(10, 10, 12, ${a})`);
        sg.addColorStop(0.65, `rgba(28, 25, 23, ${a * 0.65})`);
        sg.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sm.x, sm.y, sm.radius * 0.85, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    for (const ex of explosions) {
        const p = 1 - Math.max(0, ex.timer / ex.maxTimer);
        ctx.save();
        if (ex.type === "mine_5step") {
            drawMineBlast(ex);
        } else if (ex.spriteBoom && FX5.boom.ready) {
            // đã vẽ bằng sprite đạn nổ
        } else if (ex.sheet && ex.type === "meteor" && drawMeteorBlastCircle(ex, p)) {
            // đã vẽ vụ nổ thiên thạch hình tròn
        } else if (ex.sheet && drawMeteorSheet(ex.x, ex.y, ex.radius, Math.min(FX_METEOR_END - 1, FX_METEOR_IMPACT + Math.floor(p * (FX_METEOR_END - FX_METEOR_IMPACT))))) {
            // đã vẽ bằng sprite thiên thạch (nổ + khói)
        } else {
            ctx.beginPath(); ctx.arc(ex.x, ex.y, ex.radius * (0.35 + p * 0.65), 0, Math.PI * 2);
            ctx.fillStyle = ex.type === "angel"
                ? `rgba(250, 204, 21, ${(1 - p) * 0.35})`
                : ex.type === "meteor"
                    ? `rgba(249, 115, 22, ${(1 - p) * 0.45})`
                    : `rgba(239, 68, 68, ${(1 - p) * 0.45})`;
            ctx.fill();
            ctx.lineWidth = 4 * (1 - p);
            ctx.strokeStyle = `rgba(254, 240, 138, ${1 - p})`; ctx.stroke();
        }
        ctx.restore();
    }



    // Vòng phép Phù thủy (chỉ vẽ, logic nổ đã xử lý trong updateEnemies)
     // Vòng phép Phù thủy (Hiệu ứng sấm sét)
    for (const wm of witchMarks) {
        const now = performance.now() * 0.008;
        const progress = Math.max(0, Math.min(1, 1 - wm.timer / 1.1));
        ctx.save();

        // Nền điện áp tích tụ bên trong vòng phép
        const grad = ctx.createRadialGradient(wm.x, wm.y, wm.radius * 0.1, wm.x, wm.y, wm.radius);
        grad.addColorStop(0, "rgba(236, 72, 153, 0.08)");
        grad.addColorStop(0.7, "rgba(192, 132, 252, 0.25)");
        grad.addColorStop(1, "rgba(56, 189, 248, 0.45)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(wm.x, wm.y, wm.radius, 0, Math.PI * 2);
        ctx.fill();

        // Viền ngoài răng cưa điện giật
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        const segs = 28;
        for (let s = 0; s <= segs; s++) {
            const ang = (Math.PI * 2 * s) / segs + now;
            const jitter = (Math.random() - 0.5) * 7;
            const px = wm.x + Math.cos(ang) * (wm.radius + jitter);
            const py = wm.y + Math.sin(ang) * (wm.radius + jitter);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Vòng thu hẹp báo sắp nổ sét
        ctx.strokeStyle = "#f472b6";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(wm.x, wm.y, wm.radius * (1 - progress * 0.85), 0, Math.PI * 2);
        ctx.stroke();

        // 4 tia sấm sét phóng từ tâm ra viền
        for (let b = 0; b < 4; b++) {
            const baseAng = now * 1.6 + (Math.PI * 2 * b) / 4;
            ctx.strokeStyle = b % 2 === 0 ? "#e879f9" : "#38bdf8";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(wm.x, wm.y);
            for (let step = 1; step <= 3; step++) {
                const dist = (wm.radius * step) / 3;
                const spread = step < 3 ? (Math.random() - 0.5) * 16 : 0;
                const bx = wm.x + Math.cos(baseAng) * dist - Math.sin(baseAng) * spread;
                const by = wm.y + Math.sin(baseAng) * dist + Math.cos(baseAng) * spread;
                ctx.lineTo(bx, by);
            }
            ctx.stroke();

            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 1;
            ctx.stroke();
        }
        ctx.restore();
    }



    // Vẽ Thiên thạch Boss 4
    for (const em of enemyMeteors) {
        const prog = 1 - Math.max(0, em.timer / em.maxTimer);
        ctx.save();
        ctx.beginPath(); ctx.arc(em.x, em.y, em.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 38, 38, ${0.15 + prog * 0.25})`; ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.5; ctx.stroke();
        if (!drawMeteorSheet(em.x, em.y, em.radius, Math.min(FX_METEOR_IMPACT - 1, Math.floor(prog * FX_METEOR_IMPACT)))) {
            const dropY = em.y - (1 - prog) * 360;
            ctx.beginPath(); ctx.arc(em.x, dropY, 18, 0, Math.PI * 2);
            ctx.fillStyle = "#7f1d1d"; ctx.fill();
            ctx.strokeStyle = "#fca5a5"; ctx.lineWidth = 2; ctx.stroke();
        }
        ctx.restore();
    }

    // Vẽ Phi tiêu tam giác
    for (const sh of shurikens) {
        ctx.save();
        ctx.translate(sh.x, sh.y);
        ctx.rotate(sh.rot);
        drawPolygon(3, 12, 0);
        ctx.fillStyle = "#e2e8f0"; ctx.fill();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
    }

    // Vẽ Cục năng lượng bảo vệ bay quanh người chơi
    for (const orb of energyOrbs) {
        const ox = player.x + Math.cos(orb.angle) * orb.radius;
        const oy = player.y + Math.sin(orb.angle) * orb.radius;
        ctx.save();
        ctx.beginPath(); ctx.arc(ox, oy, 9, 0, Math.PI * 2);
        ctx.fillStyle = "#38bdf8"; ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
    }
    // Vẽ tụ lực & quả cầu Hư Thức Tử (Gojo): 2 cục Xanh & Đỏ hội tụ sau lưng -> cục Tím to dần
    if (characterCombatState.purpleChargeTimer > 0) {
        const prog = Math.min(1, Math.max(0, 1 - characterCombatState.purpleChargeTimer / 3.0));
        const backX = player.x - Math.cos(player.angle) * 34;
        const backY = player.y - Math.sin(player.angle) * 34;
        const perpX = -Math.sin(player.angle);
        const perpY = Math.cos(player.angle);

        ctx.save();
        if (prog < 0.55) {
            // Giai đoạn 1 (0 -> 1.65s): 2 quả cầu Xanh (Thương) & Đỏ (Hách) tiến lại chạm nhau phía sau lưng
            const mergeRatio = prog / 0.55;
            const sep = 46 * (1 - mergeRatio);
            const orbR = 11 + mergeRatio * 5;

            const blueX = backX + perpX * sep;
            const blueY = backY + perpY * sep;
            const redX = backX - perpX * sep;
            const redY = backY - perpY * sep;

            // Quả cầu Xanh Dương (Thương)
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = 18;
            ctx.fillStyle = "#0ea5e9";
            ctx.beginPath();
            ctx.arc(blueX, blueY, orbR, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#e0f2fe";
            ctx.beginPath();
            ctx.arc(blueX, blueY, orbR * 0.45, 0, Math.PI * 2);
            ctx.fill();

            // Quả cầu Đỏ (Hách)
            ctx.shadowColor = "#ef4444";
            ctx.shadowBlur = 18;
            ctx.fillStyle = "#dc2626";
            ctx.beginPath();
            ctx.arc(redX, redY, orbR, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fee2e2";
            ctx.beginPath();
            ctx.arc(redX, redY, orbR * 0.45, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Giai đoạn 2 (1.65s -> 3.0s): Nhập thành quả cầu Tím khổng lồ to dần trước khi bắn
            const growRatio = (prog - 0.55) / 0.45;
            const purpleR = 16 + growRatio * 34;

            ctx.shadowColor = "#c084fc";
            ctx.shadowBlur = 26;
            const pGrad = ctx.createRadialGradient(backX, backY, 4, backX, backY, purpleR);
            pGrad.addColorStop(0, "#ffffff");
            pGrad.addColorStop(0.35, "#e879f9");
            pGrad.addColorStop(0.75, "#7e22ce");
            pGrad.addColorStop(1, "rgba(88, 28, 135, 0.2)");

            ctx.fillStyle = pGrad;
            ctx.beginPath();
            ctx.arc(backX, backY, purpleR, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "#f0abfc";
            ctx.lineWidth = 2.5;
            ctx.stroke();
        }
        ctx.restore();
    }
    for (const hpOrb of hollowPurples) {
        ctx.save();
        ctx.translate(hpOrb.x, hpOrb.y);
        const bhGrad = ctx.createRadialGradient(0, 0, 14, 0, 0, hpOrb.radius * 1.35);
        bhGrad.addColorStop(0, "#090414");
        bhGrad.addColorStop(0.48, "#7e22ce");
        bhGrad.addColorStop(0.78, "rgba(192, 132, 252, 0.55)");
        bhGrad.addColorStop(1, "rgba(88, 28, 135, 0)");
        ctx.fillStyle = bhGrad;
        ctx.beginPath();
        ctx.arc(0, 0, hpOrb.radius * 1.35, 0, Math.PI * 2);
        ctx.fill();

        ctx.rotate(hpOrb.rot);
        ctx.beginPath();
        ctx.arc(0, 0, hpOrb.radius * 0.72, 0, Math.PI * 2);
        ctx.fillStyle = "#581c87";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#e879f9";
        ctx.stroke();

        for (let s = 0; s < 6; s++) {
            const a = (Math.PI * 2 * s) / 6;
            ctx.strokeStyle = s % 2 === 0 ? "#38bdf8" : "#f5d0fe";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * 22, Math.sin(a) * 22);
            ctx.lineTo(Math.cos(a + 0.35) * (hpOrb.radius + 14), Math.sin(a + 0.35) * (hpOrb.radius + 14));
            ctx.stroke();
        }
        ctx.restore();
    }


    // Vẽ Linh hồn hắc ám (Thu phục linh hồn)
    for (const sa of soulAllies) {
        ctx.save();
        ctx.translate(sa.x, sa.y);
        ctx.beginPath(); ctx.arc(0, 0, sa.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#09090b"; ctx.fill();
        ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = "#e879f9";
        ctx.beginPath(); ctx.arc(-4, -2, 2.3, 0, Math.PI * 2); ctx.arc(4, -2, 2.3, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    // Vẽ Minidrone trang bị
    for (const dr of equipExtraDrones) {
        ctx.save();
        ctx.beginPath(); ctx.arc(dr.x, dr.y, 9, 0, Math.PI * 2);
        ctx.fillStyle = "#16a34a"; ctx.fill();
        ctx.strokeStyle = "#bbf7d0"; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
    }

    // Vẽ Robot băng & vùng làm chậm 50%
    if (equipFreezeBot) {
        ctx.save();
        ctx.beginPath(); ctx.arc(equipFreezeBot.x, equipFreezeBot.y, equipFreezeBot.slowRadius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.08)"; ctx.fill();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.35)"; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(equipFreezeBot.x, equipFreezeBot.y, 14, 0, Math.PI * 2);
        ctx.fillStyle = "#0284c7"; ctx.fill();
        ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.restore();
    }

    // Vẽ 3 Robot vàng trang bị
    for (const gb of equipGoldBots) {
        ctx.save();
        ctx.beginPath(); ctx.arc(gb.x, gb.y, 12, 0, Math.PI * 2);
        ctx.fillStyle = "#eab308"; ctx.fill();
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
    }
    // Vẽ bãi tơ nhện & trứng nhện trên mặt đất
    for (const w of spiderWebs) {
        ctx.save();
        ctx.beginPath(); ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(226, 232, 240, 0.22)"; ctx.fill();
        ctx.strokeStyle = "rgba(248, 250, 252, 0.65)"; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.restore();
    }
    for (const eg of spiderEggs) {
        ctx.save();
        ctx.beginPath(); ctx.arc(eg.x, eg.y, 9, 0, Math.PI * 2);
        ctx.fillStyle = "#f8fafc"; ctx.fill();
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
    }

    // Quái chi tiết + hiệu ứng đặc biệt (Khiên gương, Vòng Boom, Sương băng, Dây liên kết)
    for (const e of enemies) {
        if (e.type === "frost_wisp") {
            ctx.save();
            ctx.beginPath(); ctx.arc(e.x, e.y, 440, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(56, 189, 248, 0.10)"; ctx.fill();
            ctx.strokeStyle = "rgba(56, 189, 248, 0.4)"; ctx.lineWidth = 1.5; ctx.stroke();
            ctx.restore();
        } else if (e.type === "suicide_bomber" && e.bomberTriggered) {

            ctx.save();
            ctx.beginPath(); ctx.arc(e.x, e.y, 110, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(239, 68, 68, 0.22)"; ctx.fill();
            ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.5; ctx.stroke();
            ctx.restore();
        } else if (e.type === "soul_linker") {
            const near = enemies
                .filter((cand) => !cand.dead && cand.type !== "soul_linker" && Math.hypot(cand.x - e.x, cand.y - e.y) <= 300)
                .sort((a, b) => Math.hypot(a.x - e.x, a.y - e.y) - Math.hypot(b.x - e.x, b.y - e.y))
                .slice(0, 3);
            ctx.save();
            near.forEach((m) => {
                const dist = Math.hypot(m.x - e.x, m.y - e.y);
                const ang = Math.atan2(m.y - e.y, m.x - e.x);
                const links = Math.max(2, Math.floor(dist / 13));
                for (let k = 0; k <= links; k++) {
                    const lx = e.x + Math.cos(ang) * (k * 13);
                    const ly = e.y + Math.sin(ang) * (k * 13);
                    ctx.save();
                    ctx.translate(lx, ly);
                    ctx.rotate(ang);
                    ctx.strokeStyle = k % 2 === 0 ? "#cbd5e1" : "#a855f7";
                    ctx.lineWidth = 2.2;
                    ctx.beginPath();
                    ctx.ellipse(0, 0, 5.5, 2.8, 0, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.restore();
                }
            });
            ctx.restore();
        }
        drawDetailedEnemy(e);
        if (e.scorchTimer > 0) {
            const sa = Math.min(0.82, e.scorchTimer * 0.7);
            ctx.save();
            const sgr = ctx.createRadialGradient(e.x, e.y, e.radius * 0.2, e.x, e.y, e.radius * 1.08);
            sgr.addColorStop(0, `rgba(8, 8, 10, ${sa})`);
            sgr.addColorStop(0.85, `rgba(20, 18, 18, ${sa * 0.9})`);
            sgr.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = sgr;
            ctx.beginPath();
            ctx.arc(e.x, e.y, e.radius * 1.08, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
    if (gate30kCutscene) {
        const g = gate30kCutscene;
        const prog = Math.min(1, g.timer / g.duration);
        const openScale = prog < 0.18 ? prog / 0.18 : prog > 0.85 ? Math.max(0, (1 - prog) / 0.15) : 1;
        const gateR = 230 * openScale;
        const spin = performance.now() * 0.004;

        ctx.save();
        ctx.translate(g.cx, g.cy);

        // Hào quang tối & vòng xoáy hư không khổng lồ
        const voidGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, Math.max(12, gateR * 1.35));
        voidGrad.addColorStop(0, "rgba(9, 9, 11, 0.98)");
        voidGrad.addColorStop(0.55, "rgba(126, 34, 206, 0.75)");
        voidGrad.addColorStop(0.85, "rgba(239, 68, 68, 0.45)");
        voidGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = voidGrad;
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(12, gateR * 1.35), 0, Math.PI * 2);
        ctx.fill();

        // 3 vòng cổ ngữ xoay ngược chiều
        [
            { r: gateR, color: "#ef4444", w: 6, dir: 1 },
            { r: gateR * 0.78, color: "#e879f9", w: 4.5, dir: -1.4 },
            { r: gateR * 0.55, color: "#facc15", w: 3.5, dir: 2.0 }
        ].forEach((ring) => {
            if (ring.r <= 4) return;
            ctx.save();
            ctx.rotate(spin * ring.dir);
            ctx.strokeStyle = ring.color;
            ctx.shadowColor = ring.color;
            ctx.shadowBlur = 22;
            ctx.lineWidth = ring.w;
            ctx.setLineDash([22, 12]);
            ctx.beginPath();
            ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        });

        // Tia sét không gian phóng quanh viền cổng
        for (let s = 0; s < 6; s++) {
            const a = spin * 1.8 + (Math.PI * 2 * s) / 6;
            ctx.strokeStyle = "#f5d0fe";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * gateR * 0.3, Math.sin(a) * gateR * 0.3);
            ctx.lineTo(Math.cos(a + 0.25) * gateR * 1.08, Math.sin(a + 0.25) * gateR * 1.08);
            ctx.stroke();
        }
        ctx.restore();
    }

    for (const b of bosses) {
        drawDetailedBoss(b);
    }
    updateAndDrawBossDeathEffects(0.016);
    drawFortressAndNinjaEntities();

    for (const tr of ancientTrails) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, tr.life / tr.maxLife) * 0.45;
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, tr.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    for (const ms of ancientMissiles) {
        const prog = 1 - Math.max(0, ms.timer / ms.maxTimer);
        ctx.save();
        ctx.beginPath();
        ctx.arc(ms.x, ms.y, ms.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${0.15 + prog * 0.25})`;
        ctx.fill();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        const dropY = ms.y - (1 - prog) * 420;
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2;
        ctx.fillRect(ms.x - 6, dropY - 16, 12, 32);
        ctx.strokeRect(ms.x - 6, dropY - 16, 12, 32);
        ctx.restore();
    }
    for (const bm of ancientBeams) {
        const a = Math.max(0, bm.life / bm.maxLife);
        const ex = bm.x + Math.cos(bm.angle) * 1600;
        const ey = bm.y + Math.sin(bm.angle) * 1600;
        ctx.save();
        ctx.strokeStyle = `rgba(56, 189, 248, ${a})`;
        ctx.lineWidth = 88 * a;
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 28;
        ctx.beginPath();
        ctx.moveTo(bm.x, bm.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 255, 255, ${a})`;
        ctx.lineWidth = 36 * a;
        ctx.stroke();
        ctx.restore();
    }

    for (const orb of sageOrbs) {
        const p = Math.min(1, Math.max(0, orb.timer / orb.duration));
        const r = orb.radius;
        if (drawSageCircleSprite(orb, p)) continue;

        const drawMagicRing = (yOffset, scaleR, alpha, spinDir = 1) => {
            if (alpha <= 0.01 || scaleR <= 0.02) return;
            ctx.save();
            ctx.translate(orb.x, orb.y + yOffset);
            ctx.scale(1, 0.42);
            ctx.rotate(elapsedTime * 5.5 * spinDir);

            const rr = r * scaleR;
            ctx.shadowColor = "#a855f7";
            ctx.shadowBlur = 14;
            ctx.strokeStyle = `rgba(192, 132, 252, ${alpha})`;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.arc(0, 0, rr, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = `rgba(245, 208, 254, ${alpha * 0.9})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(0, 0, rr * 0.72, 0, Math.PI * 2);
            ctx.stroke();

            // Sao 6 cánh bên trong vòng ma thuật
            for (let t = 0; t < 2; t++) {
                ctx.beginPath();
                for (let k = 0; k < 3; k++) {
                    const a = (Math.PI * 2 * k) / 3 + (t * Math.PI) / 3;
                    const px = Math.cos(a) * rr * 0.94;
                    const py = Math.sin(a) * rr * 0.94;
                    if (k === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.closePath();
                ctx.stroke();
            }
            ctx.restore();
        };

        ctx.save();
        // Giai đoạn 1 (0% -> 58%): Vòng tròn ma thuật tím mở rộng dần dưới mặt đất
        if (p < 0.58) {
            const chargeP = p / 0.58;
            const ringScale = 0.25 + 0.75 * (1 - Math.pow(1 - chargeP, 2));
            drawMagicRing(0, ringScale, Math.min(1, chargeP * 2.2), 1);

            // Tia dẫn năng lượng nhỏ giáng xuống trước khi bùng nổ (45% -> 58%)
            if (p >= 0.45) {
                const preP = (p - 0.45) / 0.13;
                const h = 340 * preP;
                ctx.strokeStyle = `rgba(245, 208, 254, ${preP})`;
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(orb.x, orb.y - 340);
                ctx.lineTo(orb.x, orb.y - 340 + h);
                ctx.stroke();
            }
        } else {
            // Giai đoạn 2 & 3 (58% -> 100%): Bùng nổ cột sáng 3 tầng vòng ma thuật rồi thu hẹp dần
            const bp = (p - 0.58) / 0.42;
            const widthFactor = bp < 0.25 ? (0.65 + (bp / 0.25) * 0.35) : Math.max(0.05, 1 - (bp - 0.25) / 0.75);
            const alpha = bp < 0.7 ? 1 : Math.max(0, (1 - bp) / 0.3);
            const beamW = r * 0.85 * widthFactor;
            const beamTop = orb.y - 340;

            // Quầng sáng tím bao quanh cột
            const outerGrad = ctx.createLinearGradient(orb.x - beamW * 1.6, 0, orb.x + beamW * 1.6, 0);
            outerGrad.addColorStop(0, "rgba(147, 51, 234, 0)");
            outerGrad.addColorStop(0.25, `rgba(168, 85, 247, ${alpha * 0.65})`);
            outerGrad.addColorStop(0.5, `rgba(232, 121, 249, ${alpha * 0.9})`);
            outerGrad.addColorStop(0.75, `rgba(168, 85, 247, ${alpha * 0.65})`);
            outerGrad.addColorStop(1, "rgba(147, 51, 234, 0)");
            ctx.fillStyle = outerGrad;
            ctx.fillRect(orb.x - beamW * 1.6, beamTop, beamW * 3.2, 340);

            // Lõi cột sáng trắng tinh khiết ở giữa
            const coreGrad = ctx.createLinearGradient(orb.x - beamW * 0.65, 0, orb.x + beamW * 0.65, 0);
            coreGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
            coreGrad.addColorStop(0.35, `rgba(255, 255, 255, ${alpha})`);
            coreGrad.addColorStop(0.65, `rgba(255, 255, 255, ${alpha})`);
            coreGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.fillStyle = coreGrad;
            ctx.fillRect(orb.x - beamW * 0.65, beamTop, beamW * 1.3, 340);

            // 3 vòng tròn ma thuật xếp tầng dọc theo cột sáng (giống hệt hàng 4-5 trong ảnh)
            drawMagicRing(0, 1.05 * (0.4 + 0.6 * widthFactor), alpha, 1);
            drawMagicRing(-115, 0.88 * (0.4 + 0.6 * widthFactor), alpha * 0.92, -1.3);
            drawMagicRing(-230, 0.72 * (0.4 + 0.6 * widthFactor), alpha * 0.85, 1.6);

            // Hạt năng lượng tím-trắng bay xoáy quanh cột sáng
            for (let s = 0; s < 10; s++) {
                const sy = orb.y - ((bp * 360 + s * 34) % 330);
                const sx = orb.x + Math.sin(bp * 12 + s * 1.9) * (beamW * 1.35 + 10);
                ctx.fillStyle = s % 2 === 0 ? `rgba(255, 255, 255, ${alpha})` : `rgba(216, 180, 254, ${alpha})`;
                ctx.beginPath();
                ctx.arc(sx, sy, 2.5 * alpha + 0.8, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.restore();
    }

    dragonPortals.forEach((p) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(p.scale, p.scale);
        const ps = window._fxSheets && window._fxSheets.portal;
        if (ps && ps.ready) {
            const cw = ps.img.width / ps.cols;
            const ch = ps.img.height / ps.rows;
            const f = Math.floor(elapsedTime * 36) % ps.frames;
            const sx = (f % ps.cols) * cw;
            const sy = Math.floor(f / ps.cols) * ch;
            const pk = 1.2; // giữ đúng tỉ lệ ảnh, tâm cổng (77,64) đặt tại điểm sinh rồng
            ctx.drawImage(ps.img, sx, sy, cw, ch, -77 * pk, -64 * pk, cw * pk, ch * pk);
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, 38, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(168, 85, 247, 0.75)";
            ctx.fill();
        }
        ctx.restore();
    });

    dragonEffects.forEach((ef) => {
        ctx.save();
        const alpha = ef.maxLife ? Math.max(0, ef.life / ef.maxLife) : 1;
        if (ef.type === "charge_particle") {
            const p = 1 - alpha;
            const px = ef.x + (ef.tx - ef.x) * p;
            const py = ef.y + (ef.ty - ef.y) * p;
            ctx.fillStyle = ef.color || "#ff9100";
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(px, py, 4.5 * alpha + 1.5, 0, Math.PI * 2);
            ctx.fill();
        } else if (ef.type === "char_corpse") {
            const age = ef.maxLife - ef.life;
            const sh = age < 0.35 ? 3 : 0.6;
            const cx = ef.x + (Math.random() - 0.5) * sh;
            const cy = ef.y + (Math.random() - 0.5) * sh;
            // 0.35s đầu: giật điện nhấp nháy trắng - đen, sau đó cháy đen hẳn rồi mờ dần
            const shock = age < 0.35 && Math.floor(age * 36) % 2 === 0;
            ctx.globalAlpha = Math.min(1, alpha * 1.6);
            ctx.fillStyle = shock ? "#f8fafc" : "#0a0a0c";
            ctx.beginPath();
            ctx.arc(cx, cy, ef.r, 0, Math.PI * 2);
            ctx.fill();
            if (!shock) {
                ctx.fillStyle = "rgba(250, 250, 250, 0.9)";
                ctx.fillRect(cx - ef.r * 0.45, cy - ef.r * 0.15, ef.r * 0.28, ef.r * 0.28);
                ctx.fillRect(cx + ef.r * 0.17, cy - ef.r * 0.15, ef.r * 0.28, ef.r * 0.28);
            }
            // Khói bốc lên
            for (let k = 0; k < 3; k++) {
                const kp = (age * 0.9 + k * 0.33) % 1;
                ctx.globalAlpha = (1 - kp) * 0.6 * Math.min(1, alpha * 2);
                ctx.fillStyle = "#52525b";
                ctx.beginPath();
                ctx.arc(cx + Math.sin(kp * 6 + k) * 5, cy - ef.r * 0.6 - kp * 34, 3 + kp * 6, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (ef.type === "char_smoke") {
            ef.x += (ef.vx || 0) * 0.016;
            ef.y += (ef.vy || 0) * 0.016;
            ctx.globalAlpha = alpha * 0.7;
            ctx.fillStyle = "#3f3f46";
            ctx.beginPath();
            ctx.arc(ef.x, ef.y, ef.r * (1.6 - alpha * 0.6), 0, Math.PI * 2);
            ctx.fill();
        } else if (ef.type === "ember_spark") {
            ef.x += (ef.vx || 0) * 0.016;
            ef.y += (ef.vy || 0) * 0.016;
            ctx.fillStyle = alpha > 0.66 ? "#fff4b8" : alpha > 0.33 ? "#ffa51f" : "#e0501a";
            ctx.globalAlpha = alpha;
            const es = Math.max(2, Math.round(4 * alpha + 1));
            ctx.fillRect(Math.round(ef.x), Math.round(ef.y), es, es);
        } else if (ef.type === "fire_smoke") {
            ef.x += (ef.vx || 0) * 0.016;
            ef.y += (ef.vy || 0) * 0.016;
            const grow = 1 + (1 - alpha) * 1.2;
            const sp = Math.max(3, Math.round(ef.r * 0.7 * grow));
            const sx0 = Math.round(ef.x / sp) * sp;
            const sy0 = Math.round(ef.y / sp) * sp;
            ctx.globalAlpha = Math.min(1, alpha * 1.4) * 0.85;
            // Cụm khói pixel: tối ở trên, đáy hắt sáng cam từ ngọn lửa
            const cloud = [[0, 0], [1, 0], [-1, 0], [0, -1], [1, -1], [0, 1], [-1, 1], [1, 1]];
            for (const [cx2, cy2] of cloud) {
                const bottom = cy2 >= 1 || (cy2 === 0 && alpha > 0.55);
                ctx.fillStyle = cy2 === -1 ? "#2b2527" : bottom ? "#8a4a22" : "#3d3436";
                ctx.fillRect(sx0 + cx2 * sp, sy0 + cy2 * sp, sp, sp);
            }
        } else if (ef.type === "burn_mark") {
            // 5. Bám cháy: mặt đất đỏ rực, 6. Hóa tro: tro xám còn đốm than hồng
            const age = ef.maxLife - ef.life;
            const glowP = Math.max(0, 1 - age / 1.3);
            const cell = 3;
            const rows = Math.ceil(ef.r / cell);
            const tms = Math.floor(elapsedTime * 9);
            ctx.globalAlpha = Math.min(1, alpha * 2.2);
            for (let j = -rows; j <= rows; j++) {
                for (let i = -rows; i <= rows; i++) {
                    const d = Math.hypot(i, j * 1.25) * cell / ef.r;
                    if (d > 1) continue;
                    const h = flameHash(i + ef.seed, j, 7);
                    if (h > 0.9 - (1 - d) * 0.5 + 0.2) continue;
                    let col;
                    if (glowP > 0.05 && h < 0.45 * glowP + 0.1) col = flameHash(i, j, tms) > 0.5 ? "#ff9a1f" : "#ea4a14";
                    else if (age > 1.1 && h > 0.55) col = h > 0.78 ? "#8d867f" : "#6b6560";
                    else col = "#1c1412";
                    ctx.fillStyle = col;
                    ctx.fillRect(ef.x + i * cell, ef.y + j * cell * 0.8, cell, cell * 0.8);
                }
            }
            // Đốm than còn bay lên khi đã thành tro
            if (age > 1.0 && alpha > 0.25) {
                const k = Math.floor(elapsedTime * 3 + ef.seed) % 5;
                ctx.fillStyle = "#ff9a1f";
                ctx.fillRect(ef.x + (k - 2) * 5, ef.y - 6 - ((elapsedTime * 20 + ef.seed) % 18), 2, 2);
            }
        } else if (ef.type === "lightning_zone") {
            ef.strikes.forEach((st) => {
                if (st.warn > 0) {
                    const warnProg = 1 - Math.min(1, st.warn / 0.85);
                    ctx.fillStyle = `rgba(147, 51, 234, ${0.15 + warnProg * 0.25})`;
                    ctx.strokeStyle = "#38bdf8";
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.arc(st.x, st.y, st.radius, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.strokeStyle = "#e879f9";
                    ctx.beginPath();
                    ctx.arc(st.x, st.y, st.radius * (1 - warnProg * 0.85), 0, Math.PI * 2);
                    ctx.stroke();
                } else if (st.flash > 0) {
                    const fAlpha = st.flash / 0.28;
                    ctx.fillStyle = `rgba(192, 132, 252, ${0.65 * fAlpha})`;
                    ctx.beginPath();
                    ctx.arc(st.x, st.y, st.radius, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.strokeStyle = "#ffffff";
                    ctx.shadowColor = "#c084fc";
                    ctx.shadowBlur = 20;
                    ctx.lineWidth = 5 * fAlpha;
                    ctx.beginPath();
                    ctx.moveTo(st.x, st.y - 360);
                    for (let s = 1; s <= 5; s++) {
                        ctx.lineTo(st.x + (Math.random() - 0.5) * 34, st.y - 360 + (360 * s) / 5);
                    }
                    ctx.stroke();
                }
            });
        } else if (ef.type === "tail_arc") {
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = "#ff3d00";
            ctx.shadowColor = "#ff9100";
            ctx.shadowBlur = 18;
            ctx.lineWidth = 18 * alpha + 4;
            ctx.beginPath();
            ctx.arc(ef.x, ef.y, ef.radius, ef.angle - 1.05, ef.angle + 1.05);
            ctx.stroke();

            ctx.strokeStyle = "#fef08a";
            ctx.lineWidth = 6 * alpha;
            ctx.beginPath();
            ctx.arc(ef.x, ef.y, ef.radius * 0.94, ef.angle - 0.9, ef.angle + 0.9);
            ctx.stroke();
        } else if (ef.type === "wing_wind") {
            ctx.translate(ef.x, ef.y);
            ctx.rotate(ef.angle);
            ctx.globalAlpha = alpha;
            const windGrad = ctx.createLinearGradient(0, 0, ef.length, 0);
            windGrad.addColorStop(0, "rgba(56, 189, 248, 0.55)");
            windGrad.addColorStop(0.5, "rgba(239, 68, 68, 0.35)");
            windGrad.addColorStop(1, "rgba(239, 68, 68, 0)");
            ctx.fillStyle = windGrad;
            ctx.beginPath();
            ctx.moveTo(20, -25);
            ctx.lineTo(ef.length, -85);
            ctx.lineTo(ef.length, 85);
            ctx.lineTo(20, 25);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = "#e0f2fe";
            ctx.lineWidth = 3;
            for (let w = -2; w <= 2; w++) {
                const startX = 35 + ((1 - alpha) * 140);
                ctx.beginPath();
                ctx.moveTo(startX, w * 24);
                ctx.lineTo(startX + 95, w * 32);
                ctx.stroke();
            }
        } else if (ef.type === "claw_marks") {
            ctx.translate(ef.x, ef.y);
            ctx.rotate(ef.angle);
            ctx.globalAlpha = alpha;
            ctx.shadowColor = "#ef4444";
            ctx.shadowBlur = 16;
            [-28, 0, 28].forEach((offsetY, idx) => {
                const len = ef.radius - Math.abs(idx - 1) * 18;
                ctx.strokeStyle = "#dc2626";
                ctx.lineWidth = 9 * alpha + 2;
                ctx.beginPath();
                ctx.moveTo(24, offsetY * 0.6);
                ctx.quadraticCurveTo(len * 0.55, offsetY * 1.15, len, offsetY);
                ctx.stroke();

                ctx.strokeStyle = "#fef08a";
                ctx.lineWidth = 3 * alpha;
                ctx.stroke();
            });
        } else if (ef.type === "cataclysm_boom" || ef.type === "landing_shockwave") {
            const expand = 0.45 + (1 - alpha) * 0.55;
            ctx.globalAlpha = alpha;
            const boomGrad = ctx.createRadialGradient(ef.x, ef.y, 10, ef.x, ef.y, ef.radius * expand);
            boomGrad.addColorStop(0, "rgba(254, 240, 138, 0.85)");
            boomGrad.addColorStop(0.55, "rgba(239, 68, 68, 0.5)");
            boomGrad.addColorStop(1, "rgba(127, 29, 29, 0)");
            ctx.fillStyle = boomGrad;
            ctx.beginPath();
            ctx.arc(ef.x, ef.y, ef.radius * expand, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "#facc15";
            ctx.lineWidth = 6 * alpha;
            ctx.beginPath();
            ctx.arc(ef.x, ef.y, ef.radius * expand, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.restore();
    });

    babyDragons.forEach((bd) => {
        if (bd.spawnDelay > 0) return;
        ctx.save();
        ctx.translate(bd.x, bd.y);
        const sc = bd.mode === "air" ? 1.12 : 0.94;
        ctx.scale(sc, sc);
        const flap = Math.sin(elapsedTime * 15) * 10;

        // Cánh dơi viền lửa
        ctx.fillStyle = "#450a0a";
        ctx.strokeStyle = "#f97316";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.lineTo(-28, -19 + flap);
        ctx.lineTo(-13, 9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(6, 0);
        ctx.lineTo(28, -19 + flap);
        ctx.lineTo(13, 9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Thân rồng con & cặp sừng nhỏ
        ctx.fillStyle = bd.mode === "air" ? "#1c0a0d" : "#290d12";
        ctx.strokeStyle = "#ff5722";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, bd.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(-5, -3, 2.2, 0, Math.PI * 2);
        ctx.arc(5, -3, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (bd.flameTimer > 0) {
            ctx.rotate(bd.flameAngle);
            drawPixelFlame(12, 195, 6, 26, 5, 1);
        }
        ctx.restore();
    });

    for (const m of magnetDevices) {
        ctx.save();
        ctx.beginPath(); ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(244, 63, 94, 0.12)"; ctx.fill();
        ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.arc(m.x, m.y, 12, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }
    if (laserSkillState.beamTimer > 0) {
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.rotate(player.angle);
        const ls = window._fxSheets && window._fxSheets.laser;
        const lm = window._fxSheets && window._fxSheets.laserMega;
        if (laserSkillState.isMega && lm && lm.ready) {
            // Tia đầy nạp: ghép 3 đoạn (đầu - thân kéo dài - đuôi tia lửa) để không bị méo
            const fr = fxFrameRect(lm, Math.floor(elapsedTime * 36) % lm.frames);
            const cw = fr[2], chh = fr[3];
            const s = 185 / chh;
            const y0 = -47 * s;
            const leftX = -12 - 32 * s;
            const leftW = 40 * s;
            const capX = 1350 - 20 * s;
            ctx.drawImage(lm.img, fr[0], fr[1], 40, chh, leftX, y0, leftW, chh * s);
            ctx.drawImage(lm.img, fr[0] + 40, fr[1], 165, chh, leftX + leftW, y0, capX - (leftX + leftW), chh * s);
            ctx.drawImage(lm.img, fr[0] + 205, fr[1], cw - 205, chh, capX, y0, (cw - 205) * s, chh * s);
        } else if (ls && ls.ready) {
            const cw = ls.img.width / ls.cols;
            const ch = ls.img.height / ls.rows;
            const f = Math.floor(elapsedTime * 36) % ls.frames;
            const sx = (f % ls.cols) * cw;
            const sy = Math.floor(f / ls.cols) * ch;
            const bh = laserSkillState.isMega ? 185 : 95;
            ctx.globalCompositeOperation = "multiply";
            ctx.drawImage(ls.img, sx, sy, cw, ch, -24, -bh * 0.5, 1350, bh);
        } else {
            ctx.fillStyle = laserSkillState.isMega ? "rgba(56, 189, 248, 0.88)" : "rgba(96, 165, 250, 0.82)";
            ctx.fillRect(0, -laserSkillState.beamWidth * 0.5, 1350, laserSkillState.beamWidth);
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, -laserSkillState.beamWidth * 0.2, 1350, laserSkillState.beamWidth * 0.4);
        }
        ctx.restore();
    }
    if (goldCollectorBot) {
        ctx.save();
        const bx = goldCollectorBot.x, by = goldCollectorBot.y;
        const fillRatio = Math.min(1, goldCollectorBot.gold / Math.max(1, goldCollectorBot.capacity));

        // Bánh xích 2 bên
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(bx - 16, by - 13, 32, 5);
        ctx.fillRect(bx - 16, by + 8, 32, 5);

        // Thân robot kim loại vàng-đồng
        ctx.fillStyle = "#ca8a04";
        ctx.strokeStyle = "#fef08a";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bx - 13, by - 10, 26, 20, 5);
        ctx.fill();
        ctx.stroke();

        // Thùng chứa vàng phía sau (mức vàng dâng lên theo túi đồ)
        ctx.fillStyle = "#422006";
        ctx.fillRect(bx - 10, by - 6, 11, 12);
        if (fillRatio > 0) {
            ctx.fillStyle = "#fde047";
            const hFill = Math.max(2, 12 * fillRatio);
            ctx.fillRect(bx - 10, by + 6 - hFill, 11, hFill);
        }

        // Mắt kính robot phát sáng xanh ngọc & ăng-ten
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(bx + 4, by - 5, 6, 10);
        ctx.strokeStyle = "#fde047";
        ctx.beginPath(); ctx.moveTo(bx, by - 10); ctx.lineTo(bx, by - 17); ctx.stroke();
        ctx.fillStyle = fillRatio >= 1 ? "#ef4444" : "#22c55e";
        ctx.beginPath(); ctx.arc(bx, by - 18, 3, 0, Math.PI * 2); ctx.fill();

        // Chữ hiển thị số vàng trong túi
        ctx.fillStyle = fillRatio >= 1 ? "#f87171" : "#fef08a";
        ctx.font = "bold 11px Arial"; ctx.textAlign = "center";
        ctx.fillText(`${goldCollectorBot.gold}/${goldCollectorBot.capacity}`, bx, by - 24);

        // Mũi tên vàng quanh người chơi chỉ hướng về Robot gom vàng
        const angBot = Math.atan2(by - player.y, bx - player.x);
        const ax = player.x + Math.cos(angBot) * 46, ay = player.y + Math.sin(angBot) * 46;
        ctx.translate(ax, ay); ctx.rotate(angBot);
        ctx.fillStyle = "#fde047";
        ctx.strokeStyle = "#713f12";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-6, -6); ctx.lineTo(-3, 0); ctx.lineTo(-6, 6); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
    }
    // Đồng đội Online & Người chơi chính
    for (const pid of Object.keys(remotePlayers)) {
        drawPlayerEntity(remotePlayers[pid], false);
    }
    drawDashEffects();
    lnDrawFloor();
    drawGroundShards();
    drawBossDeaths();
    stoneDraw();
    if (activeEffects.god > 0 || activeEffects.buddhaTimer > 0) {
        drawAngelWings();
        ctx.save();
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 3;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(player.x, player.y, player.radius + 14, elapsedTime * 3 + i * 2.1, elapsedTime * 3 + i * 2.1 + 1.4);
            ctx.stroke();
        }
        ctx.restore();
    }
    drawPlayerEntity(player, true);
    lnDraw();

    if (sansBoss && (sansBoss.introTimer || 0) > 0) {
        const introFade = Math.min(1, sansBoss.introTimer / 0.8);
        ctx.save();
        ctx.fillStyle = `rgba(0, 0, 0, ${introFade})`;
        ctx.fillRect(camX - 200, camY - 200, viewW + 400, viewH + 400);
        ctx.restore();
    }
    drawDetailedSans();


    // Lồng sắt của Giáo mục nhốt người chơi (2 giây)
    if (player.cageTimer > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(player.cageX, player.cageY, player.cageRadius, 0, Math.PI * 2);
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 3;
        ctx.stroke();
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
            ctx.beginPath();
            ctx.moveTo(player.cageX + Math.cos(a) * (player.cageRadius - 6), player.cageY + Math.sin(a) * (player.cageRadius - 6));
            ctx.lineTo(player.cageX + Math.cos(a) * (player.cageRadius + 6), player.cageY + Math.sin(a) * (player.cageRadius + 6));
            ctx.stroke();
        }
        ctx.restore();
    }

    // Nạp 5 sprite sheet hiệu ứng (tự động cache 1 lần)
    if (!window._fxSheets) {
        const mkSheet = (src, cols, rows, frames) => {
            const s = { img: new Image(), ready: false, cols, rows, frames };
            s.img.onload = () => { s.ready = true; };
            s.img.src = src;
            return s;
        };
        window._fxSheets = {
            bullet: mkSheet("danquai.png", 4, 9, 36),
            angel: mkSheet("vongbanphuoc.png", 8, 8, 64),
            portal: mkSheet("congdichchuyen.png", 8, 9, 72),
            laser: mkSheet("laser.png", 4, 9, 36),
            meteor: mkSheet("Thienthach.png", 12, 12, 132)
        };
    }

    // Đạn người chơi & Đạn quái (bao gồm xương của Sans)
    for (const b of bullets) {
        if (b.talisman) {
            lnDrawTalisman(b.x, b.y, Math.atan2(b.vy, b.vx), b.talisman);
            continue;
        }
        if (FX5.playerShot.ready && !b.color && !b.infiniteBounce && !b.poison) {
            drawPlayerShotSprite(b);
            continue;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius * 1.45, 0, Math.PI * 2);
        ctx.fillStyle = b.color || (b.infiniteBounce ? "#ff4757" : b.poison ? "#22c55e" : "#00f0ff");
        ctx.fill();
    }
    for (const eb of enemyBullets) {
        if (eb.isKingSword) {
            const ang = eb.angle ?? Math.atan2(eb.vy || 0, eb.vx || 1);
            ctx.save();
            ctx.translate(eb.x, eb.y);
            ctx.rotate(ang);
            ctx.fillStyle = "#fef08a";
            ctx.strokeStyle = "#eab308";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(22, 0);
            ctx.lineTo(-10, -5);
            ctx.lineTo(-10, 5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#b45309";
            ctx.fillRect(-13, -9, 4, 18);
            ctx.fillRect(-20, -2.5, 8, 5);
            ctx.restore();
        } else if (eb.isBone) {
            ctx.fillStyle = eb.color || "#ffffff";
            ctx.fillRect(eb.x - 8, eb.y - 3, 16, 6);
            ctx.beginPath();
            ctx.arc(eb.x - 8, eb.y, 4, 0, Math.PI * 2);
            ctx.arc(eb.x + 8, eb.y, 4, 0, Math.PI * 2);
            ctx.fill();
        } else if (eb.isDragonFireball) {
            const ang = Math.atan2(eb.vy || 0, eb.vx || 1);
            ctx.save();
            ctx.translate(eb.x, eb.y);
            ctx.rotate(ang);
            const tailGrad = ctx.createLinearGradient(-34, 0, eb.radius, 0);
            tailGrad.addColorStop(0, "rgba(220, 38, 38, 0)");
            tailGrad.addColorStop(0.6, "rgba(249, 115, 22, 0.75)");
            tailGrad.addColorStop(1, "rgba(254, 240, 138, 0.95)");
            ctx.fillStyle = tailGrad;
            ctx.beginPath();
            ctx.moveTo(-34, 0);
            ctx.lineTo(0, -eb.radius * 1.15);
            ctx.lineTo(0, eb.radius * 1.15);
            ctx.closePath();
            ctx.fill();

            ctx.shadowColor = "#ff5722";
            ctx.shadowBlur = 14;
            ctx.fillStyle = "#f97316";
            ctx.beginPath();
            ctx.arc(0, 0, eb.radius, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#fef08a";
            ctx.beginPath();
            ctx.arc(2, 0, eb.radius * 0.52, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        } else if (FX5.enemyShot.ready) {
            drawEnemyShotSprite(eb);
        } else {
            const bs = window._fxSheets && window._fxSheets.bullet;
            if (bs && bs.ready) {
                const cw = bs.img.width / bs.cols;
                const ch = bs.img.height / bs.rows;
                const f = Math.floor(elapsedTime * 36) % bs.frames;
                const sx = (f % bs.cols) * cw;
                const sy = Math.floor(f / bs.cols) * ch;
                const ang = Math.atan2(eb.vy || 0, eb.vx || 1);
                const dw = Math.max(96, (eb.radius || 5) * 16);
                const dh = dw * (ch / cw);
                ctx.save();
                ctx.translate(eb.x, eb.y);
                ctx.rotate(ang);
                ctx.drawImage(bs.img, sx, sy, cw, ch, -dw * 0.78, -dh * 0.5, dw, dh);
                ctx.restore();
            } else {
                ctx.beginPath();
                ctx.arc(eb.x, eb.y, (eb.radius || 5) * 1.45, 0, Math.PI * 2);
                ctx.fillStyle = eb.color || "#ff4757";
                ctx.fill();
            }
        }
    }


    // Hiệu ứng chém Thần chết
    for (let i = reaperSlashes.length - 1; i >= 0; i--) {
        const rs = reaperSlashes[i];
        rs.alpha -= 0.04;
        if (rs.alpha <= 0) {
            reaperSlashes.splice(i, 1);
            continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(rs.x, rs.y, rs.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192, 132, 252, ${rs.alpha * 0.25})`;
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = rs.color || "#c084fc";
        ctx.globalAlpha = rs.alpha;
        ctx.stroke();
        ctx.restore();
    }

    // Tia sét (bao gồm tia sét đánh từ trên trời của Phù thủy)
    const lfxNow = performance.now();
    const lfxDt = lightningDrawClock ? Math.min(0.05, Math.max(0, (lfxNow - lightningDrawClock) / 1000)) : 0.016;
    lightningDrawClock = lfxNow;
    for (let i = lightningFX.length - 1; i >= 0; i--) {
        const lx = lightningFX[i];
        if (!lx.maxLife) lx.maxLife = lx.life;
        lx.life -= lfxDt;
        if (lx.life <= 0) {
            lightningFX.splice(i, 1);
            continue;
        }
        drawLightningBolt(lx);
    }

    drawSpriteFxLayer();

    // Chữ sát thương nổi
    for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y -= 28 * 0.016;
        ft.life -= 0.016;
        if (ft.life <= 0) {
            floatingTexts.splice(i, 1);
            continue;
        }
        ctx.save();
        ctx.fillStyle = ft.color;
        ctx.font = "bold 13px Arial";
        ctx.textAlign = "center";
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
    }

    ctx.restore();

    // Flash trắng loé cả màn hình khi mìn nổ
    if (explosionFlashTimer > 0) {
        ctx.save();
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.85, explosionFlashTimer / 0.16 * 0.85)})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
    }

    // Thanh máu Boss / Sans trên cùng màn hình
    const activeBoss = sansBoss || bosses[0];
    if (activeBoss) {
        const barW = Math.min(460, canvas.width - 60);
        const bx = (canvas.width - barW) * 0.5;
        const by = 22;
        ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
        ctx.fillRect(bx, by, barW, 22);
        ctx.fillStyle = sansBoss ? "#38bdf8" : "#ef4444";
        ctx.fillRect(bx, by, barW * Math.max(0, activeBoss.hp / activeBoss.maxHp), 22);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bx, by, barW, 22);

        if (activeBoss.tier === 6) {
            const centerX = canvas.width * 0.5;
            const displayName = "Long Thần Hủy Diệt-APOCALYPSE";

            const hpLabel = `: ${Math.ceil(activeBoss.hp)} / ${Math.ceil(activeBoss.maxHp)} HP`;

            ctx.font = "23px 'Great Vibes', cursive";
            const nameW = ctx.measureText(displayName).width;
            ctx.font = "bold 12px Arial";
            const hpW = ctx.measureText(hpLabel).width;

            const startTextX = centerX - (nameW + hpW) * 0.5;
            ctx.textAlign = "left";

            ctx.save();
            ctx.font = "23px 'Great Vibes', cursive";
            ctx.fillStyle = "#fef08a";
            ctx.shadowColor = "#f97316";
            ctx.shadowBlur = 10;
            ctx.fillText(displayName, startTextX, by + 17);
            ctx.restore();

            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 12px Arial";
            ctx.fillText(hpLabel, startTextX + nameW, by + 15);
        } else {

            ctx.font = "bold 12px Arial";
            ctx.textAlign = "center";
            ctx.fillText(
                `${activeBoss.name}: ${Math.ceil(activeBoss.hp)} / ${Math.ceil(activeBoss.maxHp)} HP`,
                canvas.width * 0.5,
                by + 15
            );
        }

    }
    // Hiệu ứng dãy máy Pachinko chạy nhanh ở 4 góc trong 4s khi mở Lãnh Địa
    if ((characterCombatState.hakariDomainIntroTimer || 0) > 0) {
        const rem = characterCombatState.hakariDomainIntroTimer;
        const alpha = rem < 0.6 ? rem / 0.6 : Math.min(1, (4.0 - rem) * 4);
        const scroll = (4.0 - rem) * 950;
        const corners = [
            { x: 14, y: 14, ang: -0.35, dir: 1 },
            { x: canvas.width - 14, y: 14, ang: 0.35, dir: 1 },
            { x: 14, y: canvas.height - 14, ang: 0.35, dir: -1 },
            { x: canvas.width - 14, y: canvas.height - 14, ang: -0.35, dir: -1 }
        ];
        ctx.save();
        ctx.globalAlpha = alpha * 0.92;
        corners.forEach((cn, cIdx) => {
            ctx.save();
            ctx.translate(cn.x, cn.y);
            ctx.rotate(cn.ang);
            for (let m = -2; m <= 6; m++) {
                const offset = ((m * 62 + scroll * cn.dir) % 420) - 80;
                const mx = (cn.x > canvas.width * 0.5 ? -95 : 10);
                const my = offset;
                ctx.fillStyle = "#0f172a";
                ctx.strokeStyle = "#34d399";
                ctx.lineWidth = 2;
                ctx.fillRect(mx, my, 84, 52);
                ctx.strokeRect(mx, my, 84, 52);
                ctx.fillStyle = (m + cIdx) % 2 === 0 ? "#10b981" : "#facc15";
                ctx.fillRect(mx + 10, my + 8, 64, 22);
                ctx.fillStyle = "#020617";
                ctx.font = "900 13px Arial";
                ctx.textAlign = "center";
                ctx.fillText("7 7 7", mx + 42, my + 24);
            }
            ctx.restore();
        });
        ctx.restore();
    }
    // Hào quang chú lực màu xanh ở 4 góc màn hình khi đạt Jackpot (mờ dần 3s cuối)
    if (characterCombatState.hakariJackpotTimer > 0) {
        const jpFade = Math.min(1, characterCombatState.hakariJackpotTimer / 3.0);
        const cornerR = (Math.min(canvas.width, canvas.height) * 0.36 + Math.sin(elapsedTime * 14) * 18) * (0.5 + 0.5 * jpFade);
        const corners = [
            { x: 0, y: 0 },
            { x: canvas.width, y: 0 },
            { x: 0, y: canvas.height },
            { x: canvas.width, y: canvas.height }
        ];
        ctx.save();
        ctx.globalAlpha = jpFade;

        corners.forEach((c) => {
            const cg = ctx.createRadialGradient(c.x, c.y, 10, c.x, c.y, cornerR);
            cg.addColorStop(0, "rgba(16, 185, 129, 0.62)");
            cg.addColorStop(0.5, "rgba(52, 211, 153, 0.28)");
            cg.addColorStop(1, "rgba(16, 185, 129, 0)");
            ctx.fillStyle = cg;
            ctx.beginPath();
            ctx.arc(c.x, c.y, cornerR, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.restore();
    }

    // Hiệu ứng vỡ kính không gian Lãnh Địa Tọa Sát Bát Đồ
    if (characterCombatState.hakariGlassBreakTimer > 0) {

        const p = 1 - characterCombatState.hakariGlassBreakTimer / 0.75;
        const a = Math.max(0, 1 - p);
        const cx = canvas.width * 0.5;
        const cy = canvas.height * 0.5;
        const maxR = Math.hypot(cx, cy);

        ctx.save();
        // 1. Chớp sáng & sóng xung kích mở rộng
        if (p < 0.25) {
            ctx.fillStyle = `rgba(236, 254, 255, ${(1 - p / 0.25) * 0.65})`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.strokeStyle = `rgba(52, 211, 153, ${a * 0.9})`;
        ctx.lineWidth = 6 * a;
        ctx.beginPath();
        ctx.arc(cx, cy, p * maxR * 1.15, 0, Math.PI * 2);
        ctx.stroke();

        // 2. Mạng nhện vết nứt không gian
        ctx.strokeStyle = `rgba(224, 242, 254, ${a * 0.85})`;
        ctx.lineWidth = 2.2;
        for (let k = 0; k < 16; k++) {
            const ang = (Math.PI * 2 * k) / 16 + (k % 2) * 0.08;
            const r1 = maxR * 0.28;
            const r2 = maxR * 0.62;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang + 0.06) * r1, cy + Math.sin(ang + 0.06) * r1);
            ctx.lineTo(cx + Math.cos(ang - 0.05) * r2, cy + Math.sin(ang - 0.05) * r2);
            ctx.lineTo(cx + Math.cos(ang) * maxR, cy + Math.sin(ang) * maxR);
            ctx.stroke();
        }

        // 3. Các mảnh kính vỡ văng ra và rơi xuống
        for (let s = 0; s < 28; s++) {
            const ang = (s * 2.39996);
            const dist = (60 + (s % 5) * 75) + p * (220 + (s % 4) * 90);
            const sx = cx + Math.cos(ang) * dist;
            const sy = cy + Math.sin(ang) * dist + p * p * 180;
            const size = 14 + (s % 4) * 9;

            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(ang + p * (s % 2 === 0 ? 5 : -5));
            ctx.fillStyle = s % 3 === 0 ? `rgba(52, 211, 153, ${a * 0.55})` : `rgba(186, 230, 253, ${a * 0.65})`;
            ctx.strokeStyle = `rgba(255, 255, 255, ${a})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(0, -size);
            ctx.lineTo(size * 0.85, size * 0.4);
            ctx.lineTo(-size * 0.65, size * 0.9);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        ctx.restore();
    }

    if (characterCombatState.hakariSpinTimer > 0) {
        const cx = canvas.width * 0.5;
        const cy = canvas.height * 0.32;
        ctx.save();
        ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
        ctx.strokeStyle = "#34d399";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(cx - 120, cy - 48, 240, 96, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#34d399";
        ctx.font = "bold 12px Arial";
        ctx.textAlign = "center";
        ctx.fillText(`🎰 PACHINKO LẦN ${characterCombatState.hakariSpinRollCount}/3`, cx, cy - 28);

        const nums = characterCombatState.hakariSpinNumbers;
        for (let idx = 0; idx < 3; idx++) {
            const bx = cx - 64 + idx * 64;
            ctx.fillStyle = "#020617";
            ctx.fillRect(bx - 22, cy - 16, 44, 48);
            ctx.strokeStyle = "#facc15";
            ctx.lineWidth = 2;
            ctx.strokeRect(bx - 22, cy - 16, 44, 48);
            ctx.fillStyle = "#fef08a";
            ctx.font = "900 28px Arial";
            ctx.fillText(String(nums[idx]), bx, cy + 18);
        }
        ctx.restore();
    }

    drawBossIndicators();
    drawMiniMapHUD();
    drawKillStreakHUD();
    drawSkillBarHUD();
    drawSansDeathCutscene();
}
function drawMiniMapHUD() {
    if (!gameRunning) return;
    const mapSize = isTouchDevice ? 104 : 132;
    const padX = isTouchDevice ? 10 : 20;
    const padY = isTouchDevice ? 95 : 165;
    const scale = 0.065; // Tầm quét radar ~1000px xung quanh
    const cx = padX + mapSize * 0.5;
    const cy = padY + mapSize * 0.5;
    const maxR = mapSize * 0.5 - 6;

    ctx.save();
    // Khung bản đồ mini
    ctx.fillStyle = "rgba(10, 15, 28, 0.82)";
    ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(padX, padY, mapSize, mapSize, 12);
    ctx.fill();
    ctx.stroke();

    // Vòng lưới radar
    ctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * 0.5, 0, Math.PI * 2);
    ctx.moveTo(padX + 6, cy);
    ctx.lineTo(padX + mapSize - 6, cy);
    ctx.moveTo(cx, padY + 6);
    ctx.lineTo(cx, padY + mapSize - 6);
    ctx.stroke();

    const plotDot = (wx, wy, color, size, clampEdge = false) => {
        let dx = (wx - player.x) * scale;
        let dy = (wy - player.y) * scale;
        const d = Math.hypot(dx, dy);
        if (d > maxR) {
            if (!clampEdge) return;
            dx = (dx / d) * maxR;
            dy = (dy / d) * maxR;
        }
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, size, 0, Math.PI * 2);
        ctx.fill();
    };

    // Rương kho báu (vàng nhỏ)
    chests.forEach((c) => plotDot(c.x, c.y, "#facc15", 2.2, false));
    // Quái vật (chấm đỏ)
    enemies.forEach((e) => { if (!e.dead) plotDot(e.x, e.y, "#ef4444", 2, false); });
    // Boss & Sans (chấm cam/tím lớn bám viền nếu ở xa)
    bosses.forEach((b) => plotDot(b.x, b.y, "#f97316", 4.5, true));
    if (sansBoss) plotDot(sansBoss.x, sansBoss.y, "#38bdf8", 4.5, true);

    // Đồng đội Online (chấm theo màu họ chọn, bám viền nếu ở xa)
    if (isOnline) {
        Object.values(remotePlayers).forEach((rp) => {
            if (!rp) return;
            plotDot(rp.x, rp.y, rp.alive ? (rp.color || "#22c55e") : "#ef4444", 4, true);
        });
    }

    // Người chơi chính ở tâm radar (mũi tên chỉ hướng nhìn)
    ctx.translate(cx, cy);
    ctx.rotate(player.angle);
    ctx.fillStyle = isOnline ? onlineProfile.color : "#38bdf8";
    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.lineTo(-4, -4);
    ctx.lineTo(-2, 0);
    ctx.lineTo(-4, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}


function drawKillStreakHUD() {
    if (combatState.killComboCount < 2 || combatState.killComboTimer <= 0) return;

    const ratio = Math.max(0, combatState.killComboTimer / combatState.killComboMaxTime);
    const count = combatState.killComboCount;
    const isOnFire = count >= 100;

    let color = "#ffffff";
    if (count >= 60) color = "#7e22ce";      // Tím đậm
    else if (count >= 30) color = "#ef4444"; // Đỏ
    else if (count >= 25) color = "#f97316"; // Cam
    else if (count >= 5) color = "#22c55e";  // Xanh lá

    // Tâm của 1/4 màn hình góc dưới bên trái
    const posX = canvas.width * 0.25;
    const posY = canvas.height * 0.75;
    const scale = 0.45 + 0.75 * ratio;
    const t = typeof elapsedTime === "number" ? elapsedTime : performance.now() / 1000;

    ctx.save();
    ctx.translate(posX, posY);
    ctx.scale(scale, scale);
    ctx.globalAlpha = Math.min(1, ratio * 1.35);

    const text = `${count}`;
    ctx.font = "900 44px 'Segoe UI', Roboto, Arial, sans-serif";
    const textWidth = Math.max(42, ctx.measureText(text).width + 18);
    const lineY = 25;

    // Hiệu ứng lửa cháy kiểu Balatro khi đạt >= 100 chuỗi
    if (isOnFire) {
        const intensity = Math.min(1.6, 1 + (count - 100) * 0.005);
        const flameBaseW = textWidth * 0.72;
        const flameMaxH = 68 * intensity;

        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        // 3 lớp ngọn lửa uốn lượn (Đỏ tím ngoài -> Cam giữa -> Vàng lõi)
        const layers = [
            { color: "rgba(239, 68, 68, 0.75)", hMult: 1.05, wMult: 1.15, speed: 9.5, phase: 0 },
            { color: "rgba(249, 115, 22, 0.85)", hMult: 0.82, wMult: 0.92, speed: 12.0, phase: 2.1 },
            { color: "rgba(253, 224, 71, 0.95)", hMult: 0.56, wMult: 0.65, speed: 15.0, phase: 4.3 }
        ];

        layers.forEach((layer) => {
            const w = flameBaseW * layer.wMult;
            const h = flameMaxH * layer.hMult;
            const swayTop = Math.sin(t * layer.speed + layer.phase) * 10;
            const swayMidL = Math.cos(t * (layer.speed * 0.8) + layer.phase) * 7;
            const swayMidR = Math.sin(t * (layer.speed * 0.9) + layer.phase + 1) * 7;

            ctx.fillStyle = layer.color;
            ctx.beginPath();
            ctx.moveTo(-w, lineY - 2);
            ctx.quadraticCurveTo(-w * 1.15 + swayMidL, -h * 0.25, swayTop, -h);
            ctx.quadraticCurveTo(w * 1.15 + swayMidR, -h * 0.25, w, lineY - 2);
            ctx.quadraticCurveTo(0, lineY + 8, -w, lineY - 2);
            ctx.closePath();
            ctx.fill();
        });

        // Các đốm tàn lửa (embers) bay lên liên tục
        for (let i = 0; i < 10; i++) {
            const progress = ((t * 1.6 + i * 0.37) % 1);
            const ex = Math.sin(i * 2.4 + t * 5) * (flameBaseW * 0.85);
            const ey = (lineY - 4) - progress * (flameMaxH * 1.35);
            const er = (1 - progress) * 4.2;

            ctx.fillStyle = progress < 0.5 ? `rgba(254, 240, 138, ${1 - progress})` : `rgba(249, 115, 22, ${1 - progress})`;
            ctx.beginPath();
            ctx.arc(ex, ey, Math.max(0.5, er), 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    // Rung nhẹ khi chuỗi >= 100
    const shakeX = isOnFire ? Math.sin(t * 45) * 1.8 : 0;
    const shakeY = isOnFire ? Math.cos(t * 52) * 1.8 : 0;

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 6;
    ctx.strokeStyle = "rgba(2, 6, 23, 0.92)";
    ctx.strokeText(text, shakeX, shakeY);

    if (isOnFire) {
        ctx.shadowColor = "#f97316";
        ctx.shadowBlur = 16;
        ctx.fillStyle = "#fef08a";
    } else {
        ctx.fillStyle = color;
    }
    ctx.fillText(text, shakeX, shakeY);
    ctx.shadowBlur = 0;

    // Đường gạch ngang ngay bên dưới số
    ctx.lineWidth = 7;
    ctx.strokeStyle = "rgba(2, 6, 23, 0.92)";
    ctx.beginPath();
    ctx.moveTo(-textWidth / 2, lineY);
    ctx.lineTo(textWidth / 2, lineY);
    ctx.stroke();

    ctx.lineWidth = 3.5;
    ctx.strokeStyle = isOnFire ? "#fb923c" : color;
    ctx.beginPath();
    ctx.moveTo(-textWidth / 2, lineY);
    ctx.lineTo(textWidth / 2, lineY);
    ctx.stroke();

    ctx.restore();
}




/* =======================
   THANH KỸ NĂNG HUD, VÒNG LẶP CHÍNH & RESET / END GAME
======================= */
function drawSpecialSkillHUD() {
    const list = getSpecialSkills();
    const size = 64, gap = 10;
    const y = canvas.height - size - (isTouchDevice ? 190 : 18) - (stone.owned.length ? 136 : 0);
    list.forEach((sk, i) => {
        const x = canvas.width - (isTouchDevice ? 140 : 18) - (list.length - i) * (size + gap) + gap;
        renderedSkillSlotRects.push({ x, y, w: size, h: size, skill: sk });
        const st = activeStates[sk.id];
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(x, y, size, size);
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, size, size);
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 10px Arial";
        const words = sk.name.split(" ");
        ctx.fillText(words.slice(0, 2).join(" "), x + size / 2, y + 24, size - 6);
        ctx.fillText(words.slice(2).join(" "), x + size / 2, y + 37, size - 6);
        ctx.fillStyle = "#fbbf24";
        ctx.fillText(`[${sk.key}]`, x + size / 2, y + size - 7);
        ctx.fillText("★".repeat(sk.level), x + size / 2, y + 11);
        if (st && st.cooldown > 0) {
            ctx.fillStyle = "rgba(0,0,0,0.7)";
            ctx.fillRect(x, y, size, size * Math.min(1, st.cooldown / Math.max(0.1, st.maxCooldown)));
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 18px Arial";
            ctx.fillText(Math.ceil(st.cooldown) + "s", x + size / 2, y + size / 2 + 6);
        }
        if (activeEffects.curseSealTimer > 0) {
            ctx.fillStyle = "rgba(76, 29, 149, 0.75)";
            ctx.fillRect(x, y, size, size);
        }
    });
}

function drawSkillBarHUD() {
    const { passives, actives } = getSkillSlotList();
    const maxP = getMaxPassiveSlots();
    const maxA = getMaxActiveSlots();
    const boxSize = 44;
    const gap = 8;
    renderedSkillSlotRects = [];

    lnDrawGauge(canvas.height - 114);

    drawSpecialSkillHUD();
    drawEffectTimers();

    // Hàng trên: Kỹ năng Nội tại (5 ô cơ bản, 6 ô khi có Túi đồ)
    const totalPW = maxP * boxSize + (maxP - 1) * gap;
    const startPX = (canvas.width - totalPW) * 0.5;
    const startPY = canvas.height - 114;

    for (let i = 0; i < maxP; i++) {
        const x = startPX + i * (boxSize + gap);
        const s = passives[i];
        if (s) {
            renderedSkillSlotRects.push({ x, y: startPY, w: boxSize, h: boxSize, skill: s });
        }


        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(x, startPY, boxSize, boxSize);
        ctx.strokeStyle = s ? "#facc15" : "rgba(250, 204, 21, 0.25)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, startPY, boxSize, boxSize);

        if (s) {
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 9px Arial";
            ctx.textAlign = "center";
            ctx.fillText(s.name.slice(0, 7), x + boxSize * 0.5, startPY + 20);
            ctx.fillStyle = "#facc15";
            ctx.font = "9px Arial";
            ctx.fillText("★".repeat(s.level), x + boxSize * 0.5, startPY + 35);

            if (activeEffects.curseSealTimer > 0) {
                ctx.fillStyle = "rgba(76, 29, 149, 0.75)";
                ctx.fillRect(x, startPY, boxSize, boxSize);
                ctx.fillStyle = "#f5d0fe";
                ctx.font = "bold 14px Arial";
                ctx.fillText("🔒", x + boxSize * 0.5, startPY + 28);
            }
        }
    }


    // Hàng dưới: Kỹ năng Chủ động (5 ô cơ bản phím 1-5, 6 ô khi có Túi đồ)
    const totalAW = maxA * boxSize + (maxA - 1) * gap;
    const startAX = (canvas.width - totalAW) * 0.5;
    const startAY = canvas.height - 60;

    for (let i = 0; i < maxA; i++) {
        const x = startAX + i * (boxSize + gap);
        const s = actives[i];
        if (s) {
            renderedSkillSlotRects.push({ x, y: startAY, w: boxSize, h: boxSize, skill: s });
        }


        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(x, startAY, boxSize, boxSize);
        ctx.strokeStyle = s ? "#00d2ff" : "rgba(0, 210, 255, 0.25)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, startAY, boxSize, boxSize);

        const hotkey = s && s.id === "dash" ? "Q" : String(i + 1);

        if (s) {
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 9px Arial";
            ctx.textAlign = "center";
            ctx.fillText(s.name.slice(0, 7), x + boxSize * 0.5, startAY + 18);

            ctx.fillStyle = "#facc15";
            ctx.font = "9px Arial";
            ctx.fillText("★".repeat(s.level), x + boxSize * 0.5, startAY + 30);

            ctx.fillStyle = "#38bdf8";
            ctx.font = "bold 9px Arial";
            ctx.fillText(`[${hotkey}]`, x + boxSize * 0.5, startAY + 41);

            const st = activeStates[s.id];
            if (s.id === "dash") {
                if (dashState.charges < dashState.maxCharges) {
                    ctx.fillStyle = "rgba(0,0,0,0.55)";
                    const ratio = 1 - dashState.recharge / Math.max(0.1, dashState.cooldown);
                    ctx.fillRect(x, startAY, boxSize, boxSize * ratio);
                }
                ctx.fillStyle = "#fde047";
                ctx.font = "bold 10px Arial";
                ctx.textAlign = "right";
                ctx.fillText(`x${dashState.charges}`, x + boxSize - 3, startAY + boxSize - 3);
                ctx.textAlign = "center";
            } else if (s.id === "meteor") {
                if (meteorState.charges < meteorState.maxCharges) {
                    ctx.fillStyle = "rgba(0,0,0,0.55)";
                    const ratio = 1 - meteorState.recharge / Math.max(0.1, meteorState.cooldown);
                    ctx.fillRect(x, startAY, boxSize, boxSize * ratio);
                }
                ctx.fillStyle = "#fde047";
                ctx.font = "bold 10px Arial";
                ctx.textAlign = "right";
                ctx.fillText(`x${meteorState.charges}`, x + boxSize - 3, startAY + boxSize - 3);
                ctx.textAlign = "center";
            } else if (s.id === "charge_laser") {
                if (laserSkillState.charges < 3) {
                    ctx.fillStyle = "rgba(0,0,0,0.55)";
                    const ratio = 1 - laserSkillState.regenTimer / 5.0;
                    ctx.fillRect(x, startAY, boxSize, boxSize * ratio);
                }
                ctx.fillStyle = laserSkillState.holdTimer > 0 ? "#38bdf8" : "#fde047";
                ctx.font = "bold 10px Arial";
                ctx.textAlign = "right";
                const label = laserSkillState.holdTimer > 0
                    ? `${Math.max(0, 3 - laserSkillState.holdTimer).toFixed(1)}s`
                    : `x${laserSkillState.charges}`;
                ctx.fillText(label, x + boxSize - 3, startAY + boxSize - 3);
                ctx.textAlign = "center";
            } else if (st && st.cooldown > 0) {

                ctx.fillStyle = "rgba(0,0,0,0.65)";
                ctx.fillRect(x, startAY, boxSize, boxSize);
                ctx.fillStyle = "#ffffff";
                ctx.font = "bold 12px Arial";
                ctx.fillText(Math.ceil(st.cooldown) + "s", x + boxSize * 0.5, startAY + 27);
            }

            if (activeEffects.curseSealTimer > 0) {
                ctx.fillStyle = "rgba(76, 29, 149, 0.75)";
                ctx.fillRect(x, startAY, boxSize, boxSize);
                ctx.fillStyle = "#f5d0fe";
                ctx.font = "bold 14px Arial";
                ctx.fillText("🔒", x + boxSize * 0.5, startAY + 28);
            }
        } else {


            ctx.fillStyle = "rgba(255,255,255,0.25)";
            ctx.font = "9px Arial";
            ctx.textAlign = "center";
            ctx.fillText(`[${hotkey}]`, x + boxSize * 0.5, startAY + 26);
        }
    }
}


function updateHUD() {
    const hasWeaknessSeeker = gameRunning && (enemies.some((e) => !e.dead && e.type === "weakness_seeker") || (player.weaknessTimer || 0) > 0);
    document.body.classList.toggle("weakness-screen", hasWeaknessSeeker);
    document.body.classList.toggle("cursed-screen", gameRunning && activeEffects.curseSealTimer > 0);

    const mins = Math.floor(elapsedTime / 60);
    const secs = Math.floor(elapsedTime % 60);
    timeEl.textContent = `${mins}:${secs < 10 ? "0" : ""}${secs}`;


    energyFill.style.width = `${Math.max(0, Math.min(100, (player.energy / player.maxEnergy) * 100))}%`;
    healthFill.style.width = `${Math.max(0, Math.min(100, (player.hp / player.maxHp) * 100))}%`;
    const roundedHp = Math.round(player.hp * 100) / 100;
    const shieldStr = combatState.equipShieldHp > 0 ? ` (+${combatState.equipShieldHp} Khiên)` : "";
    healthText.textContent = `${roundedHp}/${player.maxHp} HP${shieldStr}`;
}

function spawnDetailedMineExplosion(x, y, radius) {
    const R = Math.max(50, radius);
    // Bước 1: Flash trắng loé cả màn hình, đứng hình một chút
    explosionFlashTimer = 0.16;
    hitStopTimer = Math.max(hitStopTimer, 0.06);
    // Bước 5: Rung màn hình mạnh
    screenShakeTimer = Math.max(screenShakeTimer, 0.55);
    screenShakeIntensity = Math.max(screenShakeIntensity, 13);
    scorchMarks.push({ x, y, radius: R, life: 9.0, maxLife: 9.0 });

    // Bước 3: Khói đen cuộn lên hình nấm, bay chậm (thân khói + mũ khói)
    const smokes = [];
    for (let i = 0; i < 5; i++) {
        smokes.push({
            tx: (Math.random() - 0.5) * R * 0.18,
            ty: R * (0.12 + i * 0.2),
            r: R * (0.2 + Math.random() * 0.07),
            delay: 0.05 + i * 0.045,
            tone: Math.random()
        });
    }
    for (let i = 0; i < 9; i++) {
        const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.3;
        smokes.push({
            tx: Math.cos(a) * R * 0.62,
            ty: R * 1.12 + Math.sin(a) * R * 0.3,
            r: R * (0.3 + Math.random() * 0.1),
            delay: 0.2 + Math.random() * 0.12,
            tone: Math.random()
        });
    }
    smokes.push({ tx: 0, ty: R * 1.12, r: R * 0.46, delay: 0.24, tone: 0.5 });
    smokes.sort((p, q) => p.ty - q.ty);

    // Bước 4: Mảnh văng - đất đá bay vòng cung, rơi xuống và nảy trên mặt đất
    const debris = [];
    for (let i = 0; i < 18; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 90 + Math.random() * (R * 1.5);
        const spark = i % 3 === 0;
        debris.push({
            x, y, z: 6,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd * 0.8,
            vz: 170 + Math.random() * 200,
            size: spark ? 2 + Math.random() * 1.6 : 3.6 + Math.random() * 3.8,
            rot: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 12,
            isSpark: spark
        });
    }

    // Bước 5: Vòng sóng nổ cuốn bụi
    const dust = [];
    for (let i = 0; i < 22; i++) {
        dust.push({ ang: (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.12, k: 0.8 + Math.random() * 0.5 });
    }
    const lumps = [];
    for (let i = 0; i < 6; i++) {
        lumps.push({ a: (Math.PI * 2 * i) / 6 + Math.random(), d: 0.25 + Math.random() * 0.3, k: 0.4 + Math.random() * 0.25 });
    }

    // Quái trong tầm nổ: bị đẩy lùi + cháy đen, bốc khói (Bonus)
    for (const e of enemies) {
        if (e.dead) continue;
        const dd = Math.hypot(e.x - x, e.y - y);
        if (dd <= R + e.radius) {
            e.scorchTimer = 3.4;
            e.scorchPuff = 0;
            const nx = dd > 1 ? (e.x - x) / dd : Math.cos(Math.random() * 6.28);
            const ny = dd > 1 ? (e.y - y) / dd : Math.sin(Math.random() * 6.28);
            const power = 190 * (1 - Math.min(1, dd / (R + e.radius)) * 0.6);
            e.kbVx = (e.kbVx || 0) + nx * power;
            e.kbVy = (e.kbVy || 0) + ny * power;
        }
    }
    addFloatingText(x, y - R * 0.5, "BÙM!", "#fde047");
    explosions.push({ x, y, radius: R, timer: 1.7, maxTimer: 1.7, type: "mine_5step", smokes, debris, dust, lumps });
}

function drawMineBlast(ex) {
    const age = ex.maxTimer - ex.timer;
    const R = ex.radius;
    const x = ex.x;
    const y = ex.y;

    // Quầng sáng lửa trên mặt đất
    if (age < 0.8) {
        const ga = (1 - age / 0.8) * 0.42;
        const gg = ctx.createRadialGradient(x, y, 4, x, y, R * 1.15);
        gg.addColorStop(0, `rgba(253, 186, 116, ${ga})`);
        gg.addColorStop(0.6, `rgba(234, 88, 12, ${ga * 0.6})`);
        gg.addColorStop(1, "rgba(127, 29, 29, 0)");
        ctx.fillStyle = gg;
        ctx.beginPath();
        ctx.arc(x, y, R * 1.15, 0, Math.PI * 2);
        ctx.fill();
    }

    // Bước 5: Vòng sóng nổ cuốn bụi lan ra theo mặt đất
    if (age > 0.08 && age < 0.85) {
        const t = (age - 0.08) / 0.77;
        const ease = 1 - Math.pow(1 - t, 2);
        const ringR = R * (0.25 + 0.95 * ease);
        ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - t) * 0.55})`;
        ctx.lineWidth = 3.5 * (1 - t) + 0.5;
        ctx.beginPath();
        ctx.ellipse(x, y, ringR, ringR * 0.82, 0, 0, Math.PI * 2);
        ctx.stroke();
        for (const d of ex.dust) {
            const px = x + Math.cos(d.ang) * ringR;
            const py = y + Math.sin(d.ang) * ringR * 0.82;
            const rr = R * (0.08 + 0.06 * t) * d.k;
            ctx.globalAlpha = (1 - t) * 0.9;
            ctx.fillStyle = "#d6d3d1";
            ctx.strokeStyle = "#78716c";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(px, py - rr * 0.3, rr, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
    }

    // Bước 3: Khói xám cuộn lên hình nấm (bay chậm, viền đậm kiểu hoạt hình)
    const smokeLife = 1.3;
    for (const sm of ex.smokes) {
        const local = (age - sm.delay) / smokeLife;
        if (local <= 0) continue;
        const e = 1 - Math.pow(1 - Math.min(1, local), 2.2);
        const px = x + sm.tx * e;
        const py = y - sm.ty * e - local * 10;
        const rr = sm.r * (0.35 + 0.65 * Math.min(1, local * 1.7));
        let alpha = Math.min(1, local * 7);
        if (ex.timer < 0.6) alpha *= ex.timer / 0.6;
        ctx.globalAlpha = alpha * 0.95;
        const g = 105 + Math.floor(sm.tone * 38);
        ctx.fillStyle = `rgb(${g}, ${g}, ${g + 8})`;
        ctx.strokeStyle = "#27272a";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(px, py, rr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Mảng sáng phía trên + mảng tối phía dưới cho khối khói
        ctx.fillStyle = `rgba(212, 212, 222, ${0.38})`;
        ctx.beginPath();
        ctx.arc(px - rr * 0.2, py - rr * 0.28, rr * 0.62, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(24, 24, 27, 0.28)";
        ctx.beginPath();
        ctx.arc(px + rr * 0.18, py + rr * 0.34, rr * 0.5, 0, Math.PI * 2);
        ctx.fill();
        // Khói thấp còn bị lửa hắt màu cam
        if (local < 0.45) {
            ctx.fillStyle = `rgba(251, 146, 60, ${(0.45 - local) * 0.9})`;
            ctx.beginPath();
            ctx.arc(px, py + rr * 0.1, rr * 0.92, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    ctx.globalAlpha = 1;

    // Bước 2: Cầu lửa to nhanh rồi chậm lại, trắng -> vàng -> cam -> đỏ
    if (age < 0.62) {
        const t = age / 0.62;
        const grow = t < 0.28 ? 1 - Math.pow(1 - t / 0.28, 3) : 1 - ((t - 0.28) / 0.72) * 0.92;
        const fr = R * 0.82 * grow;
        const fy = y - fr * 0.22 - t * R * 0.2;
        const heat = 1 - t;
        const stops = [
            [255, 255, 255],
            [255, 236, 130],
            [251, 146, 60],
            [185, 28, 28]
        ];
        // Càng về sau càng đỏ sẫm: dịch các tầng màu theo độ nóng
        const shade = (c0, c1, k) => c0.map((v, i) => Math.round(v + (c1[i] - v) * k));
        const cWhite = shade(stops[0], stops[1], t * 1.1 > 1 ? 1 : t * 1.1);
        const cYellow = shade(stops[1], stops[2], Math.min(1, t * 1.2));
        const cOrange = shade(stops[2], stops[3], Math.min(1, t * 1.1));
        const fg = ctx.createRadialGradient(x, fy, fr * 0.05, x, fy, fr);
        fg.addColorStop(0, `rgba(${cWhite.join(",")}, ${0.4 + heat * 0.6})`);
        fg.addColorStop(0.35, `rgba(${cYellow.join(",")}, ${0.35 + heat * 0.6})`);
        fg.addColorStop(0.72, `rgba(${cOrange.join(",")}, ${0.3 + heat * 0.65})`);
        fg.addColorStop(1, "rgba(127, 29, 29, 0)");
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(x, fy, fr, 0, Math.PI * 2);
        ctx.fill();
        // Các cục lửa phồng ra xung quanh cho cầu lửa trông gồ ghề
        for (const lp of ex.lumps) {
            const lx = x + Math.cos(lp.a) * fr * lp.d * 1.7;
            const ly = fy + Math.sin(lp.a) * fr * lp.d * 1.3;
            const lr = fr * lp.k;
            const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, lr);
            lg.addColorStop(0, `rgba(254, 240, 138, ${0.35 + heat * 0.5})`);
            lg.addColorStop(0.6, `rgba(249, 115, 22, ${0.25 + heat * 0.5})`);
            lg.addColorStop(1, "rgba(153, 27, 27, 0)");
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(lx, ly, lr, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Bước 1: Flash trắng loé
    if (age < 0.1) {
        ctx.fillStyle = `rgba(255, 255, 255, ${1 - age / 0.1})`;
        ctx.beginPath();
        ctx.arc(x, y - R * 0.1, R * (0.7 + age * 4), 0, Math.PI * 2);
        ctx.fill();
    }

    // Bước 4: Mảnh văng - đá xám xoay tròn bay vòng cung + tia lửa
    const fadeOut = ex.timer < 0.4 ? ex.timer / 0.4 : 1;
    for (const d of ex.debris) {
        if (d.isSpark && age > 0.7) continue;
        ctx.globalAlpha = fadeOut;
        // Bóng đổ trên mặt đất
        ctx.fillStyle = `rgba(0, 0, 0, ${0.28 * (1 - Math.min(1, d.z / 140))})`;
        ctx.beginPath();
        ctx.ellipse(d.x, d.y + 2, d.size * 0.9, d.size * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();
        if (d.isSpark) {
            ctx.fillStyle = age < 0.35 ? "#fef9c3" : "#fb923c";
            ctx.fillRect(d.x - d.size * 0.5, d.y - d.z - d.size * 0.5, d.size, d.size);
            continue;
        }
        ctx.save();
        ctx.translate(d.x, d.y - d.z);
        ctx.rotate(d.rot + age * d.spin);
        ctx.fillStyle = "#78716c";
        ctx.strokeStyle = "#292524";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-d.size, -d.size * 0.35);
        ctx.lineTo(-d.size * 0.3, -d.size);
        ctx.lineTo(d.size * 0.9, -d.size * 0.5);
        ctx.lineTo(d.size * 0.7, d.size * 0.7);
        ctx.lineTo(-d.size * 0.5, d.size * 0.9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(231, 229, 228, 0.5)";
        ctx.fillRect(-d.size * 0.5, -d.size * 0.6, d.size * 0.6, d.size * 0.3);
        ctx.restore();
    }
    ctx.globalAlpha = 1;
}

function update(dt) {
    if (gate30kCutscene) {
        gate30kCutscene.timer += dt;
        const g = gate30kCutscene;
        const stepInterval = 2.6 / g.roster.length;
        const targetStep = Math.min(g.roster.length, Math.floor(Math.max(0, g.timer - 0.6) / stepInterval));
        while (g.spawnedStep < targetStep) {
            const entry = g.roster[g.spawnedStep];
            spawnOneGate30kBoss(entry, g.spawnedStep, g.roster.length, g.cx, g.cy);
            sfx.bossSpawn();
            g.spawnedStep += 1;
        }
        if (g.timer >= g.duration) {
            gate30kCutscene = null;
            showToast("⚔️ TOÀN BỘ BOSS x5 MÁU ĐÃ XUẤT TRẬN — CHIẾN ĐẤU!", "#ef4444");
        }
        updateCustomBossMusic();
        return;
    }

    if (sansBoss && (sansBoss.introTimer || 0) > 0) {
        updateSansBoss(dt);
        updateCustomBossMusic();
        updateHUD();
        return;
    }

    elapsedTime += dt;

    if (dragonDeathCutscene) {
        dragonDeathCutscene.timer += dt;
        if (Math.random() < 0.25) {
            explosions.push({
                x: dragonDeathCutscene.x + (Math.random() - 0.5) * 130,
                y: dragonDeathCutscene.y + (Math.random() - 0.5) * 130,
                radius: 75,
                timer: 0.4,
                maxTimer: 0.4,
                type: "meteor"
            });
            sfx.bossSpawn();
        }
        if (dragonDeathCutscene.timer >= dragonDeathCutscene.duration) {
            const fromGate = Boolean(dragonDeathCutscene.isGate30kBoss);
            dragonDeathCutscene = null;
            if (fromGate) {
                checkGate30kVictory();
            } else {
                addScore(5000, true);
                openBossRewardSelection();
                showToast("🐉 ĐÃ HẠ LONG THẦN! Tiến tới mốc 30.000 điểm để mở Cánh Cổng Cuối!", "#facc15");
            }
        }
        return;


    }
    if (sansDeathCutscene) {
        sansDeathCutscene.timer += dt;
        const t = sansDeathCutscene.timer;

        // 3 tiếng rạn nứt rõ ràng tại 1.3s, 1.9s, 2.5s
        if (t >= 1.3 && sansDeathCutscene.crackStep === 0) {
            sansDeathCutscene.crackStep = 1;
            playTone(520, 0.08, "sawtooth", 0.14, -260, "heartCrack1", 0.01);
        } else if (t >= 1.9 && sansDeathCutscene.crackStep === 1) {
            sansDeathCutscene.crackStep = 2;
            playTone(460, 0.09, "sawtooth", 0.15, -280, "heartCrack2", 0.01);
        } else if (t >= 2.5 && sansDeathCutscene.crackStep === 2) {
            sansDeathCutscene.crackStep = 3;
            playTone(410, 0.1, "sawtooth", 0.16, -300, "heartCrack3", 0.01);
        }

        // Đúng 3.1s: Trái tim xanh dương đảo ngược vỡ vụn kèm âm thanh vỡ
        if (t >= 3.1 && !sansDeathCutscene.shattered) {
            sansDeathCutscene.shattered = true;
            playTone(220, 0.28, "sawtooth", 0.18, -170, "heartShatter1", 0.01);
            setTimeout(() => playTone(680, 0.18, "triangle", 0.14, -420, "heartShatter2", 0.01), 45);

            const cx = canvas.width * 0.5;
            const cy = canvas.height * 0.5;
            for (let i = 0; i < 45; i++) {
                const ang = Math.random() * Math.PI * 2;
                const spd = 90 + Math.random() * 280;
                sansDeathCutscene.shards.push({
                    x: cx + (Math.random() - 0.5) * 18,
                    y: cy + (Math.random() - 0.5) * 18,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd - 40,
                    size: 5 + Math.random() * 6,
                    rot: Math.random() * Math.PI * 2,
                    vRot: (Math.random() - 0.5) * 12,
                    alpha: 1,
                    color: i % 3 === 0 ? "#60a5fa" : "#2563eb"
                });
            }
        }

        if (sansDeathCutscene.shattered) {
            for (const sh of sansDeathCutscene.shards) {
                sh.x += sh.vx * dt;
                sh.y += sh.vy * dt;
                sh.vy += 260 * dt;
                sh.rot += sh.vRot * dt;
                sh.alpha = Math.max(0, sh.alpha - dt * 0.72);
            }
        }

        // Kết thúc hoạt cảnh ở 5.8s sau khi màn hình đã sáng lại hoàn toàn
        if (t >= 5.8) {
            const fromGate = Boolean(sansDeathCutscene.isGate30kBoss);
            sansDeathCutscene = null;
            if (fromGate) {
                checkGate30kVictory();
            } else {
                spawnChest(player.x + 35, player.y, 3);
                openBossRewardSelection();
                showToast("ĐÃ ĐÁNH BẠI SANS! NHẬN THƯỞNG TRANG BỊ!", "#facc15");
            }
        }
        return;

    }

    // Cứ mỗi 90 giây xuất hiện 1 bảng rèn luyện
    while (elapsedTime >= nextTrainingTime && !sansBoss) {
        nextTrainingTime += 90;
        const isFightingBoss = bosses.length > 0 || Boolean(sansBoss);
        const isAnyModalOpen =
            !skillScreen.classList.contains("hidden") ||
            !trainingScreen.classList.contains("hidden") ||
            !bossRewardScreen.classList.contains("hidden") ||
            !itemModal.classList.contains("hidden");

        if (!gamePaused && !isFightingBoss && !isAnyModalOpen) {
            openTrainingScreen();
        } else {
            pendingTrainingChoices += 1;
        }
    }

    if (
        !gamePaused &&
        pendingSkillChoices > 0 &&
        skillScreen.classList.contains("hidden") &&
        trainingScreen.classList.contains("hidden") &&
        bosses.length === 0 &&
        !sansBoss &&
        activeEffects.curseSealTimer <= 0
    ) {
        pendingSkillChoices -= 1;
        openSkillScreen();
    }


    if (
        !gamePaused &&
        pendingTrainingChoices > 0 &&
        trainingScreen.classList.contains("hidden") &&
        skillScreen.classList.contains("hidden") &&
        bossRewardScreen.classList.contains("hidden") &&
        itemModal.classList.contains("hidden") &&
        bosses.length === 0 &&
        !sansBoss
    ) {
        pendingTrainingChoices -= 1;
        openTrainingScreen();
    }

    if (
        !gamePaused &&
        pendingSupportShop > 0 &&
        !window.supportShopOpen &&
        trainingScreen.classList.contains("hidden") &&
        skillScreen.classList.contains("hidden") &&
        bossRewardScreen.classList.contains("hidden") &&
        itemModal.classList.contains("hidden") &&
        bosses.length === 0 &&
        !sansBoss &&
        typeof openSupportShopModal === "function"
    ) {
        pendingSupportShop -= 1;
        openSupportShopModal(false);
    }

    updatePlayer(dt);

    updateAlliesAndLightning(dt);
    updateBullets(dt);
    lnUpdate(dt);
    voidUpdate(dt);
    shardUpdate();
    stoneUpdate(dt);
    updateEnemyBullets(dt);
    updateEnemies(dt);
    updateBosses(dt);
    updateSansBoss(dt);
    updateSpawning(dt);

    if (isOnline) {
        updateOnlineSync(dt);
    }

    updateHUD();
}

// ===== Chống đứng game: lỗi trong 1 khung hình không được làm dừng cả vòng lặp =====
let loopErrorCount = 0;
let lastLoopErrorLog = 0;
const lastGoodPos = { x: 0, y: 0 };

function reportLoopError(where, err) {
    loopErrorCount += 1;
    const nowT = performance.now();
    if (nowT - lastLoopErrorLog > 2500) {
        lastLoopErrorLog = nowT;
        console.error("[Vòng lặp game - " + where + "]", err);
        try { showToast("⚠️ Có lỗi nhỏ (" + where + ") đã được bỏ qua, game vẫn chạy", "#f59e0b"); } catch (e2) { /* bỏ qua */ }
    }
}

function trimArrayTo(arr, max) {
    if (arr.length > max) arr.splice(0, arr.length - max);
}

function sanitizeWorldState() {
    if (Number.isFinite(player.x) && Number.isFinite(player.y)) {
        lastGoodPos.x = player.x;
        lastGoodPos.y = player.y;
    } else {
        player.x = lastGoodPos.x;
        player.y = lastGoodPos.y;
    }
    if (!Number.isFinite(player.hp)) player.hp = Number.isFinite(player.maxHp) ? player.maxHp : 100;
    for (let i = enemies.length - 1; i >= 0; i--) {
        const en = enemies[i];
        if (!en || !Number.isFinite(en.x) || !Number.isFinite(en.y)) enemies.splice(i, 1);
    }
    // Giới hạn số hiệu ứng để game không bị giật/đứng khi quá nhiều hiệu ứng cùng lúc
    trimArrayTo(floatingTexts, 140);
    trimArrayTo(lightningFX, 90);
    trimArrayTo(dragonEffects, 420);
    trimArrayTo(explosions, 30);
    trimArrayTo(scorchMarks, 60);
}

function gameLoop(timestamp) {
    if (!gameRunning) return;
    // Lên lịch khung kế tiếp NGAY từ đầu: dù khung này có lỗi, vòng lặp vẫn không bị chết
    requestAnimationFrame(gameLoop);
    const dt = Math.min(0.05, Math.max(0.001, (timestamp - lastTime) / 1000));
    lastTime = timestamp;

    try {
        if (isOnline && socket && gamePaused !== lastSentPauseState) {
            lastSentPauseState = gamePaused;
            let reason = "đang tạm dừng";
            if (!skillScreen.classList.contains("hidden")) reason = "đang chọn kỹ năng";
            else if (!trainingScreen.classList.contains("hidden")) reason = "đang rèn luyện";
            else if (!bossRewardScreen.classList.contains("hidden")) reason = "đang chọn trang bị Boss";
            else if (!itemModal.classList.contains("hidden")) reason = "đang xem túi đồ";
            socket.emit("clientPauseState", { paused: gamePaused, reason });
        }
    } catch (err) {
        reportLoopError("đồng bộ tạm dừng", err);
    }

    const effectivePaused = gamePaused || (isOnline && remoteTeamPaused);
    const hitStopFrozen = hitStopTimer > 0 && !isOnline && !effectivePaused;
    if (hitStopFrozen) hitStopTimer = Math.max(0, hitStopTimer - dt);
    try {
        if (!effectivePaused && !hitStopFrozen) {
            update(dt);
        } else if (isOnline) {
            updateOnlineSync(dt);
        }
    } catch (err) {
        reportLoopError("cập nhật", err);
    }
    try {
        sanitizeWorldState();
    } catch (err) {
        reportLoopError("dọn trạng thái", err);
    }
    try {
        drawWorld();
    } catch (err) {
        reportLoopError("vẽ", err);
        // Đặt lại toàn bộ trạng thái canvas (save/restore bị lệch sau lỗi) để khung sau vẽ lại bình thường
        canvas.width = canvas.width;
    }
}

function resetGame() {
    document.body.classList.remove("in-menu");
    elapsedTime = 0;
    waveClock = 0;
    wavePrevSurge = true;
    score = 0;
    nextSkillScore = skillInterval;
    nextTrainingTime = 90;
    playerCoins = 0;
    nextSupportShopScore = 2000;
    pendingSupportShop = 0;
    window.supportShopOpen = false;
    const shopModalReset = document.getElementById("supportShopModal");
    if (shopModalReset) shopModalReset.style.display = "none";
    groundCoins.length = 0;
    for (const k of Object.keys(ownedSupportCards)) delete ownedSupportCards[k];
    if (typeof updateCoinHudUI === "function") updateCoinHudUI();



    pendingSkillChoices = 0;
    pendingTrainingChoices = 0;
    skillRerollCharges = 0;
    devilPactBlocked = false;
    victoryAchieved = false;
    pendingBossTiers.length = 0;


    trainingStats.hpCount = 0;
    trainingStats.regenRate = 0;
    trainingStats.regenTimer = 0;
    trainingStats.bonusDamage = 0;
    trainingStats.bonusSpeed = 0;
    trainingStats.bonusEnergy = 0;
    trainingStats.luckLevel = 0;
    trainingStats.armor = 0;
    trainingStats.dodge = 0;
    trainingStats.bonusFireRate = 0;
    trainingStats.techPoints = 0;


    scoreEl.textContent = "0";
    timeEl.textContent = "0:00";

    player.x = 0;
    player.y = 0;
    player.hp = 10;
    player.maxHp = 10;
    player.invuln = 3.0;
    player.energy = 100;
    player.maxEnergy = 100;
    player.exhausted = false;

    player.alive = true;
    player.reviveProgress = 0;
    player.cageTimer = 0;

    bullets.length = 0;
    enemyBullets.length = 0;
    enemies.length = 0;
    bosses.length = 0;
    chests.length = 0;
    minions.length = 0;
    goldenRobots.length = 0;
    bloodRobots.length = 0;
    extraDrones.length = 0;
    clones.length = 0;
    landmines.length = 0;
    scarecrows.length = 0;
    meteors.length = 0;
    explosions.length = 0;
    spriteFx.length = 0;
    timeStopFx.rings.length = 0;
    timeStopFx.prev = false;
    floatingTexts.length = 0;
    lightningFX.length = 0;
    witchMarks.length = 0;
    reaperSlashes.length = 0;
    fortressTurrets.length = 0;
    fortressLasers.length = 0;
    lightningWalls.length = 0;
    ninjaClones.length = 0;
    ninjaCloneMode = null;
    babyDragons.length = 0;
    dragonPortals.length = 0;
    dragonEffects.length = 0;
    ancientMissiles.length = 0;
    ancientBeams.length = 0;
    ancientTrails.length = 0;
    sageOrbs.length = 0;
    sageMarks.length = 0;
    dragonDeathCutscene = null;
    gate30kCutscene = null;
    screenShakeTimer = 0;
    shurikens.length = 0;
    energyOrbs.length = 0;
    soulAllies.length = 0;
    spiderWebs.length = 0;
    spiderEggs.length = 0;
    equipGoldBots.length = 0;
    equipExtraDrones.length = 0;
    equipFreezeBot = null;
    enemyMeteors.length = 0;
    player.invertControlsTimer = 0;
    player.frostSlowTimer = 0;
    player.webSlowTimer = 0;
    player.chronoSlowTimer = 0;
    freezeBot = null;
    drone = null;
    magnetDevices.length = 0;
    goldCollectorBot = null;
    laserSkillState = { charges: 3, regenTimer: 0, holdTimer: 0, holdingKey: false, beamTimer: 0, beamWidth: 14, beamDmg: 10, isMega: false };
    sansBoss = null;

    sansArena = null;
    sansDeathCutscene = null;
    stopAllCustomBossMusic();

    for (const k of Object.keys(skillLevels)) delete skillLevels[k];
    for (const k of Object.keys(activeStates)) delete activeStates[k];
    for (const k of Object.keys(bossSpawned)) delete bossSpawned[k];

    activeEffects.gatling = 0;
    activeEffects.god = 0;
    activeEffects.timestop = 0;
    activeEffects.shield = 0;
    activeEffects.shieldHp = 0;
    activeEffects.shieldType = 0;
    activeEffects.juice = 0;
    activeEffects.juiceMult = 1;
    activeEffects.juiceBonusHp = 0;
    activeEffects.buddhaTimer = 0;
    activeEffects.curseSealTimer = 0;
    activeEffects.curseSavedSkills = null;
    activeEffects.curseSavedActiveSkills = null;
    activeEffects.curseSpawnTimer = 0;


    dashState.charges = 0;
    dashState.maxCharges = 0;
    dashState.recharge = 0;
    dashState.active = 0;

    combatState.streakCount = 0;
    combatState.streakTimer = 0;
    combatState.killComboCount = 0;
combatState.killComboTimer = 0;
    combatState.vampireKills = 0;
    combatState.vampireCooldown = 0;
    combatState.clickCooldown = 0;
    combatState.maxHpRegenTimer = 0;
    combatState.demonRegenTimer = 0;
    combatState.lightningTimer = 0;
    combatState.lightningKills = 0;
    combatState.equipGunTimer = 0;
    combatState.equipLightningTimer = 0;
    combatState.equipDeathTimer = 0;
    combatState.zeusLightningTimer = 0;
    combatState.autoChestTimer = 0;
    combatState.equipShieldHp = 0;
    combatState.zeusBonusApplied = 0;

    for (let i = 0; i < 6; i++) {
        inventoryBag[i] = null;
        equippedItems[i] = null;
    }
    hollowPurples.length = 0;
    characterCombatState.madmanSafeTimer = 0;
    characterCombatState.madmanDrainAcc = 0;
    characterCombatState.ninjaCloneTimer = 0;
    characterCombatState.purpleChargeTimer = 0;
    characterCombatState.hakariJackpotTimer = 0;
    characterCombatState.hakariJackpotBonusHp = 0;
    characterCombatState.hakariSpinTimer = 0;
    characterCombatState.hakariDomainTimer = 0;
    characterCombatState.hakariDomainSkillUses = 0;
    characterCombatState.hakariRollCount = 0;
    characterCombatState.hakariGlassBreakTimer = 0;
    lnReset();
    shardUsed = 0;
    stoneReset();
    bossFx.clear();
    bossDeaths.length = 0;
    groundShards.length = 0;
    hakariMusic.pause();
    hakariMusic.currentTime = 0;
    const activeChar = getActiveCharacterId();
    if (activeChar === "baby") {
        player.maxHp = 9;
        player.hp = 9;
    } else if (activeChar === "engineer") {

        skillLevels.guard = 3;
        skillLevels.robot = 3;
        activeStates.robot = { cooldown: 0, maxCooldown: 15 };
    } else if (activeChar === "hakari") {
        player.maxHp = 95;
        player.hp = 95;
        skillLevels.hakari_domain = 3;
        activeStates.hakari_domain = { cooldown: 0, maxCooldown: 35 };
    } else if (activeChar === "genius") {
        player.maxHp = 20;
        player.hp = 20;
        player.maxEnergy = 200;
        player.energy = 200;
    } else if (activeChar === "madman") {
        player.maxHp = 100;
        player.hp = 100;

        characterCombatState.madmanSafeTimer = 60.0;
        skillLevels.vampire = 3;
    } else if (activeChar === "gojo") {
        skillLevels.timestop = 1;
        activeStates.timestop = { cooldown: 0, maxCooldown: 25 };
        skillLevels.hollow_purple = 1;
        activeStates.hollow_purple = { cooldown: 0, maxCooldown: 60 };
    } else if (activeChar === "luongnghi") {
        skillLevels.ln_phu = 1;
        skillLevels.ln_bo = 1;
        activeStates.ln_phu = { cooldown: 0, maxCooldown: LN.phuCd };
        activeStates.ln_bo = { cooldown: 0, maxCooldown: LN.boCd };
    }
    updateSlots();


    renderInventoryUI();
    updateHUD();


    const victoryElReset = document.getElementById("victoryScreen");
    if (victoryElReset) victoryElReset.classList.add("hidden");
    bossDeathEffects.length = 0;
    gameOverScreen.classList.add("hidden");
    pauseScreen.classList.add("hidden");
    skillScreen.classList.add("hidden");

    if (trainingScreen) trainingScreen.classList.add("hidden");
    bossRewardScreen.classList.add("hidden");
    itemModal.classList.add("hidden");

    if (playerStatsDrawer) playerStatsDrawer.classList.add("hidden");
    if (toggleStatsBtn) {
        toggleStatsBtn.classList.remove("open");
        toggleStatsBtn.textContent = "◀";
    }
    if (skillDetailModal) skillDetailModal.classList.add("hidden");
    if (skillHoverTooltip) skillHoverTooltip.classList.add("hidden");


    gamePaused = false;
    remoteTeamPaused = false;
    lastSentPauseState = false;
    const oldPauseOverlay = document.getElementById("remotePauseOverlay");
    if (oldPauseOverlay) oldPauseOverlay.style.display = "none";
    gameRunning = true;
    lastTime = performance.now();
    requestAnimationFrame(gameLoop);
}

const bossDeathEffects = [];

function triggerBossDeathEffect(x, y, color = "#ff5722", bossName = "LONG THẦN APOCALYPSE") {
    screenShakeTimer = Math.max(screenShakeTimer, 0.8);
    screenShakeIntensity = Math.max(screenShakeIntensity, 12);
    for (let ring = 0; ring < 3; ring++) {
        bossDeathEffects.push({
            type: "ring",
            x,
            y,
            radius: 16 + ring * 20,
            maxRadius: 240 + ring * 65,
            alpha: 1,
            color: ring === 1 ? "#facc15" : color
        });
    }
    for (let i = 0; i < 65; i++) {
        const ang = (Math.PI * 2 * i) / 65 + (Math.random() - 0.5) * 0.25;
        const spd = 110 + Math.random() * 300;
        bossDeathEffects.push({
            type: "spark",
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            size: 3.5 + Math.random() * 5.5,
            life: 0.85 + Math.random() * 0.65,
            maxLife: 1.5,
            color: i % 3 === 0 ? "#fef08a" : i % 2 === 0 ? color : "#ffffff"
        });
    }
    addFloatingText(x, y - 36, `💥 ${bossName} BỊ HẠ GỤC!`, "#facc15");
}

function updateAndDrawBossDeathEffects(dt) {
    for (let i = bossDeathEffects.length - 1; i >= 0; i--) {
        const fx = bossDeathEffects[i];
        if (fx.type === "ring") {
            fx.radius += 360 * dt;
            fx.alpha = Math.max(0, 1 - fx.radius / fx.maxRadius);
            if (fx.alpha <= 0) {
                bossDeathEffects.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.strokeStyle = fx.color;
            ctx.globalAlpha = fx.alpha;
            ctx.lineWidth = 5 * fx.alpha + 1.5;
            ctx.shadowColor = fx.color;
            ctx.shadowBlur = 18;
            ctx.beginPath();
            ctx.arc(fx.x, fx.y, fx.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        } else {
            fx.x += fx.vx * dt;
            fx.y += fx.vy * dt;
            fx.vx *= 0.94;
            fx.vy *= 0.94;
            fx.life -= dt;
            if (fx.life <= 0) {
                bossDeathEffects.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.max(0, fx.life / fx.maxLife);
            ctx.fillStyle = fx.color;
            ctx.shadowColor = fx.color;
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(fx.x, fx.y, fx.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
}
function checkGate30kVictory() {
    if (!bossSpawned.gate_30000 || gate30kCutscene || victoryAchieved) return;
    const anyGateBossAlive = bosses.some((b) => b.isGate30kBoss && b.hp > 0) || Boolean(sansBoss && sansBoss.isGate30kBoss);
    if (!anyGateBossAlive) {
        if (isOnline && isRoomHost && socket) {
            socket.emit("onlineVictory", { score });
        }
        showToast("🏆 CHIẾN THẮNG TUYỆT ĐỐI! ĐÃ TIÊU DIỆT TOÀN BỘ BOSS CÁNH CỔNG 30.000 ĐIỂM!", "#facc15");
        openVictoryScreen();
    }
}

function openVictoryScreen() {
    gamePaused = true;
    victoryAchieved = true;

    if (!isOnline) {
        const charIdx = CHARACTERS_DB.findIndex((c) => c.id === selectedCharacterId);
        const curStar = characterProgress.stars[selectedCharacterId] || null;

        if (offlineDifficulty === "easy") {
            if (!curStar) characterProgress.stars[selectedCharacterId] = "silver";
        } else if (offlineDifficulty === "normal") {
            if (curStar !== "red") characterProgress.stars[selectedCharacterId] = "gold";
            if (charIdx !== -1 && characterProgress.unlockedCount <= charIdx + 1) {
                characterProgress.unlockedCount = Math.min(CHARACTERS_DB.length, charIdx + 2);
            }
        } else if (offlineDifficulty === "hard") {
            characterProgress.stars[selectedCharacterId] = "red";
            if (charIdx !== -1 && characterProgress.unlockedCount <= charIdx + 1) {
                characterProgress.unlockedCount = Math.min(CHARACTERS_DB.length, charIdx + 2);
            }
        }
        saveCharacterProgress();
    }

    const finalVal = Math.floor(score);

    if (finalVal > bestScore) {
        bestScore = finalVal;
        bestEl.textContent = bestScore;
        localStorage.setItem("survival_best", bestScore);
    }

    const victoryEl = document.getElementById("victoryScreen");
    if (!victoryEl) {
        endGame(true);
        return;
    }

    const mins = Math.floor(elapsedTime / 60).toString().padStart(2, "0");
    const secs = Math.floor(elapsedTime % 60).toString().padStart(2, "0");

    const vScore = document.getElementById("victoryScore");
    const vBest = document.getElementById("victoryBestScore");
    const vCoins = document.getElementById("victoryCoins");
    const vTime = document.getElementById("victoryTime");
    if (vScore) vScore.textContent = String(finalVal);
    if (vBest) vBest.textContent = String(bestScore);
    if (vCoins) vCoins.textContent = String(playerCoins);
    if (vTime) vTime.textContent = `${mins}:${secs}`;

    victoryEl.classList.remove("hidden");

    const endlessBtn = document.getElementById("victoryEndlessBtn");
    const restartBtnEl = document.getElementById("victoryRestartBtn");
    const menuBtnEl = document.getElementById("victoryMenuBtn");

    if (endlessBtn) {
        endlessBtn.onclick = () => {
            victoryEl.classList.add("hidden");
            victoryAchieved = true;
            babyDragons.length = 0;
            dragonPortals.length = 0;
            dragonEffects.length = 0;
            spawnTimer = 0;
            gamePaused = false;
            lastTime = performance.now();
            showToast("🔥 CHẾ ĐỘ VÔ TẬN: Quái vật tràn lên không giới hạn!", "#f97316");
        };
    }

    if (restartBtnEl) {
        restartBtnEl.style.display = isOnline ? "none" : "inline-block";
        restartBtnEl.onclick = () => {
            victoryEl.classList.add("hidden");
            resetGame();
        };
    }
    if (menuBtnEl) {
        menuBtnEl.onclick = () => {
            victoryEl.classList.add("hidden");
            exitToMainMenu();
        };
    }
}

function endGame(victory = false) {
    if (victory) {
        openVictoryScreen();
        return;
    }
    gameRunning = false;
    gamePaused = false;
    gameOverTitle.textContent = "GAME OVER";
    gameOverTitle.style.color = "#ff4757";
    finalScoreEl.textContent = Math.floor(score);
    restartBtn.style.display = isOnline ? "none" : "inline-block";
    gameOverScreen.classList.remove("hidden");
}

/* =======================
   ĐỒNG BỘ ONLINE & SỰ KIỆN MENU
======================= */
function renderLobbyPlayers(playerList) {
    if (!lobbyPlayerList) return;
    lobbyPlayerList.innerHTML = "";
    (playerList || []).forEach((p) => {
        const ch = CHARACTERS_DB.find((c) => c.id === p.charId);
        const charTag = ch ? ` [${ch.name}]` : "";
        const div = document.createElement("div");
        div.style.color = p.color || "#e2e8f0";
        div.style.fontWeight = "700";
        div.textContent = `● ${p.name}${charTag} ${p.isHost ? "👑" : ""}`;
        lobbyPlayerList.appendChild(div);
    });
}


function renderOnlineTeammatesHUD() {
    if (!onlineTeammatesEl || !isOnline) return;
    onlineTeammatesEl.innerHTML = "";

    const selfRow = document.createElement("div");
    selfRow.className = "teammate-row";
    selfRow.innerHTML = `
        <span>Bạn ${isRoomHost ? "(Host)" : ""}</span>
        <span class="${player.alive ? "teammate-alive" : "teammate-dead"}">
            ${player.alive ? `${Math.ceil(player.hp)}/${player.maxHp} HP` : "ĐÃ NGÃ XUỐNG"}
        </span>
    `;
    onlineTeammatesEl.appendChild(selfRow);

    Object.values(remotePlayers).forEach((rp) => {
        const row = document.createElement("div");
        row.className = "teammate-row";
        row.innerHTML = `
            <span>${rp.name || "Đồng đội"}</span>
            <span class="${rp.alive ? "teammate-alive" : "teammate-dead"}">
                ${rp.alive ? `${Math.ceil(rp.hp || 1)}/${rp.maxHp || 1} HP` : `Hồi sinh: ${Math.floor(rp.reviveProgress || 0)}/10s`}
            </span>
        `;
        onlineTeammatesEl.appendChild(row);
    });
}

function updateOnlineSync(dt) {
    if (!isOnline || !socket) return;
    const blend = 1 - Math.exp(-22 * dt);
    Object.values(remotePlayers).forEach((rp) => {
        if (typeof rp.vx === "number" && typeof rp.targetX === "number") {
            rp.targetX += rp.vx * dt;
            rp.targetY += rp.vy * dt;
        }
        if (typeof rp.targetX === "number") {
            const dist = Math.hypot(rp.targetX - rp.x, rp.targetY - rp.y);
            if (dist > 320) {
                rp.x = rp.targetX;
                rp.y = rp.targetY;
            } else {
                rp.x += (rp.targetX - rp.x) * blend;
                rp.y += (rp.targetY - rp.y) * blend;
            }
        }
        if (typeof rp.targetAngle === "number") {
            const diff = Math.atan2(Math.sin(rp.targetAngle - rp.angle), Math.cos(rp.targetAngle - rp.angle));
            rp.angle += diff * blend;
        }
    });

    const now = performance.now();

    // 1. Kiểm tra hồi sinh đồng đội (đứng trong vòng 500px trong 10s)
    if (player.alive) {
        Object.values(remotePlayers).forEach((rp) => {
            if (!rp.alive) {
                const dist = Math.hypot(player.x - rp.x, player.y - rp.y);
                if (dist <= 500) {
                    rp.isBeingRevivedByMe = true;
                    socket.emit("reviveTick", { targetId: rp.id, delta: dt });
                } else if (rp.isBeingRevivedByMe) {
                    rp.isBeingRevivedByMe = false;
                    socket.emit("reviveReset", { targetId: rp.id });
                }
            }
        });
    }

    // 2. Gửi trạng thái nhân vật lên máy chủ (30 lần/giây)
    if (now - lastStateSentAt >= 33) {
        lastStateSentAt = now;

        const barrelLvl = skillLevels.barrels || 0;
        const barrelCount = barrelLvl === 0 ? 1 : barrelLvl === 1 ? 2 : barrelLvl === 2 ? 3 : 6;
        socket.emit("playerState", {
            x: player.x,
            y: player.y,
            angle: player.angle,
            hp: player.hp,
            maxHp: player.maxHp,
            alive: player.alive,
            barrels: barrelCount,
            shieldType: activeEffects.shield > 0 ? activeEffects.shieldType : null,
            juiceActive: activeEffects.juice > 0,
            godMode: activeEffects.god > 0 || activeEffects.buddhaTimer > 0,
            iceCastle: hasEffectiveEquip("rare_icecastle")
        });
    }
    // 3. Nếu là chủ phòng (Host): đồng bộ thế giới trận đấu cho các máy khác
    if (isRoomHost && now - lastWorldSyncAt >= 65) {
        lastWorldSyncAt = now;
        socket.emit("worldSync", {
            score,
            time: elapsedTime,
               enemies: enemies.slice(0, 130).map((e) => ({

                id: e.id,
                type: e.type,
                x: Math.round(e.x),
                y: Math.round(e.y),
                hp: Math.round(e.hp * 10) / 10,
                maxHp: e.maxHp,
                speed: e.speed,
                damage: e.damage,
                radius: e.radius,
                color: e.color,
                ghostInvisible: e.ghostInvisible,
                mirrorActive: Boolean(e.mirrorActive),
                shieldHp: e.shieldHp || 0,
                maxShieldHp: e.maxShieldHp || 0,
                facingAngle: e.facingAngle || 0,
                poisonTimer: e.poisonTimer > 0 ? 1 : 0
            })),

            bosses: bosses.map((b) => ({
                id: b.id,
                tier: b.tier,
                name: b.name,
                x: b.x,
                y: b.y,
                hp: b.hp,
                maxHp: b.maxHp,
                radius: b.radius,
                color: b.color,
                flightState: b.flightState,
                facingAngle: b.facingAngle,
                wingAnim: b.wingAnim,
                activeSkill: b.activeSkill,
                landingTargetX: b.landingTargetX,
                landingTargetY: b.landingTargetY
            })),
          enemyBullets: enemyBullets.slice(0, 250).map((b) => ({
    x: Math.round(b.x),
    y: Math.round(b.y),
    vx: Math.round(b.vx || 0),
    vy: Math.round(b.vy || 0),
    radius: b.radius,
    color: b.color,
    damage: b.damage,
    isBone: b.isBone,
    isBlueBone: b.isBlueBone,
    isOrangeBone: b.isOrangeBone,
    isJesterOrb: b.isJesterOrb,
    isChronoOrb: b.isChronoOrb,
    isKingSword: b.isKingSword,
    isDragonFireball: b.isDragonFireball,
    angle: b.angle
})),

            chests,
            groundCoins: groundCoins.slice(0, 250).map((c) => ({
                id: c.id || (c.id = Math.random()),
                x: Math.round(c.x),
                y: Math.round(c.y),
                value: c.value || 1
            })),

            witchMarks: witchMarks.slice(0, 40),
            enemyMeteors: enemyMeteors.slice(0, 40),
            fortressTurrets,
            fortressLasers,
            lightningWalls,
            ninjaClones,
            bossSpawned,
            sansBoss,
            sansArena,
            babyDragons,
            dragonPortals,
            dragonEffects
        });

    }

    renderOnlineTeammatesHUD();
}
function drawCharacterPreviewIcon(cv, charObj) {
    if (!cv) return;
    const c = cv.getContext("2d");
    c.clearRect(0, 0, cv.width, cv.height);
    const spr = getHeroSprite(charObj.id, charObj.color, 0);
    const cell = Math.max(1, Math.floor(Math.min(cv.width / spr.width, cv.height / spr.height)));
    const dw = spr.width * cell;
    const dh = spr.height * cell;
    const dx = Math.round((cv.width - dw) / 2);
    const dy = Math.round((cv.height - dh) / 2);
    c.save();
    c.imageSmoothingEnabled = false;
    c.fillStyle = "rgba(2, 6, 23, 0.4)";
    c.beginPath();
    c.ellipse(cv.width / 2, dy + dh - cell * 2, cell * 7, cell * 2.2, 0, 0, Math.PI * 2);
    c.fill();
    c.drawImage(spr, dx, dy, dw, dh);
    c.restore();
}

function openCharacterSelectMenu() {
    let charMenu = document.getElementById("characterSelectMenu");
    if (!charMenu) {
        charMenu = document.createElement("div");
        charMenu.id = "characterSelectMenu";
        charMenu.className = "hidden";
        charMenu.innerHTML = `
            <div class="char-select-box">
                <div class="char-select-header">
                    <h2>🎭 CHỌN NHÂN VẬT</h2>
                    <span id="charDiffBadge" class="char-diff-badge">Độ khó: Bình thường</span>
                </div>
                <p class="char-select-note">Thắng chế độ <b>Bình thường</b> hoặc <b>Khó</b> để mở khóa nhân vật tiếp theo!</p>
                <div id="characterGrid" class="character-grid"></div>
                <div class="char-select-actions">
                    <button id="charBackBtn" class="menu-btn back-btn">⬅ QUAY LẠI</button>
                    <button id="charConfirmStartBtn" class="menu-btn">▶ BẮT ĐẦU TRẬN ĐẤU</button>
                </div>
            </div>
        `;
        document.body.appendChild(charMenu);
        document.getElementById("charBackBtn").onclick = () => {
            charMenu.classList.add("hidden");
            mainMenu.classList.remove("hidden");
        };
        document.getElementById("charConfirmStartBtn").onclick = startOfflineMatchWithCharacter;
    } else if (charMenu.parentElement !== document.body) {
        document.body.appendChild(charMenu);
    }

    const gridEl = document.getElementById("characterGrid");
    const diffBadge = document.getElementById("charDiffBadge");


    offlineDifficulty = offlineDifficultySelect ? offlineDifficultySelect.value : "normal";
    const diffLabel = offlineDifficulty === "easy" ? "Dễ (Sao Bạc)" : offlineDifficulty === "hard" ? "Khó (Sao Đỏ)" : "Bình thường (Sao Vàng)";
    if (diffBadge) diffBadge.textContent = `Độ khó: ${diffLabel}`;

    const unlocked = Math.max(1, characterProgress.unlockedCount || 1);
    const isCharUnlocked = (ch, idx) => {
        if (ch.id === "miner") return Boolean(characterProgress.minerCommandUnlocked);
        if (ch.id === "luongnghi") return true;
        return idx < unlocked;
    };
    const curSelIdx = CHARACTERS_DB.findIndex((c) => c.id === selectedCharacterId);
    if (curSelIdx === -1 || !isCharUnlocked(CHARACTERS_DB[curSelIdx], curSelIdx)) {
        selectedCharacterId = "normal";
    }

    gridEl.innerHTML = "";
    CHARACTERS_DB.forEach((ch, idx) => {
        const isUnlocked = isCharUnlocked(ch, idx);

        const starType = characterProgress.stars[ch.id];
        const starHtml = starType === "red"
            ? `<span class="char-star-badge" title="Thắng chế độ Khó">🔴⭐</span>`
            : starType === "gold"
                ? `<span class="char-star-badge" title="Thắng chế độ Bình thường">⭐</span>`
                : starType === "silver"
                    ? `<span class="char-star-badge" title="Thắng chế độ Dễ">🥈</span>`
                    : "";

        const card = document.createElement("div");
        card.className = "char-card" + (!isUnlocked ? " locked" : "") + (selectedCharacterId === ch.id ? " selected" : "");
        card.innerHTML = `
            ${starHtml}
            <div class="char-avatar-wrap">
                <canvas id="char_prev_${ch.id}" class="char-preview-cv" width="68" height="68"></canvas>
                ${!isUnlocked ? `<div class="char-lock-overlay" title="Chưa mở khóa">🔒</div>` : ""}
            </div>
            <div class="char-card-name">${isUnlocked ? ch.name : "🔒 ???"}</div>
            <div class="char-card-desc">${isUnlocked ? ch.desc : (ch.id === "miner" ? "Nhân vật bị khóa vĩnh viễn vì quá tốn máy" : "Thắng chế độ Bình thường hoặc Khó ở nhân vật trước để mở khóa.")}</div>
        `;


        if (isUnlocked) {
            card.onclick = () => {
                selectedCharacterId = ch.id;
                openCharacterSelectMenu();
            };
        }
        gridEl.appendChild(card);
        if (isUnlocked) {
            drawCharacterPreviewIcon(document.getElementById(`char_prev_${ch.id}`), ch);
        }

    });

    if (charMenu.parentElement !== document.body) {
        document.body.appendChild(charMenu);
    }
    mainMenu.classList.add("hidden");
    charMenu.classList.remove("hidden");
}


function startOfflineMatchWithCharacter() {
    ensureAudio();
    enterLandscapeMode();
    document.body.classList.add("mobile-in-game");

    isOnline = false;
    isRoomHost = false;
    currentRoom = null;
    onlineDifficulty = 1;
    offlineDifficulty = offlineDifficultySelect ? offlineDifficultySelect.value : "normal";
    onlineHud.classList.add("hidden");
    mainMenu.classList.add("hidden");
    onlineMenu.classList.add("hidden");
    const charMenu = document.getElementById("characterSelectMenu");
    if (charMenu) charMenu.classList.add("hidden");

    resetGame();

    if (offlineDifficulty === "hard") {
        addScore(120, true);
        showToast("CHẾ ĐỘ KHÓ: Khởi đầu 120 điểm — Quái & Boss x2 máu, x1.5 tốc độ!", "#ef4444");
    } else if (offlineDifficulty === "easy") {
        showToast("CHẾ ĐỘ DỄ: Quái & Boss giảm 50% máu & sát thương — x2 Điểm kinh nghiệm!", "#22c55e");
    }
}

offlineBtn.addEventListener("click", () => {
    ensureAudio();
    openCharacterSelectMenu();
});

const charBackBtn = document.getElementById("charBackBtn");
const charConfirmStartBtn = document.getElementById("charConfirmStartBtn");
if (charBackBtn) {
    charBackBtn.addEventListener("click", () => {
        document.getElementById("characterSelectMenu").classList.add("hidden");
        mainMenu.classList.remove("hidden");
    });
}
if (charConfirmStartBtn) {
    charConfirmStartBtn.addEventListener("click", startOfflineMatchWithCharacter);
}



onlineBtn.addEventListener("click", () => {
    ensureAudio();
        document.body.classList.add("mobile-in-game");
    enterLandscapeMode();
    mainMenu.classList.add("hidden");
    onlineMenu.classList.remove("hidden");
});

backMenuBtn.addEventListener("click", () => {
    if (isOnline && socket) socket.emit("leaveRoom");
    isOnline = false;
    roomLobby.classList.add("hidden");
    onlineMenu.classList.add("hidden");
    mainMenu.classList.remove("hidden");
});

createRoomBtn.addEventListener("click", () => {
    if (!socket) return;
    socket.emit("createRoom");
});

joinRoomBtn.addEventListener("click", () => {
    if (!socket) return;
    const code = roomCodeInput.value.trim().toUpperCase();
    if (!code) {
        alert("Vui lòng nhập mã phòng!");
        return;
    }
    socket.emit("joinRoom", code);
});

leaveRoomBtn.addEventListener("click", () => {
    if (socket) socket.emit("leaveRoom");
    roomLobby.classList.add("hidden");
    startGameBtn.classList.add("hidden");
});

startGameBtn.addEventListener("click", () => {
    if (!socket) return;
    socket.emit("startGame");
});

restartBtn.addEventListener("click", () => {
    if (!isOnline) {
        resetGame();
    }
});
// Lắng nghe sự kiện Socket.IO
if (socket) {
        socket.on("roomCreated", ({ roomCode, players, playerList, difficulty }) => {
        currentRoom = roomCode;
        isRoomHost = true;
        currentRoomCode.textContent = roomCode;
        roomPlayerCount.textContent = `${players.length}/6`;
        renderLobbyPlayers(playerList);
        roomLobby.classList.remove("hidden");
        startGameBtn.classList.remove("hidden");
        roomStatus.textContent = "Bạn là chủ phòng. Nhấn BẮT ĐẦU khi sẵn sàng!";
        syncOnlineDifficultyUI({ players, hostId: socket.id, difficulty: difficulty || players.length });
    });

    socket.on("roomJoined", ({ roomCode, players, playerList, hostId, difficulty }) => {
        currentRoom = roomCode;
        isRoomHost = socket.id === hostId;
        currentRoomCode.textContent = roomCode;
        roomPlayerCount.textContent = `${players.length}/6`;
        renderLobbyPlayers(playerList);
        roomLobby.classList.remove("hidden");
        if (isRoomHost) startGameBtn.classList.remove("hidden");
        else startGameBtn.classList.add("hidden");
        roomStatus.textContent = isRoomHost
            ? "Bạn là chủ phòng!"
            : "Đã vào phòng! Chờ chủ phòng bắt đầu trận đấu...";
        syncOnlineDifficultyUI({ players, hostId, difficulty: difficulty || players.length });
    });

    socket.on("roomUpdated", ({ players, playerList, hostId, difficulty }) => {
        isRoomHost = socket.id === hostId;
        roomPlayerCount.textContent = `${players.length}/6`;
        renderLobbyPlayers(playerList);
        if (isRoomHost) startGameBtn.classList.remove("hidden");
        else startGameBtn.classList.add("hidden");
        syncOnlineDifficultyUI({ players, hostId, difficulty: difficulty || players.length });
    });


    socket.on("youAreHost", () => {
        isRoomHost = true;
        startGameBtn.classList.remove("hidden");
        roomStatus.textContent = "Chủ phòng cũ đã thoát. Bạn trở thành chủ phòng mới!";
        showToast("Bạn đã trở thành chủ phòng mới!", "#facc15");
    });

    socket.on("roomError", (msg) => {
        alert(msg);
    });

    socket.on("gameStarted", ({ roomCode, hostId, difficulty, players }) => {
        ensureAudio();
        isOnline = true;
        currentRoom = roomCode;
        isRoomHost = socket.id === hostId;
        onlineDifficulty = difficulty || 1;

        Object.keys(remotePlayers).forEach((k) => delete remotePlayers[k]);
        Object.values(players).forEach((p) => {
            if (p.id !== socket.id) {
                remotePlayers[p.id] = p;
            }
        });

        hudRoomCode.textContent = roomCode;
        hudDifficulty.textContent = `x${onlineDifficulty}`;
        onlineHud.classList.remove("hidden");
        mainMenu.classList.add("hidden");
        onlineMenu.classList.add("hidden");

          resetGame();
        if (players[socket.id]) {
            player.x = players[socket.id].x || 0;
            player.y = players[socket.id].y || 0;
        }
        player.hp = 10;
        player.maxHp = 10;
        player.alive = true;
        player.invuln = 3.0;

        player.invuln = 3.0;
        showToast(`Trận đấu Online bắt đầu! Độ khó x${onlineDifficulty}`, "#00d2ff");
    });
    socket.on("remotePlayerState", (data) => {
        if (!isOnline || data.id === socket.id) return;
        const prev = remotePlayers[data.id];
        remotePlayers[data.id] = {
            ...(prev || {}),
            ...data,
            x: prev ? prev.x : data.x,
            y: prev ? prev.y : data.y,
            angle: prev ? prev.angle : data.angle,
            targetX: data.x,
            targetY: data.y,
            targetAngle: data.angle,
            vx: 0,
            vy: 0
        };
    });




    socket.on("remotePlayerShoot", ({ bullets: rBullets }) => {
        if (!isOnline || !Array.isArray(rBullets)) return;
        rBullets.forEach((rb) => {
            bullets.push({
                x: rb.x,
                y: rb.y,
                vx: rb.vx,
                vy: rb.vy,
                radius: 5,
                damage: 0,
                bouncesLeft: 0,
                life: 1.5,
                hitIds: new Set(),
                color: rb.color || "#38bdf8",
                isRemote: true
            });
        });
    });

    socket.on("teamScoreUpdate", ({ score: sharedScore }) => {
        if (!isOnline || typeof sharedScore !== "number") return;
        if (sharedScore > score) {
            addScore(sharedScore - score, true);
        }
    });

    socket.on("worldStateUpdate", (worldData) => {
        if (!isOnline || isRoomHost) return;

        if (typeof worldData.score === "number" && worldData.score > score) {
            addScore(worldData.score - score, true);
        }
        if (typeof worldData.time === "number") {
            elapsedTime = worldData.time;
        }
        const nowMs = performance.now();
        const oldEnemyMap = new Map(enemies.map((e) => [e.id, e]));
        enemies.length = 0;
        (worldData.enemies || []).forEach((e) => {
            const old = oldEnemyMap.get(e.id);
            if (old && old.dead && nowMs - (old.pendingKillAt || 0) < 350) {
                return;
            }
            if (old) {
                e.targetX = e.x;
                e.targetY = e.y;
                e.x = old.x;
                e.y = old.y;
            } else {
                e.targetX = e.x;
                e.targetY = e.y;
            }
            enemies.push(e);
        });

        bosses.length = 0;
        (worldData.bosses || []).forEach((b) => bosses.push(b));

        enemyBullets.length = 0;
        (worldData.enemyBullets || []).forEach((eb) => enemyBullets.push(eb));
        chests.length = 0;
        (worldData.chests || []).forEach((c) => chests.push(c));

        if (Array.isArray(worldData.groundCoins)) {
            const oldCoinMap = new Map(groundCoins.map((c) => [c.id, c]));
            groundCoins.length = 0;
            worldData.groundCoins.forEach((c) => {
                const prevC = oldCoinMap.get(c.id);
                if (prevC && prevC.magnetized) {
                    groundCoins.push(prevC);
                } else {
                    groundCoins.push({
                        id: c.id,
                        x: c.x,
                        y: c.y,
                        value: c.value || 1,
                        spin: prevC ? prevC.spin : Math.random() * Math.PI * 2,
                        life: 15
                    });
                }
            });
        }
        if (worldData.bossSpawned) {
            Object.assign(bossSpawned, worldData.bossSpawned);
        }
        witchMarks.length = 0;
        (worldData.witchMarks || []).forEach((wm) => witchMarks.push(wm));
        enemyMeteors.length = 0;
        (worldData.enemyMeteors || []).forEach((em) => enemyMeteors.push(em));
        fortressTurrets.length = 0;
        (worldData.fortressTurrets || []).forEach((ft) => fortressTurrets.push(ft));
        fortressLasers.length = 0;
        (worldData.fortressLasers || []).forEach((fl) => fortressLasers.push(fl));
        lightningWalls.length = 0;
        (worldData.lightningWalls || []).forEach((lw) => lightningWalls.push(lw));
        ninjaClones.length = 0;
        (worldData.ninjaClones || []).forEach((nc) => ninjaClones.push(nc));

        sansBoss = worldData.sansBoss || null;
        sansArena = worldData.sansArena || (sansBoss ? { cx: 0, cy: 0, halfW: 340, halfH: 230 } : null);
        babyDragons.length = 0;
        (worldData.babyDragons || []).forEach((bd) => babyDragons.push(bd));
        dragonPortals.length = 0;
        (worldData.dragonPortals || []).forEach((dp) => dragonPortals.push(dp));
        dragonEffects.length = 0;
        (worldData.dragonEffects || []).forEach((de) => dragonEffects.push(de));
    });


    socket.on("hostApplyEnemyDamage", ({ enemyId, damage, applyPoison }) => {
        if (!isOnline || !isRoomHost) return;
        const target = enemies.find((e) => e.id === enemyId);
        if (target) {
            applyDamageToEnemy(target, Number(damage) || 1, Boolean(applyPoison));
        }
    });
    socket.on("hostApplyBossDamage", ({ bossId, damage }) => {
        if (!isOnline || !isRoomHost) return;
        const target = bosses.find((b) => b.id === bossId);
        if (target) applyDamageToBoss(target, Number(damage) || 1);
    });

    socket.on("hostApplySansDamage", ({ damage, canDodge }) => {
        if (!isOnline || !isRoomHost || !sansBoss) return;
        if (canDodge && trySansDodgeBullet(null)) return;
        applyDamageToSans(Number(damage) || 1);
    });

    socket.on("openTeamBossReward", () => {
        if (!isOnline || isRoomHost) return;
        openBossRewardSelection(true);
    });

    socket.on("onlineMatchVictory", ({ score: finalOnlineScore }) => {
        if (typeof finalOnlineScore === "number") score = finalOnlineScore;
        showToast("VICTORY! Cả đội đã hạ gục Long Thần!", "#22c55e");
        openVictoryScreen();
    });

    socket.on("onlineEndlessContinued", () => {
        const victoryEl = document.getElementById("victoryScreen");
        if (victoryEl) victoryEl.classList.add("hidden");
        victoryAchieved = true;
        gamePaused = false;
        lastTime = performance.now();
        showToast("🔥 CHẾ ĐỘ VÔ TẬN: Quái vật tràn lên không giới hạn!", "#f97316");
    });

    socket.on("hostCollectChest", ({ chestId }) => {
        if (!isOnline || !isRoomHost) return;
        const idx = chests.findIndex((c) => c.id === chestId);
        if (idx !== -1) chests.splice(idx, 1);
    });
    socket.on("coinRemoved", ({ coinId }) => {
        if (!isOnline || !coinId) return;
        const cIdx = groundCoins.findIndex((c) => c.id === coinId);
        if (cIdx !== -1) groundCoins.splice(cIdx, 1);
    });
    socket.on("reviveProgressUpdate", ({ targetId, progress }) => {
        if (targetId === socket.id) {
            player.reviveProgress = progress;
        } else if (remotePlayers[targetId]) {
            remotePlayers[targetId].reviveProgress = progress;
        }
    });

    let snakeWaitInterval = null;
    let snakeKeyHandler = null;

    function stopWaitSnakeGame() {
        if (snakeWaitInterval) {
            clearInterval(snakeWaitInterval);
            snakeWaitInterval = null;
        }
        if (snakeKeyHandler) {
            window.removeEventListener("keydown", snakeKeyHandler);
            snakeKeyHandler = null;
        }
    }

    function startWaitSnakeGame() {
        stopWaitSnakeGame();
        const cv = document.getElementById("waitSnakeCanvas");
        const scoreEl = document.getElementById("waitSnakeScore");
        if (!cv) return;
        const sctx = cv.getContext("2d");
        const grid = 15;
        const cols = Math.floor(cv.width / grid);
        const rows = Math.floor(cv.height / grid);

        let snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
        let dir = { x: 1, y: 0 };
        let nextDir = { x: 1, y: 0 };
        let snakeScore = 0;
        let food = { x: 15, y: 10 };

        const spawnFood = () => {
            do {
                food = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) };
            } while (snake.some((s) => s.x === food.x && s.y === food.y));
        };
        spawnFood();

        const resetSnake = () => {
            snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
            dir = { x: 1, y: 0 };
            nextDir = { x: 1, y: 0 };
            snakeScore = 0;
            if (scoreEl) scoreEl.textContent = "0";
            spawnFood();
        };

        window.setWaitSnakeDir = (nx, ny) => {
            if (dir.x + nx === 0 && dir.y + ny === 0) return;
            nextDir = { x: nx, y: ny };
        };

        snakeKeyHandler = (e) => {
            if (!remoteTeamPaused || gamePaused) return;
            if (e.code === "ArrowUp" || e.code === "KeyW") window.setWaitSnakeDir(0, -1);
            else if (e.code === "ArrowDown" || e.code === "KeyS") window.setWaitSnakeDir(0, 1);
            else if (e.code === "ArrowLeft" || e.code === "KeyA") window.setWaitSnakeDir(-1, 0);
            else if (e.code === "ArrowRight" || e.code === "KeyD") window.setWaitSnakeDir(1, 0);
        };
        window.addEventListener("keydown", snakeKeyHandler);

        snakeWaitInterval = setInterval(() => {
            if (!remoteTeamPaused || gamePaused) {
                stopWaitSnakeGame();
                return;
            }
            dir = nextDir;
            const head = {
                x: (snake[0].x + dir.x + cols) % cols,
                y: (snake[0].y + dir.y + rows) % rows
            };

            if (snake.some((seg) => seg.x === head.x && seg.y === head.y)) {
                resetSnake();
            } else {
                snake.unshift(head);
                if (head.x === food.x && head.y === food.y) {
                    snakeScore += 10;
                    if (scoreEl) scoreEl.textContent = String(snakeScore);
                    spawnFood();
                } else {
                    snake.pop();
                }
            }

            sctx.fillStyle = "#090d16";
            sctx.fillRect(0, 0, cv.width, cv.height);

            sctx.fillStyle = "#ef4444";
            sctx.beginPath();
            sctx.arc(food.x * grid + grid * 0.5, food.y * grid + grid * 0.5, grid * 0.42, 0, Math.PI * 2);
            sctx.fill();

            snake.forEach((seg, idx) => {
                sctx.fillStyle = idx === 0 ? "#4ade80" : "#16a34a";
                sctx.fillRect(seg.x * grid + 1, seg.y * grid + 1, grid - 2, grid - 2);
            });
        }, 115);
    }

    socket.on("teamPauseUpdate", ({ isPaused: teamPaused, pauserName, reason }) => {
        if (!isOnline) return;
        remoteTeamPaused = Boolean(teamPaused);
        let overlay = document.getElementById("remotePauseOverlay");
        if (!overlay) {
            overlay = document.createElement("div");
            overlay.id = "remotePauseOverlay";
            overlay.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:19000;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;padding:14px;backdrop-filter:blur(5px);";
            document.body.appendChild(overlay);
        }
        if (remoteTeamPaused && !gamePaused) {
            overlay.innerHTML = `
                <div style="font-size:18px;font-weight:800;color:#facc15;max-width:480px;line-height:1.35;">
                    ⏸ ${pauserName || "Đồng đội"} ${reason || "đang tạm dừng"}...
                </div>
                <div style="font-size:13px;color:#38bdf8;margin:6px 0 8px;">🐍 Chơi Rắn Săn Mồi trong lúc chờ • Điểm: <b id="waitSnakeScore" style="color:#4ade80;">0</b></div>
                <canvas id="waitSnakeCanvas" width="300" height="300" style="border:2px solid #22c55e;border-radius:10px;background:#090d16;box-shadow:0 0 20px rgba(34,197,94,0.25);"></canvas>
                <div style="display:grid;grid-template-columns:repeat(3,48px);gap:6px;margin-top:10px;">
                    <div></div>
                    <button type="button" onclick="window.setWaitSnakeDir && window.setWaitSnakeDir(0,-1)" style="height:40px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:16px;font-weight:bold;">▲</button>
                    <div></div>
                    <button type="button" onclick="window.setWaitSnakeDir && window.setWaitSnakeDir(-1,0)" style="height:40px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:16px;font-weight:bold;">◀</button>
                    <button type="button" onclick="window.setWaitSnakeDir && window.setWaitSnakeDir(0,1)" style="height:40px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:16px;font-weight:bold;">▼</button>
                    <button type="button" onclick="window.setWaitSnakeDir && window.setWaitSnakeDir(1,0)" style="height:40px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:16px;font-weight:bold;">▶</button>
                </div>
                <div style="font-size:11px;color:#94a3b8;margin-top:6px;">Dùng WASD / Phím mũi tên hoặc nút bấm để điều khiển</div>
            `;
            overlay.style.display = "flex";
            startWaitSnakeGame();
        } else {
            stopWaitSnakeGame();
            overlay.style.display = "none";
            if (!remoteTeamPaused && !gamePaused) {
                lastTime = performance.now();
            }
        }
    });


    socket.on("playerRevived", ({ targetId, targetName, rescuerName, hp, maxHp }) => {

        if (targetId === socket.id) {
            player.alive = true;
            player.hp = hp || player.maxHp;
            player.invuln = 3.0;
            player.reviveProgress = 0;
            showToast(`Bạn đã được ${rescuerName} hồi sinh!`, "#22c55e");
        } else if (remotePlayers[targetId]) {
            remotePlayers[targetId].alive = true;
            remotePlayers[targetId].hp = hp;
            remotePlayers[targetId].maxHp = maxHp;
            remotePlayers[targetId].reviveProgress = 0;
            showToast(`${targetName} đã được ${rescuerName} hồi sinh!`, "#22c55e");
        }
    });

    socket.on("playerLeftGame", ({ playerId, name, newHostId }) => {
        delete remotePlayers[playerId];
        isRoomHost = socket.id === newHostId;
        showToast(`${name} đã rời khỏi trận đấu.`, "#f59e0b");
    });

    socket.on("onlineMatchEnded", ({ score: finalOnlineScore, reason }) => {
        if (typeof finalOnlineScore === "number") score = finalOnlineScore;
        showToast(reason || "Trận đấu kết thúc!", "#ef4444");
        endGame(false);
    });
}
/* =======================
   XỬ LÝ ĐIỀU KHIỂN CẢM ỨNG ĐA ĐIỂM & XOAY NGANG TRÊN ĐIỆN THOẠI
======================= */
const mobileControlsEl = document.getElementById("mobileControls");
const joyMoveZone = document.getElementById("joyMoveZone");
const joyMoveKnob = document.getElementById("joyMoveKnob");
const joyAimZone = document.getElementById("joyAimZone");
const joyAimKnob = document.getElementById("joyAimKnob");
const btnMobileSprint = document.getElementById("btnMobileSprint");
const btnMobileDash = document.getElementById("btnMobileDash");

const mobileInput = {
    moveX: 0,
    moveY: 0,
    moveTouchId: null,
    aimTouchId: null
};

let isCssRotatedLandscape = false;

function syncMobileOrientation() {
    if (!isTouchDevice) return;
    const isPortrait = window.innerHeight > window.innerWidth;
    if (isPortrait) {
        document.body.classList.add("force-landscape-css");
        isCssRotatedLandscape = true;
    } else {
        document.body.classList.remove("force-landscape-css");
        isCssRotatedLandscape = false;
    }
    if (typeof resize === "function") {
        setTimeout(resize, 60);
    }
}

function enterLandscapeMode() {
    if (!isTouchDevice) return;
    try {
        const docEl = document.documentElement;
        if (docEl.requestFullscreen && !document.fullscreenElement) {
            docEl.requestFullscreen().catch(() => {});
        }
        if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock("landscape").catch(() => {});
        }
    } catch (e) {}
    syncMobileOrientation();
}

window.addEventListener("resize", () => {
    if (document.body.classList.contains("mobile-in-game")) {
        syncMobileOrientation();
    }
});

if (isTouchDevice && mobileControlsEl) {
    document.body.classList.add("is-mobile-device");
    mobileControlsEl.classList.remove("hidden");

    const handleJoystickTouch = (zone, knob, touch, isMove) => {
        const rect = zone.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const maxR = (isCssRotatedLandscape ? rect.height : rect.width) * 0.42;

        const rawDx = touch.clientX - cx;
        const rawDy = touch.clientY - cy;

        let dx = isCssRotatedLandscape ? rawDy : rawDx;
        let dy = isCssRotatedLandscape ? -rawDx : rawDy;

        const dist = Math.hypot(dx, dy);
        if (dist > maxR) {
            dx = (dx / dist) * maxR;
            dy = (dy / dist) * maxR;
        }

        knob.style.transform = `translate(${dx}px, ${dy}px)`;

        if (isMove) {
            mobileInput.moveX = dx / maxR;
            mobileInput.moveY = dy / maxR;
            keys["KeyA"] = mobileInput.moveX < -0.22;
            keys["KeyD"] = mobileInput.moveX > 0.22;
            keys["KeyW"] = mobileInput.moveY < -0.22;
            keys["KeyS"] = mobileInput.moveY > 0.22;
        } else if (dist > 6) {
            player.angle = Math.atan2(dy, dx);
        }
    };

    const resetJoystick = (knob, isMove) => {
        knob.style.transform = "translate(0px, 0px)";
        if (isMove) {
            mobileInput.moveX = 0;
            mobileInput.moveY = 0;
            mobileInput.moveTouchId = null;
            keys["KeyA"] = false;
            keys["KeyD"] = false;
            keys["KeyW"] = false;
            keys["KeyS"] = false;
        } else {
            mobileInput.aimTouchId = null;
        }
    };

    joyMoveZone.addEventListener("touchstart", (e) => {
        e.preventDefault();
        ensureAudio();
        const t = e.changedTouches.item(0);
        if (!t) return;
        mobileInput.moveTouchId = t.identifier;
        handleJoystickTouch(joyMoveZone, joyMoveKnob, t, true);
    }, { passive: false });

    joyMoveZone.addEventListener("touchmove", (e) => {
        e.preventDefault();
        for (let i = 0; i < e.changedTouches.length; i++) {
            const t = e.changedTouches.item(i);
            if (t && t.identifier === mobileInput.moveTouchId) {
                handleJoystickTouch(joyMoveZone, joyMoveKnob, t, true);
            }
        }
    }, { passive: false });

    const endMoveTouch = (e) => {
        for (let i = 0; i < e.changedTouches.length; i++) {
            const t = e.changedTouches.item(i);
            if (t && t.identifier === mobileInput.moveTouchId) {
                resetJoystick(joyMoveKnob, true);
            }
        }
    };
    joyMoveZone.addEventListener("touchend", endMoveTouch);
    joyMoveZone.addEventListener("touchcancel", endMoveTouch);

    joyAimZone.addEventListener("touchstart", (e) => {
        e.preventDefault();
        ensureAudio();
        const t = e.changedTouches.item(0);
        if (!t) return;
        mobileInput.aimTouchId = t.identifier;
        handleJoystickTouch(joyAimZone, joyAimKnob, t, false);
        useClick();
    }, { passive: false });

    joyAimZone.addEventListener("touchmove", (e) => {
        e.preventDefault();
        for (let i = 0; i < e.changedTouches.length; i++) {
            const t = e.changedTouches.item(i);
            if (t && t.identifier === mobileInput.aimTouchId) {
                handleJoystickTouch(joyAimZone, joyAimKnob, t, false);
            }
        }
    }, { passive: false });

    const endAimTouch = (e) => {
        for (let i = 0; i < e.changedTouches.length; i++) {
            const t = e.changedTouches.item(i);
            if (t && t.identifier === mobileInput.aimTouchId) {
                resetJoystick(joyAimKnob, false);
            }
        }
    };
    joyAimZone.addEventListener("touchend", endAimTouch);
    joyAimZone.addEventListener("touchcancel", endAimTouch);

    btnMobileSprint.addEventListener("touchstart", (e) => {
        e.preventDefault();
        ensureAudio();
        mouse.right = true;
    }, { passive: false });

    btnMobileSprint.addEventListener("touchend", (e) => {
        e.preventDefault();
        mouse.right = false;
    }, { passive: false });

    btnMobileDash.addEventListener("touchstart", (e) => {
        e.preventDefault();
        ensureAudio();
        useDashSkill();
    }, { passive: false });
}
/* =======================
   THANH CHỈNH ĐỘ KHÓ ONLINE (1 - 6 NGƯỜI)
======================= */
function ensureOnlineCustomBar() {
    if (!roomLobby || document.getElementById("onlineProfileWrapper")) return;
    const colors = ["#38bdf8", "#22c55e", "#facc15", "#f97316", "#ef4444", "#a855f7", "#ec4899", "#ffffff"];
    const charOptions = CHARACTERS_DB.map(
        (c) => `<option value="${c.id}" ${onlineProfile.charId === c.id ? "selected" : ""}>${c.name}</option>`
    ).join("");

    const box = document.createElement("div");
    box.id = "onlineProfileWrapper";
    box.style.cssText = "margin:8px auto;padding:10px;background:rgba(15,23,42,0.92);border:1.5px solid #22c55e;border-radius:10px;text-align:left;color:#f8fafc;font-size:12px;";
    box.innerHTML = `
        <div style="font-weight:800;color:#4ade80;margin-bottom:6px;text-align:center;">🎭 TÙY CHỈNH ONLINE (MỞ KHÓA TẤT CẢ NHÂN VẬT)</div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
            <input id="onlineNameInput" type="text" maxlength="16" placeholder="Nhập tên của bạn..." value="${onlineProfile.name}"
                style="flex:1;padding:6px 8px;border-radius:6px;border:1px solid #475569;background:#0f172a;color:#fff;font-weight:700;" />
            <select id="onlineCharSelect" style="flex:1;padding:6px;border-radius:6px;border:1px solid #38bdf8;background:#0f172a;color:#38bdf8;font-weight:700;">
                ${charOptions}
            </select>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
            <span style="color:#94a3b8;">Màu sắc:</span>
            <div id="onlineColorPicker" style="display:flex;gap:5px;">
                ${colors.map((hex) => `<button type="button" data-color="${hex}" style="width:20px;height:20px;border-radius:50%;background:${hex};border:${onlineProfile.color === hex ? "2.5px solid #fff" : "1px solid #334155"};cursor:pointer;"></button>`).join("")}
            </div>
        </div>
    `;
    roomLobby.insertBefore(box, roomLobby.firstChild);

    const sendProfile = () => {
        localStorage.setItem("ksvd_online_name", onlineProfile.name);
        localStorage.setItem("ksvd_online_color", onlineProfile.color);
        localStorage.setItem("ksvd_online_char", onlineProfile.charId);
        if (socket) socket.emit("updateOnlineProfile", onlineProfile);
    };

    document.getElementById("onlineNameInput").addEventListener("input", (e) => {
        onlineProfile.name = e.target.value;
        sendProfile();
    });
    document.getElementById("onlineCharSelect").addEventListener("change", (e) => {
        onlineProfile.charId = e.target.value;
        sendProfile();
    });
    box.querySelectorAll("#onlineColorPicker button").forEach((btn) => {
        btn.addEventListener("click", () => {
            onlineProfile.color = btn.dataset.color;
            box.querySelectorAll("#onlineColorPicker button").forEach((b) => (b.style.border = "1px solid #334155"));
            btn.style.border = "2.5px solid #fff";
            sendProfile();
        });
    });
    sendProfile();
}

function ensureOnlineDifficultyBar() {
    ensureOnlineCustomBar();
    if (!roomLobby || document.getElementById("onlineDiffWrapper")) return;


    const wrap = document.createElement("div");
    wrap.id = "onlineDiffWrapper";
    wrap.style.cssText = "margin:10px auto;padding:10px 14px;background:rgba(15,23,42,0.9);border:1.5px solid #38bdf8;border-radius:10px;width:100%;box-sizing:border-box;text-align:center;color:#f8fafc;";
    wrap.innerHTML = `
        <div style="font-size:13px;font-weight:700;color:#38bdf8;margin-bottom:6px;">
            ⚔️ ĐỘ KHÓ ONLINE: <span id="onlineDiffVal" style="color:#fde047;font-size:15px;">1</span> NGƯỜI CHƠI
        </div>
        <input id="onlineDiffSlider" type="range" min="1" max="6" step="1" value="1"
            style="width:100%;accent-color:#38bdf8;cursor:pointer;" />
        <div style="display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;margin-top:2px;">
            <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span>
        </div>
        <div id="onlineDiffHint" style="font-size:11px;color:#cbd5e1;margin-top:4px;">Tự chỉnh bằng số người chơi (Chủ phòng có thể kéo lại)</div>
    `;

    if (startGameBtn && startGameBtn.parentNode === roomLobby) {
        roomLobby.insertBefore(wrap, startGameBtn);
    } else {
        roomLobby.appendChild(wrap);
    }

    const slider = document.getElementById("onlineDiffSlider");
    const valSpan = document.getElementById("onlineDiffVal");

    slider.addEventListener("input", () => {
        valSpan.textContent = slider.value;
    });

    slider.addEventListener("change", () => {
        if (!isRoomHost || !socket) return;
        const chosen = Math.min(6, Math.max(1, Number(slider.value) || 1));
        onlineDifficulty = chosen;
        socket.emit("setRoomDifficulty", chosen);
    });
}

function syncOnlineDifficultyUI(roomData) {
    ensureOnlineDifficultyBar();
    const slider = document.getElementById("onlineDiffSlider");
    const valSpan = document.getElementById("onlineDiffVal");
    const hint = document.getElementById("onlineDiffHint");
    if (!slider || !valSpan) return;

    const count = Array.isArray(roomData?.players) ? roomData.players.length : 1;
    const diff = Math.min(6, Math.max(1, Number(roomData?.difficulty) || count));
    onlineDifficulty = diff;

    slider.value = String(diff);
    valSpan.textContent = String(diff);

    const amHost = socket && roomData?.hostId === socket.id;
    slider.disabled = !amHost;
    slider.style.opacity = amHost ? "1" : "0.65";
    if (hint) {
        hint.textContent = amHost
            ? `Phòng có ${count} người — Kéo thanh để chỉnh độ khó (1–6)`
            : `Chủ phòng đang chọn độ khó tương đương ${diff} người chơi`;
    }
}

/* =======================
   SỔ TAY QUÁI VẬT & BOSS (2 MỤC + VẼ NGOẠI HÌNH HOÀN CHỈNH + MỐC XUẤT HIỆN)
======================= */
const MONSTER_CODEX_DATA = [
    {
        id: "normal",
        category: "monster",
        name: "Quái Thường",
        color: "#44ef69",
        radius: 14,
        hp: "10",
        speed: "120",
        dmg: "10",
        spawnAt: "Từ 0 điểm (Đầu trận)",
        skills: "Lao thẳng về phía mục tiêu gần nhất và gây sát thương cận chiến khi chạm vào."
    },
    {
        id: "gunner",
        category: "monster",
        name: "Quái Xạ Thủ",
        color: "#16eaf9",
        radius: 15,
        hp: "10",
        speed: "95",
        dmg: "2.5",
        spawnAt: "Từ 20 điểm",
        skills: "Trang bị súng trường xanh dương, bắn 1 viên đạn tầm xa mỗi 2,2 giây về phía người chơi."
    },
    {
        id: "reaper",
        category: "monster",
        name: "Thần Chết",
        color: "#020100",
        radius: 16,
        hp: "30",
        speed: "140",
        dmg: "20",
        spawnAt: "Từ 60 điểm",
        skills: "Tốc độ cao, mỗi 2,6 giây lướt cực nhanh áp sát và vung lưỡi hái chém diện rộng (bán kính 78px)."
    },
    {
        id: "tanker",
        category: "monster",
        name: "Quái Giáp Nặng",
        color: "#64748b",
        radius: 22,
        hp: "100",
        speed: "65",
        dmg: "10",
        spawnAt: "Từ 150 điểm",
        skills: "Giáp thép vuông dày cộp với lượng máu 100 HP, chuyên càn lướt và chắn đạn cho quái phía sau."
    },
    {
        id: "doctor",
        category: "monster",
        name: "Bác Sĩ",
        color: "#10b981",
        radius: 15,
        hp: "10",
        speed: "85",
        dmg: "10",
        spawnAt: "Từ 300 điểm",
        skills: "Đứng lại và tỏa hào quang hồi 5 HP/giây cho toàn bộ đồng bọn bị thương trong bán kính 180px."
    },
    {
        id: "slime",
        category: "monster",
        name: "Slime",
        color: "#4f4ade",
        radius: 16,
        hp: "10",
        speed: "65",
        dmg: "10",
        spawnAt: "Từ 400 điểm",
        skills: "Khi bị tiêu diệt sẽ phát nổ và bắn 10 viên đạn tỏa tròn 360° xung quanh."
    },
    {
        id: "witch",
        category: "monster",
        name: "Phù Thủy",
        color: "#ec4899",
        radius: 15,
        hp: "20",
        speed: "90",
        dmg: "30",
        spawnAt: "Từ 550 điểm",
        skills: "Mỗi 2,6 giây đặt vòng phép sấm sét dưới chân người chơi, sau 1,1 giây giật sét gây 30 sát thương."
    },
    {
        id: "cowboy",
        category: "monster",
        name: "Cao Bồi",
        color: "#b9731e",
        radius: 15,
        hp: "30",
        speed: "105",
        dmg: "20",
        spawnAt: "Từ 750 điểm",
        skills: "Sử dụng súng lục đôi bắn ra đạn bay lượn sóng hình ziczac gây 20 sát thương."
    },
    {
        id: "bishop",
        category: "monster",
        name: "Giáo Mục",
        color: "#facc15",
        radius: 15,
        hp: "10",
        speed: "90",
        dmg: "10",
        spawnAt: "Từ 1.000 điểm (Tối đa 2 con)",
        skills: "Triệu hồi lồng sắt giam cầm người chơi tại chỗ trong 2 giây (hồi chiêu 5 giây)."
    },
    {
        id: "knight",
        category: "monster",
        name: "Hiệp Sĩ",
        color: "#949da1",
        radius: 18,
        hp: "50 (+1000 Khiên)",
        speed: "115",
        dmg: "10",
        spawnAt: "Từ 1.200 điểm",
        skills: "Sở hữu khiên năng lượng 1.000 HP ngay trước mặt chặn toàn bộ sát thương trực diện cho đến khi vỡ khiên."
    },
    {
        id: "ghost",
        category: "monster",
        name: "Bóng Ma",
        color: "#cbd5e1",
        radius: 15,
        hp: "60",
        speed: "110",
        dmg: "10",
        spawnAt: "Từ 1.400 điểm",
        skills: "Luân phiên tàng hình mỗi 5 giây; khi tàng hình miễn nhiễm sát thương và tăng 85% tốc độ chạy."
    },
    {
        id: "coin_thief",
        category: "monster",
        name: "Kẻ Cắp Xu",
        color: "#eab308",
        radius: 14,
        hp: "35",
        speed: "260",
        dmg: "0",
        spawnAt: "Từ 1.500 điểm",
        skills: "Không tấn công người chơi mà chạy cực nhanh đi nhặt hết đồng xu rơi trên đất. Khi chết không hoàn lại xu."
    },
    {
        id: "chaos_jester",
        category: "monster",
        name: "Hề Hỗn Loạn",
        color: "#ec4899",
        radius: 15,
        hp: "20",
        speed: "95",
        dmg: "10",
        spawnAt: "Từ 1.500 điểm",
        skills: "Bắn quả cầu ảo giác làm đảo ngược phím di chuyển (W↔S, A↔D) trong 2,5 giây (khắc chế bởi Thanh tẩy)."
    },
    {
        id: "summoner",

        category: "monster",
        name: "Quái Triệu Hồi",
        color: "#8b5cf6",
        radius: 18,
        hp: "40",
        speed: "75",
        dmg: "10",
        spawnAt: "Từ 1.700 điểm",
        skills: "Mỗi 4,5 giây triệu hồi ngẫu nhiên Hiệp Sĩ, Cao Bồi hoặc Kẻ Hủy Diệt ra chiến trường."
    },
    {
        id: "destroyer",
        category: "monster",
        name: "Kẻ Hủy Diệt",
        color: "#dc2626",
        radius: 23,
        hp: "100",
        speed: "20",
        dmg: "10",
        spawnAt: "Từ 2.000 điểm",
        skills: "Phi tiêu 7 cánh với 6 nòng pháo xoay tròn liên tục, bắn ra 6 viên đạn mỗi 0,5 giây."
    },

    {
        id: "enchanter",
        category: "monster",
        name: "Pháp Sư Cường Hóa",
        color: "#e11d48",
        radius: 17,
        hp: "40",
        speed: "75",
        dmg: "10",
        spawnAt: "Từ 2.300 điểm",
        skills: "Cường hóa đồng minh xung quanh (viền đỏ rực), nhân đôi (x2) cả HP lẫn sát thương của chúng."
    },
    {
        id: "atk_tower",
        category: "monster",
        name: "Tháp Tấn Công",
        color: "#f97316",
        radius: 22,
        hp: "80",
        speed: "0",
        dmg: "10",
        spawnAt: "Từ 2.500 điểm",
        skills: "Pháo đài cố định không di chuyển, bắn liên thanh tốc độ cao mỗi 0,25 giây về phía người chơi."
    },
    {
        id: "tank",
        category: "monster",
        name: "Xe Tăng",
        color: "#3f6212",
        radius: 34,
        hp: "60",
        speed: "40",
        dmg: "20",
        spawnAt: "Từ 2.700 điểm",
        skills: "Giáp dày chống đẩy lùi, mỗi 3 giây khai hỏa đạn pháo khổng lồ gây 100 sát thương."
    },
    {
        id: "def_tower",
        category: "monster",
        name: "Tháp Phòng Thủ",
        color: "#0284c7",
        radius: 24,
        hp: "1000",
        speed: "0",
        dmg: "0",
        spawnAt: "Từ 3.100 điểm",
          skills: "Tạo vùng bảo vệ bán kính 500px, chịu toàn bộ sát thương thay cho các quái bên trong (không chịu thay cho tháp phòng thủ khác; nếu đứng trong vùng nhiều tháp thì sát thương chia đều)."
    },
    {
        id: "wolf",
        category: "monster",
        name: "Sói Hoang",
        color: "#78350f",
        radius: 15,
        hp: "30",
        speed: "420",
        dmg: "15",
        spawnAt: "Từ 3.500 điểm",
        skills: "Tốc độ lao xé gió 420, cắn xé liên tục cực kỳ nguy hiểm."
    },
    {
        id: "absorb_tower",
        category: "monster",
        name: "Tháp Hấp Thụ",
        color: "#7c3aed",
        radius: 23,
        hp: "120",
        speed: "0",
        dmg: "Cường hóa 3x đạn",
        spawnAt: "Từ 3.800 điểm",
        skills: "Hút đạn của quái vật bay vào bán kính 500px, cường hóa và bắn về phía người chơi với sát thương gấp 3 lần."
    },
    {
        id: "weakness_seeker",
        category: "monster",
        name: "Kẻ Tìm Điểm Yếu",
        color: "#f43f5e",
        radius: 15,
        hp: "45",
        speed: "135",
        dmg: "Yếu điểm (50% HP)",
        spawnAt: "Từ 4.200 điểm",
        skills: "Luôn chạy trốn khỏi người chơi (có mũi tên chỉ hướng), đặt bùa khiến người chơi mất tối thiểu 50% máu gốc mỗi đòn."
    },
    {
        id: "curse",
        category: "monster",
        name: "Lời Nguyền",
        color: "#4c1d95",
        radius: 17,
        hp: "1 (Mũi tên chỉ hướng)",
        speed: "100",
        dmg: "Xóa kỹ năng 5s",
        spawnAt: "Từ 5.000 điểm",
        skills: "Xuất hiện kèm mũi tên chỉ hướng; nếu không diệt kịp sẽ phong ấn toàn bộ kỹ năng người chơi trong 5 giây (hồi 10s)."
    },
    {
        id: "suicide_bomber",

        category: "monster",
        name: "Boom Cảm Tử",
        color: "#f97316",
        radius: 15,
        hp: "15",
        speed: "195",
        dmg: "70 (Nổ diện rộng)",
        spawnAt: "Từ 6.000 điểm",
        skills: "Áp sát trong 45px hoặc bị bắn hạ sẽ đếm ngược 1 giây rồi phát nổ bán kính 110px gây 70 sát thương."
    },
    {
        id: "frost_wisp",
        category: "monster",
        name: "Tinh Linh Băng Giá",
        color: "#38bdf8",
        radius: 15,
        hp: "30",
        speed: "110",
        dmg: "10",
        spawnAt: "Từ 7.000 điểm",
        skills: "Tỏa sương lạnh bán kính 220px làm giảm 35% tốc chạy và 30% tốc bắn khi đứng bên trong."
    },
    {
        id: "web_weaver",
        category: "monster",
        name: "Nhện",
        color: "#334155",
        radius: 16,
        hp: "40",
        speed: "120",
        dmg: "10",
        spawnAt: "Từ 9.000 điểm",
        skills: "Mỗi 4s bắn bãi tơ nhện giảm 50% tốc chạy & 25% tốc bắn trong 2s; mỗi 3s đẻ trứng nở ra 3 con nhện mới."
    },
    {
        id: "soul_linker",
        category: "monster",
        name: "Pháp Sư Liên Kết",
        color: "#a855f7",
        radius: 17,
        hp: "60",
        speed: "70",
        dmg: "10",
        spawnAt: "Từ 21.000 điểm",
        skills: "Nối dây tối đa 3 quái trong 300px, giúp chúng giảm 50% sát thương nhận vào và chia sẻ máu cho nhau."
    },
    {
        id: "mirror_enemy",
        category: "monster",
        name: "Quái Phản Đòn",
        color: "#e2e8f0",
        radius: 16,
        hp: "40",
        speed: "80",
        dmg: "10",
        spawnAt: "Từ 22.000 điểm",
        skills: "Cứ mỗi 4 giây bật Khiên Gương trong 6 giây, phản ngược mọi viên đạn bắn trúng về phía người chơi."
    },
    {
        id: "mother_slime",
        category: "monster",
        name: "Slime Mẹ",
        color: "#22c55e",
        radius: 24,
        hp: "50 (Tách 3x25 → 9x10)",
        speed: "110",
        dmg: "20",
        spawnAt: "Từ 8.000 điểm",
        skills: "Bắn 5 viên đạn tỏa về phía người chơi mỗi 1s. Khi chết tách thành 3 Slime Nhỡ (25 HP) và mỗi con tách tiếp thành 3 Slime Con (10 HP)."
    },
    {
        id: "fallen_angel",
        category: "monster",
        name: "Thiên Thần Sa Ngã",
        color: "#facc15",
        radius: 16,
        hp: "10",
        speed: "100",
        dmg: "0 (Hỗ trợ bất tử)",
        spawnAt: "Từ 25.000 điểm",
        skills: "Chạy vòng quanh người chơi, không gây sát thương. Mỗi 7s phóng xung hào quang 220px rồi biến mất ngay, giúp quái bên trong (kể cả bản thân) bất tử 5s."
    },

    {
        id: "chrono_mage",
        category: "monster",
        name: "Pháp Sư Thời Gian",
        color: "#0d9488",
        radius: 16,
        hp: "55",
        speed: "80",
        dmg: "15",
        spawnAt: "Từ 25.000 điểm",
        skills: "Bắn cầu thời gian giảm 40% tốc chạy, giảm 40% tốc bắn và tăng 30% hồi chiêu kỹ năng trong 3s."
    },


    {
        id: "baby_dragon",
        category: "monster",
        name: "Rồng Con",
        color: "#dc2626",
        radius: 17,
        hp: "100",
        speed: "145",
        dmg: "10 (Cầu lửa) / 15/s (Phun lửa)",
        spawnAt: "Mốc 20.000 điểm (Triệu hồi bởi Long Thần)",
        skills: "• Được Long Thần APOCALYPSE mở cổng tím đen triệu hồi ra chiến trường (tối đa 10 con).<br>• <b>Trạng thái bay:</b> Giảm 50% sát thương nhận vào và phun luồng lửa tầm gần.<br>• <b>Trạng thái đáp đất:</b> Bắn cầu lửa tầm xa về phía mục tiêu."
    },

    {
        id: "boss1",

        category: "boss",
        tier: 1,
        name: "Bạo Chúa Đỏ (Boss 1)",
        color: "#ef4444",
        radius: 26,
        hp: "1000",
        speed: "100",
        dmg: "20",
        spawnAt: "Mốc 500 điểm",
        skills: "• Gồng 1s khóa hướng và lướt cực nhanh, đồng thời bắn 5 đợt đạn hai bên trái/phải.<br>• Định kỳ bắn vòng tròn 8 viên đạn xung quanh."
    },
    {
        id: "boss2",
        category: "boss",
        tier: 2,
        name: "Pháp Sư Hắc Ám (Boss 2)",
        color: "#9333ea",
        radius: 26,
        hp: "7500",
        speed: "110",
        dmg: "20",
        spawnAt: "Mốc 1.500 điểm",
        skills: "• Triệu hồi Quái Triệu Hồi mỗi 3 giây.<br>• Bắn vòng tròn 10 viên đạn mỗi 1,6 giây.<br>• Khi dưới 50% máu sẽ bỏ chạy lùi xa người chơi."
    },
    {
        id: "boss3",
        category: "boss",
        tier: 3,
        name: "Chúa Tể Phân Thân (Boss 3)",
        color: "#0284c7",
        radius: 26,
        hp: "5000 (Tách 3x2500 → 9x1000)",
        speed: "120",
        dmg: "20",
        spawnAt: "Mốc 3.000 điểm",
        skills: "• Bắn vòng tròn 12 viên đạn và gọi Quái Triệu Hồi mỗi 3 giây.<br>• Khi chết tách thành 3 bản sao 2500 HP; mỗi bản sao 2500 HP chết lại tách thành 3 bản sao 1000 HP."
    },
    {
        id: "sans",
        category: "boss",
        tier: 4,
        name: "SANS (Boss Đặc Biệt)",
        color: "#38bdf8",
        radius: 24,
        hp: "5000",
        speed: "150",
        dmg: "20 (+KARMA)",
        spawnAt: "Mốc 10.000 điểm",
        skills: "• Giữ người chơi trong đấu trường 4 cạnh, né đòn (MISS!) và gây độc KARMA rút máu tím từ từ.<br>• Tung trọn bộ chiêu bản gốc: Xương xanh (đứng yên để né), Xương cam (di chuyển để né), Platforming Bones, Tường xương, Gaster Blaster Laser, Blue Soul đập tường, Xoáy xương & Combo vòng xoay cuối trận khi mệt mỏi (dưới 25% HP)."
    },

    {
        id: "boss4",
        category: "boss",
        tier: 5,
        name: "Pháo Đài Dị Giới",
        color: "#a855f7",
        radius: 28,
        hp: "25.000 (3 Giai Đoạn)",
        speed: "Cố định mép phải",
        dmg: "20 (Đạn quạt) / 50 (Thiên thạch)",
        spawnAt: "Mốc 13.500 điểm",
        skills: "• <b>Giai đoạn 1 (10s):</b> Bật khiên bảo vệ chặn toàn bộ sát thương và bắn 10 viên đạn hình quạt (viên giữa luôn nhắm thẳng người chơi).<br>• <b>Giai đoạn 2 (10s):</b> Mất lớp khiên bảo vệ và liên tục triệu hồi quái ngẫu nhiên.<br>• <b>Giai đoạn 3 (&lt;50% HP, 10s):</b> Rời khỏi bản đồ (miễn nhiễm sát thương) và thả 20 thiên thạch (50 dame + triệu hồi 5 quái ngẫu nhiên mỗi thiên thạch)."
    },

    {
        id: "boss7",
        category: "boss",
        tier: 8,
        name: "KING",
        color: "#facc15",
        radius: 28,
        hp: "50.000",
        speed: "115",
        dmg: "30 (Kiếm bay)",
        spawnAt: "Mốc 15.000 điểm",
        skills: "• Lập tức triệu hồi Boss 1, 2, 3 (50% máu, không thưởng khi diệt) và lặp lại mỗi 15 giây.<br>• Liên tục phóng thanh kiếm về phía người chơi mỗi giây gây 30 sát thương."
    },
    {
        id: "boss5",
        category: "boss",
        tier: 6,
        name: "Ninja – Ảnh Sát",

        color: "#a855f7",
        radius: 24,
        hp: "60.000 (2 Giai Đoạn)",
        speed: "160",
        dmg: "30 - 40",
        spawnAt: "Mốc 17.500 điểm",
        skills: "• <b>Giai đoạn 1:</b> Bão Phi Tiêu xoáy ốc 360°; Vô Ảnh Trảm nhắm bắn 10 tia kiếm khí; Lôi Ngục Khóa Thế tạo lồng sét & lưới điện; Thế Thân Tỏa Bóng (3 bóng giả 150 HP).<br>• <b>Giai đoạn 2 (&lt;50% HP):</b> Ảnh Phân Thân Liên Hoàn tạo 5 bản thể — chỉ 1 bản thể thật!"
    },
    {
        id: "boss6",
        category: "boss",
        tier: 7,
        name: "Long Thần Hủy Diệt - APOCALYPSE",
        color: "#dc2626",
        radius: 30,
        hp: "100.000 (Miễn nhiễm khống chế)",

        speed: "200 (Nhanh + Bay)",
        dmg: "15 - 50",
        spawnAt: "Mốc 20.000 điểm (Boss Cuối)",
        skills: "• <b>7 Kỹ Năng Hủy Diệt:</b> Hỏa Long Thổ Tức (30), Long Vĩ (25 + đẩy lùi), Thiên Hỏa (20/quả), Lôi Long (30), Long Dực (15 + đẩy lùi), Long Trảo (25), Diệt Thế (50 diện rộng).<br>• <b>Cơ chế Bay:</b> Bay khỏi màn hình bất tử 5-8s và lao xuống tạo sóng xung kích.<br>• <b>Triệu hồi Rồng Con:</b> Mở cổng tím đen triệu hồi Rồng Con (100 HP). Hạ gục Long Thần sẽ giành chiến thắng chung cuộc!"
    },
    {
        id: "boss8",
        category: "boss",
        tier: 9,
        name: "Vũ Khí Cổ Đại",
        color: "#38bdf8",
        radius: 30,
        hp: "40.000 (Giáp Cổ Đại)",
        speed: "130",
        dmg: "25 - 10.000",
        spawnAt: "Mốc 23.000 điểm",
        skills: "• <b>Giáp Cổ Đại:</b> Giảm 25% sát thương nhận vào khi >50% máu (Điểm Kĩ Thuật càng cao xuyên giáp càng mạnh).<br>• <b>Song Pháo Plasma & Xung Lực Cánh Thần:</b> Bắn 3 loạt cầu năng lượng và lướt tạo vệt làm chậm.<br>• <b>Mưa Tên Lửa:</b> Phóng loạt tên lửa lên trời rơi ngẫu nhiên xuống đất (45 dame).<br>• <b>Năng Lượng Hủy Diệt:</b> Gồng tụ lực 2,2s rồi bắn chùm tia khổng lồ gây 10.000 sát thương!"
    },
    {
        id: "boss9",
        category: "boss",
        tier: 10,
        name: "Hiền Triết Tối Cao",
        color: "#a855f7",
        radius: 30,
        hp: "80.000 (Tối đa 50 dame/đòn)",
        speed: "245 (Lả lướt + Dịch chuyển)",
        dmg: "25 - 35 (+Xóa kỹ năng)",
        spawnAt: "Mốc 28.000 điểm",
        skills: "• <b>Kháng Sát Thương Tuyệt Đối:</b> Không nhận quá 50 sát thương mỗi đòn đánh.<br>• <b>Cơ Động Lả Lướt & Bước Nhảy Không Gian:</b> Di chuyển uốn lượn & dịch chuyển tức thời mỗi 3,2s.<br>• <b>Ma Pháp Liên Hoàn & Triệu Hồi:</b> Giật sét, gọi thiên thạch, bắn cầu năng lượng và triệu hồi quái tinh anh theo mốc máu.<br>• <b>Ấn Nguyền Hư Không (Hồi chiêu 4s):</b> Phóng quả cầu nguyền (có thể né); trúng đòn sẽ <b>xóa vĩnh viễn 1 kỹ năng</b> của người chơi (xuyên Thanh Tẩy)!"
    }
];




let killedMonsterRecords = JSON.parse(localStorage.getItem("ksvd_monster_codex") || "{}");
let activeCodexTab = "monster";

function recordMonsterKill(type) {
    if (!type) return;
    killedMonsterRecords[type] = (killedMonsterRecords[type] || 0) + 1;
    try {
        localStorage.setItem("ksvd_monster_codex", JSON.stringify(killedMonsterRecords));
    } catch (e) {}
}
function renderCodexPreviewCanvas(canvasEl, item) {
    if (!canvasEl) return;
    const c = canvasEl.getContext("2d");
    const w = canvasEl.width;
    const h = canvasEl.height;
    c.clearRect(0, 0, w, h);
    const bossId = /^boss([1-9])$/.exec(item.id);
    if (bossId) return drawCodexBoss(c, w, h, Number(bossId[1]));

    if (item.category === "monster" && typeof ENEMY_SPRITE_DEFS !== "undefined" && ENEMY_SPRITE_DEFS[item.id]) {
        const spr = getEnemySprite(item.id, 0);
        const scale = Math.min((w - 10) / 18, (h - 10) / 18);
        const dw = 18 * scale;
        c.save();
        c.imageSmoothingEnabled = false;
        c.fillStyle = "rgba(0, 0, 0, 0.35)";
        c.beginPath();
        c.ellipse(w * 0.5, h * 0.84, dw * 0.34, dw * 0.11, 0, 0, Math.PI * 2);
        c.fill();
        c.drawImage(spr, (w - dw) * 0.5, (h - dw) * 0.48, dw, dw);
        c.restore();
        return;
    }

    c.save();
    c.translate(w * 0.5, h * 0.52);


    if (item.id === "sans") {
        c.fillStyle = "#cbd5e1";
        c.strokeStyle = "#0f172a";
        c.lineWidth = 2;
        c.beginPath();
        c.ellipse(0, 8, 21, 9, 0, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        c.fillStyle = "#2563eb";
        c.beginPath();
        c.roundRect(-19, 8, 38, 17, 6);
        c.fill();
        c.stroke();

        c.fillStyle = "#f8fafc";
        c.fillRect(-5, 9, 10, 15);

        c.fillStyle = "#ffffff";
        c.beginPath();
        c.arc(0, -7, 16.5, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        c.fillStyle = "#09090b";
        c.beginPath();
        c.ellipse(6.5, -6, 4.3, 4.8, -0.15, 0, Math.PI * 2);
        c.ellipse(-6.5, -6, 4.5, 5, 0.15, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = "#ffffff";
        c.beginPath();
        c.arc(6.5, -6, 1.3, 0, Math.PI * 2);
        c.fill();

        c.save();
        c.translate(-6.5, -6);
        c.shadowColor = "#38bdf8";
        c.shadowBlur = 12;
        c.fillStyle = "#38bdf8";
        c.beginPath();
        c.arc(0, 0, 4.5, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.moveTo(-14, 0);
        c.lineTo(0, -2.2);
        c.lineTo(14, 0);
        c.lineTo(0, 2.2);
        c.closePath();
        c.fill();
        c.beginPath();
        c.moveTo(0, -12);
        c.lineTo(2.2, 0);
        c.lineTo(0, 12);
        c.lineTo(-2.2, 0);
        c.closePath();
        c.fill();
        c.fillStyle = "#fef08a";
        c.beginPath();
        c.arc(0, 0, 2.1, 0, Math.PI * 2);
        c.fill();
        c.restore();


        c.strokeStyle = "#09090b";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(-10, 3);
        c.quadraticCurveTo(0, 7.5, 10, 3);
        c.stroke();
        c.restore();
        return;
    }
    if (item.id === "boss4") {
        const r = 22;
        c.strokeStyle = "#09090b";
        c.lineWidth = 2.5;
        c.setLineDash([4, 3]);
        c.beginPath();
        c.arc(0, 0, r * 1.15, 0, Math.PI * 2);
        c.stroke();
        c.setLineDash([]);

        c.fillStyle = "#27272a";
        c.strokeStyle = "#09090b";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(0, -r * 1.35);
        c.lineTo(r * 0.45, -r * 0.58);
        c.lineTo(r * 1.0, 0);
        c.lineTo(r * 0.45, r * 0.58);
        c.lineTo(0, r * 1.35);
        c.lineTo(-r * 0.45, r * 0.58);
        c.lineTo(-r * 1.0, 0);
        c.lineTo(-r * 0.45, -r * 0.58);
        c.closePath();
        c.fill();
        c.stroke();

        c.beginPath();
        c.arc(0, 0, r * 0.55, 0, Math.PI * 2);
        c.fillStyle = "#090d16";
        c.fill();
        c.lineWidth = 2;
        c.strokeStyle = "#a855f7";
        c.stroke();

        const coreGrad = c.createRadialGradient(0, 0, 2, 0, 0, r * 0.46);
        coreGrad.addColorStop(0, "#ffffff");
        coreGrad.addColorStop(0.45, "#f0abfc");
        coreGrad.addColorStop(1, "#9333ea");
        c.fillStyle = coreGrad;
        c.beginPath();
        c.arc(0, 0, r * 0.46, 0, Math.PI * 2);
        c.fill();
        c.restore();
        return;
    }


    if (item.id === "boss6") {
        dragonSpriteSystem.init();
        const sprite = dragonSpriteSystem.apocalypse.idle[0];
        c.save();
        c.scale(0.24, 0.24);
        c.drawImage(sprite, -210, -200);
        c.restore();
        c.restore();
        return;
    }

    if (item.id === "baby_dragon") {
        c.fillStyle = "#7f1d1d";
        c.beginPath();
        c.moveTo(-6, 0);
        c.lineTo(-28, -18);
        c.lineTo(-12, 8);
        c.moveTo(6, 0);
        c.lineTo(28, -18);
        c.lineTo(12, 8);
        c.fill();

        c.fillStyle = "#dc2626";
        c.strokeStyle = "#fca5a5";
        c.lineWidth = 2.5;
        c.beginPath();
        c.arc(0, 0, 17, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        c.fillStyle = "#fef08a";
        c.beginPath();
        c.arc(-5, -3, 2.5, 0, Math.PI * 2);
        c.arc(5, -3, 2.5, 0, Math.PI * 2);
        c.fill();
        c.restore();
        return;
    }


    if (item.id === "boss7") {
        const r = 22;
        c.save();
        c.strokeStyle = "#facc15";
        c.lineWidth = 2;
        c.setLineDash([7, 5]);
        c.beginPath();
        c.arc(0, 0, r + 8, 0, Math.PI * 2);
        c.stroke();
        c.restore();

        c.fillStyle = "#991b1b";
        c.beginPath();
        c.moveTo(-r * 0.9, 5);
        c.lineTo(-r * 1.25, r * 1.15);
        c.lineTo(r * 1.25, r * 1.15);
        c.lineTo(r * 0.9, 5);
        c.closePath();
        c.fill();

        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fillStyle = "#1e1b18";
        c.fill();
        c.lineWidth = 4;
        c.strokeStyle = "#facc15";
        c.stroke();

        c.fillStyle = "#facc15";
        c.fillRect(-3.5, -12, 7, 24);
        c.fillRect(-12, -3.5, 24, 7);
        c.restore();
        return;
    }

    if (item.id === "boss8") {
        // Vũ Khí Cổ Đại: 2 cặp cánh năng lượng + song pháo tay + thân giáp trắng đồng + lõi năng lượng phát sáng
        [-1, 1].forEach((side) => {
            c.save();
            c.scale(1, side);
            c.fillStyle = "rgba(56, 189, 248, 0.45)";
            c.beginPath();
            c.moveTo(-6, 8);
            c.lineTo(-22, 32);
            c.lineTo(-10, 26);
            c.lineTo(-16, 40);
            c.lineTo(-2, 20);
            c.closePath();
            c.fill();

            c.fillStyle = "#f8fafc";
            c.strokeStyle = "#b45309";
            c.lineWidth = 1.5;
            c.beginPath();
            c.moveTo(-5, 6);
            c.lineTo(-16, 25);
            c.lineTo(-6, 21);
            c.closePath();
            c.fill();
            c.stroke();
            c.restore();
        });

        // Hai cánh tay pháo
        [-1, 1].forEach((side) => {
            c.save();
            c.translate(4, side * 16);
            c.fillStyle = "#e2e8f0";
            c.strokeStyle = "#92400e";
            c.lineWidth = 1.5;
            c.beginPath();
            c.roundRect(-4, -4.5, 22, 9, 3);
            c.fill();
            c.stroke();
            c.fillStyle = "#38bdf8";
            c.fillRect(14, -3, 4, 6);
            c.restore();
        });

        // Thân giáp ngực
        c.fillStyle = "#ffffff";
        c.strokeStyle = "#92400e";
        c.lineWidth = 2;
        c.beginPath();
        c.roundRect(-12, -15, 24, 30, 7);
        c.fill();
        c.stroke();

        // Lõi năng lượng xanh ngọc
        c.shadowColor = "#38bdf8";
        c.shadowBlur = 10;
        c.fillStyle = "#38bdf8";
        c.beginPath();
        c.arc(2, 0, 6.5, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#ffffff";
        c.beginPath();
        c.arc(2, 0, 2.8, 0, Math.PI * 2);
        c.fill();
        c.shadowBlur = 0;

        // Đầu & 2 ăng-ten
        c.fillStyle = "#f8fafc";
        c.strokeStyle = "#475569";
        c.lineWidth = 1.5;
        c.beginPath();
        c.arc(8, 0, 7, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.fillRect(5, -8.5, 6, 2);
        c.fillRect(5, 6.5, 6, 2);
        c.fillStyle = "#38bdf8";
        c.fillRect(11, -3, 2.5, 6);
        c.restore();
        return;
    }


    if (item.id === "boss9") {
        // Hiền Triết Tối Cao: Trận pháp 6 cánh vàng-tím + quyền trượng ngọc + áo choàng đen viền vàng + mũ trùm & râu bạc
        c.strokeStyle = "#facc15";
        c.shadowColor = "#a855f7";
        c.shadowBlur = 10;
        c.lineWidth = 1.8;
        c.beginPath();
        c.arc(0, 0, 31, 0, Math.PI * 2);
        c.stroke();

        c.strokeStyle = "#c084fc";
        c.lineWidth = 1.3;
        for (let t = 0; t < 2; t++) {
            c.beginPath();
            for (let k = 0; k < 3; k++) {
                const a = (Math.PI * 2 * k) / 3 + (t * Math.PI) / 3;
                const px = Math.cos(a) * 28.5;
                const py = Math.sin(a) * 28.5;
                if (k === 0) c.moveTo(px, py);
                else c.lineTo(px, py);
            }
            c.closePath();
            c.stroke();
        }
        c.shadowBlur = 0;

        // Quyền trượng tinh tú bên phải
        c.strokeStyle = "#facc15";
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(20, 18);
        c.lineTo(20, -16);
        c.stroke();
        c.fillStyle = "#a855f7";
        c.shadowColor = "#e879f9";
        c.shadowBlur = 10;
        c.beginPath();
        c.arc(20, -19, 4.8, 0, Math.PI * 2);
        c.fill();
        c.shadowBlur = 0;

        // Áo choàng đen viền vàng kim
        c.fillStyle = "#09090b";
        c.strokeStyle = "#facc15";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(-17, 15);
        c.lineTo(-12, -11);
        c.lineTo(0, -18);
        c.lineTo(12, -11);
        c.lineTo(17, 15);
        c.closePath();
        c.fill();
        c.stroke();

        // Dải thắt lưng tím & mũ trùm đầu
        c.fillStyle = "#7e22ce";
        c.fillRect(-9, 3, 18, 4);

        c.fillStyle = "#18181b";
        c.strokeStyle = "#facc15";
        c.lineWidth = 1.6;
        c.beginPath();
        c.arc(0, -6, 9.5, Math.PI, 0);
        c.lineTo(8, 0);
        c.lineTo(-8, 0);
        c.closePath();
        c.fill();
        c.stroke();

        // Chòm râu bạc & đôi mắt vàng rực
        c.fillStyle = "#e2e8f0";
        c.beginPath();
        c.moveTo(-4.5, -1);
        c.lineTo(4.5, -1);
        c.lineTo(0, 11);
        c.closePath();
        c.fill();

        c.fillStyle = "#fef08a";
        c.beginPath();
        c.arc(-3, -3.8, 1.7, 0, Math.PI * 2);
        c.arc(3, -3.8, 1.7, 0, Math.PI * 2);
        c.fill();
        c.restore();
        return;
    }


    if (item.id === "boss5") {


        const r = 20;
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fillStyle = "#090d16";
        c.fill();
        c.lineWidth = 3;
        c.strokeStyle = "#a855f7";
        c.stroke();
        c.fillStyle = "#dc2626";
        c.fillRect(-r * 0.85, -8, r * 1.7, 5);
        c.fillStyle = "#f43f5e";
        c.fillRect(-10, -1, 7, 3);
        c.fillRect(3, -1, 7, 3);
        c.restore();
        return;
    }

    if (item.category === "boss") {
        const r = item.radius;
        if (item.tier === 1) {

            c.fillStyle = "#991b1b";
            c.beginPath();
            c.moveTo(-14, -r + 5);
            c.lineTo(-22, -r - 12);
            c.lineTo(-5, -r + 2);
            c.moveTo(14, -r + 5);
            c.lineTo(22, -r - 12);
            c.lineTo(5, -r + 2);
            c.fill();

            c.beginPath();
            c.arc(0, 0, r, 0, Math.PI * 2);
            c.fillStyle = "#ef4444";
            c.fill();
            c.lineWidth = 3;
            c.strokeStyle = "#450a0a";
            c.stroke();
        } else if (item.tier === 2) {
            c.strokeStyle = "#e879f9";
            c.lineWidth = 2.5;
            c.setLineDash([8, 5]);
            c.beginPath();
            c.arc(0, 0, r + 7, 0, Math.PI * 2);
            c.stroke();
            c.setLineDash([]);

            c.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = (Math.PI * 2 * i) / 6;
                if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
                else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            c.closePath();
            c.fillStyle = "#9333ea";
            c.fill();
            c.lineWidth = 3;
            c.strokeStyle = "#f3e8ff";
            c.stroke();
        } else {
            c.beginPath();
            for (let i = 0; i < 4; i++) {
                const a = Math.PI / 4 + (Math.PI * 2 * i) / 4;
                if (i === 0) c.moveTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * 1.15);
                else c.lineTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * 1.15);
            }
            c.closePath();
            c.fillStyle = "#0284c7";
            c.fill();
            c.lineWidth = 3;
            c.strokeStyle = "#bae6fd";
            c.stroke();
        }

        c.fillStyle = "#facc15";
        c.strokeStyle = "#713f12";
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(-12, -r + 2);
        c.lineTo(-7, -r - 10);
        c.lineTo(0, -r - 3);
        c.lineTo(7, -r - 10);
        c.lineTo(12, -r + 2);
        c.closePath();
        c.fill();
        c.stroke();

        c.fillStyle = "#fef08a";
        c.beginPath();
        c.moveTo(-12, -5);
        c.lineTo(-3, -1);
        c.lineTo(-11, 2);
        c.closePath();
        c.moveTo(12, -5);
        c.lineTo(3, -1);
        c.lineTo(11, 2);
        c.closePath();
        c.fill();
        c.restore();
        return;
    }

    const r = item.radius || 15;
    if (item.id === "tank") {
        c.fillStyle = "#1a2e05";
        c.fillRect(-r * 0.85, -r * 0.85, r * 1.7, r * 1.7);
        c.fillStyle = "#65a30d";
        c.fillRect(0, -6, r + 14, 12);
    } else if (item.id === "wolf") {
        c.fillStyle = "#451a03";
        c.beginPath();
        c.moveTo(-11, -8);
        c.lineTo(-5, -22);
        c.lineTo(0, -9);
        c.moveTo(11, -8);
        c.lineTo(5, -22);
        c.lineTo(0, -9);
        c.fill();
    } else if (item.id === "curse") {
        c.strokeStyle = "#c084fc";
        c.lineWidth = 3;
        c.setLineDash([7, 5]);
        c.beginPath();
        c.arc(0, 0, r + 6, 0, Math.PI * 2);
        c.stroke();
        c.setLineDash([]);
    } else if (item.id === "gunner") {

        c.fillStyle = "#334155";
        c.fillRect(0, -3.5, r + 14, 7);
        c.fillStyle = "#38bdf8";
        c.fillRect(r + 8, -3.5, 6, 7);
    } else if (item.id === "cowboy") {
        c.fillStyle = "#78350f";
        c.fillRect(2, -10, r + 9, 4);
        c.fillRect(2, 6, r + 9, 4);
    } else if (item.id === "destroyer") {
        for (let k = 0; k < 6; k++) {
            const a = (Math.PI * 2 * k) / 6;
            c.save(); c.rotate(a);
            c.fillStyle = "#0f172a"; c.fillRect(r * 0.35, -3, r * 0.85, 6);
            c.fillStyle = "#ef4444"; c.fillRect(r * 1.05, -3, 5, 6);
            c.restore();
        }
    } else if (item.id === "enchanter") {
        c.fillStyle = "#fef08a";
        c.beginPath(); c.moveTo(0, -r - 8); c.lineTo(-9, -r + 3); c.lineTo(9, -r + 3); c.closePath(); c.fill();
    } else if (item.id === "atk_tower" || item.id === "def_tower" || item.id === "absorb_tower") {
        c.fillStyle = "#1e293b"; c.fillRect(-r, -r, r * 2, r * 2);
        c.strokeStyle = item.color; c.lineWidth = 3.5; c.strokeRect(-r, -r, r * 2, r * 2);
        c.beginPath(); c.arc(0, 0, r * 0.5, 0, Math.PI * 2); c.fillStyle = item.color; c.fill();
    } else if (item.id === "weakness_seeker") {
        c.beginPath(); c.moveTo(0, -r * 1.15); c.lineTo(r * 1.15, 0); c.lineTo(0, r * 1.15); c.lineTo(-r * 1.15, 0); c.closePath();
        c.fillStyle = "#f43f5e"; c.fill(); c.strokeStyle = "#ffe4e6"; c.lineWidth = 2; c.stroke();
    } else if (item.id === "reaper") {

        c.strokeStyle = "#94a3b8";
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(-6, 12);
        c.lineTo(16, -12);
        c.stroke();
        c.strokeStyle = "#f43f5e";
        c.lineWidth = 4;
        c.beginPath();
        c.arc(12, -6, 13, -1.3, 0.9);
        c.stroke();
    } else if (item.id === "knight") {
        c.fillStyle = "#cbd5e1";
        c.strokeStyle = "#0f172a";
        c.lineWidth = 2;
        c.fillRect(r * 0.4, -12, 6, 24);
        c.strokeRect(r * 0.4, -12, 6, 24);
    } else if (item.id === "summoner") {
        c.strokeStyle = "#c084fc";
        c.lineWidth = 2;
        c.setLineDash([5, 4]);
        c.beginPath();
        c.arc(0, 0, r + 6, 0, Math.PI * 2);
        c.stroke();
        c.setLineDash([]);
    }

    if (item.id === "tanker") {
        c.beginPath();
        c.roundRect(-r, -r, r * 2, r * 2, 6);
        c.fillStyle = item.color;
        c.fill();
        c.lineWidth = 3.5;
        c.strokeStyle = "#1e293b";
        c.stroke();
        c.fillStyle = "#f97316";
        c.fillRect(-5, -5, 10, 10);
    } else if (item.id === "destroyer") {
        c.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI * 2 * i) / 6;
            if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        c.closePath();
        c.fillStyle = "#b91c1c";
        c.fill();
        c.lineWidth = 3.5;
        c.strokeStyle = "#fca5a5";
        c.stroke();
    } else if (item.id === "ghost") {
        c.beginPath();
        c.arc(0, -2, r, Math.PI, 0);
        c.lineTo(r, r * 0.9);
        c.lineTo(r * 0.35, r * 0.5);
        c.lineTo(0, r * 0.9);
        c.lineTo(-r * 0.35, r * 0.5);
        c.lineTo(-r, r * 0.9);
        c.closePath();
        c.fillStyle = "#e2e8f0";
        c.fill();
        c.lineWidth = 2;
        c.strokeStyle = "#64748b";
        c.stroke();
    } else if (item.id === "frost_wisp") {
        c.fillStyle = "rgba(186, 230, 253, 0.78)";
        c.strokeStyle = "#e0f2fe";
        c.lineWidth = 1.4;
        c.beginPath();
        c.ellipse(-r - 4, -3, 8, 4.5, -0.45, 0, Math.PI * 2);
        c.ellipse(-r - 2, 4, 6, 3.5, 0.35, 0, Math.PI * 2);
        c.ellipse(r + 4, -3, 8, 4.5, 0.45, 0, Math.PI * 2);
        c.ellipse(r + 2, 4, 6, 3.5, -0.35, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fillStyle = "#38bdf8";
        c.fill();
        c.lineWidth = 2.2;
        c.strokeStyle = "#e0f2fe";
        c.stroke();

        c.strokeStyle = "#ffffff";
        c.lineWidth = 1.3;
        for (let s = 0; s < 4; s++) {
            const sa = (Math.PI * 0.5 * s) + 0.4;
            const sx = Math.cos(sa) * (r + 11);
            const sy = Math.sin(sa) * (r + 11);
            c.beginPath();
            c.moveTo(sx - 3.5, sy); c.lineTo(sx + 3.5, sy);
            c.moveTo(sx, sy - 3.5); c.lineTo(sx, sy + 3.5);
            c.stroke();
        }
    } else if (item.id === "web_weaver") {
        c.strokeStyle = "#0f172a";
        c.lineWidth = 2.4;
        for (let side of [-1, 1]) {
            for (let l = 0; l < 4; l++) {
                const baseY = -6 + l * 4.5;
                c.beginPath();
                c.moveTo(side * 6, baseY);
                c.lineTo(side * (r + 7), baseY - 4);
                c.lineTo(side * (r + 12), baseY + 5);
                c.stroke();
            }
        }
        c.fillStyle = "#1e293b";
        c.strokeStyle = "#09090b";
        c.lineWidth = 2;
        c.beginPath();
        c.ellipse(0, 5, r * 0.78, r * 0.92, 0, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        c.fillStyle = "#ef4444";
        c.beginPath();
        c.moveTo(0, 1); c.lineTo(3.5, 5.5); c.lineTo(0, 10); c.lineTo(-3.5, 5.5);
        c.closePath();
        c.fill();

        c.fillStyle = "#334155";
        c.beginPath();
        c.arc(0, -5, r * 0.56, 0, Math.PI * 2);
        c.fill();
        c.stroke();
    } else if (item.id === "mirror_enemy") {
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fillStyle = "rgba(224, 242, 254, 0.24)";
        c.fill();
        c.lineWidth = 3.5;
        c.strokeStyle = "#ffffff";
        c.stroke();

        c.strokeStyle = "rgba(255, 255, 255, 0.9)";
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(-8, -9); c.lineTo(-1, -1); c.lineTo(7, -7);
        c.moveTo(-1, -1); c.lineTo(-6, 8);
        c.moveTo(2, 2); c.lineTo(10, 6);
        c.stroke();
    } else {
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fillStyle = item.color;
        c.fill();
        c.lineWidth = 2.5;
        c.strokeStyle = "#0f172a";
        c.stroke();
    }
    if (item.id === "doctor") {
        c.fillStyle = "#ffffff";
        c.fillRect(-3, -8, 6, 16);
        c.fillRect(-8, -3, 16, 6);
    } else if (item.id === "witch") {
        c.fillStyle = "#581c87";
        c.beginPath();
        c.moveTo(-14, -r + 3);
        c.lineTo(14, -r + 3);
        c.lineTo(0, -r - 14);
        c.closePath();
        c.fill();
        c.fillStyle = "#facc15";
        c.fillRect(-6, -r, 12, 3);
    } else if (item.id === "cowboy") {
        c.fillStyle = "#78350f";
        c.fillRect(-15, -r + 1, 30, 4);
        c.fillRect(-8, -r - 6, 16, 7);
    } else if (item.id === "bishop") {
        c.fillStyle = "#fef08a";
        c.strokeStyle = "#854d0e";
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(-9, -r + 2);
        c.lineTo(9, -r + 2);
        c.lineTo(0, -r - 12);
        c.closePath();
        c.fill();
        c.stroke();
    } else if (item.id === "reaper") {
        c.fillStyle = "#09090b";
        c.beginPath();
        c.arc(0, -2, r + 1, Math.PI, 0);
        c.fill();
    } else if (item.id === "coin_thief") {
        c.fillStyle = "#ca8a04";
        c.strokeStyle = "#fef08a";
        c.lineWidth = 1.8;
        c.beginPath();
        c.arc(-r * 0.78, 3, 9.5, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.fillStyle = "#854d0e";
        c.fillRect(-r * 0.78 - 3.5, -7, 7, 3);
        c.fillStyle = "#fef08a";
        c.font = "bold 9px Arial";
        c.textAlign = "center";
        c.fillText("$", -r * 0.78, 6);
    } else if (item.id === "chaos_jester") {
        c.fillStyle = "#be185d";
        c.beginPath();
        c.moveTo(-11, -r + 3);
        c.quadraticCurveTo(-18, -r - 13, -7, -r - 15);
        c.lineTo(0, -r + 1);
        c.lineTo(7, -r - 15);
        c.quadraticCurveTo(18, -r - 13, 11, -r + 3);
        c.closePath();
        c.fill();
        c.fillStyle = "#facc15";
        c.beginPath();
        c.arc(-7, -r - 15, 2.6, 0, Math.PI * 2);
        c.arc(7, -r - 15, 2.6, 0, Math.PI * 2);
        c.fill();
    } else if (item.id === "suicide_bomber") {
        c.fillStyle = "#09090b";
        c.strokeStyle = "#475569";
        c.lineWidth = 1.8;
        c.beginPath();
        c.arc(0, 5, 9.5, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.strokeStyle = "#facc15";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(4, -3);
        c.quadraticCurveTo(10, -9, 13, -6);
        c.stroke();
        c.fillStyle = "#ef4444";
        c.beginPath();
        c.arc(13, -6, 3.2, 0, Math.PI * 2);
        c.fill();
    } else if (item.id === "soul_linker") {
        c.strokeStyle = "#a855f7";
        c.lineWidth = 1.8;
        c.beginPath(); c.arc(0, 0, r + 6, 0, Math.PI * 2); c.stroke();
        c.fillStyle = "#c084fc";
        for (let k = 0; k < 3; k++) {
            const a = (Math.PI * 2 * k) / 3;
            c.beginPath(); c.arc(Math.cos(a) * (r + 6), Math.sin(a) * (r + 6), 3.2, 0, Math.PI * 2); c.fill();
        }
        c.fillStyle = "#581c87";
        c.beginPath();
        c.moveTo(-15, -r + 3);
        c.lineTo(15, -r + 3);
        c.lineTo(0, -r - 16);
        c.closePath();
        c.fill();
        c.fillStyle = "#c084fc";
        c.fillRect(-7, -r, 14, 3);
        c.strokeStyle = "#78350f";
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(r + 5, 14);
        c.lineTo(r + 5, -14);
        c.stroke();
        c.fillStyle = "#e879f9";
        c.beginPath();
        c.arc(r + 5, -16, 4.5, 0, Math.PI * 2);
        c.fill();
    } else if (item.id === "mother_slime") {
        c.fillStyle = "#86efac";
        c.beginPath(); c.arc(0, 2, r * 0.56, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#facc15";
        c.strokeStyle = "#a16207";
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(-10, -r + 2); c.lineTo(-10, -r - 9); c.lineTo(-3, -r - 3);
        c.lineTo(0, -r - 11); c.lineTo(3, -r - 3); c.lineTo(10, -r - 9); c.lineTo(10, -r + 2);
        c.closePath(); c.fill(); c.stroke();
    }
else if (item.id === "fallen_angel") {
        c.fillStyle = "#1e1b4b";
        c.strokeStyle = "#facc15";
        c.lineWidth = 1.8;
        c.beginPath();
        c.moveTo(-8, -2); c.lineTo(-r - 15, -13); c.lineTo(-r - 7, 2); c.lineTo(-r - 12, 9); c.lineTo(-6, 6);
        c.closePath(); c.fill(); c.stroke();
        c.beginPath();
        c.moveTo(8, -2); c.lineTo(r + 15, -13); c.lineTo(r + 7, 2); c.lineTo(r + 12, 9); c.lineTo(6, 6);
        c.closePath(); c.fill(); c.stroke();

        c.strokeStyle = "#fde047";
        c.lineWidth = 2.4;
        c.beginPath();
        c.ellipse(0, -r - 7, 11, 3.8, 0, 0.25, Math.PI * 1.85);
        c.stroke();
    } else if (item.id === "chrono_mage") {
        c.fillStyle = "#115e59";

        c.strokeStyle = "#5eead4";
        c.lineWidth = 1.6;
        c.beginPath();
        c.arc(0, -1, r + 2.5, Math.PI * 0.85, Math.PI * 2.15);
        c.lineTo(r + 3, r * 0.85);
        c.lineTo(-r - 3, r * 0.85);
        c.closePath();
        c.fill();
        c.stroke();
        const hx = r + 7;
        c.fillStyle = "#fef08a";
        c.strokeStyle = "#b45309";
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(hx - 5, -8); c.lineTo(hx + 5, -8);
        c.lineTo(hx - 5, 6); c.lineTo(hx + 5, 6);
        c.closePath();
        c.fill();
        c.stroke();
    }

    if (item.id !== "doctor") {
        if (item.id === "chaos_jester") {
            c.strokeStyle = "#dc2626";
            c.lineWidth = 2.2;
            c.beginPath();
            c.arc(-4.5, -2, 3.4, 0, Math.PI * 2);
            c.arc(4.5, -2, 3.4, 0, Math.PI * 2);
            c.stroke();
        }
        c.fillStyle = item.id === "reaper" || item.id === "destroyer" ? "#fef08a" : "#ffffff";
        c.beginPath();
        c.arc(-4.5, -2, 2.6, 0, Math.PI * 2);
        c.arc(4.5, -2, 2.6, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = "#09090b";
        c.beginPath();
        c.arc(-4.5, -2, 1.3, 0, Math.PI * 2);
        c.arc(4.5, -2, 1.3, 0, Math.PI * 2);
        c.fill();

        if (item.id === "chaos_jester") {
            c.fillStyle = "#ef4444";
            c.beginPath();
            c.arc(0, 2.2, 3.4, 0, Math.PI * 2);
            c.fill();
        }
    }

    c.restore();
}

function openCodexDetailPopup(itemId) {
    const item = MONSTER_CODEX_DATA.find((m) => m.id === itemId);
    const popup = document.getElementById("codexDetailPopup");
    if (!item || !popup) return;

    const kills = killedMonsterRecords[item.id] || 0;
    const card = document.getElementById("codexDetailCard");
    if (card) card.style.borderColor = item.color || "#38bdf8";

    document.getElementById("codexDetailTitle").textContent = item.name;
    document.getElementById("codexDetailKills").textContent = `Đã hạ gục: ${kills}`;
    document.getElementById("codexDetailSpawn").innerHTML = `📍 Mốc xuất hiện: <b>${item.spawnAt}</b>`;
    document.getElementById("codexDetailStats").innerHTML = `❤️ Máu: <b>${item.hp}</b> &nbsp;|&nbsp; ⚡ Tốc độ: <b>${item.speed}</b> &nbsp;|&nbsp; 💥 Sát thương: <b>${item.dmg}</b>`;
    document.getElementById("codexDetailSkills").innerHTML = item.skills;

    const cv = document.getElementById("codexDetailCanvas");
    renderCodexPreviewCanvas(cv, item);

    popup.style.display = "flex";
}

function renderCodexEntries() {
    const listEl = document.getElementById("monsterCodexList");
    const tabMonsterBtn = document.getElementById("tabCodexMonster");
    const tabBossBtn = document.getElementById("tabCodexBoss");
    if (!listEl) return;

    if (tabMonsterBtn && tabBossBtn) {
        tabMonsterBtn.style.background = activeCodexTab === "monster" ? "#0284c7" : "#1e293b";
        tabMonsterBtn.style.color = activeCodexTab === "monster" ? "#ffffff" : "#94a3b8";
        tabBossBtn.style.background = activeCodexTab === "boss" ? "#dc2626" : "#1e293b";
        tabBossBtn.style.color = activeCodexTab === "boss" ? "#ffffff" : "#94a3b8";
    }
    const SPAWN_ORDER_MAP = {
        // Quái vật theo mốc điểm tăng dần (0 -> 25.000)
        normal: 0,
        gunner: 20,
        reaper: 60,
        tanker: 150,
        doctor: 300,
        slime: 400,
        witch: 550,
        cowboy: 750,
        bishop: 1000,
        knight: 1200,
        ghost: 1400,
        coin_thief: 1500,
        chaos_jester: 1501,
        summoner: 1700,
        destroyer: 2000,
        enchanter: 2300,
        atk_tower: 2500,
        tank: 2700,
        def_tower: 3100,

        wolf: 3500,
        absorb_tower: 3800,
        weakness_seeker: 4200,
        curse: 5000,
        suicide_bomber: 6000,
        frost_wisp: 7000,
        mother_slime: 8000,
        web_weaver: 9000,
        soul_linker: 21000,
        mirror_enemy: 22000,
        fallen_angel: 25000,
        chrono_mage: 25000,
        baby_dragon: 26000,

        // Boss theo mốc điểm tăng dần (500 -> 20.000)
        boss1: 500,
        boss2: 1500,
        boss3: 3000,
        sans: 10000,
        boss4: 13500,
        boss7: 15000,
        boss5: 17500,
        boss6: 20000,
        boss8: 23000,
        boss9: 28000
    };
    const filtered = MONSTER_CODEX_DATA
        .filter((m) => m.category === activeCodexTab)
        .sort((a, b) => (SPAWN_ORDER_MAP[a.id] ?? 999999) - (SPAWN_ORDER_MAP[b.id] ?? 999999));

    listEl.innerHTML = filtered

        .map((m) => {
            const kills = killedMonsterRecords[m.id] || 0;
            if (kills <= 0) {
                return `
                    <div style="background:#1e293b;border:1px dashed #475569;border-radius:12px;padding:12px;opacity:0.75;display:flex;gap:12px;align-items:center;">
                        <div style="width:74px;height:74px;border-radius:10px;background:#0f172a;border:1px solid #334155;display:flex;align-items:center;justify-content:center;font-size:28px;color:#64748b;flex-shrink:0;">❓</div>
                        <div>
                            <div style="font-weight:700;color:#94a3b8;font-size:15px;">??? (${m.category === "boss" ? "Boss chưa hạ gục" : "Chưa tiêu diệt"})</div>
                            <div style="font-size:12px;color:#38bdf8;margin-top:3px;">📍 Xuất hiện: <b>${m.spawnAt}</b></div>
                            <div style="font-size:12px;color:#64748b;margin-top:4px;">Hạ gục mục tiêu này để mở khóa!</div>
                        </div>
                    </div>
                `;
            }
            return `
                <div style="background:#1e293b;border:1.5px solid ${m.color};border-radius:12px;padding:12px;display:flex;gap:12px;align-items:center;">
                    <canvas id="codex_cv_${m.id}" width="78" height="78" style="width:78px !important;height:78px !important;background:#0f172a;border:1px solid #334155;border-radius:10px;flex-shrink:0;"></canvas>
                    <div style="flex:1;min-width:0;">
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong style="color:#fff;font-size:15px;">${m.name}</strong>
                            <span style="margin-left:auto;font-size:11px;background:#334155;padding:2px 8px;border-radius:99px;color:#fde047;">Diệt: ${kills}</span>
                        </div>
                        <div style="font-size:12px;color:#38bdf8;margin-top:4px;">📍 ${m.spawnAt}</div>
                        <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">❤️ <b>${m.hp}</b> | ⚡ <b>${m.speed}</b> | 💥 <b>${m.dmg}</b></div>
                        <button onclick="openCodexDetailPopup('${m.id}')" style="margin-top:8px;width:100%;padding:6px 10px;border:none;border-radius:8px;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;font-size:12px;font-weight:700;cursor:pointer;">
                            🔍 Chi tiết
                        </button>
                    </div>
                </div>
            `;
        })
        .join("");

    filtered.forEach((m) => {
        if ((killedMonsterRecords[m.id] || 0) > 0) {
            const cv = document.getElementById(`codex_cv_${m.id}`);
            renderCodexPreviewCanvas(cv, m);
        }
    });
}

function initMonsterCodexUI() {
    if (!mainMenu || document.getElementById("btnOpenCodex")) return;

    const btn = document.createElement("button");
    btn.id = "btnOpenCodex";
    btn.className = "menu-btn codex-menu-btn";
    btn.textContent = "📖 SỔ TAY QUÁI VẬT";
    const menuBox = mainMenu.querySelector(".menu-content") || mainMenu;
    const menuNoteEl = menuBox.querySelector(".menu-note");
    if (menuNoteEl) menuBox.insertBefore(btn, menuNoteEl);
    else menuBox.appendChild(btn);

    const modal = document.createElement("div");
    modal.id = "monsterCodexModal";
    modal.style.cssText = "display:none;position:fixed;inset:0;background:rgba(2,6,23,0.9);z-index:9999;align-items:center;justify-content:center;padding:14px;";
    modal.innerHTML = `
        <div style="background:#0f172a;border:2px solid #38bdf8;border-radius:16px;max-width:820px;width:100%;max-height:86vh;display:flex;flex-direction:column;color:#f8fafc;overflow:hidden;">
            <div style="padding:12px 16px;background:#1e293b;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;">
                <h3 style="margin:0;color:#38bdf8;font-size:17px;">📖 SỔ TAY QUÁI VẬT & BOSS</h3>
                <button id="btnCloseCodex" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer;">ĐÓNG</button>
            </div>
            <div style="display:flex;gap:8px;padding:10px 16px;background:#0f172a;border-bottom:1px solid #1e293b;flex-shrink:0;">
                <button id="tabCodexMonster" style="flex:1;padding:9px;border:1px solid #38bdf8;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">👾 QUÁI VẬT</button>
                <button id="tabCodexBoss" style="flex:1;padding:9px;border:1px solid #ef4444;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;">👑 BOSS </button>
            </div>
            <div id="monsterCodexList" style="flex:1;min-height:0;padding:14px;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:12px;"></div>
        </div>


        <!-- Bảng chi tiết kỹ năng hiện giữa màn hình -->
        <div id="codexDetailPopup" style="display:none;position:fixed;inset:0;background:rgba(2,6,23,0.82);z-index:10000;align-items:center;justify-content:center;padding:16px;">
            <div id="codexDetailCard" style="position:relative;background:#0f172a;border:2px solid #38bdf8;border-radius:16px;max-width:440px;width:100%;padding:20px;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.85);">
                <button id="btnCloseCodexDetail" style="position:absolute;top:12px;right:12px;width:32px;height:32px;border:none;border-radius:8px;background:#ef4444;color:#fff;font-size:16px;font-weight:800;cursor:pointer;line-height:1;">✕</button>
                <div style="display:flex;gap:14px;align-items:center;padding-right:34px;">
                    <canvas id="codexDetailCanvas" width="78" height="78" style="width:78px !important;height:78px !important;background:#1e293b;border:1.5px solid #475569;border-radius:12px;flex-shrink:0;"></canvas>
                    <div>
                        <h3 id="codexDetailTitle" style="margin:0;font-size:19px;color:#fff;"></h3>
                        <div id="codexDetailKills" style="display:inline-block;margin-top:5px;font-size:12px;background:#334155;padding:2px 9px;border-radius:99px;color:#fde047;"></div>
                    </div>
                </div>
                <div id="codexDetailSpawn" style="margin-top:14px;font-size:13px;color:#38bdf8;background:#1e293b;padding:8px 12px;border-radius:8px;"></div>
                <div id="codexDetailStats" style="margin-top:8px;font-size:13px;color:#e2e8f0;background:#1e293b;padding:8px 12px;border-radius:8px;"></div>
                <div style="margin-top:10px;background:#1e293b;padding:12px;border-radius:10px;border-left:3px solid #facc15;">
                    <div style="font-size:13px;font-weight:700;color:#facc15;margin-bottom:5px;">⚡ CHI TIẾT KỸ NĂNG & CƠ CHẾ:</div>
                    <div id="codexDetailSkills" style="font-size:13px;color:#f1f5f9;line-height:1.55;"></div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("tabCodexMonster").onclick = () => {
        activeCodexTab = "monster";
        renderCodexEntries();
    };
    document.getElementById("tabCodexBoss").onclick = () => {
        activeCodexTab = "boss";
        renderCodexEntries();
    };

    btn.onclick = () => {
        renderCodexEntries();
        modal.style.display = "flex";
    };

    document.getElementById("btnCloseCodex").onclick = () => {
        document.getElementById("codexDetailPopup").style.display = "none";
        modal.style.display = "none";
    };

    document.getElementById("btnCloseCodexDetail").onclick = () => {
        document.getElementById("codexDetailPopup").style.display = "none";
    };
}
initMonsterCodexUI();

// ==========================================
// HỆ THỐNG 200 THẺ HỖ TRỢ (PHẦN LÕI & HUD)
// ==========================================
window.supportShopOpen = false;
const SUPPORT_CARDS_DB = [];
function getSupportCardStats() {
    const s = {
        dmgBonus: 0, fireRateBonus: 0, moveSpeedBonus: 0, maxHpBonus: 0,
        critChance: 0, critDmgBonus: 0, pickupRadiusBonus: 0, coinAmountBonus: 0,
        shopDiscount: 0, allyNearbyDmgBonus: 0, allyNearbyDmgReduce: 0,
        techPointsBonus: 0
    };

    for (const [id, count] of Object.entries(ownedSupportCards)) {
        const card = SUPPORT_CARDS_DB.find(c => c.id === id);
        if (!card || count <= 0 || !card.stats) continue;
        for (const [k, v] of Object.entries(card.stats)) {
            if (typeof s[k] === "number") s[k] += v * count;
        }
    }
    return s;
}

function updateCoinHudUI() {
    let badge = document.getElementById("supportCoinHudBadge");
    if (!badge) {
        badge = document.createElement("div");
        badge.id = "supportCoinHudBadge";
        badge.style.cssText = "position:fixed;top:62px;right:20px;z-index:20;background:rgba(15,23,42,0.88);border:1.5px solid #facc15;color:#fef08a;padding:5px 12px;border-radius:10px;font-weight:700;font-size:13px;cursor:pointer;";
        badge.onclick = () => { if (typeof openSupportShopModal === "function") openSupportShopModal(true); };
        document.body.appendChild(badge);
    }

    const totalCards = Object.values(ownedSupportCards).reduce((a, b) => a + b, 0);
    badge.innerHTML = `🪙 ${playerCoins} Xu &nbsp;|&nbsp; 🃏 ${totalCards} Thẻ`;
}
updateCoinHudUI();

const brotatoShopState = { slots: [null, null, null, null], locked: [false, false, false, false], rerollCost: 10 };

function rollBrotatoShopSlots() {
    const maxRank = score >= 14000 ? 5 : score >= 12000 ? 4 : 3;
    const pool = SUPPORT_CARDS_DB.filter(c => c.rank <= maxRank && (ownedSupportCards[c.id] || 0) < (c.maxStacks || 99));
    for (let i = 0; i < 4; i++) {
        if (brotatoShopState.locked[i] && brotatoShopState.slots[i]) continue;
        brotatoShopState.locked[i] = false;
        const usedIds = brotatoShopState.slots.filter(Boolean).map(s => s.id);
        const candidates = pool.filter(c => !usedIds.includes(c.id));
        const pickFrom = candidates.length > 0 ? candidates : pool;
        brotatoShopState.slots[i] = pickFrom.length > 0 ? pickFrom[Math.floor(Math.random() * pickFrom.length)] : null;
    }
}

function toggleLockShopSlot(idx) {
    if (!brotatoShopState.slots[idx]) return;
    brotatoShopState.locked[idx] = !brotatoShopState.locked[idx];
    renderSupportShopUI(false);
}

function rerollBrotatoShop() {
    if (playerCoins < brotatoShopState.rerollCost) return;
    playerCoins -= brotatoShopState.rerollCost;
    brotatoShopState.rerollCost += 2;
    rollBrotatoShopSlots();
    updateCoinHudUI();
    renderSupportShopUI(false);
}

function openSupportShopModal(viewOnly = false) {
    window.supportShopOpen = true;
    gamePaused = true;
    if (!viewOnly) {
        brotatoShopState.rerollCost = 10;
        rollBrotatoShopSlots();
    }
    renderSupportShopUI(viewOnly);
}

function renderSupportShopUI(viewOnly = false) {
    let modal = document.getElementById("supportShopModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "supportShopModal";
        modal.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.9);display:flex;align-items:center;justify-content:center;padding:12px;";
        document.body.appendChild(modal);
    }
    const colors = { 1: "#94a3b8", 2: "#22c55e", 3: "#3b82f6", 4: "#a855f7", 5: "#ef4444" };
    const cardBg = {
        1: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
        2: "linear-gradient(180deg, #143326 0%, #0f172a 100%)",
        3: "linear-gradient(180deg, #172a4a 0%, #0f172a 100%)",
        4: "linear-gradient(180deg, #2e184a 0%, #0f172a 100%)",
        5: "linear-gradient(180deg, #45151b 0%, #0f172a 100%)"
    };
    const names = { 1: "Common", 2: "Uncommon", 3: "Rare", 4: "Legendary", 5: "Mythical" };
    const sc = getSupportCardStats();
    const canReroll = playerCoins >= brotatoShopState.rerollCost;
    const ownedEntries = Object.entries(ownedSupportCards).filter(([, cnt]) => cnt > 0);

    modal.style.display = "flex";
    modal.innerHTML = `
      <div class="shop-box" style="background:#0f172a;border:2px solid #facc15;border-radius:14px;max-width:1040px;width:100%;max-height:88vh;display:flex;flex-direction:column;padding:16px;color:#f8fafc;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;flex-shrink:0;">
          <h3 style="margin:0;color:#facc15;">🛒 CỬA HÀNG THẺ HỖ TRỢ (${viewOnly ? "TÚI THẺ ĐÃ MUA" : "MỐC 2.000 ĐIỂM"})</h3>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span style="font-weight:800;color:#fef08a;font-size:16px;">🪙 ${playerCoins} Xu</span>
            ${viewOnly ? "" : `<button ${canReroll ? "" : "disabled"} onclick="rerollBrotatoShop()" style="padding:7px 14px;border:none;border-radius:8px;background:${canReroll ? "#38bdf8" : "#334155"};color:${canReroll ? "#0f172a" : "#94a3b8"};font-weight:800;cursor:${canReroll ? "pointer" : "not-allowed"};">🔄 Đổi thẻ (${brotatoShopState.rerollCost} Xu)</button>`}
            ${viewOnly ? "" : `<button onclick="toggleAutoBuyAllShop()" style="padding:7px 14px;border:none;border-radius:8px;background:${window.autoBuyShopTimer ? "#ef4444" : "#f59e0b"};color:#0f172a;font-weight:800;cursor:pointer;">${window.autoBuyShopTimer ? "⏹ DỪNG MUA HẾT" : "⚡ MUA HẾT TIỀN"}</button>`}
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;overflow-y:auto;flex:1;min-height:0;padding-right:4px;">
          ${viewOnly
            ? (ownedEntries.length === 0
                ? `<p style="grid-column:1/-1;color:#94a3b8;">Chưa sở hữu thẻ hỗ trợ nào.</p>`
                : ownedEntries.map(([id, cnt]) => {
                    const c = SUPPORT_CARDS_DB.find(item => item.id === id);
                    if (!c) return "";
                    return `<div style="background:${cardBg[c.rank]};border:2px solid ${colors[c.rank]};box-shadow:0 0 10px ${colors[c.rank]}44;border-radius:10px;padding:10px;">
                      <div style="font-size:11px;color:${colors[c.rank]};font-weight:700;">${names[c.rank]} • x${cnt}</div>
                      <div style="font-weight:700;margin:4px 0;">${c.name}</div>
                      <div style="font-size:12px;color:#cbd5e1;">${c.desc}</div>
                    </div>`;
                  }).join(""))
            : brotatoShopState.slots.map((c, idx) => {
                if (!c) return `<div style="background:#1e293b;border:2px dashed #475569;border-radius:10px;padding:10px;display:flex;align-items:center;justify-content:center;color:#64748b;font-weight:700;">ĐÃ MUA</div>`;
                const finalCost = Math.max(10, Math.round(c.cost * (1 - Math.min(0.75, sc.shopDiscount || 0))));

                const canBuy = playerCoins >= finalCost;
                const isLocked = brotatoShopState.locked[idx];
                const borderColor = isLocked ? "#facc15" : colors[c.rank];
                return `<div class="shop-card" style="--rank:${borderColor};background:${cardBg[c.rank]};border:2px solid ${borderColor};box-shadow:0 0 12px ${borderColor}55;border-radius:10px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;">

                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;">
                      <span style="color:${colors[c.rank]};">${names[c.rank]}</span>
                      <span style="color:#94a3b8;">Có: ${ownedSupportCards[c.id] || 0}</span>
                    </div>
                    <div style="font-weight:800;margin:4px 0;">${c.name}</div>
                    <div style="font-size:12px;color:#cbd5e1;min-height:38px;">${c.desc}</div>
                  </div>
                  <div style="display:flex;gap:6px;margin-top:8px;">
                    <button ${canBuy ? "" : "disabled"} onclick="buySupportCard(${idx}, ${finalCost})" style="flex:1;padding:6px;border:none;border-radius:6px;background:${canBuy ? "#facc15" : "#475569"};color:#0f172a;font-weight:800;cursor:${canBuy ? "pointer" : "not-allowed"};">🪙 ${finalCost}</button>
                    <button onclick="toggleLockShopSlot(${idx})" style="padding:6px 9px;border:1px solid ${isLocked ? "#facc15" : "#64748b"};border-radius:6px;background:${isLocked ? "rgba(250,204,21,0.2)" : "#0f172a"};color:#facc15;font-weight:700;cursor:pointer;">${isLocked ? "🔒" : "🔓"}</button>
                  </div>
                </div>`;
              }).join("")}
        </div>
        <button onclick="closeSupportShopModal()" style="margin-top:14px;width:100%;padding:9px;border:none;border-radius:8px;background:#22c55e;color:#052e16;font-weight:800;cursor:pointer;">▶ TIẾP TỤC CHIẾN ĐẤU</button>
      </div>`;
}

function hasNearbyAlly(radius = 220) {
    for (const rp of Object.values(remotePlayers)) {
        if (rp && rp.alive && Math.hypot(rp.x - player.x, rp.y - player.y) <= radius) return true;
    }
    return clones.some(c => c.hp > 0 && Math.hypot(c.x - player.x, c.y - player.y) <= radius)
        || soulAllies.some(s => s.hp > 0 && Math.hypot(s.x - player.x, s.y - player.y) <= radius)
        || goldenRobots.some(g => Math.hypot(g.x - player.x, g.y - player.y) <= radius);
}

function buySupportCard(slotIdx, cost) {
    const card = brotatoShopState.slots[slotIdx];
    if (!card || playerCoins < cost) return;
    const prevMaxHpBonus = (getSupportCardStats().maxHpBonus || 0);
    playerCoins -= cost;
    ownedSupportCards[card.id] = (ownedSupportCards[card.id] || 0) + 1;
    brotatoShopState.slots[slotIdx] = null;
    brotatoShopState.locked[slotIdx] = false;
    const newMaxHpBonus = (getSupportCardStats().maxHpBonus || 0);
    if (newMaxHpBonus > prevMaxHpBonus) {
        const gain = Math.max(1, Math.round(player.maxHp * (newMaxHpBonus - prevMaxHpBonus)));
        player.maxHp += gain;
        player.hp = Math.min(player.maxHp, player.hp + gain);
    }
    sfx.skill();
    updateCoinHudUI();
    renderSupportShopUI(false);
}

function stopAutoBuyAllShop() {
    if (window.autoBuyShopTimer) {
        clearInterval(window.autoBuyShopTimer);
        window.autoBuyShopTimer = null;
    }
}

function toggleAutoBuyAllShop() {
    if (window.autoBuyShopTimer) {
        stopAutoBuyAllShop();
        renderSupportShopUI(false);
        return;
    }
    window.autoBuyShopTimer = setInterval(() => {
        if (!window.supportShopOpen) { stopAutoBuyAllShop(); return; }
        const scNow = getSupportCardStats();
        const discount = Math.min(0.75, scNow.shopDiscount || 0);
        let boughtOne = false;
        for (let i = 0; i < 4; i++) {
            const c = brotatoShopState.slots[i];
            if (!c) continue;
            const cost = Math.max(10, Math.round(c.cost * (1 - discount)));
            if (playerCoins >= cost) {
                buySupportCard(i, cost);
                boughtOne = true;
                break;
            }
        }
        if (!boughtOne) {
            if (playerCoins >= brotatoShopState.rerollCost) {
                rerollBrotatoShop();
            } else {
                stopAutoBuyAllShop();
                renderSupportShopUI(false);
            }
        }
    }, 90);
    renderSupportShopUI(false);
}

function closeSupportShopModal() {
    stopAutoBuyAllShop();
    window.supportShopOpen = false;
    const modal = document.getElementById("supportShopModal");
    if (modal) modal.style.display = "none";
    if (pendingSupportShop > 0) {
        pendingSupportShop--;
        openSupportShopModal(false);
        return;
    }
    resumeGameIfNoModals();
}

const UNUSED_SUPPORT_STATS = ["fireResist", "electricResist", "poisonResist", "iceResist", "slowResist", "stunResist", "maxCoinCapBonus"];
const seenSupportCardEffects = new Set();
function addSupportCardBatch(rank, items) {
    items.forEach(([id, name, cost, desc, stats, maxStacks]) => {
        const cleanStats = { ...(stats || {}) };
        let cleanDesc = desc;
        if (Object.keys(cleanStats).some(k => UNUSED_SUPPORT_STATS.includes(k))) return;
        if (typeof cleanStats.coinDropBonus === "number") {
            const extra = rank === 1 ? 1 : rank === 2 ? 2 : rank === 3 ? 3 : 4;
            delete cleanStats.coinDropBonus;
            cleanStats.coinAmountBonus = extra;
            cleanDesc = cleanDesc.replace(/\+\d+%\s*Tỷ lệ rơi xu khi hạ quái/gi, `+${extra} Xu rơi ra khi hạ quái`).replace(/\+\d+%\s*Rơi xu/gi, `+${extra} Xu rơi ra`);
        }
        const effectKey = Object.keys(cleanStats).sort().map(k => `${k}:${cleanStats[k]}`).join("|");
        if (seenSupportCardEffects.has(effectKey)) return;
        seenSupportCardEffects.add(effectKey);
        SUPPORT_CARDS_DB.push({ id, rank, name, cost, desc: cleanDesc, stats: cleanStats, maxStacks: maxStacks || 99 });
    });
}


// 1. COMMON (48 - 90 xu) - Nhóm 1 (1 -> 50)
addSupportCardBatch(1, [
    ["com_1", "Mũi Tên Sắc", 50, "+3% Sát thương đạn", { dmgBonus: 0.03 }],
    ["com_2", "Cò Súng Nhạy", 52, "+3% Tốc độ bắn", { fireRateBonus: 0.03 }],
    ["com_3", "Giày Vải Nhẹ", 48, "+3% Tốc độ di chuyển", { moveSpeedBonus: 0.03 }],
    ["com_4", "Áo Giáp Da", 55, "+4% Máu tối đa", { maxHpBonus: 0.04 }],
    ["com_5", "Mắt Ưng", 58, "+2% Tỷ lệ chí mạng", { critChance: 0.02 }],
    ["com_6", "Đòn Hiểm", 60, "+6% Sát thương chí mạng", { critDmgBonus: 0.06 }],
    ["com_7", "Nam Châm Nhẹ", 50, "+12% Bán kính nhặt xu", { pickupRadiusBonus: 0.12 }],
    ["com_8", "Túi Rộng", 54, "+5% Giới hạn xu tối đa trong ván", { maxCoinCapBonus: 0.05 }],
    ["com_9", "Kẻ Tham Lam", 65, "+3% Tỷ lệ rơi xu khi hạ quái", { coinDropBonus: 0.03 }],
    ["com_10", "Mặc Cả", 62, "Giảm 3% giá mua thẻ tại cửa hàng", { shopDiscount: 0.03 }],
    ["com_11", "Kháng Lửa Nhẹ", 52, "Giảm 5% sát thương lửa", { fireResist: 0.05 }],
    ["com_12", "Kháng Điện Nhẹ", 52, "Giảm 5% sát thương điện", { electricResist: 0.05 }],
    ["com_13", "Kháng Độc Nhẹ", 52, "Giảm 5% sát thương độc", { poisonResist: 0.05 }],
    ["com_14", "Kháng Băng Nhẹ", 52, "Giảm 5% sát thương băng", { iceResist: 0.05 }],
    ["com_15", "Bình Tĩnh", 55, "Giảm 6% thời gian bị làm chậm", { slowResist: 0.06 }],
    ["com_16", "Tỉnh Táo", 58, "Giảm 6% thời gian bị choáng", { stunResist: 0.06 }],
    ["com_17", "Tinh Thần Đồng Đội", 64, "+4% Sát thương khi đứng gần đồng đội", { allyNearbyDmgBonus: 0.04 }],
    ["com_18", "Lá Chắn Nhóm", 64, "Giảm 4% sát thương nhận khi gần đồng đội", { allyNearbyDmgReduce: 0.04 }],
    ["com_19", "Đạn Nặng", 68, "+4% Sát thương đạn", { dmgBonus: 0.04 }],
    ["com_20", "Lò Xo Cứng", 68, "+4% Tốc độ bắn", { fireRateBonus: 0.04 }],
    ["com_21", "Bước Chạy Gió", 66, "+4% Tốc độ di chuyển", { moveSpeedBonus: 0.04 }],
    ["com_22", "Thể Lực Bền", 70, "+5% Máu tối đa", { maxHpBonus: 0.05 }],
    ["com_23", "Ngắm Chuẩn", 72, "+2.5% Tỷ lệ chí mạng", { critChance: 0.025 }],
    ["com_24", "Cú Đánh Mạnh", 74, "+8% Sát thương chí mạng", { critDmgBonus: 0.08 }],
    ["com_25", "Hút Xu Nhanh", 60, "+15% Bán kính nhặt xu", { pickupRadiusBonus: 0.15 }],
    ["com_26", "Ví Da Bền", 62, "+5% Giới hạn xu tối đa trong ván", { maxCoinCapBonus: 0.05 }],
    ["com_27", "Thợ Săn Xu", 75, "+4% Tỷ lệ rơi xu khi hạ quái", { coinDropBonus: 0.04 }],
    ["com_28", "Khách Quen", 76, "Giảm 4% giá mua thẻ tại cửa hàng", { shopDiscount: 0.04 }],
    ["com_29", "Áo Chống Cháy", 65, "Giảm 7% sát thương lửa", { fireResist: 0.07 }],
    ["com_30", "Đế Cao Su", 65, "Giảm 7% sát thương điện", { electricResist: 0.07 }],
    ["com_31", "Mặt Nạ Lọc", 65, "Giảm 7% sát thương độc", { poisonResist: 0.07 }],
    ["com_32", "Áo Ấm", 65, "Giảm 7% sát thương băng", { iceResist: 0.07 }],
    ["com_33", "Vững Bước", 68, "Giảm 8% thời gian bị làm chậm", { slowResist: 0.08 }],
    ["com_34", "Ý Chí Thép", 70, "Giảm 8% thời gian bị choáng", { stunResist: 0.08 }],
    ["com_35", "Hiệp Lực", 75, "+5% Sát thương khi đứng gần đồng đội", { allyNearbyDmgBonus: 0.05 }],
    ["com_36", "Che Chở", 75, "Giảm 5% sát thương nhận khi gần đồng đội", { allyNearbyDmgReduce: 0.05 }],
    ["com_37", "Nòng Súng Dài", 80, "+5% Sát thương đạn", { dmgBonus: 0.05 }],
    ["com_38", "Băng Đạn Trơn", 80, "+5% Tốc độ bắn", { fireRateBonus: 0.05 }],
    ["com_39", "Giày Đinh", 78, "+5% Tốc độ di chuyển", { moveSpeedBonus: 0.05 }],
    ["com_40", "Giáp Sắt Mỏng", 82, "+6% Máu tối đa", { maxHpBonus: 0.06 }],
    ["com_41", "Tập Trung Cao", 84, "+3% Tỷ lệ chí mạng", { critChance: 0.03 }],
    ["com_42", "Xuyên Giáp Nhẹ", 85, "+10% Sát thương chí mạng", { critDmgBonus: 0.10 }],
    ["com_43", "Từ Trường Nhỏ", 72, "+18% Bán kính nhặt xu", { pickupRadiusBonus: 0.18 }],
    ["com_44", "Bao Tiền Lớn", 74, "+5% Giới hạn xu tối đa trong ván", { maxCoinCapBonus: 0.05 }],
    ["com_45", "Săn Thưởng", 80, "+5% Tỷ lệ rơi xu khi hạ quái", { coinDropBonus: 0.05 }],
    ["com_46", "Thẻ Thành Viên", 85, "Giảm 5% giá mua thẻ tại cửa hàng", { shopDiscount: 0.05 }],
    ["com_47", "Tập Luyện Cơ Bản", 86, "+3% Sát thương & +3% Tốc độ bắn", { dmgBonus: 0.03, fireRateBonus: 0.03 }],
    ["com_48", "Sinh Tồn Cơ Bản", 86, "+4% Máu tối đa & +3% Tốc độ chạy", { maxHpBonus: 0.04, moveSpeedBonus: 0.03 }],
    ["com_49", "Chiến Binh Nhập Môn", 88, "+4% Sát thương & +2% Chí mạng", { dmgBonus: 0.04, critChance: 0.02 }],
    ["com_50", "Hộ Vệ Tập Sự", 90, "+5% Máu tối đa & Giảm 5% sát thương nguyên tố", { maxHpBonus: 0.05, fireResist: 0.05, electricResist: 0.05, poisonResist: 0.05, iceResist: 0.05 }]
]);

// 1. COMMON - Nhóm 2 (51 -> 92)
addSupportCardBatch(1, [
    ["com_51", "Đạn Đồng", 49, "+3% Sát thương đạn", { dmgBonus: 0.03 }],
    ["com_52", "Tay Cầm Chắc", 51, "+3% Tốc độ bắn", { fireRateBonus: 0.03 }],
    ["com_53", "Bước Nhẹ", 50, "+3% Tốc độ di chuyển", { moveSpeedBonus: 0.03 }],
    ["com_54", "Áo Lót Bền", 53, "+4% Máu tối đa", { maxHpBonus: 0.04 }],
    ["com_55", "Thị Lực Tốt", 56, "+2% Tỷ lệ chí mạng", { critChance: 0.02 }],
    ["com_56", "Đầu Đạn Nhọn", 59, "+6% Sát thương chí mạng", { critDmgBonus: 0.06 }],
    ["com_57", "Lực Hút Nhỏ", 48, "+12% Bán kính nhặt xu", { pickupRadiusBonus: 0.12 }],
    ["com_58", "Ngăn Phụ", 52, "+5% Giới hạn xu tối đa trong ván", { maxCoinCapBonus: 0.05 }],
    ["com_59", "May Mắn Nhỏ", 63, "+3% Tỷ lệ rơi xu khi hạ quái", { coinDropBonus: 0.03 }],
    ["com_60", "Trả Giá", 60, "Giảm 3% giá mua thẻ tại cửa hàng", { shopDiscount: 0.03 }],
    ["com_61", "Găng Chịu Nhiệt", 54, "Giảm 5% sát thương lửa", { fireResist: 0.05 }],
    ["com_62", "Dây Tiếp Đất", 54, "Giảm 5% sát thương điện", { electricResist: 0.05 }],
    ["com_63", "Thuốc Giải Nhẹ", 54, "Giảm 5% sát thương độc", { poisonResist: 0.05 }],
    ["com_64", "Khăn Choàng", 54, "Giảm 5% sát thương băng", { iceResist: 0.05 }],
    ["com_65", "Thăng Bằng", 57, "Giảm 6% thời gian bị làm chậm", { slowResist: 0.06 }],
    ["com_66", "Đầu Óc Minh Mẫn", 59, "Giảm 6% thời gian bị choáng", { stunResist: 0.06 }],
    ["com_67", "Sát Cánh", 66, "+4% Sát thương khi đứng gần đồng đội", { allyNearbyDmgBonus: 0.04 }],
    ["com_68", "Yểm Trợ", 66, "Giảm 4% sát thương nhận khi gần đồng đội", { allyNearbyDmgReduce: 0.04 }],
    ["com_69", "Thuốc Súng Tốt", 69, "+4% Sát thương đạn", { dmgBonus: 0.04 }],
    ["com_70", "Kim Hỏa Nhanh", 69, "+4% Tốc độ bắn", { fireRateBonus: 0.04 }],
    ["com_71", "Đôi Chân Nhanh", 67, "+4% Tốc độ di chuyển", { moveSpeedBonus: 0.04 }],
    ["com_72", "Sức Bền Tốt", 71, "+5% Máu tối đa", { maxHpBonus: 0.05 }],
    ["com_73", "Điểm Yếu", 73, "+2.5% Tỷ lệ chí mạng", { critChance: 0.025 }],
    ["com_74", "Phá Giáp", 75, "+8% Sát thương chí mạng", { critDmgBonus: 0.08 }],
    ["com_75", "Nam Châm Bỏ Túi", 61, "+15% Bán kính nhặt xu", { pickupRadiusBonus: 0.15 }],
    ["com_76", "Túi Vải Dày", 64, "+5% Giới hạn xu tối đa trong ván", { maxCoinCapBonus: 0.05 }],
    ["com_77", "Vận May", 76, "+4% Tỷ lệ rơi xu khi hạ quái", { coinDropBonus: 0.04 }],
    ["com_78", "Ưu Đãi Nhỏ", 77, "Giảm 4% giá mua thẻ tại cửa hàng", { shopDiscount: 0.04 }],
    ["com_79", "Lớp Cách Nhiệt", 67, "Giảm 7% sát thương lửa", { fireResist: 0.07 }],
    ["com_80", "Vỏ Cách Điện", 67, "Giảm 7% sát thương điện", { electricResist: 0.07 }],
    ["com_81", "Kháng Thể Nhẹ", 67, "Giảm 7% sát thương độc", { poisonResist: 0.07 }],
    ["com_82", "Giữ Nhiệt", 67, "Giảm 7% sát thương băng", { iceResist: 0.07 }],
    ["com_83", "Vượt Địa Hình", 69, "Giảm 8% thời gian bị làm chậm", { slowResist: 0.08 }],
    ["com_84", "Kiên Định", 71, "Giảm 8% thời gian bị choáng", { stunResist: 0.08 }],
    ["com_85", "Đội Hình Chặt", 77, "+5% Sát thương khi đứng gần đồng đội", { allyNearbyDmgBonus: 0.05 }],
    ["com_86", "Tựa Lưng", 77, "Giảm 5% sát thương nhận khi gần đồng đội", { allyNearbyDmgReduce: 0.05 }],
    ["com_87", "Đạn Cải Tiến", 82, "+5% Sát thương đạn", { dmgBonus: 0.05 }],
    ["com_88", "Cò Bắn Tự Động", 82, "+5% Tốc độ bắn", { fireRateBonus: 0.05 }],
    ["com_89", "Chạy Nước Rút", 80, "+5% Tốc độ di chuyển", { moveSpeedBonus: 0.05 }],
    ["com_90", "Cơ Thể Khỏe", 84, "+6% Máu tối đa", { maxHpBonus: 0.06 }],
    ["com_91", "Xạ Thủ Tập Sự", 87, "+3% Sát thương & +2% Chí mạng", { dmgBonus: 0.03, critChance: 0.02 }],
    ["com_92", "Người Gom Xu", 89, "+15% Bán kính nhặt & +4% Rơi xu", { pickupRadiusBonus: 0.15, coinDropBonus: 0.04 }]
]);

// 2. UNCOMMON (108 - 180 xu) - Nhóm 1 (1 -> 8)
addSupportCardBatch(2, [
    ["unc_1", "Đạn Xuyên Phá", 110, "+8% Sát thương đạn", { dmgBonus: 0.08 }],
    ["unc_2", "Nòng Xoay Nhanh", 112, "+8% Tốc độ bắn", { fireRateBonus: 0.08 }],
    ["unc_3", "Giày Chiến Thuật", 108, "+8% Tốc độ di chuyển", { moveSpeedBonus: 0.08 }],
    ["unc_4", "Giáp Thép Nhẹ", 115, "+10% Máu tối đa", { maxHpBonus: 0.10 }],
    ["unc_5", "Con Mắt Săn Mồi", 120, "+5% Tỷ lệ chí mạng", { critChance: 0.05 }],
    ["unc_6", "Sát Thương Hiểm", 125, "+15% Sát thương chí mạng", { critDmgBonus: 0.15 }],
    ["unc_7", "Nam Châm Mạnh", 114, "+28% Bán kính nhặt xu", { pickupRadiusBonus: 0.28 }],
    ["unc_8", "Kho Báu Nhỏ", 130, "+7% Tỷ lệ rơi xu khi hạ quái", { coinDropBonus: 0.07 }]
]);

// 2. UNCOMMON - Nhóm 2 (9 -> 46)
addSupportCardBatch(2, [
    ["unc_9", "Thẻ VIP Bạc", 128, "Giảm 7% giá mua thẻ tại cửa hàng", { shopDiscount: 0.07 }],
    ["unc_10", "Kháng Lửa Trung Cấp", 118, "Giảm 12% sát thương lửa", { fireResist: 0.12 }],
    ["unc_11", "Kháng Điện Trung Cấp", 118, "Giảm 12% sát thương điện", { electricResist: 0.12 }],
    ["unc_12", "Kháng Độc Trung Cấp", 118, "Giảm 12% sát thương độc", { poisonResist: 0.12 }],
    ["unc_13", "Kháng Băng Trung Cấp", 118, "Giảm 12% sát thương băng", { iceResist: 0.12 }],
    ["unc_14", "Bước Chân Tự Do", 122, "Giảm 14% thời gian bị làm chậm", { slowResist: 0.14 }],
    ["unc_15", "Tinh Thần Bất Khuất", 126, "Giảm 14% thời gian bị choáng", { stunResist: 0.14 }],
    ["unc_16", "Đồng Tâm Hiệp Lực", 135, "+9% Sát thương khi gần đồng đội", { allyNearbyDmgBonus: 0.09 }],
    ["unc_17", "Phòng Tuyến Chung", 135, "Giảm 9% sát thương nhận khi gần đồng đội", { allyNearbyDmgReduce: 0.09 }],
    ["unc_18", "Đạn Nổ", 142, "+10% Sát thương đạn", { dmgBonus: 0.10 }],
    ["unc_19", "Cơ Khí Tinh Xảo", 144, "+10% Tốc độ bắn", { fireRateBonus: 0.10 }],
    ["unc_20", "Gió Lốc", 140, "+10% Tốc độ di chuyển", { moveSpeedBonus: 0.10 }],
    ["unc_21", "Giáp Hợp Kim", 148, "+12% Máu tối đa", { maxHpBonus: 0.12 }],
    ["unc_22", "Xạ Thủ Tinh Nhuệ", 152, "+6% Tỷ lệ chí mạng", { critChance: 0.06 }],
    ["unc_23", "Bậc Thầy Năng Lượng", 160, "+6% Sát thương & +6% Tốc độ bắn", { dmgBonus: 0.06, fireRateBonus: 0.06 }],
    ["unc_24", "Đòn Chí Tử", 155, "+18% Sát thương chí mạng", { critDmgBonus: 0.18 }],
    ["unc_25", "Lực Hút Từ Trường", 138, "+35% Bán kính nhặt xu", { pickupRadiusBonus: 0.35 }],
    ["unc_26", "Rương Chứa Lớn", 132, "+10% Giới hạn xu tối đa trong ván", { maxCoinCapBonus: 0.10 }],
    ["unc_27", "Bàn Tay Vàng", 158, "+9% Tỷ lệ rơi xu khi hạ quái", { coinDropBonus: 0.09 }],
    ["unc_28", "Thương Nhân Khéo", 154, "Giảm 9% giá mua thẻ tại cửa hàng", { shopDiscount: 0.09 }],
    ["unc_29", "Giáp Chịu Nhiệt", 145, "Giảm 15% sát thương lửa", { fireResist: 0.15 }],
    ["unc_30", "Lõi Chống Sét", 145, "Giảm 15% sát thương điện", { electricResist: 0.15 }],
    ["unc_31", "Huyết Thanh Kháng Độc", 145, "Giảm 15% sát thương độc", { poisonResist: 0.15 }],
    ["unc_32", "Lò Sưởi Di Động", 145, "Giảm 15% sát thương băng", { iceResist: 0.15 }],
    ["unc_33", "Thân Pháp Linh Hoạt", 150, "Giảm 16% thời gian bị làm chậm", { slowResist: 0.16 }],
    ["unc_34", "Đầu Óc Thép", 152, "Giảm 16% thời gian bị choáng", { stunResist: 0.16 }],
    ["unc_35", "Chỉ Huy Tiền Tuyến", 164, "+11% Sát thương khi gần đồng đội", { allyNearbyDmgBonus: 0.11 }],
    ["unc_36", "Tường Thành Đồng Đội", 164, "Giảm 11% sát thương nhận khi gần đồng đội", { allyNearbyDmgReduce: 0.11 }],
    ["unc_37", "Nòng Pháo Hạng Trung", 168, "+11% Sát thương đạn", { dmgBonus: 0.11 }],
    ["unc_38", "Tốc Xạ", 168, "+11% Tốc độ bắn", { fireRateBonus: 0.11 }],
    ["unc_39", "Lướt Gió", 162, "+11% Tốc độ di chuyển", { moveSpeedBonus: 0.11 }],
    ["unc_40", "Thể Chất Chiến Binh", 170, "+14% Máu tối đa", { maxHpBonus: 0.14 }],
    ["unc_41", "Bách Phát Bách Trúng", 174, "+7% Tỷ lệ chí mạng", { critChance: 0.07 }],
    ["unc_42", "Nghiền Nát", 176, "+22% Sát thương chí mạng", { critDmgBonus: 0.22 }],
    ["unc_43", "Thu Gom", 166, "+40% Bán kính nhặt & +8% Giới hạn xu", { pickupRadiusBonus: 0.40, maxCoinCapBonus: 0.08 }],
    ["unc_44", "Tích Lũy", 172, "+7% Sát thương & +8% Máu tối đa", { dmgBonus: 0.07, maxHpBonus: 0.08 }, 5],
    ["unc_45", "Chiến Thuật Gia", 178, "+6% Tốc độ bắn & +6% Tốc độ chạy", { fireRateBonus: 0.06, moveSpeedBonus: 0.06 }],
    ["unc_46", "Hộ Vệ Nguyên Tố", 180, "Giảm 10% mọi sát thương nguyên tố", { fireResist: 0.10, electricResist: 0.10, poisonResist: 0.10, iceResist: 0.10 }]
]);

// 3. RARE (228 - 360 xu) - Nhóm 1 (1 -> 12)
addSupportCardBatch(3, [
    ["rare_1", "Đạn Năng Lượng Cao", 230, "+15% Sát thương đạn", { dmgBonus: 0.15 }],
    ["rare_2", "Siêu Tốc Độ Bắn", 235, "+15% Tốc độ bắn", { fireRateBonus: 0.15 }],
    ["rare_3", "Đôi Giày Thần Tốc", 228, "+15% Tốc độ di chuyển", { moveSpeedBonus: 0.15 }],
    ["rare_4", "Giáp Titan", 240, "+18% Máu tối đa", { maxHpBonus: 0.18 }],
    ["rare_5", "Con Mắt Tử Thần", 248, "+10% Tỷ lệ chí mạng", { critChance: 0.10 }],
    ["rare_6", "Bạo Kích Hủy Diệt", 255, "+32% Sát thương chí mạng", { critDmgBonus: 0.32 }],
    ["rare_7", "Hố Đen Hút Xu", 236, "+55% Bán kính nhặt xu", { pickupRadiusBonus: 0.55 }],
    ["rare_8", "Kho Vàng", 260, "+12% Tỷ lệ rơi xu khi hạ quái", { coinDropBonus: 0.12 }],
    ["rare_9", "Thẻ Bạch Kim", 258, "Giảm 12% giá mua thẻ tại cửa hàng", { shopDiscount: 0.12 }],
    ["rare_10", "Kháng Lửa Cao Cấp", 242, "Giảm 22% sát thương lửa", { fireResist: 0.22 }],
    ["rare_11", "Kháng Điện Cao Cấp", 242, "Giảm 22% sát thương điện", { electricResist: 0.22 }],
    ["rare_12", "Kháng Độc Cao Cấp", 242, "Giảm 22% sát thương độc", { poisonResist: 0.22 }]
]);

// 3. RARE - Nhóm 2 (13 -> 35)
addSupportCardBatch(3, [
    ["rare_13", "Kháng Băng Cao Cấp", 242, "Giảm 22% sát thương băng", { iceResist: 0.22 }],
    ["rare_14", "Tự Do Tuyệt Đối", 246, "Giảm 24% thời gian bị làm chậm", { slowResist: 0.24 }],
    ["rare_15", "Ý Chí Bất Diệt", 250, "Giảm 24% thời gian bị choáng", { stunResist: 0.24 }],
    ["rare_16", "Hào Quang Chỉ Huy", 268, "+15% Sát thương khi gần đồng đội", { allyNearbyDmgBonus: 0.15 }],
    ["rare_17", "Pháo Đài Đồng Đội", 268, "Giảm 15% sát thương nhận khi gần đồng đội", { allyNearbyDmgReduce: 0.15 }],
    ["rare_18", "Bậc Thầy Năng Lượng", 310, "+12% Sát thương & +12% Tốc độ bắn", { dmgBonus: 0.12, fireRateBonus: 0.12 }],
    ["rare_19", "Đạn Xuyên Giáp Hạng Nặng", 285, "+18% Sát thương đạn", { dmgBonus: 0.18 }],
    ["rare_20", "Liên Thanh Siêu Cấp", 288, "+18% Tốc độ bắn", { fireRateBonus: 0.18 }],
    ["rare_21", "Bước Nhảy Không Gian", 278, "+18% Tốc độ di chuyển", { moveSpeedBonus: 0.18 }],
    ["rare_22", "Trái Tim Khổng Lồ", 295, "+22% Máu tối đa", { maxHpBonus: 0.22 }],
    ["rare_23", "Sát Thủ Bóng Đêm", 305, "+12% Tỷ lệ chí mạng", { critChance: 0.12 }],
    ["rare_24", "Đòn Hủy Diệt", 315, "+40% Sát thương chí mạng", { critDmgBonus: 0.40 }],
    ["rare_25", "Trường Hút Vô Cực", 280, "+70% Bán kính nhặt xu", { pickupRadiusBonus: 0.70 }],
    ["rare_26", "Ngân Khố Hoàng Gia", 275, "+18% Giới hạn xu tối đa trong ván", { maxCoinCapBonus: 0.18 }],
    ["rare_27", "Mưa Tiền Vàng", 320, "+15% Tỷ lệ rơi xu khi hạ quái", { coinDropBonus: 0.15 }],
    ["rare_28", "Ông Trùm Giao Dịch", 318, "Giảm 15% giá mua thẻ tại cửa hàng", { shopDiscount: 0.15 }],
    ["rare_29", "Tích Lũy Sức Mạnh", 330, "+12% Sát thương & +14% Máu tối đa", { dmgBonus: 0.12, maxHpBonus: 0.14 }, 4],
    ["rare_30", "Cuồng Phong Xạ Thủ", 335, "+11% Tốc độ bắn & +11% Tốc độ chạy", { fireRateBonus: 0.11, moveSpeedBonus: 0.11 }],
    ["rare_31", "Hộ Giáp Nguyên Tố Cao Cấp", 325, "Giảm 18% mọi sát thương nguyên tố", { fireResist: 0.18, electricResist: 0.18, poisonResist: 0.18, iceResist: 0.18 }],
    ["rare_32", "Tâm Trí Vững Vàng", 312, "Giảm 20% thời gian làm chậm & choáng", { slowResist: 0.20, stunResist: 0.20 }],
    ["rare_33", "Thủ Lĩnh Chiến Trường", 342, "+13% Sát thương & Giảm 13% sát thương nhận gần đồng đội", { allyNearbyDmgBonus: 0.13, allyNearbyDmgReduce: 0.13 }],
    ["rare_34", "Sát Thủ Chí Mạng", 350, "+9% Tỷ lệ chí mạng & +25% Sát thương chí mạng", { critChance: 0.09, critDmgBonus: 0.25 }],
    ["rare_35", "Chiến Thần Toàn Diện", 360, "+10% Sát thương, +10% Tốc độ bắn & +12% Máu tối đa", { dmgBonus: 0.10, fireRateBonus: 0.10, maxHpBonus: 0.12 }]
]);

// 4. LEGENDARY (450 - 678 xu) - 20 Thẻ
addSupportCardBatch(4, [
    ["leg_1", "Pháo Đài Hủy Diệt", 455, "+26% Sát thương đạn", { dmgBonus: 0.26 }],
    ["leg_2", "Bão Đạn Vô Tận", 460, "+26% Tốc độ bắn", { fireRateBonus: 0.26 }],
    ["leg_3", "Tốc Độ Ánh Sáng", 450, "+25% Tốc độ di chuyển", { moveSpeedBonus: 0.25 }],
    ["leg_4", "Bất Hoại Chi Thân", 475, "+32% Máu tối đa", { maxHpBonus: 0.32 }],
    ["leg_5", "Con Mắt Thần Linh", 485, "+18% Tỷ lệ chí mạng", { critChance: 0.18 }],
    ["leg_6", "Trảm Thần Kích", 495, "+60% Sát thương chí mạng", { critDmgBonus: 0.60 }],
    ["leg_7", "Vũ Trụ Hút Xu", 465, "+100% Bán kính nhặt & +25% Giới hạn xu", { pickupRadiusBonus: 1.00, maxCoinCapBonus: 0.25 }],
    ["leg_8", "Kho Báu Huyền Thoại", 510, "+20% Tỷ lệ rơi xu khi hạ quái", { coinDropBonus: 0.20 }],
    ["leg_9", "Thẻ Kim Cương Đen", 505, "Giảm 20% giá mua thẻ tại cửa hàng", { shopDiscount: 0.20 }],
    ["leg_10", "Thánh Giáp Nguyên Tố", 520, "Giảm 28% mọi sát thương nguyên tố", { fireResist: 0.28, electricResist: 0.28, poisonResist: 0.28, iceResist: 0.28 }],
    ["leg_11", "Bất Khả Xâm Phạm", 515, "Giảm 32% thời gian làm chậm & choáng", { slowResist: 0.32, stunResist: 0.32 }],
    ["leg_12", "Hào Quang Đế Vương", 540, "+22% Sát thương & Giảm 22% sát thương nhận gần đồng đội", { allyNearbyDmgBonus: 0.22, allyNearbyDmgReduce: 0.22 }],
    ["leg_13", "Tích Tụ Sức Mạnh", 555, "+18% Sát thương & +20% Máu tối đa", { dmgBonus: 0.18, maxHpBonus: 0.20 }, 3],
    ["leg_14", "Thợ Săn Bất Diệt", 570, "+15% Sát thương, +15% Tốc độ bắn & +18% Máu tối đa", { dmgBonus: 0.15, fireRateBonus: 0.15, maxHpBonus: 0.18 }, 3],
    ["leg_15", "Sát Thủ Hoàn Hảo", 590, "+15% Tỷ lệ chí mạng & +45% Sát thương chí mạng", { critChance: 0.15, critDmgBonus: 0.45 }],
    ["leg_16", "Cơn Lốc Chiến Trường", 605, "+20% Tốc độ bắn & +20% Tốc độ chạy", { fireRateBonus: 0.20, moveSpeedBonus: 0.20 }],
    ["leg_17", "Bất Tử Tạm Thời", 625, "+35% Máu tối đa & Giảm 20% sát thương nguyên tố", { maxHpBonus: 0.35, fireResist: 0.20, electricResist: 0.20, poisonResist: 0.20, iceResist: 0.20 }, 2],
    ["leg_18", "Đế Chế Vàng Son", 640, "+18% Rơi xu, Giảm 15% giá thẻ & +20% Giới hạn xu", { coinDropBonus: 0.18, shopDiscount: 0.15, maxCoinCapBonus: 0.20 }],
    ["leg_19", "Hủy Diệt Hàng Loạt", 660, "+22% Sát thương & +12% Tỷ lệ chí mạng", { dmgBonus: 0.22, critChance: 0.12 }],
    ["leg_20", "Chiến Thần Huyền Thoại", 678, "+20% Sát thương, +20% Tốc độ bắn, +20% Tốc độ chạy & +25% Máu", { dmgBonus: 0.20, fireRateBonus: 0.20, moveSpeedBonus: 0.20, maxHpBonus: 0.25 }]
]);

// 5. MYTHICAL (810 - 1170 xu) - 7 Thẻ
addSupportCardBatch(5, [
    ["myt_1", "Quyền Năng Tối Thượng", 820, "+42% Sát thương đạn & +20% Tỷ lệ chí mạng", { dmgBonus: 0.42, critChance: 0.20 }],
    ["myt_2", "Vũ Điệu Vô Tận", 860, "+40% Tốc độ bắn & +35% Tốc độ di chuyển", { fireRateBonus: 0.40, moveSpeedBonus: 0.35 }],
    ["myt_3", "Thời Khắc Bất Tử", 920, "+55% Máu tối đa & Giảm 40% mọi sát thương nguyên tố", { maxHpBonus: 0.55, fireResist: 0.40, electricResist: 0.40, poisonResist: 0.40, iceResist: 0.40 }, 1],
    ["myt_4", "Sức Mạnh Tích Lũy", 980, "+30% Sát thương, +30% Tốc độ bắn & +35% Máu tối đa", { dmgBonus: 0.30, fireRateBonus: 0.30, maxHpBonus: 0.35 }, 2],
    ["myt_5", "Thần Tài Giáng Thế", 1040, "+35% Rơi xu, +150% Bán kính nhặt, +50% Giới hạn xu & Giảm 25% giá thẻ", { coinDropBonus: 0.35, pickupRadiusBonus: 1.50, maxCoinCapBonus: 0.50, shopDiscount: 0.25 }],
    ["myt_6", "Phán Quyết Thần Linh", 1100, "+25% Tỷ lệ chí mạng & +90% Sát thương chí mạng", { critChance: 0.25, critDmgBonus: 0.90 }],
    ["myt_7", "Chúa Tể Chiến Trường", 1170, "+35% Sát thương, +35% Tốc độ bắn, +30% Tốc độ chạy, +45% Máu & Giảm 35% khống chế", { dmgBonus: 0.35, fireRateBonus: 0.35, moveSpeedBonus: 0.30, maxHpBonus: 0.45, slowResist: 0.35, stunResist: 0.35 }],
    ["myt_tech", "Lõi Cơ Khí Tối Thượng", 960, "+45% Điểm kĩ thuật & +20% Sát thương", { techPointsBonus: 0.45, dmgBonus: 0.20 }]
]);
addSupportCardBatch(1, [["com_tech", "Bánh Răng Cơ Bản", 55, "+6% Điểm kĩ thuật", { techPointsBonus: 0.06 }]]);
addSupportCardBatch(2, [["unc_tech", "Bản Thiết Kế Kỹ Sư", 135, "+12% Điểm kĩ thuật", { techPointsBonus: 0.12 }]]);
addSupportCardBatch(3, [["rare_tech", "Lò Phản Ứng Mini", 270, "+20% Điểm kĩ thuật", { techPointsBonus: 0.20 }]]);
addSupportCardBatch(4, [["leg_tech", "Trí Tuệ Cơ Giới", 520, "+32% Điểm kĩ thuật & +12% Tốc độ bắn", { techPointsBonus: 0.32, fireRateBonus: 0.12 }]]);

function getTotalTechPoints() {
    const sc = typeof getSupportCardStats === "function" ? getSupportCardStats() : {};
    return Math.round(((trainingStats.techPoints || 0) + (sc.techPointsBonus || 0)) * 1000) / 1000;
}

/* =======================
   GIAO DIỆN MODAL CÀI ĐẶT (SETTINGS)
======================= */
function initSettingsUI() {
    if (document.getElementById("settingsModal")) return;

    if (mainMenu && !document.getElementById("btnMenuSettings")) {
        const menuBox = mainMenu.querySelector(".menu-content") || mainMenu;
        const btnMenuSet = document.createElement("button");
        btnMenuSet.id = "btnMenuSettings";
        btnMenuSet.className = "menu-btn settings-menu-btn";
        btnMenuSet.textContent = "⚙️ CÀI ĐẶT";
        const noteEl = menuBox.querySelector(".menu-note");
        if (noteEl) menuBox.insertBefore(btnMenuSet, noteEl);
        else menuBox.appendChild(btnMenuSet);
        btnMenuSet.onclick = openSettingsModal;
    }

    // Thay 2 nút TẠM DỪNG & THOÁT góc trên phải thành 1 nút ⚙️ CÀI ĐẶT duy nhất
    const topRightBar = document.getElementById("topRightControls");
    if (topRightBar) {
        topRightBar.innerHTML = `<button id="hudSettingsBtn" class="hud-action-btn">⚙️ CÀI ĐẶT</button>`;
        document.getElementById("hudSettingsBtn").onclick = openSettingsModal;
    }

    const modal = document.createElement("div");
    modal.id = "settingsModal";
    modal.className = "hidden";
    modal.style.zIndex = "20000";
    modal.innerHTML = `
        <div class="settings-box">
            <button id="closeSettingsBtn" class="modal-close-btn">✕</button>
            <h2>⚙️ CÀI ĐẶT TRÒ CHƠI</h2>


            <div class="setting-item">
                <div class="setting-label-group">
                    <strong>🔊 Hiệu ứng âm thanh (SFX)</strong>
                    <small>Tiếng súng, nổ, kỹ năng, Long Thần</small>
                </div>
                <div class="setting-slider-wrap">
                    <input id="setSfxVol" type="range" min="0" max="1" step="0.05" />
                    <label class="setting-toggle">
                        <input id="setSfxToggle" type="checkbox" />
                        <span class="setting-slider-round"></span>
                    </label>
                </div>
            </div>
            <div class="setting-item">
                <div class="setting-label-group">
                    <strong>🎵 Nhạc nền (BGM)</strong>
                    <small>Nhạc nền thường, nhạc Boss & nhạc Sans</small>
                </div>
                <div class="setting-slider-wrap">
                    <input id="setBgmVol" type="range" min="0" max="1" step="0.05" />
                    <label class="setting-toggle">
                        <input id="setBgmToggle" type="checkbox" />
                        <span class="setting-slider-round"></span>
                    </label>
                </div>
            </div>
            <div class="setting-item">
                <div class="setting-label-group">
                    <strong>🎰 Nhạc Hakari (Jackpot)</strong>
                    <small>Âm lượng bài nhạc khi Kinji Hakari trúng Jackpot</small>
                </div>
                <div class="setting-slider-wrap">
                    <input id="setHakariVol" type="range" min="0" max="1" step="0.005" />

                    <label class="setting-toggle">
                        <input id="setHakariToggle" type="checkbox" />
                        <span class="setting-slider-round"></span>
                    </label>
                </div>
            </div>


            <div class="setting-item">
                <div class="setting-label-group">
                    <strong>⚡ Tự động kích hoạt kỹ năng</strong>
                    <small>Tự dùng kỹ năng chủ động (1–5) ngay khi hồi chiêu & đủ NL</small>
                </div>
                <label class="setting-toggle">
                    <input id="setAutoSkills" type="checkbox" />
                    <span class="setting-slider-round"></span>
                </label>
            </div>

            <div class="setting-item">
                <div class="setting-label-group">
                    <strong>💨 Tự động Dash né nguy hiểm</strong>
                    <small>Tự lướt (Q) khi đạn hoặc quái áp sát người chơi</small>
                </div>
                <label class="setting-toggle">
                    <input id="setAutoDash" type="checkbox" />
                    <span class="setting-slider-round"></span>
                </label>
            </div>

            <div class="setting-item">
                <div class="setting-label-group">
                    <strong>💥 Hiển thị số sát thương</strong>
                    <small>Hiện chỉ số sát thương & hồi máu bay lên</small>
                </div>
                <label class="setting-toggle">
                    <input id="setShowDmg" type="checkbox" />
                    <span class="setting-slider-round"></span>
                </label>
            </div>

            <div class="setting-item">
                <div class="setting-label-group">
                    <strong>📳 Rung màn hình</strong>
                    <small>Hiệu ứng chấn động khi nổ lớn & Long Thần xuất chiêu</small>
                </div>
                <label class="setting-toggle">
                    <input id="setScreenShake" type="checkbox" />
                    <span class="setting-slider-round"></span>
                </label>
            </div>

            <div id="inGameSettingActions" class="setting-ingame-actions hidden">
                <button id="setResumeBtn" class="modal-btn equip">▶ TIẾP TỤC</button>
                <button id="setPauseBtn" class="modal-btn sell">⏸ TẠM DỪNG</button>
                <button id="setExitBtn" class="modal-btn unequip">🚪 THOÁT GAME</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("setResumeBtn").onclick = () => {
        if (pauseScreen) pauseScreen.classList.add("hidden");
        closeSettingsModal();
    };
    document.getElementById("setPauseBtn").onclick = () => {
        const modal = document.getElementById("settingsModal");
        if (modal) modal.classList.add("hidden");
        if (gameRunning && pauseScreen) {
            gamePaused = true;
            pauseScreen.classList.remove("hidden");
        }
    };

    document.getElementById("setExitBtn").onclick = () => {
        closeSettingsModal();
        exitToMainMenu();
    };


    const sfxToggle = document.getElementById("setSfxToggle");
    const sfxVol = document.getElementById("setSfxVol");
    const bgmToggle = document.getElementById("setBgmToggle");
    const bgmVol = document.getElementById("setBgmVol");
    const hakariToggle = document.getElementById("setHakariToggle");
    const hakariVol = document.getElementById("setHakariVol");
    const autoSkills = document.getElementById("setAutoSkills");

    const autoDash = document.getElementById("setAutoDash");
    const showDmg = document.getElementById("setShowDmg");
    const screenShake = document.getElementById("setScreenShake");

    sfxToggle.checked = gameSettings.sfxEnabled;
    sfxVol.value = String(gameSettings.sfxVolume);
    bgmToggle.checked = gameSettings.bgmEnabled;
    bgmVol.value = String(gameSettings.bgmVolume);
    hakariToggle.checked = gameSettings.hakariMusicEnabled;
    hakariVol.value = String(gameSettings.hakariMusicVolume);
    autoSkills.checked = gameSettings.autoActiveSkills;

    autoDash.checked = gameSettings.autoDashOnDanger;
    showDmg.checked = gameSettings.showDamageText;
    screenShake.checked = gameSettings.screenShake;

    sfxToggle.onchange = () => { gameSettings.sfxEnabled = sfxToggle.checked; saveGameSettings(); };
    sfxVol.oninput = () => { gameSettings.sfxVolume = Number(sfxVol.value); saveGameSettings(); };
    bgmToggle.onchange = () => { gameSettings.bgmEnabled = bgmToggle.checked; saveGameSettings(); };
    bgmVol.oninput = () => { gameSettings.bgmVolume = Number(bgmVol.value); saveGameSettings(); };
    hakariToggle.onchange = () => {
        gameSettings.hakariMusicEnabled = hakariToggle.checked;
        hakariMusic.volume = hakariToggle.checked ? Math.pow(gameSettings.hakariMusicVolume, 2) : 0;
        saveGameSettings();
    };
    hakariVol.oninput = () => {
        gameSettings.hakariMusicVolume = Number(hakariVol.value);
        if (gameSettings.hakariMusicEnabled) hakariMusic.volume = Math.pow(gameSettings.hakariMusicVolume, 2);
        saveGameSettings();
    };

    autoSkills.onchange = () => { gameSettings.autoActiveSkills = autoSkills.checked; saveGameSettings(); };

    autoDash.onchange = () => { gameSettings.autoDashOnDanger = autoDash.checked; saveGameSettings(); };
    showDmg.onchange = () => { gameSettings.showDamageText = showDmg.checked; saveGameSettings(); };
    screenShake.onchange = () => { gameSettings.screenShake = screenShake.checked; saveGameSettings(); };

    document.getElementById("closeSettingsBtn").onclick = closeSettingsModal;
}

function openSettingsModal() {
    ensureAudio();
    const modal = document.getElementById("settingsModal");
    if (!modal) return;
    const inGameActions = document.getElementById("inGameSettingActions");
    if (inGameActions) {
        inGameActions.classList.toggle("hidden", !gameRunning);
    }
    if (gameRunning) gamePaused = true;
    modal.classList.remove("hidden");
}


function closeSettingsModal() {
    const modal = document.getElementById("settingsModal");
    if (!modal) return;
    modal.classList.add("hidden");
    if (gameRunning) resumeGameIfNoModals();
}
initSettingsUI();

// ==========================================
// 1. KHÓA F12 & CÔNG CỤ KIỂM TRA (DEVTOOLS)
// ==========================================
document.addEventListener("contextmenu", (e) => e.preventDefault());
document.addEventListener("keydown", (e) => {
    const k = (e.key || "").toUpperCase();
    if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(k)) ||
        (e.ctrlKey && k === "U")
    ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
    }
}, true);

// ==========================================
// 2. BẢNG NHẬP LỆNH NHANH & ĐẸP (MẬT KHẨU: Nam@0345)
// ==========================================
(function initSecretCommandBox() {
    let isCmdUnlocked = false;
    const cmdHistory = JSON.parse(localStorage.getItem("ksvd_cmd_history") || "[]");

    const QUICK_COMMANDS = [
        { label: "🪙 +10k Xu", code: "playerCoins += 10000; updateCoinHudUI();" },
        { label: "⭐ +1k Điểm", code: "addScore(1000, true);" },
        { label: "❤️ Hồi Full", code: "player.hp = player.maxHp; player.energy = player.maxEnergy;" },
        { label: "✨ Hồi sinh", code: "if (!gameRunning) { gameRunning = true; gameOverScreen.classList.add('hidden'); lastTime = performance.now(); requestAnimationFrame(gameLoop); } player.alive = true; player.reviveProgress = 0; player.hp = player.maxHp; player.energy = player.maxEnergy; player.invuln = 3;" },
        { label: "💠 Mảnh Vỡ", code: "spawnShard();" },
        { label: "💎 Đá vô cực", code: "Object.keys(STONES).forEach(giveStone);" },
        { label: "🛡️ Bất tử", code: "activeEffects.god = 999999;" },
        { label: "💀 Diệt quái", code: "enemies.slice().forEach(e => killEnemy(e));" },
        { label: "🎰 Jackpot ∞", code: "characterCombatState.hakariDomainTimer = 0; characterCombatState.hakariJackpotTimer = 999999; if (!characterCombatState.hakariJackpotBonusHp) { const bHp = Math.round(player.maxHp * 2.0); characterCombatState.hakariJackpotBonusHp = bHp; player.maxHp += bHp; } player.hp = player.maxHp; hakariMusic.currentTime = 0; hakariMusic.volume = gameSettings.hakariMusicEnabled ? Math.pow(gameSettings.hakariMusicVolume, 2) : 0; hakariMusic.play().catch(() => { window._hakariSynthFallback = true; });" }
    ];


    const btn = document.createElement("button");
    btn.id = "secretCmdBtn";
    btn.innerHTML = `<span style="color:#38bdf8;font-weight:900;">&gt;_</span>`;
    btn.title = "Bảng lệnh Admin";
    btn.style.cssText = "position:fixed;top:10px;right:10px;width:32px;height:32px;border-radius:10px;background:linear-gradient(135deg,rgba(15,23,42,0.9),rgba(30,41,59,0.85));color:#38bdf8;border:1.5px solid rgba(56,189,248,0.55);box-shadow:0 4px 12px rgba(0,0,0,0.45);font-family:monospace;font-size:13px;cursor:pointer;z-index:21000;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);";
    document.body.appendChild(btn);

    const modal = document.createElement("div");
    modal.id = "secretCmdModal";
    modal.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,0.84);z-index:22000;display:none;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(6px);";
    modal.innerHTML = `
        <div style="background:linear-gradient(180deg,#0f172a 0%,#090d16 100%);border:1.5px solid #38bdf8;border-radius:16px;padding:18px;width:100%;max-width:440px;max-height:90vh;overflow-y:auto;color:#f8fafc;font-family:'Segoe UI',Arial,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.75),0 0 24px rgba(56,189,248,0.2);">
            <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;margin-bottom:14px;border-bottom:1px solid rgba(56,189,248,0.2);">
                <div style="display:flex;align-items:center;gap:8px;">
                    <span style="background:rgba(56,189,248,0.15);border:1px solid #38bdf8;color:#38bdf8;padding:3px 8px;border-radius:6px;font-family:monospace;font-weight:800;font-size:12px;">&gt;_ DEV</span>
                    <span style="font-weight:800;color:#f8fafc;font-size:15px;letter-spacing:0.3px;">BẢNG ĐIỀU KHIỂN LỆNH</span>
                </div>
                <button id="closeSecretCmd" style="background:rgba(239,68,68,0.18);color:#f87171;border:1px solid rgba(239,68,68,0.45);border-radius:8px;width:30px;height:30px;font-weight:800;cursor:pointer;">✕</button>
            </div>

            <div id="cmdAuthSection">
                <div style="font-size:13px;color:#94a3b8;margin-bottom:8px;">Nhập mật khẩu quản trị để mở khóa:</div>
                <div style="display:flex;gap:8px;margin-bottom:12px;">
                    <input id="cmdPassInput" type="password" placeholder="Nhập mật khẩu..." style="flex:1;padding:10px 12px;border-radius:10px;border:1.5px solid #334155;background:#1e293b;color:#fff;font-size:14px;outline:none;" />
                    <button id="togglePassEye" type="button" style="padding:0 12px;border-radius:10px;border:1px solid #334155;background:#1e293b;color:#94a3b8;cursor:pointer;font-size:15px;">👁️</button>
                </div>
                <button id="cmdUnlockBtn" style="width:100%;padding:11px;border-radius:10px;border:none;background:linear-gradient(135deg,#22c55e,#16a34a);color:#052e16;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 4px 14px rgba(34,197,94,0.35);">🔓 MỞ KHÓA BẢNG LỆNH</button>
            </div>

            <div id="cmdExecSection" style="display:none;">
                <div style="font-size:11px;font-weight:700;color:#38bdf8;margin-bottom:6px;text-transform:uppercase;">⚡ Lệnh nhanh 1 chạm:</div>
                <div id="quickCmdGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px;"></div>

                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <span style="font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;">💻 Nhập mã lệnh tùy chỉnh:</span>
                    <button id="cmdClearBtn" type="button" style="background:none;border:none;color:#94a3b8;font-size:11px;cursor:pointer;text-decoration:underline;">Xóa trắng</button>
                </div>
                <textarea id="cmdCodeInput" rows="3" placeholder="Ví dụ: player.maxHp = 9999; player.hp = 9999;" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1.5px solid #334155;background:#020617;color:#fde047;font-family:monospace;font-size:13px;line-height:1.45;margin-bottom:10px;outline:none;resize:vertical;"></textarea>

                <div style="display:flex;gap:8px;">
                    <button id="cmdRunBtn" style="flex:1;padding:10px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#0284c7);color:#082f49;font-weight:800;font-size:13px;cursor:pointer;">▶ CHẠY LỆNH</button>
                    <button id="cmdRunCloseBtn" style="flex:1;padding:10px;border-radius:10px;border:none;background:linear-gradient(135deg,#22c55e,#16a34a);color:#052e16;font-weight:800;font-size:13px;cursor:pointer;">⚡ CHẠY & ĐÓNG</button>
                </div>

                <div id="cmdHistoryWrap" style="margin-top:12px;display:none;">
                    <div style="font-size:11px;color:#64748b;margin-bottom:5px;">🕒 Lệnh đã dùng gần đây (chạm để điền):</div>
                    <div id="cmdHistoryList" style="display:flex;flex-wrap:wrap;gap:5px;"></div>
                </div>
            </div>
            <div id="cmdStatusMsg" style="font-size:12px;font-weight:600;margin-top:10px;min-height:16px;text-align:center;"></div>
        </div>
    `;
    document.body.appendChild(modal);

    const statusMsg = document.getElementById("cmdStatusMsg");
    const codeInput = document.getElementById("cmdCodeInput");

    const renderHistory = () => {
        const wrap = document.getElementById("cmdHistoryWrap");
        const list = document.getElementById("cmdHistoryList");
        if (!cmdHistory.length) { wrap.style.display = "none"; return; }
        wrap.style.display = "block";
        list.innerHTML = cmdHistory.map((item, idx) =>
            `<button type="button" data-hidx="${idx}" style="max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:4px 8px;border-radius:6px;border:1px solid #334155;background:#1e293b;color:#cbd5e1;font-family:monospace;font-size:11px;cursor:pointer;">${item}</button>`
        ).join("");
        list.querySelectorAll("button").forEach(b => {
            b.onclick = () => { codeInput.value = cmdHistory[Number(b.dataset.hidx)]; codeInput.focus(); };
        });
    };

    const runCodeString = (rawCode, autoClose = false) => {
        const code = rawCode.trim();
        if (!code) return;
        try {
            (0, eval)(code);
            codeInput.value = "";
            const existIdx = cmdHistory.indexOf(code);
            if (existIdx !== -1) cmdHistory.splice(existIdx, 1);
            cmdHistory.unshift(code);
            if (cmdHistory.length > 5) cmdHistory.pop();
            localStorage.setItem("ksvd_cmd_history", JSON.stringify(cmdHistory));
            renderHistory();
            statusMsg.style.color = "#4ade80";
            statusMsg.textContent = "✅ Đã thực thi lệnh thành công!";
            if (autoClose) setTimeout(closeModal, 220);
        } catch (err) {
            statusMsg.style.color = "#f87171";
            statusMsg.textContent = "⚠️ Lỗi lệnh: " + err.message;
        }
    };

    const quickGrid = document.getElementById("quickCmdGrid");
    QUICK_COMMANDS.forEach(qc => {
        const qBtn = document.createElement("button");
        qBtn.type = "button";
        qBtn.textContent = qc.label;
        qBtn.style.cssText = "padding:8px 6px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#e2e8f0;font-size:11px;font-weight:700;cursor:pointer;text-align:center;";
        qBtn.onclick = () => {
            codeInput.value = qc.code;
            runCodeString(qc.code, false);
        };
        quickGrid.appendChild(qBtn);
    });

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.textContent = "🗑️ Xóa lệnh";
    clearBtn.style.cssText = "display:block;margin:6px 0;padding:7px 12px;border-radius:8px;border:1px solid #ef4444;background:#1e293b;color:#fca5a5;font-size:12px;font-weight:700;cursor:pointer;";
    clearBtn.onclick = () => { codeInput.value = ""; statusMsg.textContent = ""; codeInput.focus(); };
    codeInput.insertAdjacentElement("afterend", clearBtn);

    const closeModal = () => {
        codeInput.value = "";
        modal.style.display = "none";
        resumeGameIfNoModals();
    };

    btn.addEventListener("click", () => {
        if (gameRunning) gamePaused = true;
        statusMsg.textContent = "";
        modal.style.display = "flex";
        if (!isCmdUnlocked) {
            document.getElementById("cmdAuthSection").style.display = "block";
            document.getElementById("cmdExecSection").style.display = "none";
            const pIn = document.getElementById("cmdPassInput");
            pIn.value = "";
            pIn.focus();
        } else {
            document.getElementById("cmdAuthSection").style.display = "none";
            document.getElementById("cmdExecSection").style.display = "block";
            renderHistory();
            codeInput.focus();
        }
    });

    document.getElementById("closeSecretCmd").addEventListener("click", closeModal);
    document.getElementById("cmdClearBtn").addEventListener("click", () => { codeInput.value = ""; statusMsg.textContent = ""; codeInput.focus(); });
    document.getElementById("togglePassEye").addEventListener("click", () => {
        const pIn = document.getElementById("cmdPassInput");
        pIn.type = pIn.type === "password" ? "text" : "password";
    });
    const checkPass = () => {
        const val = document.getElementById("cmdPassInput").value.trim();
        if (val === "Nam@0345") {
            isCmdUnlocked = true;
            statusMsg.textContent = "";
            document.getElementById("cmdAuthSection").style.display = "none";
            document.getElementById("cmdExecSection").style.display = "block";
            renderHistory();
            codeInput.focus();
        } else if (val.toLowerCase() === "unlock") {
            characterProgress.minerCommandUnlocked = true;
            saveCharacterProgress();
            const charMenu = document.getElementById("characterSelectMenu");
            if (charMenu && !charMenu.classList.contains("hidden")) {
                openCharacterSelectMenu();
            }
            statusMsg.style.color = "#4ade80";
            statusMsg.textContent = "⛏️ Đã mở khóa nhân vật Kẻ đào mỏ!";
            setTimeout(closeModal, 500);
        } else if (val.toLowerCase() === "lock") {
            characterProgress.minerCommandUnlocked = false;
            if (selectedCharacterId === "miner") {
                selectedCharacterId = "normal";
            }
            saveCharacterProgress();
            const charMenu = document.getElementById("characterSelectMenu");
            if (charMenu && !charMenu.classList.contains("hidden")) {
                openCharacterSelectMenu();
            }
            statusMsg.style.color = "#facc15";
            statusMsg.textContent = "🔒 Đã khóa lại nhân vật Kẻ đào mỏ!";
            setTimeout(closeModal, 500);
        } else {
            statusMsg.style.color = "#f87171";
            statusMsg.textContent = "❌ Sai mật khẩu!";
        }
    };

document.getElementById("cmdUnlockBtn").addEventListener("click", checkPass);
document.getElementById("cmdPassInput").addEventListener("keydown", (e) => { if (e.key === "Enter") checkPass(); });
document.getElementById("cmdRunBtn").addEventListener("click", () => runCodeString(codeInput.value, false));
document.getElementById("cmdRunCloseBtn").addEventListener("click", () => runCodeString(codeInput.value, true));
})();
// Hỗ trợ chạm & ấn giữ ô kỹ năng Lazer trực tiếp trên màn hình cảm ứng (Android)
canvas.addEventListener("touchstart", (e) => {
    ensureAudio();
    if (!gameRunning || gamePaused || !player.alive || gate30kCutscene) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const cx = (t.clientX - rect.left) * scaleX;
        const cy = (t.clientY - rect.top) * scaleY;
        const clickedSlot = findHoveredSkillSlot(cx, cy);
        if (clickedSlot && clickedSlot.skill && clickedSlot.skill.type === "active") {
            e.preventDefault();
            if (clickedSlot.skill.id === "charge_laser") {
                laserSkillState.holdingKey = true;
                laserSkillState.holdTimer = 0;
                laserSkillState.holdTouchId = t.identifier;
            }
            useActive(clickedSlot.skill.id);
        }
    }
}, { passive: false });

const stopTouchLaserHold = (e) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (laserSkillState.holdTouchId === t.identifier) {
            laserSkillState.holdingKey = false;
            laserSkillState.holdTimer = 0;
            laserSkillState.holdTouchId = null;
        }
    }
};
window.addEventListener("touchend", stopTouchLaserHold);
window.addEventListener("touchcancel", stopTouchLaserHold);
// === BẢN VÁ HOÀN CHỈNH 5 HIỆU ỨNG SPRITE SHEET (TỰ XÓA NỀN TRẮNG & BỎ MULTIPLY) ===
(function () {
    const mkSheet = (src, cols, rows, frames, whiteMin, satMax) => {
        const s = { img: null, ready: false, cols, rows, frames };
        const tryLoad = (url, fallbackUrl) => {
            const raw = new Image();
            raw.crossOrigin = "anonymous";
            raw.onload = () => {
                try {
                    const c = document.createElement("canvas");
                    c.width = raw.width; c.height = raw.height;
                    const g = c.getContext("2d");
                    g.drawImage(raw, 0, 0);
                    const d = g.getImageData(0, 0, c.width, c.height);
                    const p = d.data;
                    for (let i = 0; i < p.length; i += 4) {
                        const r = p[i], gr = p[i + 1], b = p[i + 2];
                        const maxC = Math.max(r, gr, b);
                        const minC = Math.min(r, gr, b);
                        if (minC >= whiteMin && (maxC - minC) <= satMax) p[i + 3] = 0;
                    }
                    g.putImageData(d, 0, 0);
                    s.img = c;
                } catch (e) { s.img = raw; }
                s.ready = true;
            };
            raw.onerror = () => { if (fallbackUrl) tryLoad(fallbackUrl, null); };
            raw.src = url;
        };
        tryLoad(src, "https://githubusercontent.com" + src);
        return s;
    };

    window._fxSheets = {
        bullet: mkSheet("danquai.png", 4, 9, 36, 232, 22),
        angel: mkSheet("vongbanphuoc.png", 8, 8, 64, 248, 6),
        portal: mkSheet("congdichchuyen.png", 8, 9, 72, 232, 22),
        laser: mkSheet("laser.png", 4, 9, 36, 242, 12),
        meteor: mkSheet("Thienthach.png", 12, 12, 132, 232, 22)
    };

    // Chặn chế độ multiply làm tối đen hiệu ứng trên nền tối
    const origDesc = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, "globalCompositeOperation");
    if (origDesc && origDesc.set && !Object.getOwnPropertyDescriptor(ctx, "globalCompositeOperation")) {
        Object.defineProperty(ctx, "globalCompositeOperation", {
            get() { return origDesc.get.call(this); },
            set(v) { origDesc.set.call(this, v === "multiply" ? "source-over" : v); }
        });
    }
})();
// === TẠO SẴN 5 HIỆU ỨNG TRONG SUỐT CHUẨN 100% (KHÔNG LỖI TẢI ẢNH / KHÔNG NỀN TRẮNG) ===
(function () {
    const buildSheet = (cols, rows, frames, cw, ch, drawFn) => {
        const c = document.createElement("canvas");
        c.width = cols * cw;
        c.height = rows * ch;
        const g = c.getContext("2d");
        for (let f = 0; f < frames; f++) {
            const sx = (f % cols) * cw;
            const sy = Math.floor(f / cols) * ch;
            g.save();
            g.translate(sx + cw * 0.5, sy + ch * 0.5);
            drawFn(g, f, frames, cw, ch);
            g.restore();
        }
        return { img: c, ready: true, cols, rows, frames };
    };

    // 1. Đạn quái xanh lục đuôi khói xám (y hệt danquai.png)
    const bulletSheet = buildSheet(4, 9, 36, 136, 60, (g, f, total) => {
        const t = (f / total) * Math.PI * 2;
        for (let i = 0; i < 10; i++) {
            const p = i / 10;
            const px = -12 - i * 4.5 + Math.sin(t + i * 1.3) * 3;
            const py = Math.cos(t * 2 + i * 1.1) * (3 + p * 6);
            g.fillStyle = `rgba(110, 118, 125, ${0.42 * (1 - p)})`;
            g.beginPath(); g.arc(px, py, 3.2 + p * 3.5, 0, Math.PI * 2); g.fill();
        }
        for (let i = 0; i < 6; i++) {
            const px = 8 - i * 5.2;
            const py = Math.sin(t * 3 + i) * 2.5;
            g.fillStyle = i < 2 ? "#a3e635" : "#22c55e";
            g.beginPath(); g.arc(px, py, 7.5 - i * 0.7, 0, Math.PI * 2); g.fill();
        }
        const grd = g.createRadialGradient(18, 0, 2, 18, 0, 16);
        grd.addColorStop(0, "#ffffff");
        grd.addColorStop(0.35, "#bef264");
        grd.addColorStop(0.75, "rgba(101, 163, 13, 0.7)");
        grd.addColorStop(1, "rgba(101, 163, 13, 0)");
        g.fillStyle = grd;
        g.beginPath(); g.arc(18, 0, 16, 0, Math.PI * 2); g.fill();
    });

    // 2. Vòng cầu bất tử Thiên thần sa ngã vàng ánh kim (y hệt vongbanphuoc.png)
    const angelSheet = buildSheet(8, 8, 64, 100, 100, (g, f, total) => {
        const rot = (f / total) * Math.PI * 2;
        const R = 36;
        const grd = g.createRadialGradient(0, 0, R * 0.4, 0, 0, R + 8);
        grd.addColorStop(0, "rgba(254, 240, 138, 0.08)");
        grd.addColorStop(0.75, "rgba(250, 204, 21, 0.35)");
        grd.addColorStop(1, "rgba(254, 249, 195, 0)");
        g.fillStyle = grd;
        g.beginPath(); g.arc(0, 0, R + 8, 0, Math.PI * 2); g.fill();

        g.strokeStyle = "rgba(254, 240, 138, 0.9)";
        g.lineWidth = 2;
        g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.stroke();
        for (let i = -2; i <= 2; i++) {
            const rx = Math.abs(Math.cos(rot + i * 0.52)) * R;
            g.strokeStyle = "rgba(253, 224, 71, 0.65)";
            g.lineWidth = 1.4;
            g.beginPath(); g.ellipse(0, 0, Math.max(2, rx), R, 0, 0, Math.PI * 2); g.stroke();
        }
        for (let j = -1; j <= 1; j++) {
            const y = j * (R * 0.48);
            const w = Math.sqrt(Math.max(0, R * R - y * y));
            g.beginPath(); g.ellipse(0, y, w, w * 0.24, 0, 0, Math.PI * 2); g.stroke();
        }
    });

    // 3. Cổng dịch chuyển rồng con xoáy tím (y hệt congdichchuyen.png)
    const portalSheet = buildSheet(8, 9, 72, 120, 140, (g, f, total) => {
        const rot = (f / total) * Math.PI * 4;
        const grd = g.createRadialGradient(0, 0, 8, 0, 0, 52);
        grd.addColorStop(0, "#1e0538");
        grd.addColorStop(0.45, "#7e22ce");
        grd.addColorStop(0.75, "rgba(192, 132, 252, 0.65)");
        grd.addColorStop(1, "rgba(168, 85, 247, 0)");
        g.fillStyle = grd;
        g.beginPath(); g.ellipse(0, 0, 38, 52, 0, 0, Math.PI * 2); g.fill();

        for (let k = 0; k < 4; k++) {
            g.save();
            g.scale(0.72, 1);
            g.rotate(rot + k * (Math.PI / 2));
            g.strokeStyle = k % 2 === 0 ? "#f5d0fe" : "#c084fc";
            g.lineWidth = 3;
            g.beginPath();
            g.arc(0, 0, 26 - k * 3, 0, Math.PI * 1.15);
            g.stroke();
            g.restore();
        }
        g.fillStyle = "#120324";
        g.beginPath(); g.ellipse(0, 0, 12, 19, 0, 0, Math.PI * 2); g.fill();
    });

    // 4. Tia Lazer xanh băng điện từ (y hệt laser.png)
    const laserSheet = buildSheet(4, 9, 36, 300, 90, (g, f, total) => {
        const phase = (f / total) * Math.PI * 6;
        const grd = g.createLinearGradient(-130, 0, 130, 0);
        grd.addColorStop(0, "rgba(56, 189, 248, 0.2)");
        grd.addColorStop(0.5, "rgba(56, 189, 248, 0.55)");
        grd.addColorStop(1, "rgba(186, 230, 253, 0.85)");
        g.fillStyle = grd;
        g.fillRect(-130, -18, 255, 36);

        g.strokeStyle = "#38bdf8";
        g.lineWidth = 7;
        g.beginPath(); g.moveTo(-130, 0); g.lineTo(120, 0); g.stroke();

        g.strokeStyle = "#e0f2fe";
        g.lineWidth = 2.5;
        g.beginPath();
        for (let x = -125; x <= 115; x += 12) {
            const y = Math.sin(x * 0.14 + phase) * 9;
            if (x === -125) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.stroke();

        g.strokeStyle = "#ffffff";
        g.lineWidth = 3.5;
        g.beginPath(); g.moveTo(-130, 0); g.lineTo(122, 0); g.stroke();

        const tip = g.createRadialGradient(120, 0, 2, 120, 0, 26);
        tip.addColorStop(0, "#ffffff");
        tip.addColorStop(0.5, "rgba(125, 211, 252, 0.85)");
        tip.addColorStop(1, "rgba(56, 189, 248, 0)");
        g.fillStyle = tip;
        g.beginPath(); g.arc(120, 0, 26, 0, Math.PI * 2); g.fill();
    });

    // 5. Thiên thạch rơi chéo -> nổ lửa -> cột khói tan (y hệt Thienthach.png)
    const meteorSheet = buildSheet(12, 12, 132, 120, 120, (g, f, total) => {
        const p = f / (total - 1);
        const groundY = 26;
        if (p < 0.22) {
            const k = p / 0.22;
            const x = -42 + k * 42;
            const y = -48 + k * (groundY + 48);
            const tail = g.createLinearGradient(x, y, x - 34, y - 40);
            tail.addColorStop(0, "#fef08a");
            tail.addColorStop(0.45, "#f97316");
            tail.addColorStop(1, "rgba(239, 68, 68, 0)");
            g.strokeStyle = tail; g.lineWidth = 10; g.lineCap = "round";
            g.beginPath(); g.moveTo(x, y); g.lineTo(x - 34, y - 40); g.stroke();
            g.fillStyle = "#fffbeb";
            g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fill();
        } else if (p < 0.48) {
            const k = (p - 0.22) / 0.26;
            g.strokeStyle = `rgba(251, 146, 60, ${1 - k * 0.7})`;
            g.lineWidth = 2.5;
            g.beginPath(); g.ellipse(0, groundY, 12 + k * 34, 4 + k * 10, 0, 0, Math.PI * 2); g.stroke();
            const boom = g.createRadialGradient(0, groundY - 6, 2, 0, groundY - 6, 28 * (1 - k * 0.25));
            boom.addColorStop(0, "#ffffff");
            boom.addColorStop(0.4, "#facc15");
            boom.addColorStop(0.8, "#ea580c");
            boom.addColorStop(1, "rgba(234, 88, 12, 0)");
            g.fillStyle = boom;
            g.beginPath(); g.arc(0, groundY - 6, 28, 0, Math.PI * 2); g.fill();
        } else {
            const k = (p - 0.48) / 0.52;
            const alpha = Math.max(0, 0.75 * (1 - k));
            for (let i = 0; i < 7; i++) {
                const sx = Math.sin(i * 2.1 + k * 2) * (8 + k * 12);
                const sy = groundY - 8 - i * (5 + k * 5) - k * 16;
                g.fillStyle = `rgba(90, 95, 102, ${alpha})`;
                g.beginPath(); g.arc(sx, sy, 8 + k * 7, 0, Math.PI * 2); g.fill();
            }
        }
    });

    // Các hiệu ứng dùng ảnh PNG thật (đặt cùng thư mục với index.html). Chưa tải xong thì dùng hình dự phòng.
    const loadPngSheet = (src, cols, rows, frames) => {
        const s = { img: new Image(), ready: false, cols, rows, frames };
        s.img.onload = () => { s.ready = true; };
        s.img.onerror = () => console.warn("Không tải được " + src);
        s.img.src = src;
        return s;
    };
    window._fxSheets = {
        bullet: bulletSheet,
        angel: loadPngSheet("vongbanphuoc.png", 9, 8, 72),
        portal: loadPngSheet("congdichchuyen.png", 8, 9, 72),
        laser: laserSheet,
        laserMega: loadPngSheet("lazer.png", 4, 9, 36),
        meteor: loadPngSheet("thienthach.png", 12, 13, 140)
    };

    const origDesc = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, "globalCompositeOperation");
    if (origDesc && origDesc.set && !Object.getOwnPropertyDescriptor(ctx, "globalCompositeOperation")) {
        Object.defineProperty(ctx, "globalCompositeOperation", {
            get() { return origDesc.get.call(this); },
            set(v) { origDesc.set.call(this, v === "multiply" ? "source-over" : v); }
        });
    }
})();

/* ===== ICON RIÊNG CHO TỪNG THẺ (tự vẽ bằng SVG) ===== */
(() => {
    // w=trắng y=vàng r=đỏ b=xanh g=lục p=tím k=tối
    const COL = { w: "#f8fafc", y: "#ffc53d", r: "#ef4444", b: "#38bdf8", g: "#4ade80", p: "#c084fc", k: "#1e1b4b" };
    const P = (c, d) => `<path fill="${COL[c]}" d="${d}"/>`;
    const L = (c, d, w = 2.5) => `<path fill="none" stroke="${COL[c]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
    const C = (c, x, y, r) => `<circle fill="${COL[c]}" cx="${x}" cy="${y}" r="${r}"/>`;
    const heart = (c) => P(c, "M12 21C-4 11 5-1 12 7C19-1 28 11 12 21Z");
    const bolt = (c) => P(c, "M14 1L4 14h6l-2 9 12-14h-7z");
    const shield = (c) => P(c, "M12 2l9 3v6c0 6-4 9-9 11-5-2-9-5-9-11V5z");
    const bot = (c) => L(c, "M12 7V3") + C("y", 12, 3, 2) + P(c, "M4 8h16v12H4z") + C("k", 9, 13, 2) + C("k", 15, 13, 2) + L("k", "M9 17h6", 1.5);
    const gun = (c) => P(c, "M2 7h19v6h-9l-2 8H5l2-8H2z") + C("y", 22, 9, 1.5);
    const bomb = (c) => C(c, 11, 14, 8) + L("y", "M16 8l3-4", 2) + C("r", 20, 3, 2);
    const skull = (c) => P(c, "M12 2a9 8 0 0 0-5 15v4h10v-4a9 8 0 0 0-5-15z") + C("k", 8.5, 11, 2.5) + C("k", 15.5, 11, 2.5) + L("k", "M10 18v3M14 18v3", 1.2);
    const sword = (c) => L(c, "M20 4L8 16", 4) + L("y", "M5 13l6 6M7 17l-4 4", 2.5);
    const target = (c) => L(c, "M12 3a9 9 0 1 0 .1 0M12 1v6M12 17v6M1 12h6M17 12h6", 2) + C("r", 12, 12, 2.5);
    const boot = (c) => P(c, "M7 3h7v10l7 3v5H7z") + L("w", "M1 9h4M1 14h4", 2);
    const flame = (c) => P(c, "M12 1c2 6 9 8 8 15a8 7 0 0 1-16 0c0-4 2-6 4-8 0 3 1 4 3 4 2-3 0-7 1-11z") + C("y", 12, 18, 3.5);
    const coin = (c) => C(c, 12, 12, 10) + L("k", "M12 7v10M9 9h6M9 15h6", 2);
    const gear = (c) => L(c, "M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3", 3) + C(c, 12, 12, 6) + C("k", 12, 12, 2.5);
    const magnet = (c) => L(c, "M5 3v9a7 7 0 0 0 14 0V3", 5) + L("w", "M5 3v3M19 3v3", 5);
    const star = (c) => P(c, "M12 1l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z");
    const ICONS = {
        "Tăng máu": heart("r") + L("w", "M12 8v7M8.5 11.5h7"), "Tăng Máu": heart("r") + L("w", "M12 8v7M8.5 11.5h7"),
        "Sét": bolt("y"), "Tia Sét Nhỏ": bolt("b"), "Áo Giáp Thần Zeus": shield("b") + `<g transform="translate(5 5) scale(.6)">${bolt("y")}</g>`,
        "Điểm số": star("y"), "Tăng điểm": L("g", "M3 20l6-7 4 3 8-10M15 6h6v6", 3),
        "Rương kho báu": P("y", "M3 10a9 6 0 0 1 18 0v11H3z") + L("k", "M3 12h18") + C("w", 12, 13, 2),
        "Hộ vệ": shield("y") + C("k", 12, 9, 3) + L("k", "M7 17c2-5 8-5 10 0"),
        "Nảy": L("w", "M3 4l6 14 6-10 6 8", 2) + C("y", 20, 17, 3), "Đạn Nảy Vô Hạn": L("p", "M6 8c7 0 5 8 12 8a4 4 0 0 0 0-8c-7 0-5 8-12 8a4 4 0 0 1 0-8z", 3),
        "Tăng nòng": L("w", "M4 20L4 5M12 20V3M20 20V5", 4) + L("y", "M2 20h20", 4),
        "Ma cà rồng": P("p", "M12 8c3-6 8-4 11 1-4-1-4 3-6 5-1-3-4-1-5 4-1-5-4-7-5-4-2-2-2-6-6-5 3-5 8-7 11-1z") + C("r", 12, 20, 2.5),
        "Chuỗi": L("y", "M9 15l6-6M7 11l-3 3a4 4 0 0 0 6 6l3-3M17 13l3-3a4 4 0 0 0-6-6l-3 3", 3),
        "Giao kèo với quỷ": P("r", "M2 2l6 5a9 9 0 0 1 8 0l6-5-2 10a8 9 0 0 1-16 0z") + P("y", "M7 11l4 2-4 1zM17 11l-4 2 4 1z") + L("k", "M8 17q4 3 8 0", 1.5),
        "Mình đồng gia sắt": shield("y") + L("k", "M7 8h10M7 12h10M9 16h6"),
        "Haki quan sát": P("w", "M1 12q11-13 22 0-11 13-22 0z") + C("r", 12, 12, 5) + C("k", 12, 12, 2),
        "Minidrone": L("w", "M3 7h7M14 7h7M7 7l5 7 5-7", 2) + C("b", 12, 15, 5) + C("k", 12, 15, 2),
        "Đạn nổ": star("r") + C("y", 12, 12, 4), "Thanh tẩy": P("b", "M10 3l3 8 8 3-8 3-3 6-2-7-7-2 7-3z") + P("w", "M19 1l1 4 3 1-3 1-1 4-1-4-3-1 3-1z"),
        "Phi tiêu": P("w", "M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z") + C("k", 12, 12, 2.5),
        "Đạn tự ngắm": target("w"), "Robot gom vàng": bot("y"), "Balo": P("g", "M5 9a7 7 0 0 1 14 0v12H5z") + L("k", "M9 4V2h6v2M8 13h8v5H8z", 1.5),
        "Click to win": P("w", "M6 2l13 11h-7l4 8-4 2-4-9-4 4z") + L("y", "M18 3l3-2M20 8h3", 2),
        "Gatling": L("w", "M9 6h13M9 12h14M9 18h13", 3) + P("y", "M2 4h7v16H2z"),
        "Dash": L("b", "M11 4l9 8-9 8M5 7l6 5-6 5", 3.5) + L("w", "M1 12h4", 2),
        "Bất tử": heart("y") + L("w", "M7 12c3-5 7 5 10 0-3-5-7 5-10 0z", 2), "Robot": bot("b"), "Robot băng": bot("b"), "Robot Máu": bot("r"), "Dừng thời gian": L("y", "M5 2h14M5 22h14", 3) + P("w", "M7 4h10l-5 8 5 8H7l5-8z"),
        "Khiên": shield("b") + L("w", "M12 7v10", 2), "Khiên Gỗ": shield("y") + L("k", "M8 4v15M12 3v18M16 4v15", 1.3),
        "Nước tăng lực": P("g", "M6 6h12l-1 16H7z") + L("w", "M11 6l3-5h4", 2) + `<g transform="translate(6 8) scale(.5)">${bolt("y")}</g>`,
        "Thiên thạch": L("y", "M22 2l-9 9M17 2l-6 6M22 8l-6 6", 2) + C("r", 9, 15, 7) + C("k", 7, 14, 2),
        "Phân thân": C("p", 8, 7, 4) + P("p", "M2 21a6 8 0 0 1 12 0z") + C("w", 17, 8, 4) + P("w", "M11 22a6 8 0 0 1 12 0z"),
        "Đặt bom": bomb("w"), "Bù nhìn": L("y", "M12 8v14M3 11h18", 3) + C("y", 12, 6, 4) + L("r", "M6 3h12", 3),
        "Cuồng bạo": flame("r"), "Năng lượng bảo vệ": C("p", 12, 12, 4) + C("b", 12, 3, 3) + C("b", 4, 17, 3) + C("b", 20, 17, 3) + L("w", "M5 8a9 9 0 0 1 3-3M16 5a9 9 0 0 1 4 4M15 20a9 9 0 0 1-6 0", 1.5),
        "Hư Thức Tử": C("p", 12, 12, 10) + C("k", 12, 12, 5) + C("w", 9, 9, 2),
        "Khóc Nhè": C("y", 12, 12, 10) + L("k", "M6 9l4 2M18 9l-4 2M8 18q4-5 8 0", 2) + P("b", "M5 12h4v8a2 2 0 0 1-4 0zM15 12h4v8a2 2 0 0 1-4 0z"),
        "Tọa Sát Bát Đồ": P("y", "M2 4h20v16H2z") + P("w", "M4 7h4v10H4zM10 7h4v10h-4zM16 7h4v10h-4z") + L("r", "M5 10h2l-1 5M11 10h2l-1 5M17 10h2l-1 5", 1),
        "Trấn Hồn Phù": P("y", "M6 1h12v22l-6-3-6 3z") + L("r", "M9 5h6M12 5v11M9 9h6M9 13l6-1", 1.8),
        "Hạo Dương Bộ": C("y", 12, 12, 6) + L("y", "M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2"),
        "Nam châm": magnet("r"), "Lazer": L("r", "M9 12h14", 6) + L("w", "M9 12h14", 2) + P("b", "M1 7h9v10H1z"),
        "Súng Phụ": gun("w"), "Giày Nhanh": boot("b"), "Hộp Cứu Thương": P("w", "M2 7h20v15H2z") + L("w", "M8 7V3h8v4") + L("r", "M12 10v9M7.5 14.5h9", 4),
        "Đạn Độc": skull("g"), "Cái Chết": skull("w"), "Easy Game": P("p", "M6 6h12c5 0 7 14 3 14l-5-4H8l-5 4C-1 20 1 6 6 6z") + L("w", "M5 11h5M7.5 8.5v5", 2) + C("y", 17, 11, 2),
        "Quà Noel": P("r", "M3 10h18v12H3z") + L("y", "M12 8v14M3 14h18M12 8C5 8 7 0 12 8c5-8 7 0 0 0"),
        "Tăng Dame": sword("w"), "Lâu Đài Băng": P("b", "M2 22V6h4v4h3V3h6v7h3V6h4v16h-8v-5h-4v5z"),
        "Cờ trắng": L("y", "M5 2v21") + P("w", "M6 3q5-3 8 0t7 0v10q-4 3-7 0t-8 0z"),
        "Thu phục linh hồn": P("b", "M4 22V11a8 8 0 0 1 16 0v11l-3-3-2.5 3-2.5-3-2.5 3L7 19z") + C("k", 9, 11, 2) + C("k", 15, 11, 2),
        "Tăng Tốc Bắn": flame("y"), "Điểm Kĩ Thuật": gear("b")
    };
    const BY_WORD = [["chí mạng", target("r")], ["đồng đội", C("g", 8, 8, 4) + C("b", 16, 8, 4) + P("g", "M2 21a6 7 0 0 1 12 0z") + P("b", "M10 21a6 7 0 0 1 12 0z")],
        ["tốc độ bắn", flame("y")], ["di chuyển", boot("g")], ["nhặt", magnet("y")], ["giảm giá", coin("g")], ["xu", coin("y")], ["kỹ thuật", gear("b")], ["máu", heart("r")], ["hp", heart("r")], ["sát thương", sword("r")]];
    ICONS["Mảnh Vỡ Cội Nguồn"] = P("y", "M12 1l7 9-7 13-7-13z") + P("w", "M12 1v22L5 10z") + L("p", "M2 16c5 5 15 5 20 0", 1.5);
    const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 32 32" width="128" height="128"><defs><radialGradient id="g"><stop offset="0" stop-color="#ffe08a" stop-opacity=".75"/><stop offset=".55" stop-color="#7c3aed" stop-opacity=".45"/><stop offset="1" stop-color="#100e2b" stop-opacity="0"/></radialGradient><filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.2" stdDeviation=".7" flood-color="#000"/></filter></defs><circle cx="12" cy="12" r="16" fill="url(#g)"/><g filter="url(#s)">${body}</g><path fill="#fff" d="M21-1l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></svg>`;
    const dataUri = (body) => `data:image/svg+xml,${encodeURIComponent(svg(body))}`;
    const toUrl = (body) => `url("${dataUri(body)}")`;
    // Mỗi trang bị một huy hiệu riêng: hình chính + ấn ký sinh theo tên
    const equipCache = new Map();
    window.equipIcon = (item) => {
        if (equipCache.has(item.name)) return equipCache.get(item.name);
        if (item.id === "myth_shard") return item.icon;
        const name = item.name || "";
        let h = 0;
        for (const ch of name) h = (h * 31 + ch.codePointAt(0)) >>> 0;
        const cols = Object.values(COL).slice(0, 6);
        let rune = "";
        for (let i = 0; i < 8; i++) if ((h >> i) & 1) rune += `<circle cx="${1 + i * 3}" cy="26" r="1.2" fill="${cols[(h >> (i + 3)) % 6]}"/>`;
        const html = `<img alt="" width="38" height="38" src="${dataUri((ICONS[name] || star("y")) + rune)}">`;
        equipCache.set(item.name, html);
        return html;
    };
    const pick = (card) => {
        for (const el of card.querySelectorAll("*")) {
            const icon = ICONS[el.textContent.replace(" (Bản sao)", "").trim()];
            if (icon) return toUrl(icon);
        }
        const text = card.textContent.toLowerCase();
        const hit = BY_WORD.find(([w]) => text.includes(w));
        return toUrl(hit ? hit[1] : star("w"));
    };
    const paintNow = () => document.querySelectorAll(".skill-card, .shop-card, #bossRewardCards > *, #itemModalBox").forEach((c) => {
        const text = c.textContent;
        if (c._iconText === text && c.dataset.icon) return;
        c._iconText = text;
        const icon = pick(c);
        if (c.style.getPropertyValue("--icon") !== icon) {
            c.style.setProperty("--icon", icon);
            c.dataset.icon = "1";
        }
    });
    let waiting = false;
    const paint = () => {
        if (waiting) return;
        waiting = true;
        requestAnimationFrame(() => {
            waiting = false;
            paintNow();
        });
    };
    new MutationObserver(paint).observe(document.body, { childList: true, subtree: true, characterData: true });
})();

/* ===== HÀO QUANG BOSS / NHÂN VẬT & THANH THỜI GIAN HIỆU ỨNG ===== */
// Hình vẽ mới của Long Thần (nhìn từ trên, đầu hướng +x)
function artShape(pts, fill, stroke, lw = 2) {
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 4) ctx.quadraticCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        ctx.stroke();
    }
}
function artGrad(x0, y0, x1, y1, ...colors) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    return g;
}
const orbCache = new Map();
function artOrb(x, y, r, inner, outer) {
    if (!(r > 0)) return;
    const key = inner + outer;
    let img = orbCache.get(key);
    if (!img) {
        img = document.createElement("canvas");
        img.width = img.height = 128;
        const c = img.getContext("2d");
        const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, inner);
        g.addColorStop(1, outer);
        c.fillStyle = g;
        c.beginPath();
        c.arc(64, 64, 64, 0, Math.PI * 2);
        c.fill();
        orbCache.set(key, img);
    }
    ctx.drawImage(img, x - r, y - r, r * 2, r * 2);
}

function drawNewDragon(enraged) {
    const t = elapsedTime;
    const flap = Math.sin(t * 3.5);
    const lava = enraged ? "#fff27a" : "#ff9a1f";
    const edge = "#1a0306";
    // đuôi uốn lượn
    for (let i = 13; i >= 0; i--) {
        const x = -55 - i * 12, y = Math.sin(t * 3 - i * 0.45) * i * 2.6, r = 30 - i * 1.8;
        artShape([x + r, y, x, y - r * 1.9, x - r, y, x, y + r * 1.9, x + r, y], artGrad(x, y - r, x, y + r, "#3b050a", "#b91c1c", "#3b050a"), edge);
        artShape([x + 5, y, x - 4, y - 5, x - 16, y, x - 4, y + 5, x + 5, y], lava);
    }
    // cánh
    for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(1, side * (1 + flap * 0.14));
        artShape([30, 20, 80, 90, 50, 185, 20, 140, -15, 170, -30, 112, -70, 130, -68, 76, -115, 75, -50, 30, -20, 18],
            artGrad(20, 20, -40, 170, "#450a0a", "#dc2626", "#ff7a18"), edge, 3);
        ctx.lineCap = "round";
        for (const [x, y] of [[50, 185], [-15, 170], [-70, 130], [-115, 75]]) {
            ctx.strokeStyle = edge;
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.moveTo(30, 24);
            ctx.quadraticCurveTo((x + 30) / 2 + 22, y * 0.62, x, y);
            ctx.stroke();
            ctx.strokeStyle = "#7f1d1d";
            ctx.lineWidth = 4;
            ctx.stroke();
            artOrb(x, y, 6, "#fff7d6", "#f59e0b");
        }
        ctx.restore();
    }
    // thân và vảy lưng
    artShape([75, 0, 45, -52, -20, -38, -70, -20, -75, 0, -70, 20, -20, 38, 45, 52, 75, 0], artGrad(0, -45, 0, 45, "#2a0306", "#991b1b", "#ef4444", "#991b1b", "#2a0306"), edge, 3);
    for (let i = 0; i < 6; i++) {
        const x = 48 - i * 22;
        artShape([x + 14, 0, x, -18, x - 20, 0, x, 18, x + 14, 0], artGrad(x + 14, 0, x - 20, 0, "#450a0a", "#111111"), lava, 1.5);
        artOrb(x - 2, 0, 9 + Math.sin(t * 5 + i) * 3, "rgba(255,210,80,0.95)", "rgba(255,90,0,0)");
    }
    // cổ, đầu, sừng
    artShape([60, -26, 90, -16, 112, -20, 118, 0, 112, 20, 90, 16, 60, 26, 50, 0, 60, -26], artGrad(60, -26, 60, 26, "#450a0a", "#dc2626", "#450a0a"), edge);
    for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(1, side);
        artShape([122, 18, 100, 62, 48, 70, 88, 42, 100, 18, 112, 10, 122, 18], artGrad(122, 18, 48, 70, "#3f2a14", "#fde68a", "#ffffff"), edge);
        artShape([106, 22, 88, 42, 62, 42, 90, 30, 96, 16, 100, 16, 106, 22], "#d6a756", edge, 1.5);
        ctx.restore();
    }
    artShape([186, 0, 178, -14, 150, -18, 138, -34, 108, -26, 100, 0, 108, 26, 138, 34, 150, 18, 178, 14, 186, 0], artGrad(100, 0, 186, 0, "#7f1d1d", "#ef4444", "#7f1d1d"), edge, 3);
    artShape([176, 0, 150, -7, 118, 0, 150, 7, 176, 0], "#450a0a", lava, 1.5);
    for (const side of [-1, 1]) {
        artOrb(140, side * 18, 14, "rgba(255,240,150,0.95)", "rgba(255,120,0,0)");
        artShape([150, side * 17, 141, side * 26, 130, side * 20, 140, side * 14, 150, side * 17], "#fff59d", edge, 1);
        ctx.fillStyle = edge;
        ctx.fillRect(140, side * 20 - 4, 3, 8);
        artOrb(176, side * 7, 3, "#000000", "#000000");
    }
    // lửa phả ra và tàn lửa
    ctx.globalCompositeOperation = "lighter";
    artOrb(194, 0, 22 + Math.sin(t * 11) * 6, "rgba(255,230,120,0.9)", "rgba(255,60,0,0)");
    for (let i = 0; i < 36; i++) {
        const k = (t * 0.5 + i / 36) % 1;
        artOrb(Math.sin(i * 12.9) * 150 - k * 50, Math.sin(i * 7.3) * 130, 5 * (1 - k) + 1, "rgba(255,200,80,0.9)", "rgba(255,60,0,0)");
    }
    ctx.globalCompositeOperation = "source-over";
}

function drawNewSage() {
    const t = elapsedTime;
    const bob = Math.sin(t * 2) * 4;
    const gold = "#fbbf24", ink = "#120a24";
    ctx.save();
    ctx.scale(1.7, 1.7);
    artOrb(0, -6, 66, "rgba(168,85,247,0.55)", "rgba(88,28,135,0)");
    artShape([-24, 34, 0, 42, 24, 34, 0, 28, -24, 34], "rgba(0,0,0,0.4)");
    ctx.translate(0, bob);
    // vầng hào quang kiếm xoay
    ctx.save();
    ctx.translate(0, -16);
    ctx.rotate(t * 0.5);
    for (let i = 0; i < 10; i++) {
        ctx.rotate(Math.PI / 5);
        artShape([0, -52, 5, -40, 1.5, -27, 0, -24, -1.5, -27, -5, -40, 0, -52], artGrad(0, -52, 0, -24, "#ffffff", "#67e8f9", "#7c3aed"), "rgba(255,255,255,0.6)", 0.6);
    }
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 33, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    // áo choàng bay
    const w = Math.sin(t * 3) * 4;
    artShape([-11, -10, -24, 6, -34 - w, 34, -20, 28, -12, 38, -4, 29, 0, 40, 6, 29, 14, 38, 22, 28, 34 + w, 34, 24, 6, 11, -10, 0, -14, -11, -10],
        artGrad(0, -14, 0, 40, "#6d28d9", "#3b0f75", "#14062e"), gold, 1.4);
    artShape([-7, -8, -10, 12, -9, 32, 0, 36, 9, 32, 10, 12, 7, -8, 0, -4, -7, -8], artGrad(0, -8, 0, 36, "#f5f3ff", "#c4b5fd", "#6d28d9"), gold, 1);
    for (const side of [-1, 1]) {
        artShape([side * 10, -9, side * 28, -6, side * 34, 14, side * 24, 18, side * 14, 12, side * 12, 0, side * 10, -9], artGrad(side * 10, -9, side * 34, 18, "#7c3aed", "#1e0a45"), gold, 1.2);
        artShape([side * 9, -12, side * 24, -20, side * 27, -4, side * 18, -7, side * 9, -4, side * 8, -8, side * 9, -12], artGrad(0, -20, 0, -4, "#fff3b0", "#b45309"), ink, 0.8);
        artOrb(side * 18, -11, 3.2, "#ffffff", "#22d3ee");
    }
    // mặt, râu, mũ miện
    artShape([-9, -22, -9, -10, 0, -8, 9, -10, 9, -22, 0, -28, -9, -22], "#f1d3b3", ink, 0.8);
    artShape([-9, -15, -14, 0, -6 + w / 2, 16, -3, 8, w, 24, 4, 8, 7 + w / 2, 15, 13, 0, 9, -15, 4, -11, 0, -13, -4, -11, -9, -15], artGrad(0, -14, 0, 24, "#ffffff", "#cbd5e1", "#94a3b8"), "#64748b", 0.6);
    for (const side of [-1, 1]) {
        artShape([side * 1.5, -20, side * 7, -26, side * 12, -20, side * 7, -22, side * 1.5, -20], "#f8fafc");
        artOrb(side * 4, -17.5, 3.4, "#ffffff", "rgba(34,211,238,0)");
    }
    artShape([-13, -23, -12, -34, -17, -46, -6, -36, 0, -52, 6, -36, 17, -46, 12, -34, 13, -23, 0, -28, -13, -23], artGrad(0, -52, 0, -23, "#fff7c2", "#f59e0b", "#92400e"), ink, 1);
    artOrb(0, -32, 4, "#ffffff", "#a855f7");
    // quyền trượng
    ctx.strokeStyle = artGrad(30, -30, 30, 34, "#fde68a", "#78350f");
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(31, 34);
    ctx.lineTo(31, -30);
    ctx.stroke();
    artShape([31, -54, 45, -40, 38, -28, 34, -34, 31, -32, 28, -34, 24, -28, 17, -40, 31, -54], gold, ink, 0.8);
    artOrb(31, -41, 12 + Math.sin(t * 6) * 2, "#ffffff", "rgba(168,85,247,0)");
    ctx.restore();
}

// Bảy boss còn lại (vẽ theo cỡ chuẩn bán kính 36 rồi phóng theo boss)
const fortressImg = new Image();
fortressImg.src = "phadaidigioi.png";

// Pháo Đài dùng ảnh: lơ lửng, lõi nhấp nháy, hạt sáng bị hút vào
function drawFortressImage(b) {
    const t = elapsedTime, W = 118, H = W * fortressImg.naturalHeight / fortressImg.naturalWidth;
    const cx = -W / 2 + W * 0.447, cy = -H / 2 + H * 0.503; // vị trí lõi trong ảnh
    ctx.save();
    ctx.scale(b.radius / 36, b.radius / 36);
    ctx.drawImage(fortressImg, -W / 2, -H / 2, W, H);
    ctx.globalCompositeOperation = "lighter";
    artOrb(cx, cy, 13 + Math.sin(t * 4) * 3, "rgba(232,121,249,0.8)", "rgba(126,34,206,0)");
    for (let i = 0; i < 14; i++) {
        const k = (t * 0.6 + i / 14) % 1, a = i * 2.4 + t;
        artOrb(cx + Math.cos(a) * 24 * (1 - k), cy + Math.sin(a) * 24 * (1 - k), 1 + 2 * k, "#f5d0fe", "rgba(168,85,247,0)");
    }
    ctx.globalCompositeOperation = "source-over";
    if (b.hasShield) {
        ctx.strokeStyle = "rgba(216,180,254,0.85)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, 58 + Math.sin(t * 4), 0, Math.PI * 2);
        ctx.stroke();
    }
    ctx.restore();
}

function drawNewBoss(b) {
    if (b.tier === 4 && fortressImg.complete && fortressImg.naturalWidth) return drawFortressImage(b);
    const t = elapsedTime, w = Math.sin(t * 4), ink = "#0b0713";
    const eyes = (x, y, color) => {
        for (const s of [-1, 1]) {
            artOrb(s * x, y, 9, color, "rgba(0,0,0,0)");
            artShape([s * (x - 5), y, s * x, y + 4, s * (x + 6), y - 4, s * x, y - 2, s * (x - 5), y], "#ffffff");
        }
    };
    const mirror = (fn) => {
        for (const s of [-1, 1]) {
            ctx.save();
            ctx.scale(s, 1);
            fn();
            ctx.restore();
        }
    };
    const horns = (c1, c2) => mirror(() => artShape([14, -26, 40, -30, 38, -62, 30, -40, 8, -34, 10, -30, 14, -26], artGrad(14, -26, 38, -62, c1, c2), ink, 2));
    ctx.save();
    ctx.scale(b.radius / 36, b.radius / 36);
    artShape([-34, 40, 0, 52, 34, 40, 0, 32, -34, 40], "rgba(0,0,0,0.4)");
    if (b.tier === 1) {
        // Bạo Chúa Đỏ: người khổng lồ đỏ vung chùy
        const step = Math.sin(t * 5) * 4, swing = Math.sin(t * 2.5) * 0.5;
        artOrb(0, 0, 64, "rgba(239,68,68,0.45)", "rgba(127,29,29,0)");
        for (const s of [-1, 1]) artShape([s * 6, 18, s * 22, 20, s * 20, 42 + s * step, s * 6, 44 + s * step, s * 6, 18], "#450a0a", ink, 2);
        artShape([-28, -12, -34, 8, -16, 28, 0, 30, 16, 28, 34, 8, 28, -12, 0, -22, -28, -12], artGrad(-30, -20, 30, 30, "#f87171", "#b91c1c", "#450a0a"), ink, 2.5);
        artShape([-18, 14, 0, 20, 18, 14, 16, 26, 0, 30, -16, 26, -18, 14], "#27272a", "#fbbf24", 1.5);
        artShape([-30, -6, -48, 4, -44, 24 + step, -34, 26 + step, -30, 10, -26, 4, -30, -6], artGrad(-48, 0, -26, 24, "#ef4444", "#7f1d1d"), ink, 2);
        ctx.save();
        ctx.translate(30, -2);
        ctx.rotate(swing - 0.3);
        artShape([-4, -4, 10, -6, 22, 4, 18, 14, 8, 8, 0, 8, -4, -4], artGrad(0, -6, 22, 14, "#ef4444", "#7f1d1d"), ink, 2);
        artShape([16, 8, 17, -12, 18, -30, 23, -30, 23, -12, 22, 8, 16, 8], "#78350f", ink, 1.5);
        artShape([8, -38, 20, -56, 34, -38, 30, -26, 12, -26, 8, -32, 8, -38], artGrad(8, -56, 34, -26, "#d4d4d8", "#3f3f46"), ink, 2);
        ctx.restore();
        artShape([-16, -30, -20, -10, 0, -4, 20, -10, 16, -30, 0, -40, -16, -30], artGrad(0, -40, 0, -4, "#fca5a5", "#b91c1c"), ink, 2);
        horns("#3f1d0b", "#fde68a");
        eyes(8, -23, "rgba(253,224,71,0.95)");
        artShape([-10, -13, 0, -9, 10, -13, 7, -8, 0, -7, -7, -8, -10, -13], "#1c0303");
        for (const s of [-1, 1]) artShape([s * 7, -12, s * 9, -17, s * 4, -10, s * 6, -10, s * 7, -12], "#fff7ed");
    } else if (b.tier === 2) {
        // Pháp Sư Hắc Ám
        artOrb(0, -6, 68, "rgba(147,51,234,0.6)", "rgba(59,7,100,0)");
        artShape([-18, -18, -30, 14, -40 - w * 4, 44, -20, 36, -10, 46, 0, 34, 10, 46, 20, 36, 40 + w * 4, 44, 30, 14, 18, -18, 0, -26, -18, -18], artGrad(0, -26, 0, 46, "#7e22ce", "#3b0764", "#0b0713"), "#e879f9", 1.5);
        artShape([-20, -10, -28, -44, 0, -60, 28, -44, 20, -10, 0, 2, -20, -10], artGrad(0, -60, 0, 0, "#9333ea", "#2e1065"), "#e879f9", 1.5);
        artShape([-13, -14, -16, -36, 0, -38, 16, -36, 13, -14, 0, -6, -13, -14], "#05010c");
        eyes(6, -23, "rgba(232,121,249,0.95)");
        for (let i = 0; i < 3; i++) {
            const a = t * 1.6 + i * 2.09;
            artOrb(Math.cos(a) * 52, Math.sin(a) * 26, 11, "#ffffff", "rgba(192,38,211,0)");
        }
        artShape([-16, 8 + w * 2, -8, 3 + w * 2, 0, 8 + w * 2, 8, 3 + w * 2, 16, 8 + w * 2, 8, 22, 0, 18, -8, 22, -16, 8 + w * 2], "#fef3c7", "#7c2d12", 1.5);
    } else if (b.tier === 3) {
        // Chúa Tể Phân Thân: hiệp sĩ pha lê
        artOrb(0, 0, 66, "rgba(56,189,248,0.55)", "rgba(7,89,133,0)");
        for (let i = 0; i < 6; i++) {
            const a = t + i * 1.047, x = Math.cos(a) * 54, y = Math.sin(a) * 36;
            artShape([x, y - 12, x + 6, y - 3, x + 6, y, x + 4, y + 6, x, y + 12, x - 6, y + 3, x, y - 12], artGrad(x - 6, y - 12, x + 6, y + 12, "#ffffff", "#0284c7"), "#e0f2fe", 1);
        }
        mirror(() => artShape([16, -14, 40, -30, 46, -4, 34, 6, 30, 30, 22, 14, 16, 8], artGrad(16, -30, 46, 30, "#e0f2fe", "#0369a1"), ink, 2));
        artShape([0, -20, 22, -6, 16, 24, 8, 34, 0, 46, -8, 34, -16, 24, -22, -6, 0, -20], artGrad(-20, -20, 20, 46, "#f0f9ff", "#38bdf8", "#0c4a6e"), ink, 2);
        artShape([0, -56, 18, -40, 15, -18, 8, -10, 0, -6, -8, -10, -15, -18, -18, -40, 0, -56], artGrad(0, -56, 0, -6, "#ffffff", "#0284c7"), ink, 2);
        artShape([-12, -28, 0, -24, 12, -28, 8, -20, 0, -18, -8, -20, -12, -28], "#082f49");
        eyes(6, -24, "rgba(125,211,252,0.95)");
        artOrb(0, 8, 9 + w * 2, "#ffffff", "rgba(34,211,238,0)");
    } else if (b.tier === 4) {
        // Pháo Đài Dị Giới
        artOrb(0, 0, 66, "rgba(34,211,238,0.35)", "rgba(30,10,60,0)");
        for (let i = 0; i < 4; i++) {
            const a = -t * 0.5 + i * Math.PI / 2 + 0.4, x = Math.cos(a) * 56, y = Math.sin(a) * 56;
            ctx.strokeStyle = "rgba(94,234,212," + (0.35 + 0.25 * Math.sin(t * 8 + i)) + ")";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(x * 0.5 - y * 0.3, y * 0.5 + x * 0.3, x, y);
            ctx.stroke();
            artShape([x - 8, y - 6, x + 4, y - 11, x + 9, y - 2, x + 6, y + 9, x - 5, y + 8, x - 11, y + 2, x - 8, y - 6], artGrad(x - 8, y - 9, x + 8, y + 9, "#52606d", "#111827"), ink, 1.5);
            artOrb(x, y, 5, "#ccfbf1", "rgba(45,212,191,0)");
        }
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.rotate(i * Math.PI / 2);
            artShape([18, -26, 34, -34, 44, -44, 34, -34, 26, -18, 20, -18, 18, -26], artGrad(18, -18, 44, -44, "#374151", "#9ca3af"), ink, 1.5);
            artShape([-22, -26, 0, -32, 22, -26, 17, -18, 0, -20, -17, -18, -22, -26], artGrad(0, -32, 0, -18, "#64748b", "#1f2937"), ink, 1.5);
            for (const x of [-12, 0, 12]) artShape([x - 4, -29, x, -36, x + 4, -29, x, -28, x - 4, -29], "#334155", ink, 1);
            ctx.restore();
        }
        artShape([-24, -24, 0, -28, 24, -24, 28, 0, 24, 24, 0, 28, -24, 24, -28, 0, -24, -24], artGrad(-24, -24, 24, 24, "#4b5563", "#1f2937", "#0b0f19"), "#5eead4", 1.5);
        ctx.save();
        ctx.rotate(t * 0.8);
        artShape([0, -20, 14, -14, 20, 0, 14, 14, 0, 20, -14, 14, -20, 0, -14, -14, 0, -20], "#031b1a", "#2dd4bf", 1.5);
        for (let i = 0; i < 3; i++) {
            ctx.rotate(Math.PI * 2 / 3);
            artShape([0, -3, 14, -12, 17, 4, 10, -3, 0, 3, -2, 0, 0, -3], "rgba(94,234,212,0.7)");
        }
        ctx.restore();
        artOrb(0, 0, 11 + w * 2, "#ffffff", "rgba(20,184,166,0.1)");
        if (b.hasShield) {
            ctx.strokeStyle = "rgba(103,232,249,0.85)";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(0, 0, 46 + w, 0, Math.PI * 2);
            ctx.stroke();
        }
    } else if (b.tier === 5) {
        // Ninja Ảnh Sát: khăn bay, song kiếm
        artOrb(0, 0, 66, "rgba(168,85,247,0.55)", "rgba(46,16,101,0)");
        mirror(() => {
            artShape([8, 12, 44, -44, 58, -60, 52, -38, 18, 18, 12, 18, 8, 12], artGrad(10, 14, 58, -60, "#64748b", "#ffffff"), ink, 1.5);
            artShape([4, 16, 14, 8, 22, 20, 12, 26, 4, 34, 0, 24, 4, 16], "#7c3aed", ink, 1);
        });
        artShape([-6, -6, -40, -6 + w * 10, -68, 10 - w * 8, -46, 4, -36, 16 + w * 6, -16, 6, -6, 6], artGrad(-68, 0, 0, 0, "#f87171", "#991b1b"), ink, 1);
        artShape([-18, -8, -26, 18, -16, 40, -6, 26, 0, 36, 6, 26, 16, 40, 26, 18, 18, -8, 0, -14, -18, -8], artGrad(0, -14, 0, 40, "#3b0764", "#05010c"), "#a855f7", 1.5);
        artShape([0, -46, 24, -40, 20, -14, 10, -4, 0, -2, -10, -4, -20, -14, -24, -40, 0, -46], artGrad(0, -46, 0, -2, "#312e81", "#05010c"), "#a855f7", 1.5);
        artShape([-20, -32, 0, -36, 20, -32, 19, -25, 0, -29, -19, -25, -20, -32], "#dc2626", ink, 1);
        eyes(8, -19, "rgba(248,113,113,0.95)");
    } else if (b.tier === 7) {
        // King: hiệp sĩ vương giả, khiên và đại kiếm
        const wave = Math.sin(t * 2.5) * 6, lift = Math.sin(t * 2) * 0.25;
        ctx.translate(0, -18); // nâng thân lên để đôi chân dài ra
        artOrb(0, -4, 66, "rgba(250,204,21,0.45)", "rgba(120,53,15,0)");
        artShape([-18, -16, -38, 8, -40 + wave, 44, -10, 36, 8 + wave, 46, 36, 34, 20, -16, 0, -20, -18, -16], artGrad(0, -18, 0, 46, "#ef4444", "#7f1d1d", "#2a0505"), "#fbbf24", 1.5);
        for (const s of [-1, 1]) {
            artShape([s * 3, 20, s * 15, 20, s * 16, 56, s * 6, 57, s * 3, 20], artGrad(0, 20, 0, 57, "#fde68a", "#b45309", "#78350f"), ink, 2);
            artShape([s * 4, 36, s * 10, 31, s * 17, 36, s * 10, 42, s * 4, 36], "#fbbf24", ink, 1.5);
            artShape([s * 5, 54, s * 17, 53, s * 24, 62, s * 14, 65, s * 4, 63, s * 4, 58, s * 5, 54], artGrad(0, 53, 0, 65, "#a8a29e", "#292524"), ink, 2);
        }
        artShape([-18, -12, -20, 6, -10, 24, 0, 26, 10, 24, 20, 6, 18, -12, 0, -18, -18, -12], artGrad(-20, -18, 20, 26, "#fffbe0", "#f59e0b", "#78350f"), ink, 2);
        artShape([0, -8, 7, 2, 0, 14, -7, 2, 0, -8], "#2563eb", "#fde68a", 1.5);
        ctx.save();
        ctx.translate(26, 2);
        ctx.rotate(0.25 + lift);
        artShape([-3, -4, -5, -40, 0, -60, 5, -40, 3, -4, 0, -2, -3, -4], artGrad(-5, 0, 5, 0, "#64748b", "#ffffff", "#94a3b8"), ink, 1.5);
        artShape([-13, -4, 0, -8, 13, -4, 0, 2, -13, -4], "#fbbf24", ink, 1.5);
        artOrb(0, 6, 6, "#fde68a", "#b45309");
        ctx.restore();
        artShape([-40, -10, -28, -16, -16, -10, -16, 14, -28, 28, -40, 14, -40, -10], artGrad(-40, -16, -16, 28, "#fde68a", "#b91c1c", "#450a0a"), "#fbbf24", 2.5);
        artShape([-28, -6, -24, 4, -28, 14, -32, 4, -28, -6], "#fef3c7", ink, 1);
        mirror(() => artShape([10, -18, 30, -26, 32, -4, 22, -8, 12, -4, 10, -12, 10, -18], artGrad(10, -26, 32, -4, "#fde68a", "#92400e"), ink, 2));
        artShape([-13, -36, -15, -16, 0, -10, 15, -16, 13, -36, 0, -44, -13, -36], artGrad(0, -44, 0, -10, "#fef3c7", "#b45309"), ink, 2);
        artShape([-10, -28, 0, -25, 10, -28, 8, -22, 0, -20, -8, -22, -10, -28], ink);
        eyes(5, -26, "rgba(254,240,138,0.95)");
        artShape([-15, -37, -19, -56, -8, -47, 0, -62, 8, -47, 19, -56, 15, -37, 0, -42, -15, -37], artGrad(0, -62, 0, -37, "#fffbe0", "#f59e0b"), "#7c2d12", 1.5);
        artOrb(0, -46, 4, "#ffffff", "#dc2626");
    } else {
        // Vũ Khí Cổ Đại: cỗ pháo cổ bằng đồng, hướng +x
        const charge = (b.ancientBeamCharge || 0) > 0;
        ctx.rotate(b.facingAngle || 0);
        artOrb(0, 0, 70, charge ? "rgba(255,120,60,0.5)" : "rgba(45,212,191,0.4)", "rgba(8,47,73,0)");
        // vòng cổ ngữ xoay
        for (let i = 0; i < 12; i++) {
            const a = t * (charge ? 3 : 0.8) + i * Math.PI / 6;
            ctx.save();
            ctx.rotate(a);
            artShape([44, -5, 52, -4, 54, 0, 52, 4, 44, 5, 47, 0, 44, -5], artGrad(44, -5, 54, 5, "#fde68a", "#92400e"), ink, 1);
            artOrb(49, 0, 4, i % 3 ? "#5eead4" : "#ffffff", "rgba(45,212,191,0)");
            ctx.restore();
        }
        // hai nòng pháo nổi, giật lùi khi bắn
        for (const side of [-1, 1]) {
            const recoil = Math.min(12, ((side < 0 ? b.recoilLeft : b.recoilRight) || 0) * 40);
            ctx.save();
            ctx.translate(-recoil, side * (33 + Math.sin(t * 3 + side) * 3));
            artShape([-24, -9, 0, -13, 14, -9, 18, 0, 14, 9, 0, 13, -24, 9, -30, 0, -24, -9], artGrad(0, -13, 0, 13, "#fcd34d", "#b45309", "#451a03"), ink, 2);
            artShape([14, -6, 28, -5, 40, -6, 40, 0, 40, 6, 28, 5, 14, 6, 14, 0, 14, -6], artGrad(0, -6, 0, 6, "#94a3b8", "#1e293b"), ink, 1.5);
            artOrb(41, 0, 6 + w * 2, "#ccfbf1", "rgba(45,212,191,0)");
            artOrb(-32, 0, 9 + Math.sin(t * 20 + side) * 3, "#fff7d6", "rgba(249,115,22,0)");
            ctx.restore();
        }
        // thân giáp và con mắt lõi
        artShape([34, 0, 24, -22, 0, -26, -24, -20, -28, 0, -24, 20, 0, 26, 24, 22, 34, 0], artGrad(-20, -26, 20, 26, "#fde68a", "#a16207", "#3b1d06"), ink, 2.5);
        artShape([22, 0, 12, -15, -6, -17, -18, -10, -19, 0, -18, 10, -6, 17, 12, 15, 22, 0], artGrad(0, -17, 0, 17, "#134e4a", "#042f2e"), "#5eead4", 1.5);
        const look = Math.sin(t * 1.7) * 3;
        artOrb(0, 0, 14 + w * 1.5, charge ? "#fff7d6" : "#ccfbf1", charge ? "rgba(239,68,68,0.15)" : "rgba(20,184,166,0.15)");
        artShape([4 + look, -8, 8 + look, 0, 4 + look, 8, look, 0, 4 + look, -8], ink);
        if (charge) {
            for (let i = 0; i < 10; i++) {
                const k = (t * 2 + i / 10) % 1, a = i * 2.4;
                artOrb(52 + Math.cos(a) * 34 * (1 - k), Math.sin(a) * 34 * (1 - k), 3 + k * 3, "#ffffff", "rgba(251,146,60,0)");
            }
            artOrb(52, 0, 18 + Math.sin(t * 30) * 4, "#ffffff", "rgba(249,115,22,0)");
        }
    }
    ctx.restore();
}

// Vẽ boss vào ô xem trước trong Sổ tay quái vật
function drawCodexBoss(c, w, h, tier) {
    const radius = tier === 9 ? 36 : 36;
    const fake = { tier, radius, hp: 1, maxHp: 1, facingAngle: 0 };
    const main = ctx;
    ctx = c;
    ctx.save();
    ctx.translate(w / 2, h / 2 + (tier === 9 || tier === 7 ? h * 0.06 : 0));
    const extent = tier === 6 ? 430 : tier === 9 ? 135 : 150;
    ctx.scale(Math.min(w, h) / extent, Math.min(w, h) / extent);
    if (tier === 6) drawNewDragon(false);
    else if (tier === 9) drawNewSage();
    else drawNewBoss(fake);
    ctx.restore();
    ctx = main;
}

const bossFx = new Map();
const bossDeaths = [];
function bossAnim(b) {
    let a = bossFx.get(b);
    if (!a) bossFx.set(b, (a = { born: elapsedTime, hp: b.hp, flash: -1, x: b.x, y: b.y, r: b.radius }));
    if (b.hp < a.hp) a.flash = elapsedTime;
    a.hp = b.hp;
    a.x = b.x;
    a.y = b.y;
    const grow = Math.min(1, (elapsedTime - a.born) / 0.7);
    const hit = Math.max(0, 1 - (elapsedTime - a.flash) / 0.15);
    const breathe = Math.sin(elapsedTime * 3) * 0.035;
    ctx.translate(Math.sin(elapsedTime * 80) * hit * 3, Math.sin(elapsedTime * 2.2) * 4);
    ctx.scale((0.3 + 0.7 * grow) * (1 + breathe + hit * 0.06), (0.3 + 0.7 * grow) * (1 - breathe - hit * 0.04));
    if (hit > 0) artOrb(0, 0, b.radius * 1.3, "rgba(255,255,255," + (hit > 0.5 ? 0.7 : 0.35) + ")", "rgba(255,255,255,0)");
}
function drawBossDeaths() {
    for (const [b, a] of bossFx) {
        if (bosses.includes(b)) continue;
        if (b.hp <= 0) bossDeaths.push({ x: a.x, y: a.y, r: Math.max(36, a.r), t: elapsedTime });
        bossFx.delete(b);
    }
    for (let i = bossDeaths.length - 1; i >= 0; i--) {
        const d = bossDeaths[i], k = (elapsedTime - d.t) / 1.2;
        if (k >= 1 || k < 0) {
            bossDeaths.splice(i, 1);
            continue;
        }
        artOrb(d.x, d.y, d.r * (1 + k * 2), "rgba(255,240,180," + (1 - k) + ")", "rgba(249,115,22,0)");
        for (let j = 0; j < 40; j++) {
            const ang = j * 2.4, dist = k * d.r * (2 + (j % 5) * 0.5);
            artOrb(d.x + Math.cos(ang) * dist, d.y + Math.sin(ang) * dist + k * k * 40, 9 * (1 - k) + 1, "#ffffff", "rgba(251,146,60,0)");
        }
    }
}

/* ===== UPDATE 8: ĐÁ VÔ CỰC (chỉ chơi offline) ===== */
const STONES = {
    power: { name: "Sức mạnh", img: "viendasucmanh", desc: "x10 sát thương. Z: Cú đấm hủy diệt." },
    soul: { name: "Linh hồn", img: "viendalinhhon", desc: "Diệt quái hồi 1 máu, đồng minh x2, 50% thu linh hồn. X: Binh đoàn." },
    reality: { name: "Thực tại", img: "viendathuctai", desc: "Mỗi 5s xóa chiêu quái. C: Mưa sao băng." },
    time: { name: "Thời gian", img: "viendathoigian", desc: "Quái chậm 50%, ngưng đọng +3s. B: Tua ngược 10s." },
    mind: { name: "Trí tuệ", img: "viendatritue", desc: "Robot x10, giảm 3s hồi chiêu. V: Tia hủy diệt." }
};
const STONE_SKILL = { power: ["KeyZ", 20], soul: ["KeyX", 30], reality: ["KeyC", 45], time: ["KeyB", 60], mind: ["KeyV", 35] };
const stone = { owned: [], on: new Set(), cd: {}, punch: null, rain: 0, rainTick: 0, meteors: [], beam: 0, beamTick: 0, wipe: 0, snaps: [], snapTick: 0, rewind: 0 };
const hasStone = (k) => !isOnline && stone.on.has(k);
const powerMul = () => (hasStone("power") ? 10 : 1);
const meteorSheet = new Image();
meteorSheet.src = "muasaobang.png";

function stoneReset() {
    Object.assign(stone, { owned: [], cd: {}, punch: null, rain: 0, meteors: [], beam: 0, wipe: 0, snaps: [], snapTick: 0, rewind: 0 });
    stone.on.clear();
    stonePanel();
}

function giveStone(key) {
    const left = Object.keys(STONES).filter((k) => !stone.owned.includes(k));
    const k = key || left[Math.floor(Math.random() * left.length)];
    if (!STONES[k] || stone.owned.includes(k)) return;
    stone.owned.push(k);
    showToast(`💎 Nhận được Viên đá ${STONES[k].name}!`, "#facc15");
    stonePanel();
}

// Bảng đá: bấm để trang bị / tháo
function stonePanel() {
    let el = document.getElementById("stonePanel");
    if (!el) {
        el = document.createElement("div");
        el.id = "stonePanel";
        document.getElementById("game").appendChild(el);
        el.addEventListener("click", (e) => {
            const k = e.target.closest("[data-stone]")?.dataset.stone;
            if (!k) return;
            if (stone.on.has(k)) stone.on.delete(k);
            else if (stone.on.size < 6) stone.on.add(k);
            stonePanel();
        });
    }
    el.style.display = stone.owned.length && !isOnline ? "block" : "none";
    const row = (title, on) => `<div class="stone-title">${title}</div><div class="stone-row">${stone.owned.filter((k) => stone.on.has(k) === on).map((k) =>
        `<button data-stone="${k}" title="${STONES[k].name}: ${STONES[k].desc}"><i style="background-image:url(${STONES[k].img}.png)"></i><span>${on ? STONE_SKILL[k][0].slice(3) : STONES[k].name}</span><b></b></button>`).join("")}</div>`;
    el.innerHTML = row("ĐANG TRANG BỊ", true) + row("CHƯA TRANG BỊ", false);
}

function useStone(code) {
    const k = Object.keys(STONE_SKILL).find((x) => STONE_SKILL[x][0] === code);
    if (!k || !hasStone(k) || !stoneReady() || stone.cd[k] > 0) return false;
    if (k === "time" && !stoneRewind()) return true;
    if (k === "power") stone.punch = { t: 0, x: player.x + Math.cos(player.angle) * 180, y: player.y + Math.sin(player.angle) * 180 };
    if (k === "soul") {
        const types = ["runner", "tank", "shooter", "ghost", "bomber", "healer"];
        for (let i = 0; i < 20; i++) {
            const a = i * Math.PI / 10;
            spawnSoul({ type: types[Math.floor(Math.random() * types.length)], x: player.x + Math.cos(a) * 110, y: player.y + Math.sin(a) * 110, maxHp: 60, damage: 20, speed: 160, radius: 16 });
        }
    }
    if (k === "reality") stone.rain = 10;
    if (k === "mind") stone.beam = 10;
    stone.cd[k] = Math.max(1, STONE_SKILL[k][1] - (hasStone("mind") ? 3 : 0));
    return true;
}
const stoneReady = () => player.alive && !gamePaused;
window.addEventListener("keydown", (e) => {
    if (e.repeat || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    useStone(e.code);
});

function spawnSoul(d) {
    if (soulAllies.length >= 40) soulAllies.shift();
    const hp = Math.max(5, Math.round((d.maxHp || 10) * 0.5));
    soulAllies.push({ name: d.type || "Linh hồn", type: d.type || "normal", tier: d.tier || 0, x: d.x, y: d.y, hp, maxHp: hp,
        damage: Math.max(5, Math.round((d.damage || 10) * 0.5)), speed: Math.max(150, d.speed || 150), radius: Math.min(26, d.radius || 16),
        isBoss: false, attackTimer: 0, skillTimer: 1, spinAngle: 0, buffApplied: false });
}

function stoneOnKill(enemy) {
    if (!hasStone("soul")) return;
    player.hp = Math.min(player.maxHp, player.hp + 1);
    if (Math.random() < 0.5) spawnSoul(enemy);
}

// Lưu trạng thái mỗi 0,5s để tua ngược
function stoneSnap() {
    const keep = (arr) => arr.map((o) => ({ o, x: o.x, y: o.y, hp: o.hp }));
    stone.snaps.push({ x: player.x, y: player.y, hp: player.hp, energy: player.energy, foes: keep(enemies.concat(bosses)),
        allies: [soulAllies, clones, goldenRobots, bloodRobots].map((arr) => ({ arr, list: keep(arr) })) });
    if (stone.snaps.length > 20) stone.snaps.shift();
}

function stoneRewind() {
    const s = stone.snaps[0];
    if (!s) return false;
    player.x = s.x;
    player.y = s.y;
    player.hp = Math.max(player.hp, s.hp, 1);
    player.energy = s.energy;
    for (const f of s.foes) if (!f.o.dead && f.o.hp > 0) Object.assign(f.o, { x: f.x, y: f.y, hp: f.hp });
    for (const { arr, list } of s.allies) {
        arr.length = 0;
        for (const a of list) arr.push(Object.assign(a.o, { x: a.x, y: a.y, hp: a.hp, dead: false }));
    }
    enemyBullets.length = 0;
    stone.snaps.length = 0;
    stone.rewind = 1.6;
    return true;
}

// Chết khi đang đeo đá Thời gian: tự tua ngược, đá vỡ, 500 sát thương toàn bản đồ
function stoneRevive() {
    if (!hasStone("time")) return false;
    player.hp = player.maxHp;
    stoneRewind();
    player.invuln = 2;
    stone.on.delete("time");
    stone.owned = stone.owned.filter((k) => k !== "time");
    damageEnemiesInRadius(player.x, player.y, 1e6, 500);
    bosses.slice().forEach((b) => applyDamageToBoss(b, 500));
    stone.rewind = 2.5;
    showToast("⏳ Viên đá Thời gian đã vỡ và cứu bạn!", "#4ade80");
    stonePanel();
    return true;
}

function stoneHit(x, y, r, normal, boss) {
    for (const e of enemies.slice()) if (!e.dead && Math.hypot(e.x - x, e.y - y) <= r + e.radius) applyDamageToEnemy(e, normal);
    for (const b of bosses.slice()) if (Math.hypot(b.x - x, b.y - y) <= r + b.radius) applyDamageToBoss(b, boss);
}

function stoneUpdate(dt) {
    stone.rewind = Math.max(0, stone.rewind - dt);
    for (const k in stone.cd) stone.cd[k] = Math.max(0, stone.cd[k] - dt);
    if (hasStone("time") && (stone.snapTick += dt) >= 0.5) {
        stone.snapTick = 0;
        stoneSnap();
    }
    const p = stone.punch;
    if (p) {
        const before = p.t;
        p.t += dt;
        if (before < 0.25 && p.t >= 0.25) stoneHit(p.x, p.y, 170, 1000 * powerMul(), 1000 * powerMul());
        if (p.t > 0.6) stone.punch = null;
    }
    if (hasStone("soul")) {
        for (const a of soulAllies.concat(clones)) {
            if (!a.soulBuff) {
                a.soulBuff = true;
                a.hp *= 2;
                a.maxHp *= 2;
                a.damage *= 2;
                a.speed *= 2;
            }
            if (a.attackTimer > 0) a.attackTimer -= dt;
            if (a.shootTimer > 0) a.shootTimer -= dt;
        }
    }
    if (hasStone("reality") && (stone.wipe += dt) >= 5) {
        stone.wipe = 0;
        for (const arr of [enemyBullets, enemyMeteors, fortressLasers, lightningWalls, lightningFX]) arr.length = 0;
    }
    if (stone.rain > 0) {
        stone.rain -= dt;
        if ((stone.rainTick += dt) >= 1) {
            stone.rainTick = 0;
            const foes = enemies.concat(bosses);
            for (let i = 0; i < 3; i++) {
                const f = foes[Math.floor(Math.random() * foes.length)];
                stone.meteors.push({ t: 0, x: f ? f.x : player.x + (Math.random() - 0.5) * 700, y: f ? f.y : player.y + (Math.random() - 0.5) * 450 });
            }
        }
    }
    for (let i = stone.meteors.length - 1; i >= 0; i--) {
        const m = stone.meteors[i], before = m.t;
        m.t += dt;
        if (before < 0.45 && m.t >= 0.45) stoneHit(m.x, m.y, 100, 1e7, 250);
        if (m.t > 1.2) stone.meteors.splice(i, 1);
    }
    if (stone.beam > 0) {
        stone.beam -= dt;
        if ((stone.beamTick += dt) >= 0.05) {
            stone.beamTick = 0;
            const dx = Math.cos(player.angle), dy = Math.sin(player.angle);
            const inBeam = (o) => {
                const rx = o.x - player.x, ry = o.y - player.y;
                return rx * dx + ry * dy > 0 && Math.abs(rx * dy - ry * dx) <= 55 + (o.radius || 14);
            };
            enemies.filter((e) => !e.dead && inBeam(e)).forEach((e) => applyDamageToEnemy(e, 25));
            bosses.filter(inBeam).forEach((b) => applyDamageToBoss(b, 25));
        }
    }
}

function stoneDraw() {
    if (stone.beam > 0) {
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.rotate(player.angle);
        ctx.globalCompositeOperation = "lighter";
        for (const [h, c] of [[110, "rgba(250,204,21,0.35)"], [70, "rgba(253,224,71,0.7)"], [30, "#ffffff"]]) {
            const hh = h + Math.sin(elapsedTime * 40) * 6;
            ctx.fillStyle = c;
            ctx.fillRect(20, -hh / 2, 1600, hh);
        }
        artOrb(24, 0, 80, "#ffffff", "rgba(250,204,21,0)");
        ctx.restore();
    }
    const p = stone.punch;
    if (p) {
        const k = Math.min(1, p.t / 0.25);
        ctx.save();
        ctx.translate(p.x, p.y - (1 - k) * 260);
        ctx.scale(2.6, 2.6);
        artShape([-30, -20, 0, -34, 30, -20, 34, 6, 24, 26, 0, 32, -24, 26, -34, 6, -30, -20], artGrad(0, -30, 0, 30, "#e9d5ff", "#9333ea", "#3b0764"), "#1e0533", 3);
        for (let i = -2; i < 2; i++) artShape([i * 15, 8, i * 15 + 7, 0, i * 15 + 14, 8, i * 15 + 13, 28, i * 15 + 7, 32, i * 15 + 1, 28, i * 15, 8], "#a855f7", "#1e0533", 2);
        ctx.restore();
        if (p.t > 0.25) artOrb(p.x, p.y, 120 + (p.t - 0.25) * 500, "rgba(216,180,254," + Math.max(0, 1 - (p.t - 0.25) * 3) + ")", "rgba(126,34,206,0)");
    }
    if (meteorSheet.naturalWidth) {
        for (const m of stone.meteors) {
            const f = Math.min(63, Math.floor(m.t / 1.2 * 64));
            ctx.drawImage(meteorSheet, (f % 8) * 232, Math.floor(f / 8) * 172, 232, 172, m.x - 150, m.y - 165, 300, 222);
        }
    }
    if (stone.rewind > 0) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = "rgba(74, 222, 128, " + 0.22 * Math.min(1, stone.rewind) + ")";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.strokeStyle = "rgba(220, 252, 231, " + Math.min(1, stone.rewind) + ")";
        ctx.lineWidth = 6;
        for (let i = 1; i <= 3; i++) {
            ctx.beginPath();
            ctx.arc(0, 0, i * 55, -stone.rewind * 9 * i, -stone.rewind * 9 * i + 4.6);
            ctx.stroke();
        }
        for (const [a, len] of [[-stone.rewind * 12, 130], [-stone.rewind * 2, 85]]) {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
            ctx.stroke();
        }
        ctx.restore();
    }
}

// Hồi chiêu hiện trên nút đá
setInterval(() => {
    document.querySelectorAll("#stonePanel [data-stone]").forEach((btn) => {
        const left = stone.cd[btn.dataset.stone];
        btn.querySelector("b").textContent = left > 0 ? Math.ceil(left) : "";
    });
}, 200);

// Cánh thiên thần vẽ sau lưng khi bất tử (không có hình người)
function drawAngelWings() {
    const flap = Math.sin(elapsedTime * 6) * 0.18;
    ctx.save();
    ctx.translate(player.x, player.y - 6);
    artOrb(0, 0, 58, "rgba(254,240,138,0.55)", "rgba(250,204,21,0)");
    for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        ctx.rotate(-flap);
        // ba lớp lông vũ: dài phía sau, ngắn phía trước
        for (const [count, len, color] of [[7, 46, "#fbbf24"], [6, 34, "#fde68a"], [5, 22, "#ffffff"]]) {
            for (let i = 0; i < count; i++) {
                ctx.save();
                ctx.translate(8 + i * 3, -4 - i * 1.5);
                ctx.rotate(-0.55 + (i / count) * -0.2 + (count - i) * 0.2);
                const l = len * (0.65 + 0.35 * (i / count));
                artShape([0, -4, l * 0.6, -7, l, 0, l * 0.55, 6, 0, 4, -3, 0, 0, -4], artGrad(0, 0, l, 0, "#ffffff", color), "#b45309", 0.8);
                ctx.restore();
            }
        }
        artShape([4, -2, 14, -22, 30, -20, 18, -14, 10, 0, 6, 2, 4, -2], "#ffffff", "#f59e0b", 1);
        ctx.restore();
    }
    ctx.restore();
}

const timerPeak = {};
function drawEffectTimers() {
    const a = activeEffects, c = characterCombatState;
    const list = [["Ngưng đọng", a.timestop, "#67e8f9"], ["Bất tử", a.god, "#fde047"], ["Lao đi", voidState.frenzy, "#f472b6"], ["Đẩy lùi", voidState.repel, "#c084fc"],
        ["Tăng lực", a.juice, "#4ade80"], ["Gatling", a.gatling, "#fb923c"], ["Cuồng bạo", a.berserkTimer, "#ef4444"], ["Kim thân", a.buddhaTimer, "#facc15"],
        ["Khiên", a.shield, "#38bdf8"], ["Click to win", a.clickToWin, "#e2e8f0"], ["Robot", a.robotOverdrive, "#94a3b8"], ["Thanh tẩy", a.purifyActiveTimer, "#a5f3fc"],
        ["Giáp bùa", ln.armorT, "#a78bfa"], ["Jackpot", c.hakariJackpotTimer, "#22c55e"], ["Phong ấn", a.curseSealTimer, "#7c3aed"]];
    let y = isTouchDevice ? 205 : 305;
    for (const [name, v, color] of list) {
        if (!(v > 0) || v > 9999) { timerPeak[name] = 0; continue; }
        timerPeak[name] = Math.max(timerPeak[name] || 0, v);
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(130, y, 160, 16);
        ctx.fillStyle = color;
        ctx.fillRect(130, y + 13, 160 * v / timerPeak[name], 3);
        ctx.font = "bold 11px Arial";
        ctx.textAlign = "left";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(`${name} ${v.toFixed(1)}s`, 136, y + 11);
        y += 20;
    }
}
