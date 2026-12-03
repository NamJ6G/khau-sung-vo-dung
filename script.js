const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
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
    dodge: 0
};

const TRAINING_OPTIONS = [
    {
        id: "hp",
        name: "Tăng Máu",
        icon: "❤️",
        getDesc: () => `Tăng +1 HP tối đa và hồi 1 HP ngay lập tức. (Hiện tại: +${trainingStats.hpCount} HP)`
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
        masterCompressor = audioCtx.createDynamicsCompressor();
        masterCompressor.threshold.setValueAtTime(-22, audioCtx.currentTime);
        masterCompressor.knee.setValueAtTime(18, audioCtx.currentTime);
        masterCompressor.ratio.setValueAtTime(8, audioCtx.currentTime);
        masterCompressor.attack.setValueAtTime(0.005, audioCtx.currentTime);
        masterCompressor.release.setValueAtTime(0.15, audioCtx.currentTime);
        masterCompressor.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    if (!bgmStarted) startBGM();
}

window.addEventListener("pointerdown", ensureAudio, { passive: true });
window.addEventListener("keydown", ensureAudio, { passive: true });

function playTone(freq, duration = 0.08, type = "sine", volume = 0.08, slide = 0, soundKey = null, minGap = 0.05) {
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    if (soundKey) {
        const now = performance.now() / 1000;
        if (soundLastPlayed[soundKey] && now - soundLastPlayed[soundKey] < minGap) return;
        soundLastPlayed[soundKey] = now;
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (slide !== 0) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), audioCtx.currentTime + duration);
    }

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, audioCtx.currentTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(masterCompressor || audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

function startBGM() {
    bgmStarted = true;
    const normalLead = [220, 261.63, 293.66, 329.63, 293.66, 261.63, 246.94, 196];
    const normalBass = [110, 110, 146.83, 146.83, 130.81, 130.81, 98, 98];
    const bossLead = [293.66, 293.66, 587.33, 440, 415.3, 392, 349.23, 293.66, 349.23, 392];
    const bossBass = [146.83, 146.83, 146.83, 146.83, 130.81, 130.81, 116.54, 116.54, 130.81, 146.83];

    bgmTimer = setInterval(() => {
        if (!audioCtx || gamePaused) return;
        const isBossFight = (bosses && bosses.length > 0) || Boolean(sansBoss);
        if (isBossFight) {
            const lead = bossLead[bgmStep % bossLead.length];
            const bass = bossBass[bgmStep % bossBass.length];
            playTone(lead, 0.14, "triangle", 0.048, 0, "bgmBossLead", 0.08);
            playTone(bass, 0.16, "sine", 0.04, 0, "bgmBossBass", 0.08);
        } else {
            const lead = normalLead[bgmStep % normalLead.length];
            const bass = normalBass[bgmStep % normalBass.length];
            playTone(lead, 0.19, "sine", 0.036, 0, "bgmNormLead", 0.1);
            if (bgmStep % 2 === 0) playTone(bass, 0.22, "triangle", 0.022, 0, "bgmNormBass", 0.1);
        }
        bgmStep++;
    }, 250);
}

const sfx = {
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
    sansLaser: () => playTone(720, 0.16, "triangle", 0.08, -380, "sansLaser", 0.1)
};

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

let nextSkillScore = 40;
let skillInterval = 40;
let pendingSkillChoices = 0;
let skillRerollCharges = 0;
let devilPactBlocked = false;
let victoryAchieved = false;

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
const extraDrones = [];
const clones = [];
const landmines = [];
const scarecrows = [];
const meteors = [];
const floatingTexts = [];
const lightningFX = [];
const witchMarks = [];
const reaperSlashes = [];

let freezeBot = null;
let drone = null;
let sansBoss = null;
let sansArena = null;
let sansDeathCutscene = null;
const bossBar = {
    active: false,
    hp: 0,
    maxHp: 0,
    name: "BOSS"
};
const PASSIVE_SKILLS = [
    {
        id: "maxhp",
        name: "Tăng máu",
        type: "Nội tại",
        desc: [
            "1 sao: Tăng thêm +30 HP tối đa và hồi đầy máu.",
            "2 sao: Tự động hồi 2,5 HP mỗi 10 giây.",
            "3 sao: Tự động hồi 2,5 HP mỗi 5 giây."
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
            "1 sao: Mỗi 10 mạng hồi 2,5 HP (hồi chiêu 5 giây).",
            "2 sao: Mỗi 7 mạng hồi 2,5 HP (hồi chiêu 3 giây).",
            "3 sao: Mỗi 7 mạng hồi 2,5 HP (không hồi chiêu)."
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
    },
    {
        id: "devil_pact",
        name: "Giao kèo với quỷ",
        type: "Nội tại",
        maxLevel: 1,
        desc: [
            "1 sao: Tăng 100% máu, tốc chạy, tốc độ hồi máu, năng lượng nhưng số lượng quái tăng và máu quái cũng tăng gấp đôi (không tăng cho Boss)."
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
    }
];

const ACTIVE_SKILLS = [
    {
        id: "click",
        name: "Click to win",
        type: "Chủ động",
        maxLevel: 1,
        desc: [
            "1 sao: Không cần kích hoạt — nhấn chuột trái để bắn đạn theo tất cả nòng súng đang có (hồi chiêu 0,25 giây)."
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
    },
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
    }
];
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
    }
];

function getEquipDef(id) {
    return EQUIPMENT_DB.find((item) => item.id === id) || null;
}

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
    devilPactApplied: false,
    devilPactBonusHp: 0,
    devilPactBonusEnergy: 0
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
    isMovingNow: false,
    isSprintingNow: false
};
const inventoryBag = [null, null, null, null, null];
const equippedItems = [null, null, null, null, null];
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
    const emptyIdx = inventoryBag.findIndex((slot) => slot === null);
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
    for (let i = 0; i < equippedItems.length; i++) {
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
            hp: 100,
            maxHp: 100,
            healTimer: 0
        });
    }

    while (bloodRobots.length > targetBloodBots) {
        bloodRobots.pop();
    }

    updateSlots();
}

function renderInventoryUI() {
    if (!inventoryBagRow || !inventoryEquippedRow) return;

    inventoryBagRow.innerHTML = "";
    for (let i = 0; i < 5; i++) {
        const item = inventoryBag[i];
        const slot = document.createElement("div");
        slot.className = "inv-slot" + (item ? ` rarity-${item.rarity}` : " empty");
        slot.innerHTML = `<span class="inv-slot-index">${i + 1}</span>`;
        if (item) {
            slot.innerHTML += `
                <div class="inv-slot-icon">${item.icon}</div>
                <div class="inv-slot-name">${item.name}</div>
            `;
            slot.onclick = () => openItemModal("bag", i);
        }
        inventoryBagRow.appendChild(slot);
    }

    inventoryEquippedRow.innerHTML = "";
    for (let i = 0; i < 5; i++) {
        const item = equippedItems[i];
        const slot = document.createElement("div");
        slot.className = "inv-slot" + (item ? ` rarity-${item.rarity}` : " empty");
        slot.innerHTML = `<span class="inv-slot-index">E${i + 1}</span>`;
        if (item) {
            slot.innerHTML += `
                <div class="inv-slot-icon">${item.icon}</div>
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
                        id: cand.targetItem.id,
                        name: cand.def.name,
                        rarity: cand.def.rarity,
                        rarityLabel: cand.def.rarityLabel,
                        price: cand.def.price,
                        icon: cand.def.icon,
                        desc: cand.def.desc,
                        isCopy: true
                    };
                    sfx.skill();
                    showToast(`Thẻ Copy đã biến thành [${cand.def.name}]!`, "#facc15");
                    if (zone === "equipped") recalculateEquipmentStats();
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

    const emptyEquipIdx = equippedItems.findIndex((s) => s === null);
    if (emptyEquipIdx === -1) {
        showToast("5 ô trang bị đã đầy! Hãy tháo bớt trước.", "#ef4444");
        return;
    }

    equippedItems[emptyEquipIdx] = item;
    inventoryBag[bagIndex] = null;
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
function getMaxPassiveSlots() {
    return 5 + countEffectiveEquip("leg_bag") + ((skillLevels.devil_pact || 0) > 0 ? 1 : 0);
}

function getMaxActiveSlots() {
    return 5 + countEffectiveEquip("leg_bag");
}

function getOwnedPassiveIds() {
    return PASSIVE_SKILLS.map((s) => s.id).filter((id) => (skillLevels[id] || 0) > 0);
}

function getOwnedActiveIds() {
    return ACTIVE_SKILLS.map((s) => s.id).filter((id) => (skillLevels[id] || 0) > 0);
}

function pruneExtraSkillSlots() {
    const maxP = getMaxPassiveSlots();
    const passives = getOwnedPassiveIds();
    while (passives.length > maxP) {
        const removedId = passives.pop();
        delete skillLevels[removedId];
        if (removedId === "guard") goldenRobots.length = 0;
        if (removedId === "minidrone_skill") extraDrones.length = 0;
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
    const passives = getOwnedPassiveIds().map((id) => {
        const def = PASSIVE_SKILLS.find((s) => s.id === id);
        return { id, name: def ? def.name : id, type: "passive", level: skillLevels[id] };
    });

    const actives = getOwnedActiveIds().map((id) => {
        const def = ACTIVE_SKILLS.find((s) => s.id === id);
        return { id, name: def ? def.name : id, type: "active", level: skillLevels[id] };
    });

    return { passives, actives };
}

function spawnGoldenRobotNearPlayer() {
    if (goldenRobots.length >= 18) return;
    const ang = Math.random() * Math.PI * 2;
    const dist = 45 + Math.random() * 45;
    goldenRobots.push({
        x: player.x + Math.cos(ang) * dist,
        y: player.y + Math.sin(ang) * dist,
        hp: 10,
        maxHp: 10,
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
        slowRadius: 210,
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

    const dashLvl = skillLevels.dash || 0;
    if (dashLvl > 0) {
        dashState.maxCharges = dashLvl;
        dashState.cooldown = dashLvl === 1 ? 4 : dashLvl === 2 ? 3 : 2;
        if (dashState.charges > dashState.maxCharges) {
            dashState.charges = dashState.maxCharges;
        }
    }

    const meteorLvl = skillLevels.meteor || 0;
    if (meteorLvl > 0) {
        meteorState.maxCharges = 3;
        meteorState.cooldown = 10;
        if (meteorState.charges > meteorState.maxCharges) {
            meteorState.charges = meteorState.maxCharges;
        }
    }
}

function renderSkillChoices(excludeIds = []) {
    const ownedPassives = getOwnedPassiveIds();
    const ownedActives = getOwnedActiveIds();
    const maxPassives = getMaxPassiveSlots();
    const maxActives = getMaxActiveSlots();

    const pool = [];

    PASSIVE_SKILLS.forEach((s) => {
        const lvl = skillLevels[s.id] || 0;
        const maxLvl = s.maxLevel || 3;
        if (lvl >= maxLvl) return;
        if (s.id === "devil_pact") {
            if (devilPactBlocked) return;
            pool.push(s);
            return;
        }
        if (lvl === 0 && ownedPassives.length >= maxPassives) return;
        pool.push(s);
    });
    ACTIVE_SKILLS.forEach((s) => {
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
            card.style.borderColor = "#ef4444";
            const blockBtn = document.createElement("button");
            blockBtn.type = "button";
            blockBtn.className = "block-pact-btn";
            blockBtn.textContent = "🚫 Chặn thẻ này vĩnh viễn";
            blockBtn.onclick = (ev) => {
                ev.stopPropagation();
                devilPactBlocked = true;
                showToast("Đã chặn vĩnh viễn thẻ Giao kèo với quỷ!", "#ef4444");
                if (!renderSkillChoices(currentShownIds)) {
                    closeSkillScreen();
                }
            };
            card.appendChild(blockBtn);
        }
        card.onclick = () => chooseSkill(skill);
        skillCardsEl.appendChild(card);
    });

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
    if (bosses.length > 0 || sansBoss) return;
    if (!renderSkillChoices([])) return;

    gamePaused = true;
    skillScreen.classList.remove("hidden");
}

function chooseSkill(skill) {
    sfx.skill();
    const prevLvl = skillLevels[skill.id] || 0;
    const maxLvl = skill.maxLevel || 3;
    const newLvl = Math.min(maxLvl, prevLvl + 1);
    skillLevels[skill.id] = newLvl;

    if (skill.type === "Chủ động" && !activeStates[skill.id]) {
        const initCd = skill.id === "clone" ? 60 : skill.id === "scarecrow" ? 20 : skill.id === "landmine" ? 8 : 10;
        activeStates[skill.id] = { cooldown: 0, maxCooldown: initCd };
    }

    if (skill.id === "maxhp" && newLvl === 1) {
        player.maxHp += 30;
        player.hp = player.maxHp;
    }

    if (skill.id === "devil_pact" && !activeEffects.devilPactApplied) {
        activeEffects.devilPactApplied = true;
        const addHp = player.maxHp;
        const addEnergy = player.maxEnergy;
        activeEffects.devilPactBonusHp = addHp;
        activeEffects.devilPactBonusEnergy = addEnergy;
        player.maxHp += addHp;
        player.hp += addHp;
        player.maxEnergy += addEnergy;
        player.energy += addEnergy;
        showToast("GIAO KÈO VỚI QUỶ: x2 Máu, Tốc chạy, Hồi máu, Năng lượng — Quái đông & trâu gấp đôi!", "#ef4444");
    }

    if (skill.id === "iron_body") {
        const hpGain = newLvl === 1 ? 1 : newLvl === 2 ? 1 : 2;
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
        meteorState.recharge = 0;
        meteorState.cooldown = 10;
    }

    updateSlots();
    closeSkillScreen();
}
function closeSkillScreen() {
    skillScreen.classList.add("hidden");
    if (pendingSkillChoices > 0) {
        pendingSkillChoices -= 1;
        setTimeout(() => openSkillScreen(), 60);
        return;
    }
    if (pendingTrainingChoices > 0) {
        pendingTrainingChoices -= 1;
        setTimeout(() => openTrainingScreen(), 60);
        return;
    }
    gamePaused = false;
    lastTime = performance.now();
}

skipSkillBtn.addEventListener("click", closeSkillScreen);

function openTrainingScreen() {
    if (bosses.length > 0 || sansBoss) {
        pendingTrainingChoices += 1;
        return;
    }
    if (!trainingScreen || !trainingCardsEl) return;

    const available = TRAINING_OPTIONS.filter((opt) => !(opt.isMaxed && opt.isMaxed()));
    if (available.length === 0) return;

    const picked = available.sort(() => Math.random() - 0.5).slice(0, 3);
    trainingCardsEl.innerHTML = "";

    picked.forEach((opt) => {
        const card = document.createElement("div");
        card.className = "skill-card";
        card.style.borderColor = "#10b981";
        card.innerHTML = `
            <div class="skill-type" style="color:#34d399;">RÈN LUYỆN • ${opt.icon}</div>
            <div class="skill-name">${opt.name}</div>
            <div class="skill-desc">${opt.getDesc()}</div>
        `;
        card.onclick = () => chooseTrainingOption(opt);
        trainingCardsEl.appendChild(card);
    });

    gamePaused = true;
    trainingScreen.classList.remove("hidden");
}

function chooseTrainingOption(opt) {
    sfx.skill();
    if (opt.id === "hp") {
        trainingStats.hpCount += 1;
        player.maxHp += 1;
        player.hp = Math.min(player.maxHp, player.hp + 1);
    } else if (opt.id === "regen") {
        trainingStats.regenRate += 2.5;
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
        trainingStats.armor = Math.min(0.50, Number((trainingStats.armor + 0.02).toFixed(4)));
    } else if (opt.id === "dodge") {
        trainingStats.dodge = Math.min(0.60, Number((trainingStats.dodge + 0.015).toFixed(4)));
    }
    closeTrainingScreen();
}

function closeTrainingScreen() {
    if (trainingScreen) trainingScreen.classList.add("hidden");
    if (pendingTrainingChoices > 0) {
        pendingTrainingChoices -= 1;
        setTimeout(() => openTrainingScreen(), 60);
        return;
    }
    if (pendingSkillChoices > 0) {
        pendingSkillChoices -= 1;
        setTimeout(() => openSkillScreen(), 60);
        return;
    }
    gamePaused = false;
    lastTime = performance.now();
}

if (skipTrainingBtn) {
    skipTrainingBtn.addEventListener("click", closeTrainingScreen);
}
function getEffectiveArmor() {
    const ironLvl = skillLevels.iron_body || 0;
    const ironArmor = ironLvl === 1 ? 0.05 : ironLvl === 2 ? 0.10 : ironLvl >= 3 ? 0.25 : 0;
    return Math.min(0.75, trainingStats.armor + ironArmor);
}

function getEffectiveDodge() {
    const hakiLvl = skillLevels.observation_haki || 0;
    let hakiDodge = 0;
    if (hakiLvl === 1) {
        hakiDodge = 0.05;
    } else if (hakiLvl === 2) {
        hakiDodge = 0.05 + ((combatState.isMovingNow || combatState.isSprintingNow) ? 0.05 : 0);
    } else if (hakiLvl >= 3) {
        hakiDodge = 0.05 + (combatState.isSprintingNow ? 0.10 : (combatState.isMovingNow ? 0.05 : 0));
    }
    return Math.min(0.80, trainingStats.dodge + hakiDodge);
}

function renderPlayerStatsDrawer() {
    if (!playerStatsContent) return;
    const effArmor = getEffectiveArmor();
    const effDodge = getEffectiveDodge();
    const pactMult = (skillLevels.devil_pact || 0) > 0 ? 2 : 1;
    const effRegen = trainingStats.regenRate * pactMult;
    const rows = [
        ["❤️ Máu tối đa", `${player.hp.toFixed(1)} / ${player.maxHp}`],
        ["💚 Hồi máu / giây", `${effRegen.toFixed(1)} HP/s`],
        ["⚔️ Sát thương cộng thêm", `+${trainingStats.bonusDamage + countEffectiveEquip("uncommon_dmg") * 10}`],
        ["👟 Tốc độ di chuyển", `${Math.round(player.speed)} px/s`],
        ["⚡ Năng lượng tối đa", `${Math.round(player.energy)} / ${player.maxEnergy}`],
        ["🍀 May mắn (rơi đồ)", `+${trainingStats.luckLevel * 2}%`],
        ["🛡️ Giáp giảm sát thương", `${Math.round(effArmor * 100)}%`],
        ["💨 Tỉ lệ né đòn", `${(effDodge * 100).toFixed(1)}%`]
    ];
    playerStatsContent.innerHTML = rows.map(([k, v]) =>
        `<div class="stat-row"><span class="stat-label">${k}</span><span class="stat-val">${v}</span></div>`
    ).join("");
}

if (toggleStatsBtn && playerStatsDrawer) {
    toggleStatsBtn.addEventListener("click", () => {
        const isOpening = playerStatsDrawer.classList.contains("hidden");
        if (isOpening) {
            renderPlayerStatsDrawer();
            playerStatsDrawer.classList.remove("hidden");
        } else {
            playerStatsDrawer.classList.add("hidden");
        }
    });
}
if (closeStatsDrawerBtn && playerStatsDrawer) {
    closeStatsDrawerBtn.addEventListener("click", () => playerStatsDrawer.classList.add("hidden"));
}

const MONSTER_CODEX = [
    { id: "normal", name: "Quái Thường", unlockScore: 0, color: "#ff4757", hp: "10 HP", speed: "110", dmg: "2,5 dame", score: "+1 điểm", desc: "Kẻ địch cơ bản lao thẳng về phía người chơi." },
    { id: "fast", name: "Quái Nhanh", unlockScore: 150, color: "#f97316", hp: "10 HP", speed: "195", dmg: "2,5 dame", score: "+2 điểm", desc: "Tốc độ di chuyển cao, áp sát nhanh." },
    { id: "tank", name: "Quái Khổng Lồ (Tank)", unlockScore: 400, color: "#b91c1c", hp: "50 HP", speed: "65", dmg: "5 dame", score: "+5 điểm", desc: "Thân hình to lớn, lượng máu trâu và sát thương cao." },
    { id: "shooter", name: "Xạ Thủ", unlockScore: 700, color: "#a855f7", hp: "20 HP", speed: "85", dmg: "2,5 dame (đạn)", score: "+4 điểm", desc: "Giữ khoảng cách và bắn đạn về phía người chơi." },
    { id: "exploder", name: "Cảm Tử Quân", unlockScore: 1000, color: "#facc15", hp: "15 HP", speed: "160", dmg: "15 dame (nổ)", score: "+4 điểm", desc: "Lao tới gần và phát nổ diện rộng gây sát thương lớn." },
    { id: "splitter", name: "Quái Phân Tách", unlockScore: 1500, color: "#14b8a6", hp: "40 HP", speed: "100", dmg: "2,5 dame", score: "+6 điểm", desc: "Khi bị tiêu diệt sẽ tách thành 2 Quái Con." },
    { id: "phantom", name: "Bóng Ma", unlockScore: 2200, color: "#6366f1", hp: "25 HP", speed: "145", dmg: "5 dame", score: "+6 điểm", desc: "Tàng hình chớp nhoáng và dịch chuyển ngắn áp sát." },
    { id: "necromancer", name: "Pháp Sư Triệu Hồi", unlockScore: 3000, color: "#c084fc", hp: "60 HP", speed: "75", dmg: "2,5 dame", score: "+10 điểm", desc: "Liên tục triệu hồi bộ xương hỗ trợ tấn công." },
    { id: "healer", name: "Thầy Tế Hồi Máu", unlockScore: 3500, color: "#22c55e", hp: "35 HP", speed: "95", dmg: "2,5 dame", score: "+8 điểm", desc: "Tỏa hào quang hồi máu cho toàn bộ quái xung quanh." },
    { id: "destroyer", name: "Kẻ Hủy Diệt", unlockScore: 4000, color: "#e11d48", hp: "120 HP", speed: "20", dmg: "10 dame", score: "+15 điểm", desc: "Phi tiêu 7 cánh khổng lồ với 6 nòng súng xoay tròn, bắn 6 viên đạn mỗi 0,5 giây." },
    { id: "witch", name: "Phù Thủy Lời Nguyền", unlockScore: 5000, color: "#9333ea", hp: "80 HP", speed: "90", dmg: "5 dame + Lời nguyền", score: "+18 điểm", desc: "Tạo vòng tròn lời nguyền khóa tạm thời kỹ năng và gây sát thương." },
    { id: "reaper", name: "Tử Thần", unlockScore: 6000, color: "#0f172a", hp: "150 HP", speed: "155", dmg: "15 dame (chém)", score: "+25 điểm", desc: "Vung lưỡi hái tạo sóng chém tầm xa cực kỳ nguy hiểm." },
    { id: "empower_mage", name: "Pháp Sư Cường Hóa", unlockScore: 7500, color: "#f43f5e", hp: "70 HP", speed: "85", dmg: "2,5 dame", score: "+22 điểm", desc: "Cường hóa 1 quái chưa cường hóa gần nhất (viền đỏ): tăng gấp đôi máu và sát thương." },
    { id: "attack_tower", name: "Tháp Tấn Công", unlockScore: 10000, color: "#ef4444", hp: "180 HP", speed: "0 (Đứng yên)", dmg: "5 dame/viên", score: "+30 điểm", desc: "Công trình cố định bắn đạn liên tục về phía người chơi mỗi 0,25 giây." },
    { id: "defense_tower", name: "Tháp Phòng Thủ", unlockScore: 11000, color: "#3b82f6", hp: "1000 HP", speed: "0 (Đứng yên)", dmg: "0 dame", score: "+40 điểm", desc: "Sở hữu 1.000 máu, hấp thụ toàn bộ sát thương thay cho mọi quái trong bán kính 500px." },
    { id: "absorb_tower", name: "Tháp Hấp Thụ", unlockScore: 12000, color: "#8b5cf6", hp: "400 HP", speed: "0 (Đứng yên)", dmg: "x3 sát thương hấp thụ", score: "+45 điểm", desc: "Hấp thụ mọi đạn trong phạm vi 500px. Khi tích đủ hoặc bị phá hủy sẽ xả toàn bộ đạn ra xung quanh với x3 sát thương." },
    { id: "weakness_seeker", name: "Kẻ Tìm Điểm Yếu", unlockScore: 15000, color: "#eab308", hp: "90 HP", speed: "210 (Bỏ chạy)", dmg: "0 dame trực tiếp", score: "+60 điểm", desc: "Luôn chạy trốn khỏi người chơi (có mũi tên chỉ hướng). Khi nó còn sống, mọi sát thương bạn nhận vào đều bằng 50% máu tối đa gốc." }
];

const codexBtn = document.getElementById("codexBtn");
const codexModal = document.getElementById("codexModal");
const closeCodexBtn = document.getElementById("closeCodexBtn");
const codexGrid = document.getElementById("codexGrid");

function renderCodexModal() {
    if (!codexGrid) return;
    const peakScore = Math.max(bestScore, score);
    codexGrid.innerHTML = MONSTER_CODEX.map((m) => {
        const unlocked = peakScore >= m.unlockScore;
        if (!unlocked) {
            return `
                <div class="codex-card locked">
                    <div class="codex-title">🔒 ???</div>
                    <div class="codex-unlock">Mở khóa khi đạt ${m.unlockScore.toLocaleString()} điểm</div>
                </div>
            `;
        }
        return `
            <div class="codex-card" style="border-color:${m.color}">
                <div class="codex-title" style="color:${m.color}">${m.name}</div>
                <div class="codex-stats">HP: ${m.hp} • Tốc độ: ${m.speed} • ${m.dmg} • ${m.score}</div>
                <div class="codex-desc">${m.desc}</div>
            </div>
        `;
    }).join("");
}

if (codexBtn && codexModal) {
    codexBtn.addEventListener("click", () => {
        renderCodexModal();
        codexModal.classList.remove("hidden");
    });
}
if (closeCodexBtn && codexModal) {
    closeCodexBtn.addEventListener("click", () => codexModal.classList.add("hidden"));
}
function rollEquipmentByWeights(weights) {
    const luckBonus = (trainingStats.luckLevel || 0) * 0.02;
    const adjusted = weights.map((w) => {
        if (w.rarity === "common") return { ...w, weight: Math.max(0.05, w.weight - luckBonus * 1.5) };
        if (w.rarity === "uncommon") return { ...w, weight: w.weight + luckBonus * 0.5 };
        if (w.rarity === "rare") return { ...w, weight: w.weight + luckBonus * 0.5 };
        if (w.rarity === "legendary") return { ...w, weight: w.weight + luckBonus * 0.35 };
        if (w.rarity === "mythical") return { ...w, weight: w.weight + luckBonus * 0.15 };
        return w;
    });

    const total = adjusted.reduce((acc, w) => acc + w.weight, 0);
    let r = Math.random() * total;
    let chosenRarity = adjusted[0].rarity;
    for (const w of adjusted) {
        r -= w.weight;
        if (r <= 0) {
            chosenRarity = w.rarity;
            break;
        }
    }

    const candidates = EQUIPMENT_DB.filter((item) => item.rarity === chosenRarity);
    return candidates[Math.floor(Math.random() * candidates.length)];
}

function openBossRewardModal() {
    gamePaused = true;
    bossRewardCards.innerHTML = "";

    const weights = [
        { rarity: "rare", weight: 0.55 },
        { rarity: "legendary", weight: 0.35 },
        { rarity: "mythical", weight: 0.10 }
    ];

    const choices = [];
    const usedIds = new Set();
    let safety = 0;
    while (choices.length < 3 && safety < 30) {
        safety++;
        const rolled = rollEquipmentByWeights(weights);
        if (rolled && !usedIds.has(rolled.id)) {
            usedIds.add(rolled.id);
            choices.push(rolled);
        }
    }

    choices.forEach((def) => {
        const card = document.createElement("div");
        card.className = `skill-card rarity-${def.rarity}`;
        card.innerHTML = `
            <div class="skill-type">${def.rarityLabel} • ${def.icon}</div>
            <div class="skill-name">${def.name}</div>
            <div class="skill-desc">${def.desc}</div>
        `;
        card.onclick = () => {
            sfx.chest();
            addEquipmentToBag(def.id);
            showToast(`Nhận trang bị Boss: ${def.name}!`, "#a855f7");
            bossRewardScreen.classList.add("hidden");
            if (pendingSkillChoices > 0) {
                pendingSkillChoices -= 1;
                openSkillScreen();
            } else if (pendingTrainingChoices > 0) {
                pendingTrainingChoices -= 1;
                openTrainingScreen();
            } else {
                gamePaused = false;
                lastTime = performance.now();
            }
        };
        bossRewardCards.appendChild(card);
    });

    bossRewardScreen.classList.remove("hidden");
}

function spawnChest(x, y, forceTier = null) {
    const chestLvl = skillLevels.chest || 0;
    const tier = forceTier !== null ? forceTier : chestLvl;
    chests.push({
        x,
        y,
        radius: 15,
        tier: tier,
        life: 30
    });
}

function collectChest(chest) {
    sfx.chest();
    const chestLvl = Math.max(chest.tier || 0, skillLevels.chest || 0);
    const pts = chestLvl === 0 ? 15 : chestLvl === 1 ? 25 : chestLvl === 2 ? 40 : 60;
    addScore(pts, true);

    const baseEquipChance = chestLvl === 0 ? 0.08 : chestLvl === 1 ? 0.13 : chestLvl === 2 ? 0.28 : 0.58;
    const totalChance = Math.min(0.95, baseEquipChance + (trainingStats.luckLevel || 0) * 0.02);

    if (Math.random() < totalChance) {
        const weights = [
            { rarity: "common", weight: 0.50 },
            { rarity: "uncommon", weight: 0.30 },
            { rarity: "rare", weight: 0.14 },
            { rarity: "legendary", weight: 0.05 },
            { rarity: "mythical", weight: 0.01 }
        ];
        const rolled = rollEquipmentByWeights(weights);
        if (rolled) {
            addEquipmentToBag(rolled.id);
            showToast(`Mở rương nhận: ${rolled.name} (${rolled.rarityLabel})!`, "#38bdf8");
            return;
        }
    }

    floatingTexts.push({
        x: chest.x,
        y: chest.y - 10,
        text: `+${pts} ĐIỂM`,
        color: chestLvl >= 3 ? "#facc15" : chestLvl === 2 ? "#38bdf8" : "#a3e635",
        life: 1.0
    });
}
function triggerActiveSkill(id, customPos = null) {
    if (!gameRunning || gamePaused || !player.alive) return;
    if (activeEffects.curseSealTimer > 0) {
        showToast("Bị Lời Nguyền phong ấn kỹ năng!", "#c084fc");
        return;
    }

    const lvl = skillLevels[id] || 0;
    if (lvl <= 0 || id === "click") return;

    if (id === "dash") {
        if (dashState.charges <= 0 || dashState.active > 0) return;
        if (player.energy < 20) {
            showToast("Không đủ 20 năng lượng!", "#f87171");
            return;
        }
        player.energy -= 20;
        dashState.charges -= 1;
        dashState.active = lvl >= 3 ? 0.22 : 0.16;
        let dx = (keys["KeyD"] || keys["ArrowRight"] ? 1 : 0) - (keys["KeyA"] || keys["ArrowLeft"] ? 1 : 0);
        let dy = (keys["KeyS"] || keys["ArrowDown"] ? 1 : 0) - (keys["KeyW"] || keys["ArrowUp"] ? 1 : 0);
        if (dx === 0 && dy === 0) {
            dx = Math.cos(player.angle);
            dy = Math.sin(player.angle);
        } else {
            const len = Math.hypot(dx, dy) || 1;
            dx /= len;
            dy /= len;
        }
        dashState.dirX = dx;
        dashState.dirY = dy;
        sfx.dash();
        return;
    }

    if (id === "meteor") {
        if (meteorState.charges <= 0) return;
        if (player.energy < 20) {
            showToast("Không đủ 20 năng lượng!", "#f87171");
            return;
        }
        player.energy -= 20;
        meteorState.charges -= 1;
        const tx = customPos ? customPos.x : (mouse.worldX || player.x + Math.cos(player.angle) * 140);
        const ty = customPos ? customPos.y : (mouse.worldY || player.y + Math.sin(player.angle) * 140);
        const rad = lvl === 1 ? 100 : lvl === 2 ? 250 : 500;
        meteors.push({
            x: tx,
            y: ty,
            radius: rad,
            delay: 0.45,
            timer: 0.45,
            exploded: false,
            fade: 0.45
        });
        sfx.bossSpawn();
        return;
    }

    const st = activeStates[id];
    if (!st || st.cooldown > 0) return;
    if (player.energy < 20) {
        showToast("Không đủ 20 năng lượng!", "#f87171");
        return;
    }
    player.energy -= 20;
    sfx.skill();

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
        const count = lvl === 1 ? 3 : lvl === 2 ? 4 : 5;
        for (let i = 0; i < count; i++) spawnGoldenRobotNearPlayer();
        if (lvl >= 3) activeEffects.robotOverdrive = 10;
        st.maxCooldown = lvl >= 3 ? 15 : 10;
        st.cooldown = st.maxCooldown;
    } else if (id === "timestop") {
        activeEffects.timestop = lvl === 1 ? 3 : lvl === 2 ? 6 : 10;
        st.maxCooldown = lvl === 1 ? 18 : lvl === 2 ? 20 : 25;
        st.cooldown = st.maxCooldown;
    } else if (id === "shield") {
        activeEffects.shield = lvl >= 3 ? 10 : 5;
        activeEffects.shieldType = lvl;
        activeEffects.shieldHp = lvl === 1 ? 50 : lvl === 2 ? 120 : 300;
        activeEffects.shieldAngle = player.angle;
        st.maxCooldown = lvl >= 3 ? 35 : 15;
        st.cooldown = st.maxCooldown;
    } else if (id === "energy_drink") {
        const mult = lvl >= 3 ? 3 : 2;
        const dur = lvl === 1 ? 5 : lvl === 2 ? 10 : 15;
        if (activeEffects.juice <= 0) {
            const bonus = player.maxHp * (mult - 1);
            activeEffects.juiceBonusHp = bonus;
            player.maxHp += bonus;
            player.hp += bonus;
        }
        activeEffects.juice = dur;
        activeEffects.juiceMult = mult;
        st.maxCooldown = lvl >= 3 ? 20 : 15;
        st.cooldown = st.maxCooldown;
    } else if (id === "clone") {
        const count = lvl;
        const cloneMaxHp = Math.max(5, Math.round(player.maxHp * 0.5));
        for (let i = 0; i < count; i++) {
            if (clones.length >= 5) break;
            const ang = Math.random() * Math.PI * 2;
            clones.push({
                x: player.x + Math.cos(ang) * 45,
                y: player.y + Math.sin(ang) * 45,
                radius: 15,
                hp: cloneMaxHp,
                maxHp: cloneMaxHp,
                angle: player.angle,
                shootTimer: 0,
                skillTimer: 3 + Math.random() * 2,
                dashTimer: 0,
                dashX: 0,
                dashY: 0,
                godTimer: 0
            });
        }
        st.maxCooldown = 60;
        st.cooldown = 60;
    } else if (id === "landmine") {
        const dur = lvl === 2 ? 12 : 10;
        const rad = lvl === 1 ? 50 : lvl === 2 ? 100 : 200;
        landmines.push({
            x: player.x,
            y: player.y,
            radius: rad,
            life: dur,
            maxLife: dur
        });
        st.maxCooldown = 8;
        st.cooldown = 8;
    } else if (id === "scarecrow") {
        const hp = lvl === 1 ? 100 : lvl === 2 ? 500 : 1000;
        scarecrows.push({
            x: player.x + Math.cos(player.angle) * 35,
            y: player.y + Math.sin(player.angle) * 35,
            radius: 18,
            hp: hp,
            maxHp: hp,
            life: 25
        });
        st.maxCooldown = 20;
        st.cooldown = 20;
    }
}
function getPlayerBarrelAngles(baseAngle) {
    const barrelLvl = skillLevels.barrels || 0;
    if (barrelLvl <= 0) return [baseAngle];
    if (barrelLvl === 1) return [baseAngle - 0.14, baseAngle + 0.14];
    if (barrelLvl === 2) return [baseAngle - 0.24, baseAngle, baseAngle + 0.24];
    const angles = [];
    for (let i = 0; i < 6; i++) {
        angles.push(baseAngle + (i * Math.PI) / 3);
    }
    return angles;
}

function getDamageMultiplier() {
    let mult = 1;
    if (activeEffects.juice > 0) mult *= activeEffects.juiceMult;
    const streakLvl = skillLevels.streak || 0;
    if (streakLvl > 0 && combatState.streakCount > 0) {
        const perKill = streakLvl === 1 ? 0.005 : streakLvl === 2 ? 0.01 : 0.015;
        mult *= 1 + combatState.streakCount * perKill;
    }
    return mult;
}

function computeFinalDamage(baseDmg) {
    const flatBonus = (trainingStats.bonusDamage || 0) + countEffectiveEquip("uncommon_dmg") * 10;
    return (baseDmg + flatBonus) * getDamageMultiplier();
}

function firePlayerBullet(angle, speed = 560, baseDmg = 5, radius = 5, color = "#38bdf8", x = player.x, y = player.y) {
    const bounceLvl = skillLevels.bounce || 0;
    const infBounce = hasEffectiveEquip("myth_bounce");
    bullets.push({
        x: x + Math.cos(angle) * 20,
        y: y + Math.sin(angle) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius,
        damage: computeFinalDamage(baseDmg),
        color,
        bouncesLeft: infBounce ? 999 : bounceLvl,
        infiniteBounce: infBounce,
        hitTargets: new Set(),
        poison: hasEffectiveEquip("common_poison"),
        life: 2.2
    });
}

function performClickToWinShot() {
    if ((skillLevels.click || 0) <= 0 || activeEffects.curseSealTimer > 0) return;
    if (combatState.clickCooldown > 0) return;
    combatState.clickCooldown = 0.25;
    sfx.clickSlash();
    const angles = getPlayerBarrelAngles(player.angle);
    angles.forEach((ang) => {
        firePlayerBullet(ang, 620, 6, 6, "#facc15");
    });
}

function addScore(rawPoints, skipBoost = false) {
    let pts = rawPoints;
    if (!skipBoost) {
        const sbLvl = skillLevels.scoreboost || 0;
        const mult = sbLvl === 1 ? 1.25 : sbLvl === 2 ? 1.5 : sbLvl >= 3 ? 2.0 : 1.0;
        pts = Math.round(rawPoints * mult);
    }
    score += pts;
    scoreEl.textContent = score;
    if (score > bestScore) {
        bestScore = score;
        bestEl.textContent = bestScore;
        localStorage.setItem("survival_best", bestScore);
    }

    while (score >= nextSkillScore) {
        nextSkillScore += skillInterval;
        skillRerollCharges += 1;
        if (bosses.length > 0 || sansBoss || gamePaused) {
            pendingSkillChoices += 1;
        } else {
            openSkillScreen();
        }
    }

    if (score >= 20000 && !victoryAchieved) {
        victoryAchieved = true;
        triggerVictoryScreen();
    }
}

function triggerVictoryScreen() {
    gameRunning = false;
    gamePaused = true;
    if (gameOverTitle) {
        gameOverTitle.textContent = "CHIẾN THẮNG! (20.000 ĐIỂM)";
        gameOverTitle.style.color = "#facc15";
    }
    finalScoreEl.textContent = score;
    gameOverScreen.classList.remove("hidden");
}

function damagePlayer(rawDmg) {
    if (!player.alive || player.invuln > 0) return;
    if (activeEffects.god > 0 || activeEffects.buddhaTimer > 0) return;

    // Kiểm tra né đòn (Rèn luyện + Haki quan sát)
    const dodgeChance = getEffectiveDodge();
    if (dodgeChance > 0 && Math.random() < dodgeChance) {
        floatingTexts.push({ x: player.x, y: player.y - 22, text: "NÉ!", color: "#38bdf8", life: 0.7 });
        return;
    }

    // Kiểm tra Kẻ tìm điểm yếu đang sống -> sát thương nhận vào = 50% máu tối đa gốc
    const hasWeaknessSeeker = enemies.some((e) => e.type === "weakness_seeker" && e.hp > 0);
    let dmg = hasWeaknessSeeker ? player.baseMaxHp * 0.5 : rawDmg;

    // Áp dụng giáp (Rèn luyện + Mình đồng gia sắt)
    if (!hasWeaknessSeeker) {
        const armor = getEffectiveArmor();
        if (armor > 0) {
            dmg = Math.max(0.75, Number((dmg * (1 - armor)).toFixed(2)));
        }
    }

    // Khiên kỹ năng
    if (activeEffects.shield > 0 && activeEffects.shieldHp > 0) {
        const absorbed = Math.min(activeEffects.shieldHp, dmg);
        activeEffects.shieldHp -= absorbed;
        dmg -= absorbed;
        if (activeEffects.shieldHp <= 0) activeEffects.shield = 0;
        if (dmg <= 0) return;
    }

    // Khiên gỗ trang bị
    if (combatState.equipShieldHp > 0) {
        const absorbed = Math.min(combatState.equipShieldHp, dmg);
        combatState.equipShieldHp -= absorbed;
        dmg -= absorbed;
        for (let i = 0; i < equippedItems.length; i++) {
            const it = equippedItems[i];
            if (it && it.id === "common_shield") {
                if (it.isCopy) {
                    equippedItems[i] = null;
                } else {
                    it.shieldHp = Math.max(0, (it.shieldHp || 10) - absorbed);
                    if (it.shieldHp <= 0) equippedItems[i] = null;
                }
                break;
            }
        }
        recalculateEquipmentStats();
        renderInventoryUI();
        if (dmg <= 0) return;
    }

    player.hp -= dmg;
    player.invuln = 0.55;
    sfx.playerHit();
    floatingTexts.push({ x: player.x, y: player.y - 18, text: `-${Number(dmg.toFixed(1))}`, color: "#ef4444", life: 0.75 });

    if (player.hp <= 0) {
        if (consumeSingleUseEquip("leg_buddha")) {
            player.hp = 1;
            activeEffects.buddhaTimer = 5;
            activeEffects.buddhaHealRate = player.maxHp / 5;
            showToast("Phật Tổ Trường Sinh kích hoạt: Bất tử 5s & hồi đầy máu!", "#facc15");
            return;
        }
        if (consumeSingleUseEquip("myth_zeus")) {
            player.hp = player.maxHp;
            player.invuln = 2.0;
            showToast("Áo Giáp Thần Zeus hồi sinh đầy máu!", "#38bdf8");
            return;
        }

        player.hp = 0;
        player.alive = false;
        if (!isOnline) {
            gameRunning = false;
            if (gameOverTitle) {
                gameOverTitle.textContent = "GAME OVER";
                gameOverTitle.style.color = "#ff4757";
            }
            finalScoreEl.textContent = score;
            gameOverScreen.classList.remove("hidden");
        }
    }
}
function getDifficultyMultiplier() {
    if (isOnline) return onlineDifficulty;
    if (offlineDifficulty === "easy") return 0.75;
    if (offlineDifficulty === "hard") return 1.4;
    if (offlineDifficulty === "nightmare") return 1.85;
    return 1.0;
}

function getScoreMilestoneBonus() {
    const tiers = Math.floor(score / 3000);
    return tiers * 10;
}

function spawnEnemy(forcedType = null, customX = null, customY = null) {
    const ang = Math.random() * Math.PI * 2;
    const dist = Math.max(canvas.width, canvas.height) * 0.65 + 120;
    const x = customX !== null ? customX : player.x + Math.cos(ang) * dist;
    const y = customY !== null ? customY : player.y + Math.sin(ang) * dist;

    let type = forcedType;
    if (!type) {
        const pool = ["normal"];
        if (score >= 150) pool.push("fast");
        if (score >= 400) pool.push("tank");
        if (score >= 700) pool.push("shooter");
        if (score >= 1000) pool.push("exploder");
        if (score >= 1500) pool.push("splitter");
        if (score >= 2200) pool.push("phantom");
        if (score >= 3000) pool.push("necromancer");
        if (score >= 3500) pool.push("healer");
        if (score >= 4000) pool.push("destroyer");
        if (score >= 5000) pool.push("witch");
        if (score >= 6000) pool.push("reaper");
        if (score >= 7500) pool.push("empower_mage");
        if (score >= 10000) pool.push("attack_tower");
        if (score >= 11000) pool.push("defense_tower");
        if (score >= 12000) pool.push("absorb_tower");
        if (score >= 15000) pool.push("weakness_seeker");
        type = pool[Math.floor(Math.random() * pool.length)];
    }

    const diff = getDifficultyMultiplier();
    const pactMult = (skillLevels.devil_pact || 0) > 0 ? 2 : 1;
    const milestoneBonus = getScoreMilestoneBonus();

    const configs = {
        normal: { hp: 10, speed: 110, radius: 15, damage: 2.5, points: 1, color: "#ff4757" },
        fast: { hp: 10, speed: 195, radius: 13, damage: 2.5, points: 2, color: "#f97316" },
        tank: { hp: 50, speed: 65, radius: 24, damage: 5, points: 5, color: "#b91c1c" },
        shooter: { hp: 20, speed: 85, radius: 16, damage: 2.5, points: 4, color: "#a855f7" },
        exploder: { hp: 15, speed: 160, radius: 15, damage: 15, points: 4, color: "#facc15" },
        splitter: { hp: 40, speed: 100, radius: 20, damage: 2.5, points: 6, color: "#14b8a6" },
        mini_split: { hp: 12, speed: 145, radius: 11, damage: 2, points: 2, color: "#2dd4bf" },
        phantom: { hp: 25, speed: 145, radius: 15, damage: 5, points: 6, color: "#6366f1" },
        necromancer: { hp: 60, speed: 75, radius: 18, damage: 2.5, points: 10, color: "#c084fc" },
        skeleton: { hp: 10, speed: 140, radius: 11, damage: 2, points: 1, color: "#e2e8f0" },
        healer: { hp: 35, speed: 95, radius: 16, damage: 2.5, points: 8, color: "#22c55e" },
        destroyer: { hp: 120, speed: 20, radius: 28, damage: 10, points: 15, color: "#e11d48" },
        witch: { hp: 80, speed: 90, radius: 18, damage: 5, points: 18, color: "#9333ea" },
        reaper: { hp: 150, speed: 155, radius: 22, damage: 15, points: 25, color: "#0f172a" },
        empower_mage: { hp: 70, speed: 85, radius: 18, damage: 2.5, points: 22, color: "#f43f5e" },
        attack_tower: { hp: 180, speed: 0, radius: 24, damage: 5, points: 30, color: "#ef4444" },
        defense_tower: { hp: 1000, speed: 0, radius: 28, damage: 0, points: 40, color: "#3b82f6" },
        absorb_tower: { hp: 400, speed: 0, radius: 26, damage: 5, points: 45, color: "#8b5cf6" },
        weakness_seeker: { hp: 90, speed: 210, radius: 16, damage: 0, points: 60, color: "#eab308" }
    };

    const cfg = configs[type] || configs.normal;
    const isTower = type === "attack_tower" || type === "defense_tower" || type === "absorb_tower";
    const scaledHp = (cfg.hp * diff + milestoneBonus) * pactMult;
    const scaledDmg = cfg.damage > 0 ? cfg.damage * diff + milestoneBonus : 0;

    enemies.push({
        id: Date.now() + Math.random(),
        type,
        x,
        y,
        hp: scaledHp,
        maxHp: scaledHp,
        speed: cfg.speed,
        radius: cfg.radius,
        damage: scaledDmg,
        points: cfg.points,
        color: cfg.color,
        isTower,
        empowered: false,
        shootTimer: Math.random() * 0.5,
        abilityTimer: 1.5 + Math.random(),
        spinAngle: 0,
        absorbedCount: 0,
        absorbedDamage: 0,
        poisonTimer: 0,
        poisonTick: 0
    });
}

let nextBossScore = 1000;
let sansSpawned = false;

function spawnBoss() {
    sfx.bossSpawn();
    const diff = getDifficultyMultiplier();
    const tier = Math.max(1, Math.floor(score / 1000));
    const hp = (600 + tier * 350) * diff;
    const ang = Math.random() * Math.PI * 2;
    bosses.push({
        id: Date.now() + Math.random(),
        name: `BOSS CẤP ${tier}`,
        x: player.x + Math.cos(ang) * 420,
        y: player.y + Math.sin(ang) * 420,
        hp,
        maxHp: hp,
        speed: 95,
        radius: 42,
        damage: 10 * diff,
        shootTimer: 0,
        patternTimer: 0
    });
    showToast(`⚠️ BOSS CẤP ${tier} XUẤT HIỆN!`, "#ef4444");
}

function spawnSansBoss() {
    if (sansBoss || sansSpawned) return;
    sansSpawned = true;
    sfx.bossSpawn();
    const diff = getDifficultyMultiplier();
    sansBoss = {
        x: player.x,
        y: player.y - 240,
        hp: 3500 * diff,
        maxHp: 3500 * diff,
        radius: 26,
        attackTimer: 1.2,
        moveTimer: 0,
        targetX: player.x,
        targetY: player.y - 200,
        lasers: []
    };
    showToast("💀 SANS XUẤT HIỆN! Hãy cẩn thận tia Gaster Blaster!", "#38bdf8");
}
function releaseAbsorbTowerBullets(tower) {
    if (tower.absorbedCount <= 0) return;
    const count = Math.min(36, Math.max(8, tower.absorbedCount));
    const dmg = Math.max(15, (tower.absorbedDamage / Math.max(1, tower.absorbedCount)) * 3);
    for (let i = 0; i < count; i++) {
        const ang = (i * Math.PI * 2) / count;
        enemyBullets.push({
            x: tower.x,
            y: tower.y,
            vx: Math.cos(ang) * 340,
            vy: Math.sin(ang) * 340,
            radius: 7,
            damage: dmg,
            color: "#c084fc",
            life: 3.5
        });
    }
    tower.absorbedCount = 0;
    tower.absorbedDamage = 0;
}

function damageEnemy(enemy, dmg, isLightning = false) {
    if (!enemy || enemy.hp <= 0) return;

    // Tháp phòng thủ hấp thụ sát thương thay cho mọi quái trong bán kính 500px
    if (enemy.type !== "defense_tower") {
        const protector = enemies.find(
            (t) => t.type === "defense_tower" && t.hp > 0 && Math.hypot(t.x - enemy.x, t.y - enemy.y) <= 500
        );
        if (protector) {
            damageEnemy(protector, dmg, isLightning);
            return;
        }
    }

    enemy.hp -= dmg;
    sfx.hit();

    if (enemy.hp <= 0) {
        sfx.kill();
        addScore(enemy.points || 1);

        if (enemy.type === "absorb_tower") {
            releaseAbsorbTowerBullets(enemy);
        }

        if (enemy.type === "splitter") {
            spawnEnemy("mini_split", enemy.x - 16, enemy.y);
            spawnEnemy("mini_split", enemy.x + 16, enemy.y);
        }

        // Kỹ năng Chuỗi & Ma cà rồng
        combatState.streakCount += 1;
        combatState.streakTimer = 4.0;
        combatState.killComboCount += 1;
        combatState.killComboTimer = combatState.killComboMaxTime;

        const vampLvl = skillLevels.vampire || 0;
        if (vampLvl > 0) {
            combatState.vampireKills += 1;
            const req = vampLvl === 1 ? 10 : 7;
            if (combatState.vampireKills >= req && combatState.vampireCooldown <= 0) {
                combatState.vampireKills = 0;
                player.hp = Math.min(player.maxHp, player.hp + 2.5);
                combatState.vampireCooldown = vampLvl === 1 ? 5 : vampLvl === 2 ? 3 : 0;
            }
        }

        // Kỹ năng Sét 3 sao: mỗi 10 mạng sét đánh giáng 50 sát thương vào kẻ địch nhiều máu nhất
        if (isLightning && (skillLevels.lightning || 0) >= 3) {
            combatState.lightningKills += 1;
            if (combatState.lightningKills >= 10) {
                combatState.lightningKills = 0;
                const allTargets = [...enemies.filter((e) => e.hp > 0), ...bosses.filter((b) => b.hp > 0)];
                if (sansBoss && sansBoss.hp > 0) allTargets.push(sansBoss);
                allTargets.sort((a, b) => b.hp - a.hp);
                if (allTargets[0]) {
                    const topTarget = allTargets[0];
                    lightningFX.push({ x1: topTarget.x, y1: topTarget.y - 260, x2: topTarget.x, y2: topTarget.y, life: 0.28, color: "#facc15" });
                    if (bosses.includes(topTarget)) damageBoss(topTarget, computeFinalDamage(50));
                    else if (topTarget === sansBoss) damageSans(computeFinalDamage(50));
                    else damageEnemy(topTarget, computeFinalDamage(50), false);
                }
            }
        }

        // Rơi rương kho báu
        const chestLvl = skillLevels.chest || 0;
        const dropChance = chestLvl === 0 ? 0.04 : chestLvl === 1 ? 0.08 : chestLvl === 2 ? 0.14 : 0.22;
        if (Math.random() < dropChance) {
            spawnChest(enemy.x, enemy.y, chestLvl);
        }
    }
}

function damageBoss(boss, dmg) {
    if (!boss || boss.hp <= 0) return;
    boss.hp -= dmg;
    sfx.hit();
    if (boss.hp <= 0) {
        sfx.kill();
        addScore(250);
        const idx = bosses.indexOf(boss);
        if (idx !== -1) bosses.splice(idx, 1);
        openBossRewardModal();
    }
}

function damageSans(dmg) {
    if (!sansBoss || sansBoss.hp <= 0) return;
    sansBoss.hp -= dmg;
    sfx.hit();
    if (sansBoss.hp <= 0) {
        sfx.kill();
        sansBoss = null;
        addScore(1000);
        showToast("💀 BẠN ĐÃ ĐÁNH BẠI SANS! (+1.000 ĐIỂM)", "#38bdf8");
        openBossRewardModal();
    }
}

function updatePlayer(dt) {
    if (!player.alive) return;

    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
    if (activeEffects.god > 0) activeEffects.god = Math.max(0, activeEffects.god - dt);
    if (activeEffects.timestop > 0) activeEffects.timestop = Math.max(0, activeEffects.timestop - dt);
    if (activeEffects.robotOverdrive > 0) activeEffects.robotOverdrive = Math.max(0, activeEffects.robotOverdrive - dt);
    if (activeEffects.shield > 0) {
        activeEffects.shield = Math.max(0, activeEffects.shield - dt);
        activeEffects.shieldAngle += dt * 3.5;
    }

    if (activeEffects.buddhaTimer > 0) {
        activeEffects.buddhaTimer = Math.max(0, activeEffects.buddhaTimer - dt);
        player.hp = Math.min(player.maxHp, player.hp + activeEffects.buddhaHealRate * dt);
    }

    if (activeEffects.juice > 0) {
        activeEffects.juice = Math.max(0, activeEffects.juice - dt);
        if (activeEffects.juice <= 0 && activeEffects.juiceBonusHp > 0) {
            player.maxHp = Math.max(10, player.maxHp - activeEffects.juiceBonusHp);
            player.hp = Math.min(player.hp, player.maxHp);
            activeEffects.juiceBonusHp = 0;
            activeEffects.juiceMult = 1;
        }
    }

    if (activeEffects.curseSealTimer > 0) {
        activeEffects.curseSealTimer = Math.max(0, activeEffects.curseSealTimer - dt);
        document.body.classList.add("cursed-screen");
    } else {
        document.body.classList.remove("cursed-screen");
    }

    // Hồi máu từ rèn luyện & kỹ năng Tăng máu
    const pactMult = (skillLevels.devil_pact || 0) > 0 ? 2 : 1;
    if (trainingStats.regenRate > 0) {
        player.hp = Math.min(player.maxHp, player.hp + trainingStats.regenRate * pactMult * dt);
    }
    const maxHpLvl = skillLevels.maxhp || 0;
    if (maxHpLvl >= 2) {
        combatState.maxHpRegenTimer += dt * pactMult;
        const interval = maxHpLvl === 2 ? 10 : 5;
        if (combatState.maxHpRegenTimer >= interval) {
            combatState.maxHpRegenTimer = 0;
            player.hp = Math.min(player.maxHp, player.hp + 2.5);
        }
    }

    // Tốc độ chạy
    let spd = player.baseSpeed + (trainingStats.bonusSpeed || 0) + countEffectiveEquip("common_boots") * 45;
    if (activeEffects.juice > 0) spd *= activeEffects.juiceMult;
    if ((skillLevels.devil_pact || 0) > 0) spd *= 2;

    let moveX = (keys["KeyD"] || keys["ArrowRight"] ? 1 : 0) - (keys["KeyA"] || keys["ArrowLeft"] ? 1 : 0);
    let moveY = (keys["KeyS"] || keys["ArrowDown"] ? 1 : 0) - (keys["KeyW"] || keys["ArrowUp"] ? 1 : 0);
    const moving = moveX !== 0 || moveY !== 0;

    // Năng lượng: chạy nhanh tốn 20/s (tốc độ x1.5), hồi 20/s khi không chạy nhanh
    const wantSprint = moving && (keys["ShiftLeft"] || keys["ShiftRight"] || mouse.right);
    if (player.energy <= 0) player.exhausted = true;
    if (player.energy >= 25) player.exhausted = false;

    const isSprinting = wantSprint && !player.exhausted && player.energy > 0;
    if (isSprinting) {
        spd *= 1.5;
        player.energy = Math.max(0, player.energy - 20 * dt);
    } else {
        player.energy = Math.min(player.maxEnergy, player.energy + 20 * dt);
    }

    combatState.isMovingNow = moving;
    combatState.isSprintingNow = isSprinting;
    player.speed = spd;

    if (dashState.active > 0) {
        dashState.active = Math.max(0, dashState.active - dt);
        const dashSpd = (skillLevels.dash || 1) >= 3 ? 1050 : 820;
        player.x += dashState.dirX * dashSpd * dt;
        player.y += dashState.dirY * dashSpd * dt;
    } else if (moving) {
        const len = Math.hypot(moveX, moveY) || 1;
        player.x += (moveX / len) * spd * dt;
        player.y += (moveY / len) * spd * dt;
    }

    mouse.worldX = player.x + (mouse.x - canvas.width / 2);
    mouse.worldY = player.y + (mouse.y - canvas.height / 2);
    player.angle = Math.atan2(mouse.worldY - player.y, mouse.worldX - player.x);
}
function findNearestHostile(x, y, maxRange = 900) {
    let best = null;
    let bestDist = maxRange;
    for (const e of enemies) {
        if (e.hp <= 0) continue;
        const d = Math.hypot(e.x - x, e.y - y);
        if (d < bestDist) { bestDist = d; best = e; }
    }
    for (const b of bosses) {
        if (b.hp <= 0) continue;
        const d = Math.hypot(b.x - x, b.y - y);
        if (d < bestDist) { bestDist = d; best = b; }
    }
    if (sansBoss && sansBoss.hp > 0) {
        const d = Math.hypot(sansBoss.x - x, sansBoss.y - y);
        if (d < bestDist) { bestDist = d; best = sansBoss; }
    }
    return best;
}

function updateSkillsAndAllies(dt) {
    Object.values(activeStates).forEach((st) => {
        if (st && st.cooldown > 0) st.cooldown = Math.max(0, st.cooldown - dt);
    });

    if (dashState.maxCharges > 0 && dashState.charges < dashState.maxCharges) {
        dashState.recharge += dt;
        if (dashState.recharge >= dashState.cooldown) {
            dashState.recharge = 0;
            dashState.charges += 1;
        }
    }

    if ((skillLevels.meteor || 0) > 0 && meteorState.charges < meteorState.maxCharges) {
        meteorState.recharge += dt;
        if (meteorState.recharge >= meteorState.cooldown) {
            meteorState.recharge = 0;
            meteorState.charges += 1;
        }
    }

    if (combatState.clickCooldown > 0) combatState.clickCooldown = Math.max(0, combatState.clickCooldown - dt);
    if (combatState.vampireCooldown > 0) combatState.vampireCooldown = Math.max(0, combatState.vampireCooldown - dt);
    if (combatState.streakTimer > 0) {
        combatState.streakTimer -= dt;
        if (combatState.streakTimer <= 0) combatState.streakCount = 0;
    }
    if (combatState.killComboTimer > 0) {
        combatState.killComboTimer -= dt;
        if (combatState.killComboTimer <= 0) combatState.killComboCount = 0;
    }

    if (activeEffects.gatling > 0) {
        activeEffects.gatling = Math.max(0, activeEffects.gatling - dt);
        combatState.gatlingFireTimer = (combatState.gatlingFireTimer || 0) - dt;
        if (combatState.gatlingFireTimer <= 0) {
            const glvl = activeEffects.gatlingLevel || 1;
            combatState.gatlingFireTimer = glvl === 1 ? 0.07 : glvl === 2 ? 0.08 : 0.1;
            sfx.gatling();
            if (glvl === 1) {
                firePlayerBullet(player.angle, 640, 4, 4, "#fbbf24");
            } else if (glvl === 2) {
                for (let i = -2; i <= 2; i++) firePlayerBullet(player.angle + i * 0.16, 620, 4, 4, "#fb923c");
            } else {
                for (let i = 0; i < 12; i++) firePlayerBullet(player.angle + (i * Math.PI * 2) / 12, 600, 4, 4, "#f43f5e");
            }
        }
    }

    const lightLvl = skillLevels.lightning || 0;
    if (lightLvl > 0 && activeEffects.curseSealTimer <= 0) {
        combatState.lightningTimer += dt;
        const cd = lightLvl === 1 ? 3 : 1;
        if (combatState.lightningTimer >= cd) {
            combatState.lightningTimer = 0;
            const live = [...enemies.filter((e) => e.hp > 0), ...bosses.filter((b) => b.hp > 0)];
            if (sansBoss && sansBoss.hp > 0) live.push(sansBoss);
            if (live.length > 0) {
                const target = live[Math.floor(Math.random() * live.length)];
                sfx.lightning();
                for (let k = 0; k < 3; k++) {
                    lightningFX.push({
                        x1: target.x + (Math.random() - 0.5) * 90,
                        y1: target.y - 220,
                        x2: target.x + (Math.random() - 0.5) * 16,
                        y2: target.y + (Math.random() - 0.5) * 16,
                        life: 0.22,
                        color: "#38bdf8"
                    });
                }
                const dmg = computeFinalDamage(20);
                if (bosses.includes(target)) damageBoss(target, dmg);
                else if (target === sansBoss) damageSans(dmg);
                else damageEnemy(target, dmg, true);
            }
        }
    }

    if (hasEffectiveEquip("common_gun")) {
        combatState.equipGunTimer += dt;
        if (combatState.equipGunTimer >= 1.0) {
            combatState.equipGunTimer = 0;
            const t = findNearestHostile(player.x, player.y, 700);
            const ang = t ? Math.atan2(t.y - player.y, t.x - player.x) : player.angle;
            firePlayerBullet(ang, 540, 5, 4, "#a3e635");
        }
    }
    if (hasEffectiveEquip("common_lightning")) {
        combatState.equipLightningTimer += dt;
        if (combatState.equipLightningTimer >= 3.0) {
            combatState.equipLightningTimer = 0;
            const t = findNearestHostile(player.x, player.y, 750);
            if (t) {
                lightningFX.push({ x1: t.x, y1: t.y - 180, x2: t.x, y2: t.y, life: 0.2, color: "#7dd3fc" });
                if (bosses.includes(t)) damageBoss(t, computeFinalDamage(15));
                else if (t === sansBoss) damageSans(computeFinalDamage(15));
                else damageEnemy(t, computeFinalDamage(15), false);
            }
        }
    }
    if (hasEffectiveEquip("uncommon_death")) {
        combatState.equipDeathTimer += dt;
        if (combatState.equipDeathTimer >= 2.0) {
            combatState.equipDeathTimer = 0;
            const live = enemies.filter((e) => e.hp > 0);
            if (live.length > 0) {
                const t = live[Math.floor(Math.random() * live.length)];
                floatingTexts.push({ x: t.x, y: t.y - 14, text: "💀 -50", color: "#f87171", life: 0.7 });
                damageEnemy(t, computeFinalDamage(50), false);
            }
        }
    }
    if (hasEffectiveEquip("myth_zeus")) {
        combatState.zeusLightningTimer += dt;
        if (combatState.zeusLightningTimer >= 3.0) {
            combatState.zeusLightningTimer = 0;
            const live = [...enemies.filter((e) => e.hp > 0), ...bosses.filter((b) => b.hp > 0)];
            if (sansBoss && sansBoss.hp > 0) live.push(sansBoss);
            for (let i = 0; i < 5 && live.length > 0; i++) {
                const t = live[Math.floor(Math.random() * live.length)];
                lightningFX.push({ x1: t.x, y1: t.y - 240, x2: t.x, y2: t.y, life: 0.25, color: "#facc15" });
                const dmg = computeFinalDamage(30);
                if (bosses.includes(t)) damageBoss(t, dmg);
                else if (t === sansBoss) damageSans(dmg);
                else damageEnemy(t, dmg, false);
            }
        }
    }
    const guardLvl = skillLevels.guard || 0;
    if (guardLvl > 0 && activeEffects.curseSealTimer <= 0) {
        combatState.guardSpawnTimer += dt;
        if (combatState.guardSpawnTimer >= 3.0) {
            combatState.guardSpawnTimer = 0;
            const count = guardLvl === 1 ? 1 : 2;
            for (let i = 0; i < count; i++) spawnGoldenRobotNearPlayer();
        }
    }
    if (combatState.freezeBotRespawnTimer > 0) {
        combatState.freezeBotRespawnTimer = Math.max(0, combatState.freezeBotRespawnTimer - dt);
        if (combatState.freezeBotRespawnTimer === 0 && (skillLevels.guard || 0) >= 2 && !freezeBot) {
            spawnFreezeBotUnderPlayer();
        }
    }

    const robotRate = activeEffects.robotOverdrive > 0 ? 0.22 : 0.65;
    for (let i = goldenRobots.length - 1; i >= 0; i--) {
        const r = goldenRobots[i];
        const ang = (i * Math.PI * 2) / Math.max(1, goldenRobots.length) + elapsedTime * 1.6;
        const tx = player.x + Math.cos(ang) * 58;
        const ty = player.y + Math.sin(ang) * 58;
        r.x += (tx - r.x) * Math.min(1, dt * 6);
        r.y += (ty - r.y) * Math.min(1, dt * 6);
        r.shootTimer += dt;
        if (r.shootTimer >= robotRate) {
            const target = findNearestHostile(r.x, r.y, 550);
            if (target) {
                r.shootTimer = 0;
                firePlayerBullet(Math.atan2(target.y - r.y, target.x - r.x), 520, 4, 4, "#facc15", r.x, r.y);
            }
        }
        if (r.hp <= 0) goldenRobots.splice(i, 1);
    }

    if (freezeBot) {
        freezeBot.x += (player.x - 28 - freezeBot.x) * Math.min(1, dt * 7);
        freezeBot.y += (player.y + 28 - freezeBot.y) * Math.min(1, dt * 7);
        if (freezeBot.hp <= 0) {
            freezeBot = null;
            combatState.freezeBotRespawnTimer = 8;
        }
    }

    for (let i = bloodRobots.length - 1; i >= 0; i--) {
        const br = bloodRobots[i];
        const ang = elapsedTime * 1.4 + i * 2.1;
        br.x += (player.x + Math.cos(ang) * 66 - br.x) * Math.min(1, dt * 5);
        br.y += (player.y + Math.sin(ang) * 66 - br.y) * Math.min(1, dt * 5);
        br.healTimer += dt;
        if (br.healTimer >= 3.0) {
            br.healTimer = 0;
            if (Math.hypot(player.x - br.x, player.y - br.y) <= 320 && player.hp < player.maxHp) {
                player.hp = Math.min(player.maxHp, player.hp + 10);
                floatingTexts.push({ x: player.x, y: player.y - 24, text: "+10 HP", color: "#f43f5e", life: 0.8 });
            }
        }
        if (br.hp <= 0) {
            bloodRobots.splice(i, 1);
            consumeSingleUseEquip("rare_bloodbot");
            showToast("Robot Máu đã bị phá hủy và biến mất!", "#ef4444");
        }
    }

    const allDrones = drone ? [drone, ...extraDrones] : [...extraDrones];
    allDrones.forEach((d, idx) => {
        const ang = elapsedTime * 2.6 + (idx * Math.PI * 2) / Math.max(1, allDrones.length);
        d.x = player.x + Math.cos(ang) * 44;
        d.y = player.y + Math.sin(ang) * 44;
        d.shootTimer += dt;
        if (d.shootTimer >= robotRate * 0.8) {
            const target = findNearestHostile(d.x, d.y, 600);
            if (target) {
                d.shootTimer = 0;
                firePlayerBullet(Math.atan2(target.y - d.y, target.x - d.x), 580, 4, 3.5, "#38bdf8", d.x, d.y);
            }
        }
    });

    for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        if (!m.exploded) {
            m.timer -= dt;
            if (m.timer <= 0) {
                m.exploded = true;
                const dmg = computeFinalDamage(50);
                enemies.forEach((e) => { if (e.hp > 0 && Math.hypot(e.x - m.x, e.y - m.y) <= m.radius) damageEnemy(e, dmg, false); });
                bosses.forEach((b) => { if (b.hp > 0 && Math.hypot(b.x - m.x, b.y - m.y) <= m.radius + b.radius) damageBoss(b, dmg); });
                if (sansBoss && sansBoss.hp > 0 && Math.hypot(sansBoss.x - m.x, sansBoss.y - m.y) <= m.radius + sansBoss.radius) damageSans(dmg);
            }
        } else {
            m.fade -= dt;
            if (m.fade <= 0) meteors.splice(i, 1);
        }
    }

    for (let i = landmines.length - 1; i >= 0; i--) {
        const mine = landmines[i];
        mine.life -= dt;
        const triggered = enemies.some((e) => e.hp > 0 && Math.hypot(e.x - mine.x, e.y - mine.y) <= e.radius + 18) ||
            bosses.some((b) => b.hp > 0 && Math.hypot(b.x - mine.x, b.y - mine.y) <= b.radius + 18);
        if (triggered) {
            sfx.bossSpawn();
            const dmg = computeFinalDamage(65);
            enemies.forEach((e) => { if (e.hp > 0 && Math.hypot(e.x - mine.x, e.y - mine.y) <= mine.radius) damageEnemy(e, dmg, false); });
            bosses.forEach((b) => { if (b.hp > 0 && Math.hypot(b.x - mine.x, b.y - mine.y) <= b.radius + b.radius) damageBoss(b, dmg); });
            floatingTexts.push({ x: mine.x, y: mine.y, text: "💥 BÙM!", color: "#f97316", life: 0.7 });
            landmines.splice(i, 1);
            continue;
        }
        if (mine.life <= 0) landmines.splice(i, 1);
    }

    for (let i = scarecrows.length - 1; i >= 0; i--) {
        const sc = scarecrows[i];
        sc.life -= dt;
        if (sc.hp <= 0 || sc.life <= 0) scarecrows.splice(i, 1);
    }

    for (let i = clones.length - 1; i >= 0; i--) {
        const c = clones[i];
        if (c.godTimer > 0) c.godTimer = Math.max(0, c.godTimer - dt);
        if (c.dashTimer > 0) {
            c.dashTimer = Math.max(0, c.dashTimer - dt);
            c.x += c.dashX * 720 * dt;
            c.y += c.dashY * 720 * dt;
        } else {
            const target = findNearestHostile(c.x, c.y, 800);
            let mx = 0, my = 0;
            if (target) {
                c.angle = Math.atan2(target.y - c.y, target.x - c.x);
                const d = Math.hypot(target.x - c.x, target.y - c.y);
                if (d > 220) { mx = Math.cos(c.angle); my = Math.sin(c.angle); }
                else if (d < 140) { mx = -Math.cos(c.angle); my = -Math.sin(c.angle); }
            } else if (Math.hypot(player.x - c.x, player.y - c.y) > 90) {
                const fa = Math.atan2(player.y - c.y, player.x - c.x);
                mx = Math.cos(fa); my = Math.sin(fa);
            }
            for (const eb of enemyBullets) {
                if (Math.hypot(eb.x - c.x, eb.y - c.y) < 95) {
                    const perp = Math.atan2(eb.vy, eb.vx) + Math.PI / 2;
                    mx += Math.cos(perp) * 1.8; my += Math.sin(perp) * 1.8;
                }
            }
            const mlen = Math.hypot(mx, my);
            if (mlen > 0.01) { c.x += (mx / mlen) * 210 * dt; c.y += (my / mlen) * 210 * dt; }
        }
        c.shootTimer += dt;
        if (c.shootTimer >= 0.35) {
            const target = findNearestHostile(c.x, c.y, 700);
            if (target) {
                c.shootTimer = 0;
                c.angle = Math.atan2(target.y - c.y, target.x - c.x);
                getPlayerBarrelAngles(c.angle).forEach((ang) => firePlayerBullet(ang, 560, 4.5, 4.5, "#67e8f9", c.x, c.y));
            }
        }
        c.skillTimer -= dt;
        if (c.skillTimer <= 0) {
            c.skillTimer = 5 + Math.random() * 3;
            const ownedAct = getOwnedActiveIds().filter((id) => id !== "clone" && id !== "click");
            if (ownedAct.length > 0) {
                const pick = ownedAct[Math.floor(Math.random() * ownedAct.length)];
                if (pick === "dash") { c.dashTimer = 0.16; c.dashX = -Math.sin(c.angle); c.dashY = Math.cos(c.angle); }
                else if (pick === "god") { c.godTimer = 3.5; }
                else if (pick === "meteor") {
                    const t = findNearestHostile(c.x, c.y, 650);
                    if (t) meteors.push({ x: t.x, y: t.y, radius: 120, delay: 0.4, timer: 0.4, exploded: false, fade: 0.4 });
                } else if (pick === "landmine") { landmines.push({ x: c.x, y: c.y, radius: 80, life: 10, maxLife: 10 }); }
                else if (pick === "gatling") {
                    for (let k = -2; k <= 2; k++) firePlayerBullet(c.angle + k * 0.18, 600, 4, 4, "#fbbf24", c.x, c.y);
                }
            }
        }
        if (c.hp <= 0) clones.splice(i, 1);
    }
}
function getEnemyChaseTarget(enemy) {
    // Ưu tiên Bù nhìn nếu có
    if (scarecrows.length > 0) {
        let bestSc = scarecrows[0];
        let bestD = Math.hypot(bestSc.x - enemy.x, bestSc.y - enemy.y);
        for (const sc of scarecrows) {
            const d = Math.hypot(sc.x - enemy.x, sc.y - enemy.y);
            if (d < bestD) { bestD = d; bestSc = sc; }
        }
        return { obj: bestSc, type: "scarecrow" };
    }
    return { obj: player, type: "player" };
}

function updateEnemies(dt) {
    const timeFrozen = activeEffects.timestop > 0;
    const hasIceCastle = hasEffectiveEquip("rare_icecastle");
    const camHalfW = canvas.width * 0.5;
    const camHalfH = canvas.height * 0.5;

    for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (e.hp <= 0) {
            enemies.splice(i, 1);
            continue;
        }

        // Sát thương độc (không cộng dồn)
        if (e.poisonTimer > 0) {
            e.poisonTimer -= dt;
            e.poisonTick += dt;
            if (e.poisonTick >= 1.0) {
                e.poisonTick = 0;
                damageEnemy(e, 2.5, false);
                if (e.hp <= 0) { enemies.splice(i, 1); continue; }
            }
        }

        // Khi Dừng thời gian: quái không di chuyển/bắn nhưng vẫn gây sát thương nếu người chơi chạm vào
        if (timeFrozen) {
            if (!e.isTower && e.damage > 0 && Math.hypot(player.x - e.x, player.y - e.y) <= player.radius + e.radius) {
                damagePlayer(e.damage);
            }
            continue;
        }

        let slowFactor = 1.0;
        if (hasIceCastle && Math.abs(e.x - player.x) <= camHalfW && Math.abs(e.y - player.y) <= camHalfH) {
            slowFactor *= 0.75;
        }
        if (freezeBot && Math.hypot(e.x - freezeBot.x, e.y - freezeBot.y) <= freezeBot.slowRadius) {
            slowFactor *= 0.6;
        }

        const targetInfo = getEnemyChaseTarget(e);
        const target = targetInfo.obj;
        const dx = target.x - e.x;
        const dy = target.y - e.y;
        const dist = Math.hypot(dx, dy) || 1;
        const angToTarget = Math.atan2(dy, dx);

        // Kẻ tìm điểm yếu: luôn chạy trốn khỏi người chơi
        if (e.type === "weakness_seeker") {
            const awayAng = Math.atan2(e.y - player.y, e.x - player.x);
            e.x += Math.cos(awayAng) * e.speed * slowFactor * dt;
            e.y += Math.sin(awayAng) * e.speed * slowFactor * dt;
            continue;
        }

        // Di chuyển
        if (!e.isTower && e.speed > 0) {
            const stopDist = (e.type === "shooter" || e.type === "necromancer" || e.type === "empower_mage") ? 240 : 0;
            if (dist > stopDist) {
                e.x += (dx / dist) * e.speed * slowFactor * dt;
                e.y += (dy / dist) * e.speed * slowFactor * dt;
            }
        }

        // Kỹ năng riêng từng loại quái
        if (e.type === "shooter") {
            e.shootTimer += dt * slowFactor;
            if (e.shootTimer >= 1.8) {
                e.shootTimer = 0;
                enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(angToTarget) * 280, vy: Math.sin(angToTarget) * 280, radius: 5, damage: e.damage, color: "#c084fc", life: 3.0 });
            }
        } else if (e.type === "exploder") {
            if (dist <= e.radius + target.radius + 14) {
                if (targetInfo.type === "scarecrow") target.hp -= e.damage;
                else damagePlayer(e.damage);
                e.hp = 0;
                enemies.splice(i, 1);
                continue;
            }
        } else if (e.type === "necromancer") {
            e.abilityTimer -= dt * slowFactor;
            if (e.abilityTimer <= 0) {
                e.abilityTimer = 4.5;
                spawnEnemy("skeleton", e.x + 24, e.y);
            }
        } else if (e.type === "healer") {
            e.abilityTimer -= dt * slowFactor;
            if (e.abilityTimer <= 0) {
                e.abilityTimer = 2.5;
                enemies.forEach((ally) => {
                    if (ally !== e && ally.hp > 0 && Math.hypot(ally.x - e.x, ally.y - e.y) <= 180) {
                        ally.hp = Math.min(ally.maxHp, ally.hp + 8);
                    }
                });
            }
        } else if (e.type === "destroyer") {
            e.spinAngle += dt * 2.2 * slowFactor;
            e.shootTimer += dt * slowFactor;
            if (e.shootTimer >= 0.5) {
                e.shootTimer = 0;
                for (let b = 0; b < 6; b++) {
                    const bAng = e.spinAngle + (b * Math.PI) / 3;
                    enemyBullets.push({
                        x: e.x + Math.cos(bAng) * (e.radius + 6),
                        y: e.y + Math.sin(bAng) * (e.radius + 6),
                        vx: Math.cos(bAng) * 300,
                        vy: Math.sin(bAng) * 300,
                        radius: 6,
                        damage: e.damage,
                        color: "#fb7185",
                        life: 3.0
                    });
                }
            }
        } else if (e.type === "witch") {
            e.abilityTimer -= dt * slowFactor;
            if (e.abilityTimer <= 0) {
                e.abilityTimer = 5.0;
                witchMarks.push({ x: player.x, y: player.y, radius: 75, timer: 1.4 });
            }
        } else if (e.type === "reaper") {
            e.abilityTimer -= dt * slowFactor;
            if (e.abilityTimer <= 0) {
                e.abilityTimer = 2.6;
                reaperSlashes.push({ x: e.x, y: e.y, vx: Math.cos(angToTarget) * 360, vy: Math.sin(angToTarget) * 360, angle: angToTarget, radius: 26, damage: e.damage, life: 1.6 });
            }
        } else if (e.type === "empower_mage") {
            e.abilityTimer -= dt * slowFactor;
            if (e.abilityTimer <= 0) {
                e.abilityTimer = 3.5;
                let nearestUnbuffed = null;
                let bestD = 420;
                for (const ally of enemies) {
                    if (ally !== e && ally.hp > 0 && !ally.empowered) {
                        const d = Math.hypot(ally.x - e.x, ally.y - e.y);
                        if (d < bestD) { bestD = d; nearestUnbuffed = ally; }
                    }
                }
                if (nearestUnbuffed) {
                    nearestUnbuffed.empowered = true;
                    nearestUnbuffed.maxHp *= 2;
                    nearestUnbuffed.hp *= 2;
                    nearestUnbuffed.damage *= 2;
                    floatingTexts.push({ x: nearestUnbuffed.x, y: nearestUnbuffed.y - 18, text: "CƯỜNG HÓA!", color: "#f43f5e", life: 0.8 });
                }
            }
        } else if (e.type === "attack_tower") {
            e.shootTimer += dt * slowFactor;
            if (e.shootTimer >= 0.25) {
                e.shootTimer = 0;
                enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(angToTarget) * 340, vy: Math.sin(angToTarget) * 340, radius: 5, damage: e.damage, color: "#ef4444", life: 3.2 });
            }
        }

        // Va chạm cận chiến
        if (!e.isTower && e.damage > 0 && dist <= e.radius + target.radius) {
            if (targetInfo.type === "scarecrow") {
                target.hp -= e.damage * dt * 2;
            } else {
                damagePlayer(e.damage);
            }
        }
    }
}
let autoShootTimer = 0;
let spawnEnemyTimer = 0;

function updateProjectilesAndBosses(dt) {
    const timeFrozen = activeEffects.timestop > 0;

    // Tự động bắn của người chơi
    autoShootTimer += dt;
    if (autoShootTimer >= 0.32 && player.alive) {
        autoShootTimer = 0;
        sfx.shoot();
        getPlayerBarrelAngles(player.angle).forEach((ang) => {
            firePlayerBullet(ang, 560, 5, 5, "#38bdf8");
        });
    }

    // Cập nhật đạn người chơi + Tháp hấp thụ (bán kính 500px)
    for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.life -= dt;

        // Tháp hấp thụ hút đạn của người chơi trong phạm vi 500px
        let absorbed = false;
        for (const t of enemies) {
            if (t.type === "absorb_tower" && t.hp > 0 && Math.hypot(t.x - b.x, t.y - b.y) <= 500) {
                t.absorbedCount += 1;
                t.absorbedDamage += b.damage;
                if (t.absorbedCount >= 18) releaseAbsorbTowerBullets(t);
                absorbed = true;
                break;
            }
        }
        if (absorbed || b.life <= 0) {
            bullets.splice(i, 1);
            continue;
        }

        let hitObj = null;
        for (const e of enemies) {
            if (e.hp > 0 && !b.hitTargets.has(e) && Math.hypot(e.x - b.x, e.y - b.y) <= e.radius + b.radius) {
                hitObj = e;
                if (b.poison && e.poisonTimer <= 0) {
                    e.poisonTimer = 4.0;
                    e.poisonTick = 0;
                }
                damageEnemy(e, b.damage, false);
                break;
            }
        }

        if (!hitObj) {
            for (const boss of bosses) {
                if (boss.hp > 0 && !b.hitTargets.has(boss) && Math.hypot(boss.x - b.x, boss.y - b.y) <= boss.radius + b.radius) {
                    hitObj = boss;
                    damageBoss(boss, b.damage);
                    break;
                }
            }
        }

        if (!hitObj && sansBoss && sansBoss.hp > 0 && !b.hitTargets.has(sansBoss)) {
            if (Math.hypot(sansBoss.x - b.x, sansBoss.y - b.y) <= sansBoss.radius + b.radius) {
                hitObj = sansBoss;
                damageSans(b.damage);
            }
        }

        if (hitObj) {
            b.hitTargets.add(hitObj);
            if (b.bouncesLeft > 0) {
                b.bouncesLeft -= 1;
                const nextT = [...enemies, ...bosses].find(
                    (cand) => cand && cand.hp > 0 && !b.hitTargets.has(cand) && Math.hypot(cand.x - b.x, cand.y - b.y) <= 360
                );
                if (nextT) {
                    const spd = Math.hypot(b.vx, b.vy);
                    const ang = Math.atan2(nextT.y - b.y, nextT.x - b.x);
                    b.vx = Math.cos(ang) * spd;
                    b.vy = Math.sin(ang) * spd;
                    continue;
                }
            }
            bullets.splice(i, 1);
        }
    }

    // Cập nhật đạn quái (khi Dừng thời gian: đạn đứng yên nhưng vẫn gây sát thương nếu chạm vào)
    for (let i = enemyBullets.length - 1; i >= 0; i--) {
        const eb = enemyBullets[i];
        if (!timeFrozen) {
            eb.x += eb.vx * dt;
            eb.y += eb.vy * dt;
            eb.life -= dt;
        }
        if (eb.life <= 0) {
            enemyBullets.splice(i, 1);
            continue;
        }

        // Tháp hấp thụ cũng hút đạn quái khác trong bán kính 500px
        let sucked = false;
        for (const t of enemies) {
            if (t.type === "absorb_tower" && t.hp > 0 && Math.hypot(t.x - eb.x, t.y - eb.y) <= 500 && Math.hypot(t.x - eb.x, t.y - eb.y) > t.radius + 10) {
                t.absorbedCount += 1;
                t.absorbedDamage += eb.damage;
                if (t.absorbedCount >= 18) releaseAbsorbTowerBullets(t);
                sucked = true;
                break;
            }
        }
        if (sucked) {
            enemyBullets.splice(i, 1);
            continue;
        }

        // Va chạm với Bù nhìn, Phân thân, Robot máu hoặc Người chơi
        let blocked = false;
        for (const sc of scarecrows) {
            if (sc.hp > 0 && Math.hypot(sc.x - eb.x, sc.y - eb.y) <= sc.radius + eb.radius) {
                sc.hp -= eb.damage;
                blocked = true;
                break;
            }
        }
        if (!blocked) {
            for (const cl of clones) {
                if (cl.hp > 0 && Math.hypot(cl.x - eb.x, cl.y - eb.y) <= cl.radius + eb.radius) {
                    if (cl.godTimer <= 0) cl.hp -= eb.damage;
                    blocked = true;
                    break;
                }
            }
        }
        if (!blocked) {
            for (const br of bloodRobots) {
                if (br.hp > 0 && Math.hypot(br.x - eb.x, br.y - eb.y) <= 16 + eb.radius) {
                    br.hp -= eb.damage;
                    blocked = true;
                    break;
                }
            }
        }
        if (blocked) {
            enemyBullets.splice(i, 1);
            continue;
        }

        if (player.alive && Math.hypot(player.x - eb.x, player.y - eb.y) <= player.radius + eb.radius) {
            damagePlayer(eb.damage);
            enemyBullets.splice(i, 1);
        }
    }

    // Vòng lời nguyền Phù thủy & Sóng chém Tử thần
    for (let i = witchMarks.length - 1; i >= 0; i--) {
        const wm = witchMarks[i];
        if (!timeFrozen) wm.timer -= dt;
        if (wm.timer <= 0) {
            if (Math.hypot(player.x - wm.x, player.y - wm.y) <= wm.radius) {
                damagePlayer(5);
                activeEffects.curseSealTimer = 4.0;
                showToast("Bạn trúng Lời Nguyền của Phù Thủy (khóa kỹ năng 4s)!", "#c084fc");
            }
            witchMarks.splice(i, 1);
        }
    }

    for (let i = reaperSlashes.length - 1; i >= 0; i--) {
        const rs = reaperSlashes[i];
        if (!timeFrozen) {
            rs.x += rs.vx * dt;
            rs.y += rs.vy * dt;
            rs.life -= dt;
        }
        if (Math.hypot(player.x - rs.x, player.y - rs.y) <= player.radius + rs.radius) {
            damagePlayer(rs.damage);
            reaperSlashes.splice(i, 1);
            continue;
        }
        if (rs.life <= 0) reaperSlashes.splice(i, 1);
    }

    // Cập nhật Boss
    for (const b of bosses) {
        if (timeFrozen) continue;
        const ang = Math.atan2(player.y - b.y, player.x - b.x);
        b.x += Math.cos(ang) * b.speed * dt;
        b.y += Math.sin(ang) * b.speed * dt;
        if (Math.hypot(player.x - b.x, player.y - b.y) <= player.radius + b.radius) {
            damagePlayer(b.damage);
        }
        b.shootTimer += dt;
        if (b.shootTimer >= 1.4) {
            b.shootTimer = 0;
            for (let k = -2; k <= 2; k++) {
                const a = ang + k * 0.22;
                enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 320, vy: Math.sin(a) * 320, radius: 7, damage: b.damage, color: "#ef4444", life: 3.5 });
            }
        }
    }

    // Cập nhật Sans Boss (đánh bại Sans nhận thưởng bình thường, thắng game ở 20.000 điểm)
    if (sansBoss && !timeFrozen) {
        sansBoss.moveTimer -= dt;
        if (sansBoss.moveTimer <= 0) {
            sansBoss.moveTimer = 1.8;
            const rAng = Math.random() * Math.PI * 2;
            sansBoss.targetX = player.x + Math.cos(rAng) * 230;
            sansBoss.targetY = player.y + Math.sin(rAng) * 230;
        }
        sansBoss.x += (sansBoss.targetX - sansBoss.x) * Math.min(1, dt * 4);
        sansBoss.y += (sansBoss.targetY - sansBoss.y) * Math.min(1, dt * 4);

        sansBoss.attackTimer -= dt;
        if (sansBoss.attackTimer <= 0) {
            sansBoss.attackTimer = 1.15;
            sfx.sansLaser();
            const baseAng = Math.atan2(player.y - sansBoss.y, player.x - sansBoss.x);
            for (let k = -2; k <= 2; k++) {
                const a = baseAng + k * 0.25;
                enemyBullets.push({ x: sansBoss.x, y: sansBoss.y, vx: Math.cos(a) * 380, vy: Math.sin(a) * 380, radius: 7, damage: 7.5, color: "#38bdf8", life: 3.5 });
            }
        }
    }

    // Rương kho báu & Chữ nổi & Tia sét
    for (let i = chests.length - 1; i >= 0; i--) {
        const ch = chests[i];
        ch.life -= dt;
        if (player.alive && Math.hypot(player.x - ch.x, player.y - ch.y) <= player.radius + ch.radius + 8) {
            collectChest(ch);
            chests.splice(i, 1);
            continue;
        }
        if (ch.life <= 0) chests.splice(i, 1);
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
        floatingTexts[i].y -= 28 * dt;
        floatingTexts[i].life -= dt;
        if (floatingTexts[i].life <= 0) floatingTexts.splice(i, 1);
    }
    for (let i = lightningFX.length - 1; i >= 0; i--) {
        lightningFX[i].life -= dt;
        if (lightningFX[i].life <= 0) lightningFX.splice(i, 1);
    }

    // Sinh quái & Kiểm tra mốc Boss / Sans / Rèn luyện
    if (score >= nextBossScore && bosses.length === 0) {
        nextBossScore += 1000;
        spawnBoss();
    }
    if (score >= 8000 && !sansSpawned) {
        spawnSansBoss();
    }
    if (elapsedTime >= nextTrainingTime) {
        nextTrainingTime += 90;
        openTrainingScreen();
    }

    spawnEnemyTimer += dt;
    let spawnInterval = Math.max(0.28, 1.15 - elapsedTime * 0.0025);
    if ((skillLevels.devil_pact || 0) > 0) spawnInterval *= 0.5;
    if (hasEffectiveEquip("uncommon_easy")) spawnInterval *= 1.33;

    if (spawnEnemyTimer >= spawnInterval && enemies.length < 130) {
        spawnEnemyTimer = 0;
        spawnEnemy();
    }
}
function drawWorld() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const camX = player.x - canvas.width / 2;
    const camY = player.y - canvas.height / 2;

    // Lưới nền
    ctx.save();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
    ctx.lineWidth = 1;
    const grid = 64;
    const startX = -((camX % grid) + grid) % grid;
    const startY = -((camY % grid) + grid) % grid;
    for (let x = startX; x < canvas.width; x += grid) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = startY; y < canvas.height; y += grid) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.translate(-camX, -camY);

    // Vùng làm chậm của Robot băng
    if (freezeBot) {
        ctx.beginPath();
        ctx.arc(freezeBot.x, freezeBot.y, freezeBot.slowRadius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
        ctx.fill();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
        ctx.stroke();
    }

    // Vùng 500px của Tháp Phòng Thủ & Tháp Hấp Thụ
    enemies.forEach((e) => {
        if (e.type === "defense_tower" || e.type === "absorb_tower") {
            ctx.beginPath();
            ctx.arc(e.x, e.y, 500, 0, Math.PI * 2);
            ctx.strokeStyle = e.type === "defense_tower" ? "rgba(59, 130, 246, 0.22)" : "rgba(139, 92, 246, 0.25)";
            ctx.lineWidth = 2;
            ctx.setLineDash([8, 6]);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    });

    // Vòng lời nguyền Phù thủy
    witchMarks.forEach((wm) => {
        ctx.beginPath();
        ctx.arc(wm.x, wm.y, wm.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(147, 51, 234, 0.25)";
        ctx.fill();
        ctx.strokeStyle = "#c084fc";
        ctx.lineWidth = 2;
        ctx.stroke();
    });

    // Rương kho báu (Rương 2 sao viền xanh dương, Rương 3 sao viền vàng)
    chests.forEach((ch) => {
        ctx.save();
        ctx.translate(ch.x, ch.y);
        ctx.fillStyle = "#b45309";
        ctx.fillRect(-14, -11, 28, 22);
        ctx.fillStyle = "#f59e0b";
        ctx.fillRect(-14, -3, 28, 5);
        if ((ch.tier || 0) >= 3) {
            ctx.strokeStyle = "#facc15";
            ctx.lineWidth = 3.5;
            ctx.shadowColor = "#facc15";
            ctx.shadowBlur = 12;
            ctx.strokeRect(-16, -13, 32, 26);
        } else if ((ch.tier || 0) === 2) {
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 3;
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = 10;
            ctx.strokeRect(-16, -13, 32, 26);
        } else {
            ctx.strokeStyle = "#fde68a";
            ctx.lineWidth = 1.5;
            ctx.strokeRect(-14, -11, 28, 22);
        }
        ctx.restore();
    });

    // Đặt bom & Bù nhìn & Thiên thạch
    landmines.forEach((m) => {
        ctx.beginPath();
        ctx.arc(m.x, m.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#dc2626";
        ctx.fill();
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2;
        ctx.stroke();
    });

    scarecrows.forEach((sc) => {
        ctx.save();
        ctx.translate(sc.x, sc.y);
        ctx.fillStyle = "#d97706";
        ctx.beginPath(); ctx.arc(0, 0, sc.radius, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(`🌾 ${Math.ceil(sc.hp)}`, 0, -sc.radius - 6);
        ctx.restore();
    });

    meteors.forEach((m) => {
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        if (!m.exploded) {
            ctx.fillStyle = "rgba(239, 68, 68, 0.16)";
            ctx.fill();
            ctx.strokeStyle = "#ef4444";
            ctx.lineWidth = 2;
            ctx.stroke();
        } else {
            ctx.fillStyle = `rgba(249, 115, 22, ${Math.max(0, m.fade)})`;
            ctx.fill();
        }
    });

    // Vẽ Quái vật (Kẻ hủy diệt 7 cánh 6 nòng xoay tròn, quái cường hóa viền đỏ, 5 quái mới)
    enemies.forEach((e) => {
        ctx.save();
        ctx.translate(e.x, e.y);

        if (e.type === "destroyer") {
            ctx.save();
            ctx.rotate(e.spinAngle);
            // Phi tiêu 7 cánh
            ctx.beginPath();
            for (let p = 0; p < 14; p++) {
                const r = p % 2 === 0 ? e.radius + 8 : e.radius * 0.55;
                const a = (p * Math.PI) / 7;
                if (p === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
                else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            ctx.closePath();
            ctx.fillStyle = e.color;
            ctx.fill();
            ctx.strokeStyle = e.empowered ? "#ff0000" : "#fecdd3";
            ctx.lineWidth = e.empowered ? 4 : 2;
            ctx.stroke();

            // 6 nòng súng xoay tròn
            for (let b = 0; b < 6; b++) {
                ctx.save();
                ctx.rotate((b * Math.PI) / 3);
                ctx.fillStyle = "#1e293b";
                ctx.fillRect(e.radius * 0.4, -3.5, e.radius * 0.75, 7);
                ctx.restore();
            }
            ctx.restore();
        } else if (e.isTower) {
            ctx.fillStyle = e.color;
            ctx.fillRect(-e.radius, -e.radius, e.radius * 2, e.radius * 2);
            ctx.strokeStyle = e.empowered ? "#ef4444" : "#ffffff";
            ctx.lineWidth = e.empowered ? 4 : 2;
            ctx.strokeRect(-e.radius, -e.radius, e.radius * 2, e.radius * 2);
            if (e.type === "absorb_tower" && e.absorbedCount > 0) {
                ctx.fillStyle = "#fff";
                ctx.font = "bold 11px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(`${e.absorbedCount}/18`, 0, 4);
            }
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
            ctx.fillStyle = e.color;
            ctx.fill();
            if (e.empowered) {
                ctx.strokeStyle = "#ff0000";
                ctx.lineWidth = 4;
                ctx.stroke();
            } else if (e.type === "weakness_seeker") {
                ctx.strokeStyle = "#fef08a";
                ctx.lineWidth = 3;
                ctx.stroke();
            }
        }

        // Thanh máu nhỏ trên đầu quái
        if (e.hp < e.maxHp) {
            const bw = Math.max(24, e.radius * 1.6);
            ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
            ctx.fillRect(-bw / 2, -e.radius - 10, bw, 4);
            ctx.fillStyle = "#22c55e";
            ctx.fillRect(-bw / 2, -e.radius - 10, bw * Math.max(0, e.hp / e.maxHp), 4);
        }
        ctx.restore();
    });
    // Vẽ Boss & Sans
    bosses.forEach((b) => {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.beginPath(); ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#991b1b"; ctx.fill();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(b.name, 0, -b.radius - 10);
        ctx.restore();
    });

    if (sansBoss) {
        ctx.save();
        ctx.translate(sansBoss.x, sansBoss.y);
        ctx.beginPath(); ctx.arc(0, 0, sansBoss.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#f8fafc"; ctx.fill();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = "#38bdf8"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(`SANS (${Math.ceil(sansBoss.hp)})`, 0, -sansBoss.radius - 12);
        ctx.restore();
    }

    // Đồng minh: Robot vàng, Robot băng, Robot máu, Mini Drone, Phân thân
    goldenRobots.forEach((r) => {
        ctx.beginPath(); ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#facc15"; ctx.fill();
    });
    if (freezeBot) {
        ctx.beginPath(); ctx.arc(freezeBot.x, freezeBot.y, freezeBot.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#38bdf8"; ctx.fill();
    }
    bloodRobots.forEach((br) => {
        ctx.beginPath(); ctx.arc(br.x, br.y, 15, 0, Math.PI * 2);
        ctx.fillStyle = "#f43f5e"; ctx.fill();
        ctx.strokeStyle = "#fecdd3"; ctx.lineWidth = 2; ctx.stroke();
    });
    const renderDrones = drone ? [drone, ...extraDrones] : [...extraDrones];
    renderDrones.forEach((d) => {
        ctx.beginPath(); ctx.arc(d.x, d.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = "#7dd3fc"; ctx.fill();
    });
    clones.forEach((c) => {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.globalAlpha = 0.8;
        ctx.beginPath(); ctx.arc(0, 0, c.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#22d3ee"; ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
    });

    // Vẽ Người chơi & Nòng súng
    if (player.alive) {
        ctx.save();
        ctx.translate(player.x, player.y);
        if (activeEffects.shield > 0) {
            ctx.beginPath(); ctx.arc(0, 0, player.radius + 14, 0, Math.PI * 2);
            ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.stroke();
        }
        getPlayerBarrelAngles(player.angle).forEach((ang) => {
            ctx.save();
            ctx.rotate(ang);
            ctx.fillStyle = "#94a3b8";
            ctx.fillRect(6, -4, 18, 8);
            ctx.restore();
        });
        ctx.beginPath(); ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
        ctx.fillStyle = activeEffects.god > 0 || activeEffects.buddhaTimer > 0 ? "#facc15" : "#00d2ff";
        ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.restore();
    }

    // Đạn, Tia sét, Sóng chém & Chữ nổi
    bullets.forEach((b) => {
        ctx.beginPath(); ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = b.color; ctx.fill();
    });
    enemyBullets.forEach((eb) => {
        ctx.beginPath(); ctx.arc(eb.x, eb.y, eb.radius, 0, Math.PI * 2);
        ctx.fillStyle = eb.color; ctx.fill();
    });
    reaperSlashes.forEach((rs) => {
        ctx.save(); ctx.translate(rs.x, rs.y); ctx.rotate(rs.angle);
        ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(0, 0, rs.radius, -0.9, 0.9); ctx.stroke();
        ctx.restore();
    });
    lightningFX.forEach((lx) => {
        ctx.strokeStyle = lx.color; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(lx.x1, lx.y1); ctx.lineTo(lx.x2, lx.y2); ctx.stroke();
    });
    floatingTexts.forEach((ft) => {
        ctx.fillStyle = ft.color; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(ft.text, ft.x, ft.y);
    });

    ctx.restore();
    // Mũi tên chỉ hướng Kẻ tìm điểm yếu nếu ở ngoài màn hình
    enemies.forEach((e) => {
        if (e.type !== "weakness_seeker" || e.hp <= 0) return;
        const sx = e.x - camX;
        const sy = e.y - camY;
        if (sx >= 20 && sx <= canvas.width - 20 && sy >= 20 && sy <= canvas.height - 20) return;
        const ang = Math.atan2(e.y - player.y, e.x - player.x);
        const ax = canvas.width / 2 + Math.cos(ang) * (canvas.width / 2 - 42);
        const ay = canvas.height / 2 + Math.sin(ang) * (canvas.height / 2 - 42);
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(ang);
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.moveTo(16, 0); ctx.lineTo(-10, -10); ctx.lineTo(-5, 0); ctx.lineTo(-10, 10);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    });

    drawSkillHudOverlay();
}

function drawSkillHudOverlay() {
    const { passives, actives } = getSkillSlotList();
    const slotSize = 46;
    const gap = 8;
    const startX = 18;
    let y = canvas.height - 125;

    ctx.save();
    ctx.font = "bold 11px sans-serif";

    passives.forEach((p, idx) => {
        const x = startX + idx * (slotSize + gap);
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(x, y, slotSize, slotSize);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, slotSize, slotSize);
        ctx.fillStyle = "#f8fafc";
        ctx.textAlign = "center";
        ctx.fillText(p.name.slice(0, 6), x + slotSize / 2, y + 22);
        ctx.fillStyle = "#facc15";
        ctx.fillText("★".repeat(p.level), x + slotSize / 2, y + 38);
    });

    y += slotSize + 10;
    actives.forEach((a, idx) => {
        const x = startX + idx * (slotSize + gap);
        ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
        ctx.fillRect(x, y, slotSize, slotSize);
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, slotSize, slotSize);

        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText(`[${idx + 1}]`, x + slotSize / 2, y + 14);
        ctx.fillText(a.name.slice(0, 6), x + slotSize / 2, y + 28);

        const st = activeStates[a.id];
        if (a.id === "dash") {
            ctx.fillStyle = "#38bdf8";
            ctx.textAlign = "right";
            ctx.fillText(`x${dashState.charges}`, x + slotSize - 4, y + slotSize - 4);
        } else if (a.id === "meteor") {
            ctx.fillStyle = "#f97316";
            ctx.textAlign = "right";
            ctx.fillText(`x${meteorState.charges}`, x + slotSize - 4, y + slotSize - 4);
        } else if (st && st.cooldown > 0) {
            ctx.fillStyle = "rgba(0,0,0,0.65)";
            ctx.fillRect(x, y, slotSize, slotSize);
            ctx.fillStyle = "#f87171";
            ctx.textAlign = "center";
            ctx.fillText(`${st.cooldown.toFixed(1)}s`, x + slotSize / 2, y + 32);
        }
    });

    ctx.restore();
}

function updateHudBars() {
    if (healthFill && healthText) {
        const pct = Math.max(0, Math.min(100, (player.hp / Math.max(1, player.maxHp)) * 100));
        healthFill.style.width = `${pct}%`;
        healthText.textContent = `${Math.ceil(player.hp)} / ${Math.ceil(player.maxHp)}`;
    }
    if (energyFill) {
        const epct = Math.max(0, Math.min(100, (player.energy / Math.max(1, player.maxEnergy)) * 100));
        energyFill.style.width = `${epct}%`;
    }
    if (timeEl) {
        const mins = Math.floor(elapsedTime / 60);
        const secs = Math.floor(elapsedTime % 60);
        timeEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
}

function gameLoop(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (gameRunning && !gamePaused) {
        elapsedTime += dt;
        updatePlayer(dt);
        updateSkillsAndAllies(dt);
        updateEnemies(dt);
        updateProjectilesAndBosses(dt);
        updateHudBars();
    }
    if (gameRunning) drawWorld();
    requestAnimationFrame(gameLoop);
}

function startNewRun() {
    player.x = 0; player.y = 0;
    player.baseMaxHp = 10;
    player.maxHp = 10; player.hp = 10;
    player.maxEnergy = 100; player.energy = 100;
    player.alive = true; player.invuln = 0;

    score = 0; elapsedTime = 0;
    nextSkillScore = 40; nextBossScore = 1000; nextTrainingTime = 90;
    pendingSkillChoices = 0; pendingTrainingChoices = 0; skillRerollCharges = 0;
    devilPactBlocked = false; victoryAchieved = false; sansSpawned = false;
    sansBoss = null; freezeBot = null; drone = null;

    bullets.length = 0; enemyBullets.length = 0; enemies.length = 0; bosses.length = 0;
    chests.length = 0; goldenRobots.length = 0; bloodRobots.length = 0; extraDrones.length = 0;
    clones.length = 0; landmines.length = 0; scarecrows.length = 0; meteors.length = 0;
    floatingTexts.length = 0; lightningFX.length = 0; witchMarks.length = 0; reaperSlashes.length = 0;

    Object.keys(skillLevels).forEach((k) => delete skillLevels[k]);
    Object.keys(activeStates).forEach((k) => delete activeStates[k]);
    Object.assign(trainingStats, { hpCount: 0, regenRate: 0, regenTimer: 0, bonusDamage: 0, bonusSpeed: 0, bonusEnergy: 0, luckLevel: 0, armor: 0, dodge: 0 });
    Object.assign(activeEffects, { gatling: 0, god: 0, timestop: 0, shield: 0, shieldHp: 0, juice: 0, juiceMult: 1, juiceBonusHp: 0, buddhaTimer: 0, curseSealTimer: 0, devilPactApplied: false });
    for (let i = 0; i < 5; i++) { inventoryBag[i] = null; equippedItems[i] = null; }

    scoreEl.textContent = "0";
    renderInventoryUI();
    gameOverScreen.classList.add("hidden");
    pauseScreen.classList.add("hidden");
    mainMenu.classList.add("hidden");
    document.body.classList.remove("in-menu");
    gameRunning = true;
    gamePaused = false;
    lastTime = performance.now();
}

window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener("mousedown", (e) => {
    if (e.button === 0) performClickToWinShot();
    if (e.button === 2) mouse.right = true;
});
window.addEventListener("mouseup", (e) => { if (e.button === 2) mouse.right = false; });
window.addEventListener("contextmenu", (e) => e.preventDefault());

window.addEventListener("keydown", (e) => {
    keys[e.code] = true;
    if (e.code === "KeyQ") triggerActiveSkill("dash");
    if (["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7"].includes(e.code)) {
        const idx = Number(e.code.replace("Digit", "")) - 1;
        const { actives } = getSkillSlotList();
        if (actives[idx]) triggerActiveSkill(actives[idx].id);
    }
    if (e.code === "Escape" && gameRunning) {
        gamePaused = !gamePaused;
        pauseScreen.classList.toggle("hidden", !gamePaused);
    }
});
window.addEventListener("keyup", (e) => { keys[e.code] = false; });

if (offlineBtn) offlineBtn.addEventListener("click", () => { isOnline = false; startNewRun(); });
if (restartBtn) restartBtn.addEventListener("click", startNewRun);
if (resumeBtn) resumeBtn.addEventListener("click", () => { gamePaused = false; pauseScreen.classList.add("hidden"); lastTime = performance.now(); });
if (pauseBtn) pauseBtn.addEventListener("click", () => { if (gameRunning) { gamePaused = true; pauseScreen.classList.remove("hidden"); } });
if (gameOverMenuBtn) gameOverMenuBtn.addEventListener("click", () => { gameRunning = false; gameOverScreen.classList.add("hidden"); mainMenu.classList.remove("hidden"); document.body.classList.add("in-menu"); });
if (exitGameBtn) exitGameBtn.addEventListener("click", () => { gameRunning = false; pauseScreen.classList.add("hidden"); mainMenu.classList.remove("hidden"); document.body.classList.add("in-menu"); });
if (pauseExitBtn) pauseExitBtn.addEventListener("click", () => { gameRunning = false; pauseScreen.classList.add("hidden"); mainMenu.classList.remove("hidden"); document.body.classList.add("in-menu"); });

requestAnimationFrame(gameLoop);
