// ============================================
// SURVIVAL SHOOTER - SCRIPT.JS
// PHẦN 1/5: KHỞI TẠO + KỸ NĂNG + GIAO DIỆN
// ============================================

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
let gameAudio = null;

function initGameAudio() {

    if (!gameAudio) {
        gameAudio = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (gameAudio.state === 'suspended') {
        gameAudio.resume();
    }
}

function playBossAppearSound() {

    if (!gameAudio) return;

    if (gameAudio.state === 'suspended') {
        gameAudio.resume();
    }

    const now = gameAudio.currentTime;

    // Tiếng trống trầm
    const boom = gameAudio.createOscillator();
    const boomGain = gameAudio.createGain();

    boom.type = 'sine';

    boom.frequency.setValueAtTime(100, now);
    boom.frequency.exponentialRampToValueAtTime(35, now + 0.8);

    boomGain.gain.setValueAtTime(0.001, now);
    boomGain.gain.linearRampToValueAtTime(0.4, now + 0.04);
    boomGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    boom.connect(boomGain);
    boomGain.connect(gameAudio.destination);

    boom.start(now);
    boom.stop(now + 1.2);

    // Âm thanh cảnh báo dâng cao
    const alarm = gameAudio.createOscillator();
    const alarmGain = gameAudio.createGain();

    alarm.type = 'sawtooth';

    alarm.frequency.setValueAtTime(130, now);
    alarm.frequency.exponentialRampToValueAtTime(520, now + 0.7);

    alarmGain.gain.setValueAtTime(0.001, now);
    alarmGain.gain.linearRampToValueAtTime(0.12, now + 0.15);
    alarmGain.gain.exponentialRampToValueAtTime(0.001, now + 1);

    alarm.connect(alarmGain);
    alarmGain.connect(gameAudio.destination);

    alarm.start(now);
    alarm.stop(now + 1);
}

function playLightningSound(type) {

    if (!gameAudio || gameAudio.state !== 'running') return;

    const now = gameAudio.currentTime;

    const oscillator = gameAudio.createOscillator();
    const gain = gameAudio.createGain();

    oscillator.connect(gain);
    gain.connect(gameAudio.destination);

    if (type === 'witch') {

        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(180, now);
        oscillator.frequency.exponentialRampToValueAtTime(45, now + 0.3);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

        oscillator.start(now);
        oscillator.stop(now + 0.36);

    } else {

        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(1100, now);
        oscillator.frequency.exponentialRampToValueAtTime(180, now + 0.16);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.13, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

        oscillator.start(now);
        oscillator.stop(now + 0.21);
    }
}
const $ = id => document.getElementById(id);

const scoreEl = $('score');
const timeEl = $('time');
const bestEl = $('best');
const healthFill = $('healthFill');
const healthText = $('healthText');
const energyFill = $('energyFill');
const gameOverEl = $('gameOver');
const finalScoreEl = $('finalScore');
const skillScreen = $('skillScreen');
const skillCards = $('skillCards');
const skipSkillBtn = $('skipSkill');
const restartBtn = $('restartBtn');

let W = 0, H = 0, dpr = 1;

function resize() {
    const r = canvas.getBoundingClientRect();

    W = r.width;
    H = r.height;

    dpr = window.devicePixelRatio || 1;

    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resize);
resize();

// ============================================
// 1. BIẾN GAME
// ============================================

const BEST_KEY = 'survivalBestScore';

let bestScore = Number(localStorage.getItem(BEST_KEY)) || 0;

let score = 0;
let elapsed = 0;

let running = true;
let paused = false;
let ended = false;
let gameStarted = false;
let autoShootCD = 0;
let lastTime = 0;
let nextSkillScore = 40;

let keys = {};
let mouseX = W / 2;
let mouseY = H / 2;
let rightMouse = false;

let player;

let bullets = [];
let enemyBullets = [];
let enemies = [];
let bosses = [];
let chests = [];

let minions = [];
let goldenRobots = [];

let floatingTexts = [];
let lightningFX = [];
let witchMarks = [];

let freezeBot = null;
let drone = null;
let bossBar = null;

let skillLevels = {};
let activeStates = {};
let activeEffects = [];
let dashState = null;

let bossQueue = [];
let bossSpawned = new Set();

let timers = {
    normal: 1,

    gun: 5,
    scythe: 8,
    tanker: 10,
    witch: 10,
    cowboy: 0,
    knight: 0,
    destroyer: 0,
    summoner: 0,

    guardian: 3,
    freeze: 10,
    chest: 5,
    regen: 10,
    lightning: 3
};

let killCountForSacrifice = 0;
let killCountForScore = 0;
let lightningKillCount = 0;
let clickCount = 0;

let clickCD = 0;
let timeStop = 0;
let auraTime = 0;
let robotBoost = 0;

// ============================================
// 2. NGƯỜI CHƠI
// ============================================

function newPlayer() {
    return {
        x: 0,
        y: 0,

        radius: 16,

        hp: 1,
        maxHp: 1,

        speed: 230,

        energy: 100,
        maxEnergy: 100,

        angle: 0,

        shootCD: 0,
        hurtCD: 0,
        invuln: 0
    };
}

player = newPlayer();

// ============================================
// 3. DANH SÁCH KỸ NĂNG
// ============================================

const SKILLS = {

    sacrifice: {
        name: 'HIẾN TẾ',
        type: 'passive',
        max: 3,
        desc: [
            'Mỗi 3 mạng bắn thêm 3 viên đạn.',
            'Mỗi 3 mạng bắn thêm 6 viên đạn.',
            'Mỗi 5 mạng bắn 1 đạn lớn, đạn tách thành 6 viên.'
        ]
    },

    click: {
        name: 'CLICK TO WIN',
        type: 'active',
        max: 2,
        desc: [
            'Nhấn chuột trái bắn 1 viên; hồi chiêu 0,25 giây.',
            'Mỗi 10 lần nhấn triệu hồi 1 đồng minh vàng.'
        ]
    },

    health: {
        name: 'TĂNG MÁU',
        type: 'passive',
        max: 3,
        desc: [
            'Tăng 1 máu tối đa.',
            'Hồi 0,1 máu mỗi 10 giây.',
            'Hồi 0,1 máu mỗi 5 giây.'
        ]
    },

    score: {
        name: 'TĂNG ĐIỂM',
        type: 'passive',
        max: 3,
        desc: [
            'Mỗi 3 mạng nhận thêm 1 điểm.',
            'Mỗi mạng nhận thêm 1 điểm.',
            'Mỗi mạng nhận thêm 3 điểm.'
        ]
    },

    devil: {
        name: 'GIAO KÈO VỚI QUỶ',
        type: 'passive',
        max: 1,
        desc: [
            'Máu tối đa, tốc độ, tốc độ bắn và hồi năng lượng x2; quái xuất hiện nhiều hơn và máu quái x2.'
        ]
    },

    treasure: {
        name: 'RƯƠNG KHO BÁU',
        type: 'passive',
        max: 3,
        desc: [
            'Có cơ hội xuất hiện rương.',
            'Rương xuất hiện thường xuyên hơn.',
            'Quái chết có cơ hội rơi rương.'
        ]
    },

    guardian: {
        name: 'HỘ VỆ',
        type: 'passive',
        max: 3,
        desc: [
            'Triệu hồi đồng minh vàng mỗi 3 giây.',
            'Có FreezeBot làm chậm quái trong bán kính 250.',
            'Có Mini Drone hỗ trợ bắn.'
        ]
    },

    lightning: {
        name: 'SẤM SÉT',
        type: 'passive',
        max: 3,
        desc: [
            'Mỗi 3 giây sét đánh 3 quái.',
            'Mỗi giây sét đánh 3 quái.',
            'Mỗi 10 mạng do sét, sét mạnh đánh quái nhiều máu nhất.'
        ]
    },

    bounce: {
        name: 'ĐẠN NẢY',
        type: 'passive',
        max: 3,
        desc: [
            'Đạn nảy thêm 1 lần.',
            'Đạn nảy thêm 2 lần.',
            'Đạn nảy thêm 3 lần.'
        ]
    },

    gatling: {
        name: 'GATLING GUN',
        type: 'active',
        max: 3,
        desc: [
            'Bắn 10 viên phía trước trong 3 giây; hồi 10 giây.',
            'Bắn 45 viên hình quạt 90° trong 5 giây, tầm 500; hồi 15 giây.',
            'Bắn 100 viên vòng tròn trong 5 giây; hồi 30 giây.'
        ]
    },

    dash: {
        name: 'DASH',
        type: 'active',
        max: 3,
        desc: [
            'Lướt nhanh về phía trước.',
            'Lướt xa hơn và bất tử khi lướt.',
            'Lướt xa hơn, bất tử và hạ quái trên đường đi.'
        ]
    },

    invincible: {
        name: 'BẤT TỬ',
        type: 'active',
        max: 3,
        desc: [
            'Bất tử 3 giây; hồi 18 giây.',
            'Bất tử 7 giây; hồi 18 giây.',
            'Bất tử 13 giây, hào quang hạ quái; hồi 50 giây.'
        ]
    },

    robots: {
        name: 'TRIỆU HỒI ROBOT',
        type: 'active',
        max: 3,
        desc: [
            'Triệu hồi 3 robot vàng; hồi 10 giây.',
            'Triệu hồi 4 robot vàng và 1 Mini Drone.',
            'Triệu hồi 4 robot vàng, 1 Mini Drone; robot bắn nhanh x2 trong 10 giây; hồi 30 giây.'
        ]
    },

    timestop: {
        name: 'NGƯNG ĐỌNG THỜI GIAN',
        type: 'active',
        max: 3,
        desc: [
            'Đóng băng quái và đạn quái 3 giây.',
            'Đóng băng quái và đạn quái 6 giây.',
            'Đóng băng quái và đạn quái 10 giây; hồi 20 giây.'
        ]
    }

};

const level = id => skillLevels[id] || 0;

const idsOf = type =>
    Object.keys(skillLevels).filter(id =>
        skillLevels[id] > 0 &&
        SKILLS[id].type === type
    );

// ============================================
// 4. GIAO DIỆN Ô KỸ NĂNG
// ============================================

const slotBox = document.createElement('div');

slotBox.id = 'skillSlotContainer';

slotBox.style.cssText =
    'position:absolute;left:18px;bottom:72px;z-index:25;' +
    'display:flex;flex-direction:column;gap:6px;';

$('game').appendChild(slotBox);

function makeRow(color) {
    const row = document.createElement('div');

    row.style.cssText = 'display:flex;gap:5px;';

    for (let i = 0; i < 4; i++) {
        const s = document.createElement('div');

        s.style.cssText =
            `width:43px;height:43px;box-sizing:border-box;` +
            `border:2px solid ${color};border-radius:8px;` +
            `background:#101827cc;color:white;` +
            `display:flex;align-items:center;justify-content:center;` +
            `font-weight:bold;position:relative;overflow:hidden;`;

        row.appendChild(s);
    }

    return row;
}

const passiveRow = makeRow('#ff5555');
const activeRow = makeRow('#399dff');

slotBox.append(passiveRow, activeRow);

const tooltip = document.createElement('div');

tooltip.style.cssText =
    'display:none;position:fixed;z-index:9999;' +
    'background:#101827;color:white;border:1px solid #64748b;' +
    'border-radius:8px;padding:9px 12px;max-width:250px;' +
    'font:13px/1.45 Arial;pointer-events:none;';

document.body.appendChild(tooltip);

// ============================================
// 5. CẬP NHẬT Ô KỸ NĂNG
// ============================================

function updateSlots() {

    for (const [row, type] of [
        [passiveRow, 'passive'],
        [activeRow, 'active']
    ]) {

        [...row.children].forEach(s => {
            s.innerHTML = '';
            s._id = null;
            s._overlay = null;
            s.onclick = null;
            s.style.cursor = 'default';
        });

        idsOf(type).slice(0, 4).forEach((id, i) => {

            const s = row.children[i];
            const lv = level(id);

            s._id = id;

            const icons = {
                click: 'C',
                gatling: 'G',
                dash: 'D',
                invincible: 'I',
                robots: 'R',
                timestop: 'T'
            };

            const icon = document.createElement('span');

            icon.textContent = icons[id] || '★';
            icon.style.zIndex = '2';

            s.appendChild(icon);

            if (type === 'active') {

                const key = document.createElement('small');

                key.textContent = idsOf('active').indexOf(id) + 1;

                key.style.cssText =
                    'position:absolute;top:1px;left:3px;' +
                    'font-size:10px;z-index:3;';

                s.appendChild(key);

                if (id !== 'click') {
                    s.style.cursor = 'pointer';
                    s.onclick = () => useActive(id);
                }

                const overlay = document.createElement('div');

                overlay.style.cssText =
                    'position:absolute;inset:0;background:#000a;' +
                    'transform-origin:top;z-index:1;' +
                    'pointer-events:none;';

                s.appendChild(overlay);
                s._overlay = overlay;
            }

            s.onmouseenter = e => {
                tooltip.innerHTML =
                    `<b>${SKILLS[id].name}</b><br>` +
                    `Cấp ${lv} ★<br>${SKILLS[id].desc[lv - 1]}`;

                tooltip.style.display = 'block';

                tooltip.style.left =
                    Math.min(e.clientX + 12, innerWidth - 270) + 'px';

                tooltip.style.top =
                    Math.min(e.clientY + 12, innerHeight - 130) + 'px';
            };

            s.onmouseleave = () => {
                tooltip.style.display = 'none';
            };

        });
    }

    updateCooldownUI();
}

function updateCooldownUI() {

    [...activeRow.children].forEach(s => {

        if (!s._id || !s._overlay) return;

        const st = activeStates[s._id];

        let r = 0;

        if (st) {
            r = s._id === 'dash'
                ? (st.recharge > 0 ? st.recharge / 7 : 0)
                : (st.maxCD > 0 ? st.cd / st.maxCD : 0);
        }

        s._overlay.style.transform =
            `scaleY(${Math.max(0, Math.min(1, r))})`;
    });
}

// ============================================
// 6. CHỌN KỸ NĂNG
// ============================================

function availableSkills() {

    return Object.keys(SKILLS).filter(id => {

        const lv = level(id);
        const type = SKILLS[id].type;

        if (lv >= SKILLS[id].max) return false;

        if (lv > 0) return true;

        return idsOf(type).length < 4;
    });
}

function shuffleArray(arr) {

    for (let i = arr.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
}

function openSkillSelection(bossReward = false) {

    if (ended || paused) return;

    const options = availableSkills();

    if (!options.length) return;

    paused = true;

    skillScreen.classList.remove('hidden');
    skillCards.innerHTML = '';

    shuffleArray(options);

    options.slice(0, 3).forEach(id => {

        const lv = level(id);

        const card = document.createElement('div');

        card.className = 'skill-card';

        card.innerHTML = `
            <h3>${SKILLS[id].name}</h3>
            <p>${SKILLS[id].type === 'passive' ? 'BỊ ĐỘNG' : 'CHỦ ĐỘNG'}</p>
            <p>Cấp hiện tại: ${lv} ★</p>
            <p>${SKILLS[id].desc[lv]}</p>
            <button>CHỌN</button>
        `;

        card.onclick = () => chooseSkill(id, bossReward);

        skillCards.appendChild(card);
    });
}

function chooseSkill(id, bossReward = false) {

    if (!SKILLS[id] || level(id) >= SKILLS[id].max) return;

    const oldMax = player.maxHp;

    skillLevels[id] = level(id) + 1;

    if (id === 'health' || id === 'devil') {

        player.maxHp =
            (1 + level('health')) *
            (level('devil') ? 2 : 1);

        if (id === 'health') {
            player.hp += player.maxHp - oldMax;
        }

        player.hp = Math.min(player.hp, player.maxHp);
    }

    if (id === 'guardian' && level(id) >= 2 && !freezeBot) {
        makeFreezeBot();
    }

    if (id === 'guardian' && level(id) >= 3) {
        makeDrone();
    }

    if (id === 'robots' && level(id) >= 2) {
       makeDrone();
    }

    if (id === 'dash' && !activeStates.dash) {
        activeStates.dash = {
            charges: 3,
            max: 3,
            recharge: 0
        };
    }

    if (
        id !== 'dash' &&
        SKILLS[id].type === 'active' &&
        !activeStates[id]
    ) {
        activeStates[id] = {
            cd: 0,
            maxCD: 0
        };
    }

    updateSlots();

    skillScreen.classList.add('hidden');
    paused = false;

    if (!bossReward && score >= nextSkillScore) {
        nextSkillScore = score + 40;
    }
}

function closeSkillSelection() {

    skillScreen.classList.add('hidden');

    paused = false;

    nextSkillScore = Math.max(
        nextSkillScore,
        score + 40
    );
}

if (skipSkillBtn) {
    skipSkillBtn.addEventListener('click', closeSkillSelection);
}

// ============================================
// HẾT PHẦN 1/5
// Chưa chạy game cho đến khi dán đủ 5 phần.
// ============================================
// ============================================
// SURVIVAL SHOOTER
// PHẦN 2/5: ĐIỀU KHIỂN + QUÁI + ĐỒNG MINH
// ============================================

// ============================================
// 7. ĐIỀU KHIỂN
// ============================================

window.addEventListener('keydown', e => {

    const k = e.key.toLowerCase();

    keys[k] = true;

    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        e.preventDefault();
    }

    if (!paused && !ended && /^[1-4]$/.test(k)) {

        const id = idsOf('active')[Number(k) - 1];

        if (id && id !== 'click') {
            useActive(id);
        }
    }
});

window.addEventListener('keyup', e => {
    keys[e.key.toLowerCase()] = false;
});

canvas.addEventListener('mousemove', e => {

    const r = canvas.getBoundingClientRect();

    mouseX = e.clientX - r.left;
    mouseY = e.clientY - r.top;

    player.angle = Math.atan2(
        mouseY - H / 2,
        mouseX - W / 2
    );
});

canvas.addEventListener('mousedown', e => {

    if (e.button === 2) {
        rightMouse = true;
        return;
    }

    if (e.button === 0 && !paused && !ended) {
initGameAudio();
startMusic();
        const r = canvas.getBoundingClientRect();

        mouseX = e.clientX - r.left;
        mouseY = e.clientY - r.top;

        player.angle = Math.atan2(
            mouseY - H / 2,
            mouseX - W / 2
        );

        // Chỉ bắn thêm khi có kỹ năng Click
        if (level('click') >= 1) {
            useClick();
        }
    }
});

window.addEventListener('mouseup', e => {
    if (e.button === 2) rightMouse = false;
});

canvas.addEventListener('contextmenu', e => e.preventDefault());

// ============================================
// 8. TIỆN ÍCH
// ============================================

const rand = (a, b) => a + Math.random() * (b - a);

const dist = (a, b) =>
    Math.hypot(a.x - b.x, a.y - b.y);

function spawnPos() {

    const side = Math.floor(Math.random() * 4);
    const m = 90;

    if (side === 0) {
        return {
            x: player.x + rand(-W / 2, W / 2),
            y: player.y - H / 2 - m
        };
    }

    if (side === 1) {
        return {
            x: player.x + W / 2 + m,
            y: player.y + rand(-H / 2, H / 2)
        };
    }

    if (side === 2) {
        return {
            x: player.x + rand(-W / 2, W / 2),
            y: player.y + H / 2 + m
        };
    }

    return {
        x: player.x - W / 2 - m,
        y: player.y + rand(-H / 2, H / 2)
    };
}

function scaledHP(hp) {

    const bonusHP = Math.floor(score / 300);

    const devilMultiplier = level('devil') ? 2 : 1;

    return (hp + bonusHP) * devilMultiplier;
}

function addEnemy(o) {

    const hp = scaledHP(o.hp);

    enemies.push({
        ...o,
        hp,
        maxHp: hp
    });
}

// ============================================
// 9. TẠO QUÁI
// ============================================

function spawnEnemy() {

    const p = spawnPos();

    const bonusHP = Math.floor(score / 300);

    addEnemy({
        ...p,
        r: 15,
        speed: rand(75, 100),
        hp: 1 + bonusHP,
        type: 'normal',
        points: 1
    });
}

function spawnGun() {

    const p = spawnPos();

    addEnemy({
        ...p,
        r: 20,
        speed: 55,
        hp: 1,
        type: 'gun',
        cd: 1,
        points: 2
    });
}

function spawnScythe() {

    const p = spawnPos();

    addEnemy({
        ...p,
        r: 27,
        speed: 120,
        hp: 3,
        type: 'scythe',
        state: 'chase',
        wait: 2,
        dash: 0,
        dashSpeed: 650,
        attackRange: 350,
        angle: 0,
        hit: false,
        points: 3
    });
}

function spawnTanker() {

    const p = spawnPos();

    addEnemy({
        ...p,
        r: 34,
        speed: 35,
        hp: 10,
        type: 'tanker',
        points: 2
    });
}

function spawnWitch() {

    const p = spawnPos();

    addEnemy({
        ...p,
        r: 19,
        speed: 65,
        hp: 1,
        type: 'witch',
        cd: 2,
        points: 2
    });
}

function spawnCowboy() {

    const p = spawnPos();

    addEnemy({
        ...p,
        r: 18,
        speed: 75,
        hp: 2,
        type: 'cowboy',
        cd: 1,
        zig: 1,
        zigT: 0.5,
        points: 2
    });
}

function spawnKnight() {

    const p = spawnPos();

    addEnemy({
        ...p,
        r: 23,
        speed: 48,
        hp: 5,
        type: 'knight',
        shield: 25,
        heading: Math.atan2(
            player.y - p.y,
            player.x - p.x
        ),
        points: 3
    });
}

function spawnDestroyer(x, y) {

    addEnemy({
        x,
        y,
        r: 27,
        speed: 85,
        hp: 4,
        type: 'destroyer',
        cd: 1.2,
        rotation: rand(0, 6.28),
        points: 1
    });
}

function spawnDestroyerGroup() {

    const x = player.x;
    const y = player.y;

    spawnDestroyer(x - W / 2 - 100, y - H / 2 - 100);

    spawnDestroyer(x + W / 2 + 100, y - H / 2 - 100);

    spawnDestroyer(x - W / 2 - 100, y + H / 2 + 100);
}

function spawnSummoner() {

    const p = spawnPos();

    addEnemy({
        ...p,
        r: 20,
        speed: 42,
        hp: 1,
        type: 'summoner',
        cd: 5,
        points: 1
    });
}

function spawnSummonedType(x, y) {

    const n = Math.floor(Math.random() * 3);

    if (n === 0) {

        addEnemy({
            x, y,
            r: 18,
            speed: 75,
            hp: 2,
            type: 'cowboy',
            cd: 1,
            zig: 1,
            zigT: 0.5,
            points: 2
        });

    } else if (n === 1) {

        addEnemy({
            x, y,
            r: 23,
            speed: 48,
            hp: 5,
            type: 'knight',
            shield: 25,
            heading: Math.atan2(
                player.y - y,
                player.x - x
            ),
            points: 3
        });

    } else {

        spawnDestroyer(x, y);
    }
}

// ============================================
// 10. ĐỒNG MINH
// ============================================

function nearestEnemy(x, y) {

    let best = null;
    let bd = Infinity;

    for (const e of enemies) {

        const d = Math.hypot(e.x - x, e.y - y);

        if (e.hp > 0 && d < bd) {
            best = e;
            bd = d;
        }
    }

    return best;
}

function friendlyShot(x, y, target, damage = 1, speed = 550) {

    const a = Math.atan2(
        target.y - y,
        target.x - x
    );

    bullets.push({
        x,
        y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        r: 4,
        damage,
        life: 2,
        friendly: true,
        hit: []
    });
}

function summonMinion(temporary = false) {

    const a = rand(0, 6.28);

    minions.push({

        x: player.x + Math.cos(a) * 35,
        y: player.y + Math.sin(a) * 35,

        r: 10,

        hp: temporary ? 2 : 3,

        cd: 0,

        life: temporary ? 10 : Infinity,

        temporary
    });
}

function makeFreezeBot() {

    freezeBot = {
        x: player.x,
        y: player.y + 45,
        r: 17,
        hp: 1
    };
}

function makeDrone() {

    if (!drone) {
        drone = {
            x: player.x,
            y: player.y + 45,
            r: 9,
            cd: 0,
            angle: 0
        };
    }
}
// Robot vàng: 0.5 máu
function summonRobots(n) {

    for (let i = 0; i < n; i++) {

        const a = i * 6.28 / n;

        goldenRobots.push({

            x: player.x + Math.cos(a) * 55,
            y: player.y + Math.sin(a) * 55,

            r: 12,

            hp: 0.5,
            maxHp: 0.5,

            cd: 0,

            angle: a
        });
    }
}

function updateAllies(dt) {

    // Đồng minh của Hộ Vệ
    if (level('guardian')) {

        timers.guardian -= dt;

        if (timers.guardian <= 0) {

            summonMinion();

            timers.guardian = 3;
        }
    }

    // Tự tạo lại FreezeBot
    if (level('guardian') >= 2 && !freezeBot) {

        timers.freeze -= dt;

        if (timers.freeze <= 0) {
            makeFreezeBot();
        }
    }

    if (level('guardian') >= 3) {
        makeDrone();
    }

    // Đồng minh nhỏ
    for (const m of minions) {

        if (m.temporary) {
            m.life -= dt;
        }

        m.cd -= dt;

        const t = nearestEnemy(m.x, m.y);

        if (t && m.cd <= 0) {

            friendlyShot(m.x, m.y, t);

            m.cd = 2;
        }
    }

    minions = minions.filter(m =>
        m.hp > 0 && m.life > 0
    );

    // Robot vàng
    for (let i = 0; i < goldenRobots.length; i++) {

        const r = goldenRobots[i];

        r.angle += dt * 1.2;

        const tx =
            player.x + Math.cos(r.angle) * (55 + i % 2 * 14);

        const ty =
            player.y + Math.sin(r.angle) * (55 + i % 2 * 14);

        r.x += (tx - r.x) * Math.min(1, dt * 5);
        r.y += (ty - r.y) * Math.min(1, dt * 5);

        r.cd -= dt;

        const t = nearestEnemy(r.x, r.y);

        if (t && r.cd <= 0) {

            friendlyShot(r.x, r.y, t);

            r.cd = robotBoost > 0 ? 0.5 : 1;
        }
    }

    goldenRobots = goldenRobots.filter(r => r.hp > 0);

    // Mini Drone
if (drone) {

    drone.angle += dt * 1.5;

    const tx = player.x + Math.cos(drone.angle) * 45;
    const ty = player.y + Math.sin(drone.angle) * 45;

    drone.x += (tx - drone.x) * Math.min(1, dt * 5);
    drone.y += (ty - drone.y) * Math.min(1, dt * 5);

    drone.cd -= dt;

    const t = nearestEnemy(drone.x, drone.y);

    if (t && drone.cd <= 0) {

        friendlyShot(drone.x, drone.y, t, 1, 700);

        drone.cd = 1;
    }
}
}

// ============================================
// 11. KỸ NĂNG CHỦ ĐỘNG
// ============================================

function cooldownFor(id, lv) {

    return id === 'gatling'
        ? [0, 10, 15, 30][lv]

        : id === 'dash'
        ? 7

        : id === 'invincible'
        ? (lv === 3 ? 50 : 18)

        : id === 'robots'
        ? (lv === 3 ? 30 : 10)

        : id === 'timestop'
        ? 20

        : 0;
}

function useActive(id) {

    const lv = level(id);

    if (!lv || SKILLS[id].type !== 'active' || id === 'click') {
        return;
    }

    let st = activeStates[id] || (
        activeStates[id] = id === 'dash'
            ? {
                charges: 3,
                max: 3,
                recharge: 0
            }
            : {
                cd: 0,
                maxCD: 0
            }
    );

    // DASH
    if (id === 'dash') {

        if (st.charges <= 0) return;

        st.charges--;

        if (st.charges < st.max && st.recharge <= 0) {
            st.recharge = 7;
        }

        const d = lv === 1 ? 180 : 300;

        dashState = {
            remaining: d,
            speed: d / 0.22,
            angle: player.angle,
            level: lv,
            hit: []
        };

        return;
    }

    if (st.cd > 0) return;

    // GATLING
    if (id === 'gatling') {

        const count = [0, 10, 45, 100][lv];

        const duration = lv === 1 ? 3 : 5;

        activeEffects.push({

            type: 'gatling',

            left: duration,

            interval: duration / count,

            t: 0,

            fired: 0,

            count,

            lv,

            angle: player.angle
        });
    }

    // BẤT TỬ
    if (id === 'invincible') {

        player.invuln = Math.max(
            player.invuln,
            [0, 3, 7, 13][lv]
        );

        if (lv === 3) {
            auraTime = 13;
        }
    }

    // ROBOT
    if (id === 'robots') {

        summonRobots(lv === 1 ? 3 : 4);

        if (lv >= 2) {
            makeDrone();
        }

        if (lv === 3) {
            robotBoost = 10;
        }
    }

    // NGƯNG ĐỌNG THỜI GIAN
    if (id === 'timestop') {

        timeStop = [0, 3, 6, 10][lv];
    }

    const cd = cooldownFor(id, lv);

    st.cd = cd;
    st.maxCD = cd;
}

// ============================================
// 12. CLICK TO WIN
// ============================================

function useClick() {

    if (!level('click') || clickCD > 0) {
        return;
    }

    clickCD = 0.25;

    shootBullet(player.angle);

    clickCount++;

    if (level('click') >= 2 && clickCount >= 10) {

        clickCount = 0;

        summonMinion(true);
    }
}

// ============================================
// 13. CẬP NHẬT KỸ NĂNG CHỦ ĐỘNG
// ============================================

function updateActive(dt) {

    for (const [id, s] of Object.entries(activeStates)) {

        if (id === 'dash') {

            if (s.recharge > 0) {

                s.recharge -= dt;

                if (s.recharge <= 0) {

                    s.recharge = 0;

                    s.charges++;

                    if (s.charges < s.max) {
                        s.recharge = 7;
                    }
                }
            }

        } else if (s.cd > 0) {

            s.cd = Math.max(0, s.cd - dt);
        }
    }

    // Đạn Gatling
    for (const e of activeEffects) {

        e.left -= dt;
        e.t -= dt;

        while (e.t <= 0 && e.fired < e.count) {

            let a = e.angle;

            if (e.lv === 2) {

                a += (Math.random() - 0.5) * Math.PI / 2;

            } else if (e.lv === 3) {

                a = e.fired / e.count * 6.28;

            } else {

                a += (Math.random() - 0.5) * 0.12;
            }

            const speed = 600;

            bullets.push({

                x: player.x,
                y: player.y,

                vx: Math.cos(a) * speed,
                vy: Math.sin(a) * speed,

                r: 4,

                damage: 1,

                life: 2,

                hit: [],

                maxDist: e.lv === 2 ? 500 : 650,

                ox: player.x,
                oy: player.y
            });

            e.fired++;

            e.t += e.interval;
        }
    }

    activeEffects = activeEffects.filter(e =>
        e.left > 0 || e.fired < e.count
    );

    // DASH
    if (dashState) {

        const old = {
            x: player.x,
            y: player.y
        };

        const step = Math.min(
            dashState.remaining,
            dashState.speed * dt
        );

        player.x += Math.cos(dashState.angle) * step;
        player.y += Math.sin(dashState.angle) * step;

        dashState.remaining -= step;

        if (dashState.level >= 2) {
            player.invuln = Math.max(player.invuln, 0.08);
        }

        if (dashState.level >= 3) {

            for (const e of enemies) {

                if (
                    e.hp > 0 &&
                    !dashState.hit.includes(e) &&
                    pointSegment(
                        e.x,
                        e.y,
                        old.x,
                        old.y,
                        player.x,
                        player.y
                    ) < e.r + player.radius
                ) {

                    e.hp = 0;

                    killEnemy(e);

                    dashState.hit.push(e);
                }
            }
        }

        if (dashState.remaining <= 0) {
            dashState = null;
        }
    }

    // Hào quang bất tử cấp 3
    if (auraTime > 0) {

        auraTime -= dt;

        for (const e of enemies) {

            if (
                e.hp > 0 &&
                Math.hypot(
                    e.x - player.x,
                    e.y - player.y
                ) < e.r + 55
            ) {

                e.hp = 0;

                killEnemy(e);
            }
        }
    }

    if (timeStop > 0) {
        timeStop = Math.max(0, timeStop - dt);
    }

    if (player.invuln > 0) {
        player.invuln = Math.max(0, player.invuln - dt);
    }

    updateCooldownUI();
}

// ============================================
// 14. KIỂM TRA ĐOẠN THẲNG
// ============================================

function pointSegment(px, py, x1, y1, x2, y2) {

    const dx = x2 - x1;
    const dy = y2 - y1;

    const l = dx * dx + dy * dy;

    if (!l) {
        return Math.hypot(px - x1, py - y1);
    }

    const t = Math.max(
        0,
        Math.min(
            1,
            ((px - x1) * dx + (py - y1) * dy) / l
        )
    );

    return Math.hypot(
        px - x1 - t * dx,
        py - y1 - t * dy
    );
}

// ============================================
// HẾT PHẦN 2/5
// ============================================
// ============================================
// SURVIVAL SHOOTER
// PHẦN 3/5: ĐIỂM + RƯƠNG + BOSS + AI QUÁI
// ============================================

// ============================================
// 15. BẮN ĐẠN VÀ TÍNH ĐIỂM
// ============================================

function shootBullet(a) {

    bullets.push({
        x: player.x,
        y: player.y,

        vx: Math.cos(a) * 550,
        vy: Math.sin(a) * 550,

        r: 5,
        damage: 1,
        life: 2,

        bounces: level('bounce'),

        hit: []
    });
}

function sacrificeOnKill() {

    const lv = level('sacrifice');

    if (!lv) return;

    killCountForSacrifice++;

    const need = lv === 3 ? 5 : 3;

    if (killCountForSacrifice >= need) {

        killCountForSacrifice = 0;

        const n = lv === 1 ? 3 : lv === 2 ? 6 : 1;

        for (let i = 0; i < n; i++) {

            const a = lv === 3
                ? rand(0, 6.28)
                : i * 6.28 / n;

            bullets.push({

                x: player.x,
                y: player.y,

                vx: Math.cos(a) * (lv === 3 ? 400 : 450),
                vy: Math.sin(a) * (lv === 3 ? 400 : 450),

                r: lv === 3 ? 13 : 5,

                damage: lv === 3 ? 3 : 1,

                life: 3,

                sacrifice: true,
                big: lv === 3,

                hit: []
            });
        }
    }
}

function killEnemy(e, bullet = null, byLightning = false) {

    if (e._counted) return;

    e._counted = true;
playKillSound(e.type);
    let pts = e.points ?? 1;

    const lv = level('score');

    if (lv === 1) {

        killCountForScore++;

        if (killCountForScore >= 3) {
            killCountForScore = 0;
            pts++;
        }

    } else if (lv === 2) {

        pts++;

    } else if (lv === 3) {

        pts += 3;
    }

    addScore(pts);

    if (level('treasure') >= 3 && Math.random() < 0.5) {
        spawnChest(e.x, e.y, Math.random() < 0.02 ? 3 : 1);
    }

    if (byLightning) {
        lightningKillCount++;
    }

    if (
        !byLightning &&
        (!bullet || (!bullet.friendly && !bullet.sacrifice))
    ) {
        sacrificeOnKill();
    }
}

function addScore(n) {

    score += n;

    updateHUD();

    checkBossQueue();

    if (score >= nextSkillScore && !paused && !ended) {
        openSkillSelection(false);
    }
}

// ============================================
// 16. RƯƠNG KHO BÁU
// ============================================

function spawnChest(x, y, tier = 1) {

    chests.push({
        x,
        y,
        r: 14,
        life: 35,
        tier
    });
}

function updateTreasure(dt) {

    if (!level('treasure')) return;

    timers.chest -= dt;

    if (timers.chest <= 0) {

        if (Math.random() < 0.2) {

            const p = spawnPos();

            spawnChest(p.x, p.y);
        }

        timers.chest = level('treasure') >= 2 ? 7 : 5;
    }
}

function openChest(c) {

    if (c.life <= 0) return;

    c.life = 0;

    let msg = '';

    if (c.tier >= 3) {

        const a = availableSkills();

        if (a.length) {

            const id = a[Math.floor(Math.random() * a.length)];

            if (!paused) {

                openSkillSelection(false);

            } else {

                chooseSkill(id, false);
            }

            msg = 'NÂNG CẤP KỸ NĂNG';

        } else {

            msg = 'ĐÃ ĐẦY KỸ NĂNG';
        }

    } else if (c.tier === 2) {

        addScore(20);

        msg = '+20 ĐIỂM';

    } else if (Math.random() < 0.5) {

        const n = 1 + Math.floor(Math.random() * 3);

        addScore(n);

        msg = `+${n} ĐIỂM`;

    } else {

        const before = player.hp;

        player.hp = Math.min(
            player.maxHp,
            player.hp + 0.1
        );

        msg = player.hp > before
            ? '+0,1 HP'
            : 'ĐẦY MÁU';
    }

    floatingTexts.push({

        x: c.x,
        y: c.y,

        text: msg,

        life: 1.3,

        color: '#ffe066'
    });
}

function drawChests() {

    for (const c of chests) {

        ctx.save();

        ctx.translate(c.x, c.y);

        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 14;

        ctx.fillStyle =
            c.tier >= 3 ? '#a855f7'
            : c.tier === 2 ? '#f59e0b'
            : '#d97706';

        ctx.fillRect(-12, -9, 24, 18);

        ctx.shadowBlur = 0;

        ctx.fillStyle = '#fef3c7';

        ctx.fillRect(-12, -3, 24, 5);

        ctx.fillStyle = '#78350f';

        ctx.fillRect(-2, -3, 4, 5);

        ctx.restore();
    }
}

// ============================================
// 17. THANH MÁU BOSS
// ============================================

function makeBossBar() {

    if (bossBar) return;

    bossBar = document.createElement('div');

    bossBar.style.cssText =
        'position:absolute;top:15px;left:50%;' +
        'transform:translateX(-50%);' +
        'width:min(520px,65%);height:17px;' +
        'border:2px solid #ddd;border-radius:10px;' +
        'background:#222;overflow:hidden;' +
        'z-index:40;display:none;';

    const fill = document.createElement('div');

    fill.style.cssText =
        'height:100%;width:100%;' +
        'background:linear-gradient(90deg,#9f1239,#fb7185);';

    bossBar.appendChild(fill);

    $('game').appendChild(bossBar);
}

function refreshBossBar() {

    makeBossBar();

    const b = bosses.find(b => b.hp > 0);

    bossBar.style.display = b ? 'block' : 'none';

    if (b) {

        bossBar.firstChild.style.width =
            Math.max(0, b.hp / b.maxHp * 100) + '%';
    }
}

// ============================================
// 18. TẠO BOSS
// ============================================


function spawnBoss(
    type,
    hp = null,
    splitLevel = 0,
    x = null,
    y = null,
    playSound = true
) {

    const p = spawnPos();

    const boss = {

        x: x ?? p.x,
        y: y ?? p.y,

        r: type === 3 ? 47 : 42,

        hp: hp ?? (type === 3 ? 100 : 50),
        maxHp: hp ?? (type === 3 ? 100 : 50),

        type,
        splitLevel,

        attack: 1,
        charge: 0,
        angle: 0,

        summon: 5,

        fleeMax: 520
    };

    bosses.push(boss);

    if (playSound) {
        initGameAudio();
        playBossAppearSound();
    }

    refreshBossBar();
}

// ============================================
// 19. HÀNG ĐỢI BOSS
// ============================================

function checkBossQueue() {

    const milestones = [
        [200, 1],
        [500, 2],
        [1000, 3]
    ];

    for (const [threshold, type] of milestones) {

        if (
            score >= threshold &&
            !bossSpawned.has(threshold)
        ) {

            bossSpawned.add(threshold);

            bossQueue.push(type);
        }
    }

    // Chỉ tạo boss mới khi không còn boss đang sống
 if (
    !bosses.some(b => b.hp > 0) &&
    bossQueue.length > 0
) {

    const type = bossQueue.shift();

    if (type === 3) {

        // Tạo 3 Boss 3 bản thể gốc, mỗi con 100 HP
        spawnBoss(3, 100, 0, null, null, true);

        spawnBoss(3, 100, 0, null, null, false);

        spawnBoss(3, 100, 0, null, null, false);

    } else {

        spawnBoss(type);
    }
}
}

function bossKilled(b) {

    addScore(50);

    floatingTexts.push({

        x: b.x,
        y: b.y,

        text: '+50 ĐIỂM',

        life: 1.5,

        color: '#ffd43b'
    });

    if (!paused && !ended) {
        openSkillSelection(true);
    }
}

// ============================================
// 20. ĐẠN CỦA QUÁI VÀ BOSS
// ============================================

function enemyShot(x, y, a, speed, damage, r = 5, life = 4) {

    enemyBullets.push({

        x,
        y,

        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,

        r,
        damage,

        life
    });
}

// ============================================
// 21. CẬP NHẬT BOSS
// ============================================

function updateBosses(dt) {

    if (timeStop > 0) return;

    for (const b of bosses) {

        if (b.hp <= 0) continue;

        const dx = player.x - b.x;
        const dy = player.y - b.y;

        const d = Math.hypot(dx, dy) || 1;

        // BOSS 1: LAO TỚI VÀ BẮN ĐẠN
        if (b.type === 1) {

            b.attack -= dt;

if (b.charge > 0) {

    const ox = b.x;
    const oy = b.y;

    // Giảm tốc độ lướt
    const dashSpeed = 450;

    b.x += Math.cos(b.angle) * dashSpeed * dt;
    b.y += Math.sin(b.angle) * dashSpeed * dt;

    b.charge -= dt;

    // Bắn đạn sang hai bên theo hướng lướt
    b.dashShotCD = (b.dashShotCD || 0) - dt;

    if (b.dashShotCD <= 0) {

        const side = b.angle + Math.PI / 2;

        enemyShot(b.x, b.y, side, 280, 0.25, 5, 0.8);
        enemyShot(b.x, b.y, side + Math.PI, 280, 0.25, 5, 0.8);

        b.dashShotCD = 0.12;
    }

    if (
        pointSegment(
            player.x,
            player.y,
            ox,
            oy,
            b.x,
            b.y
        ) < player.radius + 12
    ) {

        damagePlayer(0.25);
    }
}
            if (b.attack <= 0) {

                b.angle = Math.atan2(dy, dx);

                b.charge = 0.45;

                for (let i = 0; i < 10; i++) {

                    const off = (i - 4.5) * 12;

                    enemyShot(
                        b.x - Math.sin(b.angle) * off,
                        b.y + Math.cos(b.angle) * off,
                        b.angle,
                        350,
                        0.25,
                        5
                    );
                }

                b.attack = 1;
            }
        }

        // BOSS 2: ĐUỔI THEO VÀ TRIỆU HỒI DESTROYER
        else if (b.type === 2) {

            b.x += dx / d * 55 * dt;
            b.y += dy / d * 55 * dt;

            b.summon -= dt;

            if (b.summon <= 0) {

                spawnDestroyer(b.x, b.y);

                b.summon = 5;
            }
        }

        // BOSS 3: HAI GIAI ĐOẠN
        else if (b.hp > b.maxHp / 2) {

            b.x += dx / d * 150 * dt;
            b.y += dy / d * 150 * dt;

            b.attack -= dt;

            if (b.attack <= 0) {

                b.angle = Math.atan2(dy, dx);

                b.charge = 0.45;

                for (let i = 0; i < 20; i++) {

                    const off = (i - 9.5) * 10;

                    enemyShot(
                        b.x - Math.sin(b.angle) * off,
                        b.y + Math.cos(b.angle) * off,
                        b.angle,
                        380,
                        0.5,
                        5
                    );
                }

                b.attack = 1;
            }

            if (b.charge > 0) {

                b.x += Math.cos(b.angle) * 600 * dt;
                b.y += Math.sin(b.angle) * 600 * dt;

                b.charge -= dt;
            }

            b.summon -= dt;

            if (b.summon <= 0) {

                spawnSummoner();

                b.summon = 5;
            }

        } else {

            const away = Math.atan2(
                b.y - player.y,
                b.x - player.x
            );

            if (d < b.fleeMax) {

                b.x += Math.cos(away) * 150 * dt;
                b.y += Math.sin(away) * 150 * dt;

            } else if (d > b.fleeMax + 35) {

                b.x -= Math.cos(away) * 80 * dt;
                b.y -= Math.sin(away) * 80 * dt;
            }

            b.attack -= dt;

            if (b.attack <= 0) {

                for (let i = 0; i < 6; i++) {

                    enemyShot(
                        b.x,
                        b.y,
                        i * Math.PI / 3,
                        300,
                        0.25,
                        6
                    );
                }

                b.attack = 1.5;
            }

            b.summon -= dt;

            if (b.summon <= 0) {

                spawnSummoner();

                b.summon = 2.5;
            }
        }

        // Va chạm với người chơi
        if (
            Math.hypot(
                player.x - b.x,
                player.y - b.y
            ) < player.radius + b.r
        ) {

            damagePlayer(0.5);
        }
    }

    // Loại bỏ boss đã chết
    bosses = bosses.filter(b => b.hp > 0);

    refreshBossBar();

    // Nếu boss trước đã chết, tạo boss tiếp theo
    if (!bosses.length && bossQueue.length) {

        spawnBoss(bossQueue.shift());
    }
}

// ============================================
// 22. AI QUÁI
// ============================================

function updateEnemies(dt) {

    if (timeStop > 0) return;

    for (const e of enemies) {

        if (e.hp <= 0) continue;

        const dx = player.x - e.x;
        const dy = player.y - e.y;

        const d = Math.hypot(dx, dy) || 1;

        let slow = 1;

        if (
            freezeBot &&
            Math.hypot(
                e.x - freezeBot.x,
                e.y - freezeBot.y
            ) <= 380
        ) {

            slow = 0.5;
        }

        // QUÁI LƯỠI HÁI
        if (e.type === 'scythe') {

            if (e.state === 'chase') {

                e.x += dx / d * e.speed * dt;
                e.y += dy / d * e.speed * dt;

                if (d <= e.attackRange) {

                    e.state = 'wait';

                    e.wait = 2;

                    e.angle = Math.atan2(dy, dx);

                    e.hit = false;
                }

            } else if (e.state === 'wait') {

                e.wait -= dt;

                if (e.wait <= 0) {

                    e.state = 'dash';

                    e.dash = 0.35;
                }

            } else {

                const ox = e.x;
                const oy = e.y;

                e.x += Math.cos(e.angle) * e.dashSpeed * dt;
                e.y += Math.sin(e.angle) * e.dashSpeed * dt;

                e.dash -= dt;

                if (
                    !e.hit &&
                    pointSegment(
                        player.x,
                        player.y,
                        ox,
                        oy,
                        e.x,
                        e.y
                    ) < player.radius + e.r
                ) {

                    damagePlayer(0.25);

                    e.hit = true;
                }

                if (e.dash <= 0) {
                    e.state = 'chase';
                }
            }

            if (
                freezeBot &&
                dist(e, freezeBot) < e.r + freezeBot.r
            ) {

                freezeBot = null;

                timers.freeze = 10;
            }

            continue;
        }

        // QUÁI HIỆP SĨ
        if (e.type === 'knight') {

            const target = Math.atan2(dy, dx);

            const diff = Math.atan2(
                Math.sin(target - e.heading),
                Math.cos(target - e.heading)
            );

            e.heading += Math.max(
                -dt * 0.75,
                Math.min(dt * 0.75, diff)
            );

            e.x += Math.cos(e.heading) * e.speed * slow * dt;
            e.y += Math.sin(e.heading) * e.speed * slow * dt;

        } else {

            e.x += dx / d * e.speed * slow * dt;
            e.y += dy / d * e.speed * slow * dt;
        }

        // QUÁI BẮN SÚNG, COWBOY, DESTROYER
        if (
            e.type === 'gun' ||
            e.type === 'cowboy' ||
            e.type === 'destroyer'
        ) {

            e.cd -= dt;

            if (e.type === 'destroyer') {
                e.rotation += dt * 2.5;
            }

            if (e.cd <= 0) {

                if (e.type === 'destroyer') {

                    for (let i = 0; i < 6; i++) {

                        enemyShot(
                            e.x,
                            e.y,
                            i * Math.PI / 3,
                            260,
                            0.25,
                            6
                        );
                    }

                    e.cd = 2;

                } else if (e.type === 'cowboy') {

                    const a = Math.atan2(dy, dx);

                    enemyBullets.push({

                        x: e.x,
                        y: e.y,

                        vx: Math.cos(a) * 270,
                        vy: Math.sin(a) * 270,

                        r: 6,

                        damage: 0.25,

                        life: 4,

                        zig: true,

                        zigDir: e.zig
                    });

                    e.zig *= -1;

                    e.cd = 1.7;

                } else {

                    enemyShot(
                        e.x,
                        e.y,
                        Math.atan2(dy, dx),
                        430,
                        0.25,
                        6
                    );

                    e.cd = 1.5;
                }
            }
        }

        // QUÁI TRIỆU HỒI
        if (e.type === 'summoner') {

            e.cd -= dt;

            if (e.cd <= 0) {

                for (let i = 0; i < 3; i++) {

                    const a = i * 2.094;

                    spawnSummonedType(
                        e.x + Math.cos(a) * 38,
                        e.y + Math.sin(a) * 38
                    );
                }

                e.cd = 5;
            }
        }

        // PHÙ THỦY
        if (e.type === 'witch') {

            e.cd -= dt;

            if (e.cd <= 0) {

                witchMarks.push({

                    x: player.x,
                    y: player.y,

                    r: 42,

                    t: 1.2
                });

                e.cd = 2;
            }
        }

        // QUÁI VA CHẠM VỚI NGƯỜI CHƠI
        if (dist(e, player) < e.r + player.radius) {

            damagePlayer(1);
        }

        // QUÁI PHÁ HỦY FREEZEBOT
        if (
            freezeBot &&
            dist(e, freezeBot) < e.r + freezeBot.r
        ) {

            freezeBot = null;

            timers.freeze = 10;
        }
    }

    enemies = enemies.filter(e => e.hp > 0);

    updateWitchMarks(dt);
}

// ============================================
// 23. VÙNG TẤN CÔNG CỦA PHÙ THỦY
// ============================================

function updateWitchMarks(dt) {

    for (const m of witchMarks) {

        m.t -= dt;

        if (m.t <= 0) {

            if (
                Math.hypot(
                    player.x - m.x,
                    player.y - m.y
                ) < m.r + player.radius
            ) {

                damagePlayer(2);
            }

            lightningFX.push({

                x: m.x,
                y: m.y,

                type: 'witch',

                life: 0.3,
                max: 0.3
            });

            playLightningSound('witch');
        }
    }

    witchMarks = witchMarks.filter(m => m.t > 0);
}
// ============================================
// HẾT PHẦN 3/5
// ============================================
// ============================================
// SURVIVAL SHOOTER
// PHẦN 4/5: CHIẾN ĐẤU + SINH QUÁI
// ============================================

// ============================================
// 24. MÁU VÀ SÁT THƯƠNG NGƯỜI CHƠI
// ============================================

function damagePlayer(amount) {

   if (ended || player.invuln > 0) return;

    if (level('guardian') >= 1 && freezeBot) {
        amount *= 0.5;
    }

    player.hp -= amount;

    player.damageTimer = 0.25;

    if (player.hp <= 0) {

        player.hp = 0;

        endGame();
    }

    updateHUD();
}

// ============================================
// 25. CẬP NHẬT ĐẠN NGƯỜI CHƠI
// ============================================

function updateBullets(dt) {

    for (const b of bullets) {

        if (b.life <= 0) continue;

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        b.life -= dt;

        // Đạn có thể đánh nhiều mục tiêu khác nhau
        // nhưng không đánh lại cùng một mục tiêu
        if (!b.hit) b.hit = [];

        for (const e of enemies) {

            if (e.hp <= 0) continue;

            if (b.hit.includes(e)) continue;

            if (dist(b, e) < b.r + e.r) {

                e.hp -= b.damage;

                b.hit.push(e);

                if (e.hp <= 0) {
                    killEnemy(e, b);
                }

                // Đạn thường biến mất sau khi trúng
                // Đạn có hiệu ứng nảy được xử lý riêng
                if (b.bounces > 0) {

                    b.bounces--;

                    const target = enemies.find(other =>
                        other.hp > 0 &&
                        other !== e &&
                        !b.hit.includes(other)
                    );

                    if (target) {

                        const a = Math.atan2(
                            target.y - b.y,
                            target.x - b.x
                        );

                        const speed = Math.hypot(b.vx, b.vy);

                        b.vx = Math.cos(a) * speed;
                        b.vy = Math.sin(a) * speed;

                    } else {

                        b.life = 0;
                    }

                } else {

                    b.life = 0;
                }

                break;
            }
        }

        if (b.life <= 0) continue;

        // Đạn đánh boss
        for (const boss of bosses) {

            if (boss.hp <= 0) continue;

            if (b.hit.includes(boss)) continue;

            if (dist(b, boss) < b.r + boss.r) {

                boss.hp -= b.damage;

                b.hit.push(boss);

                if (boss.hp <= 0) {

                    boss.hp = 0;

                    bossKilled(boss);
                }

                if (b.bounces > 0) {

                    b.bounces--;

                    const target = enemies.find(e =>
                        e.hp > 0 && !b.hit.includes(e)
                    );

                    if (target) {

                        const a = Math.atan2(
                            target.y - b.y,
                            target.x - b.x
                        );

                        const speed = Math.hypot(b.vx, b.vy);

                        b.vx = Math.cos(a) * speed;
                        b.vy = Math.sin(a) * speed;

                    } else {

                        b.life = 0;
                    }

                } else {

                    b.life = 0;
                }

                break;
            }
        }
    }

    bullets = bullets.filter(b => b.life > 0);

    enemies = enemies.filter(e => e.hp > 0);

    bosses = bosses.filter(b => b.hp > 0);

    refreshBossBar();
}

// ============================================
// 26. CẬP NHẬT ĐẠN CỦA QUÁI
// ============================================

function updateEnemyBullets(dt) {

    if (timeStop > 0) return;

    for (const b of enemyBullets) {

        if (b.life <= 0) continue;

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        b.life -= dt;

        if (b.zig) {

            const a = Math.atan2(b.vy, b.vx);

            b.x += -Math.sin(a) * b.zigDir * 90 * dt;
        }

        // Đạn trúng FreezeBot
        if (
            freezeBot &&
            Math.hypot(
                b.x - freezeBot.x,
                b.y - freezeBot.y
            ) < b.r + freezeBot.r
        ) {

            freezeBot = null;

            timers.freeze = 10;

            b.life = 0;

            continue;
        }

        // Đạn trúng robot vàng
        for (const r of goldenRobots) {

            if (r.hp <= 0) continue;

            if (
                Math.hypot(
                    b.x - r.x,
                    b.y - r.y
                ) < b.r + r.r
            ) {

                r.hp -= b.damage || 0.25;

                b.life = 0;

                break;
            }
        }

        if (b.life <= 0) continue;

        // Đạn trúng lính triệu hồi
        for (const m of minions) {

            if (m.hp <= 0) continue;

            if (
                Math.hypot(
                    b.x - m.x,
                    b.y - m.y
                ) < b.r + m.r
            ) {

                m.hp -= b.damage || 0.25;

                b.life = 0;

                break;
            }
        }

        if (b.life <= 0) continue;

        // Đạn trúng người chơi
        if (
            Math.hypot(
                b.x - player.x,
                b.y - player.y
            ) < b.r + player.radius
        ) {

            damagePlayer(b.damage || 0.25);

            b.life = 0;
        }
    }

    enemyBullets = enemyBullets.filter(b => b.life > 0);

    goldenRobots = goldenRobots.filter(r => r.hp > 0);

    minions = minions.filter(m => m.hp > 0);
}

// ============================================
// 27. HỆ THỐNG SÉT
// ============================================

function updateLightning(dt) {

    if (level('lightning') <= 0) return;

    timers.lightning -= dt;

    if (timers.lightning <= 0) {

        const lv = level('lightning');

        const range = lv >= 3 ? 650 : 450;

        const targets = enemies
            .filter(e =>
                e.hp > 0 &&
                dist(player, e) <= range
            )
            .sort((a, b) =>
                dist(player, a) - dist(player, b)
            );

        const amount = lv >= 3 ? 3 : lv >= 2 ? 2 : 1;

        for (const e of targets.slice(0, amount)) {

            const damage = lv >= 3 ? 3 : lv >= 2 ? 2 : 1;

            e.hp -= damage;

       lightningFX.push({

    x: e.x,
    y: e.y,

    type: 'player',

    life: 0.3,
    max: 0.3
});

playLightningSound('player');

            if (e.hp <= 0) {

                killEnemy(e, null, true);
            }
        }

        timers.lightning = lv >= 3 ? 1.5 : 3;
    }

    lightningFX = lightningFX.filter(f => {

        f.life -= dt;

        return f.life > 0;
    });
}
function playKillSound(type) {

    if (!gameAudio || gameAudio.state !== 'running') return;

    const now = gameAudio.currentTime;

    const oscillator = gameAudio.createOscillator();
    const gain = gameAudio.createGain();

    oscillator.connect(gain);
    gain.connect(gameAudio.destination);

    let startFreq = 650;
    let endFreq = 180;
    let duration = 0.13;

    if (
        type === 'tanker' ||
        type === 'witch' ||
        type === 'destroyer' ||
        type === 'knight'
    ) {
        startFreq = 400;
        endFreq = 70;
        duration = 0.25;
    }

    oscillator.type = 'square';

    oscillator.frequency.setValueAtTime(startFreq, now);
    oscillator.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.07, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscillator.start(now);
    oscillator.stop(now + duration + 0.01);
}
let musicTimer = null;
let musicIndex = 0;

const musicNotes = [
    220, 261.63, 293.66, 261.63,
    196, 220, 261.63, 293.66,
    220, 196, 174.61, 196,
    220, 261.63, 220, 196
];

function playMusicNote(freq) {

    if (!gameAudio || gameAudio.state !== 'running') return;

    const now = gameAudio.currentTime;

    const osc = gameAudio.createOscillator();
    const gain = gameAudio.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.035, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(gain);
    gain.connect(gameAudio.destination);

    osc.start(now);
    osc.stop(now + 0.36);

    const bass = gameAudio.createOscillator();
    const bassGain = gameAudio.createGain();

    bass.type = 'sine';
    bass.frequency.setValueAtTime(freq / 2, now);

    bassGain.gain.setValueAtTime(0.0001, now);
    bassGain.gain.linearRampToValueAtTime(0.025, now + 0.05);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

    bass.connect(bassGain);
    bassGain.connect(gameAudio.destination);

    bass.start(now);
    bass.stop(now + 0.41);
}

function startMusic() {

    initGameAudio();

    if (musicTimer !== null) return;

    musicTimer = setInterval(() => {

        if (paused || ended) return;

        playMusicNote(musicNotes[musicIndex]);

        musicIndex = (musicIndex + 1) % musicNotes.length;

    }, 350);
}

function stopMusic() {

    if (musicTimer !== null) {
        clearInterval(musicTimer);
        musicTimer = null;
    }

    musicIndex = 0;
}
// ============================================
// 28. CẬP NHẬT RƯƠNG
// ============================================

function updateChests(dt) {

    updateTreasure(dt);

    for (const c of chests) {

        c.life -= dt;

        if (c.life <= 0) continue;

        if (dist(player, c) < player.radius + c.r + 8) {

            openChest(c);
        }
    }

    chests = chests.filter(c => c.life > 0);
}

// ============================================
// 29. CHỮ HIỆN LÊN MÀN HÌNH
// ============================================

function updateFloating(dt) {

    for (const f of floatingTexts) {

        f.y -= 35 * dt;

        f.life -= dt;
    }

    floatingTexts = floatingTexts.filter(f => f.life > 0);
}

// ============================================
// 30. HỆ THỐNG SINH QUÁI
// ============================================

function updateSpawning(dt) {

    const devil = level('devil') >= 1;

    timers.normal -= dt;

    if (timers.normal <= 0) {

        const amount =
            devil && Math.random() < 0.5 ? 2 : 1;

        for (let i = 0; i < amount; i++) {

            spawnEnemy();
        }

        timers.normal = Math.max(
            0.35,
            1.5 - score * 0.005
        );
    }

    const specs = [

        ['gun', 15, 'gun', 5],

        ['scythe', 50, 'scythe', 8],

        ['tanker', 75, 'tanker', 12],

        ['witch', 100, 'witch', 12],

        ['cowboy', 150, 'cowboy', 8],

        ['knight', 250, 'knight', 12],

        ['destroyer', 500, 'destroyer', 25],

        ['summoner', 750, 'summoner', 15]
    ];

    for (const [id, threshold, key, interval] of specs) {

        if (score >= threshold) {

            timers[key] -= dt;

            if (timers[key] <= 0) {

                if (id === 'gun') spawnGun();

                if (id === 'scythe') spawnScythe();

                if (id === 'tanker') spawnTanker();

                if (id === 'witch') spawnWitch();

                if (id === 'cowboy') spawnCowboy();

                if (id === 'knight') spawnKnight();

                if (id === 'destroyer') spawnDestroyerGroup();

                if (id === 'summoner') spawnSummoner();

                timers[key] = interval;
            }
        }
    }
}

// ============================================
// HẾT PHẦN 4/5
// ============================================
// ============================================
// SURVIVAL SHOOTER
// PHẦN 5/5: CAMERA + ĐỒ HỌA + GAME LOOP
// ============================================

// ============================================
// 31. CẬP NHẬT NGƯỜI CHƠI
// ============================================

function updatePlayer(dt) {

    let mx = 0;
    let my = 0;

    if (keys['w'] || keys['arrowup']) my--;
    if (keys['s'] || keys['arrowdown']) my++;
    if (keys['a'] || keys['arrowleft']) mx--;
    if (keys['d'] || keys['arrowright']) mx++;

   // BẮN TỰ ĐỘNG
autoShootCD -= dt;

if (autoShootCD <= 0) {
    shootBullet(player.angle);

    // Tốc độ bắn mặc định: 1 viên/giây
    // Có Devil cấp 1: bắn nhanh gấp đôi
    autoShootCD = level('devil') >= 1 ? 0.25 : 0.5;
}

const length = Math.hypot(mx, my);

    if (length > 0) {
        mx /= length;
        my /= length;
    }

 let speed = player.speed;

if (level('devil') >= 1) {
    speed *= 2;
}

const boosting = rightMouse && player.energy > 0;

if (boosting) {
    speed *= 1.6;
}

    player.x += mx * speed * dt;
    player.y += my * speed * dt;

    if (player.damageTimer > 0) {
        player.damageTimer -= dt;
    }

  // Tiêu hao và hồi năng lượng
if (boosting) {

    player.energy = Math.max(
        0,
        player.energy - 25 * dt
    );

} else if (player.energy < player.maxEnergy) {

    let regen = 1;

    if (level('devil') >= 1) {
        regen *= 2;
    }

    player.energy = Math.min(
        player.maxEnergy,
        player.energy + regen * dt
    );
}

// Hồi máu từ kỹ năng
if (level('health') >= 2) {

    timers.regen -= dt;

    if (timers.regen <= 0) {

        player.hp = Math.min(
            player.maxHp,
            player.hp + 0.1
        );

        timers.regen = level('health') >= 3 ? 5 : 10;
    }
}

    updateHUD();
}

// ============================================
// 32. CAMERA THẾ GIỚI
// ============================================

function drawBackground() {

    ctx.fillStyle = '#10151f';
    ctx.fillRect(0, 0, W, H);

    const gridSize = 70;

    const offsetX = (W / 2 - player.x) % gridSize;
    const offsetY = (H / 2 - player.y) % gridSize;

    ctx.strokeStyle = 'rgba(148,163,184,0.09)';
    ctx.lineWidth = 1;

    ctx.beginPath();

    for (let x = offsetX; x < W; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
    }

    for (let y = offsetY; y < H; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
    }

    ctx.stroke();
}

// ============================================
// 33. VẼ NGƯỜI CHƠI
// ============================================

function drawPlayer() {

    const x = W / 2;
    const y = H / 2;

    const angle = Math.atan2(
        mouseY - y,
        mouseX - x
    );

    ctx.save();

    if (player.invuln > 0) {
        ctx.globalAlpha =
            0.5 + Math.sin(elapsed * 15) * 0.3;
    } else if (player.damageTimer > 0) {
        ctx.globalAlpha = 0.5;
    }

    // Vòng sáng bên ngoài
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 20;

    ctx.strokeStyle = 'rgba(56,189,248,0.35)';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.arc(x, y, player.radius + 5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.shadowBlur = 0;

    // Nòng súng
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.fillStyle = '#334155';
    ctx.fillRect(3, -5, player.radius + 22, 10);

    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(player.radius + 12, -4, 12, 8);

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(5, -2, player.radius + 15, 4);

    ctx.restore();

    // Thân nhân vật
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 18;

    ctx.fillStyle = '#0f2940';

    ctx.beginPath();
    ctx.arc(x, y, player.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;

    // Viền giáp
    ctx.strokeStyle = '#67e8f9';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.arc(x, y, player.radius, 0, Math.PI * 2);
    ctx.stroke();

    // Lõi năng lượng
    ctx.fillStyle = '#38bdf8';

    ctx.beginPath();
    ctx.arc(x, y, player.radius * 0.48, 0, Math.PI * 2);
    ctx.fill();

    // Tâm sáng
    ctx.fillStyle = '#e0f2fe';

    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

// ============================================
// 34. VẼ QUÁI
// ============================================


function drawEnemies() {

    for (const e of enemies) {

        ctx.save();
        ctx.translate(e.x, e.y);

        const r = e.r;
        const type = e.type;

        let color = '#94a3b8';
        let accent = '#e2e8f0';

        switch (type) {
            case 'normal':
                color = '#94a3b8';
                accent = '#e2e8f0';
                break;
            case 'gun':
                color = '#2563eb';
                accent = '#7dd3fc';
                break;
            case 'scythe':
                color = '#7c3aed';
                accent = '#d8b4fe';
                break;
            case 'tanker':
                color = '#475569';
                accent = '#cbd5e1';
                break;
            case 'witch':
                color = '#9333ea';
                accent = '#f0abfc';
                break;
            case 'cowboy':
                color = '#b45309';
                accent = '#fbbf24';
                break;
            case 'knight':
                color = '#64748b';
                accent = '#e2e8f0';
                break;
            case 'destroyer':
                color = '#dc2626';
                accent = '#fca5a5';
                break;
            case 'summoner':
                color = '#6d28d9';
                accent = '#c4b5fd';
                break;
        }

        ctx.shadowColor = color;
        ctx.shadowBlur = 12;

        // HÀM VẼ ĐA GIÁC
        function polygon(points, fill, stroke = accent) {
            ctx.beginPath();
            ctx.moveTo(points[0][0], points[0][1]);

            for (let i = 1; i < points.length; i++) {
                ctx.lineTo(points[i][0], points[i][1]);
            }

            ctx.closePath();
            ctx.fillStyle = fill;
            ctx.fill();

            if (stroke) {
                ctx.strokeStyle = stroke;
                ctx.lineWidth = 2;
                ctx.stroke();
            }
        }

        // HÀM VẼ MẮT
        function eye(x, y, size = 3) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(x, y, size * 0.45, 0, Math.PI * 2);
            ctx.fill();
        }

        // 1. QUÁI THƯỜNG
        if (type === 'normal') {

            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = accent;
            ctx.lineWidth = 2;
            ctx.stroke();

            // Hai gai nhỏ
            polygon([
                [-r * 0.65, -r * 0.5],
                [-r * 1.05, -r * 1.15],
                [-r * 0.15, -r * 0.8]
            ], color);

            polygon([
                [r * 0.65, -r * 0.5],
                [r * 1.05, -r * 1.15],
                [r * 0.15, -r * 0.8]
            ], color);

            eye(-r * 0.35, -2, 3);
            eye(r * 0.35, -2, 3);
        }

        // 2. GUN - ROBOT SÚNG
        else if (type === 'gun') {

            ctx.rotate(Math.atan2(player.y - e.y, player.x - e.x));

            // Nòng súng
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(0, -r * 0.25, r * 1.5, r * 0.5);

            ctx.fillStyle = accent;
            ctx.fillRect(r * 0.9, -r * 0.12, r * 0.65, r * 0.24);

            // Thân robot
            polygon([
                [-r * 0.8, -r * 0.7],
                [r * 0.45, -r * 0.7],
                [r * 0.8, 0],
                [r * 0.45, r * 0.7],
                [-r * 0.8, r * 0.7],
                [-r, 0]
            ], color);

            eye(-r * 0.25, 0, 3);
        }

        // 3. SCYTHE - QUÁI LƯỠI HÁI
        else if (type === 'scythe') {

            ctx.rotate(e.heading || 0);

            // Cán lưỡi hái
            ctx.strokeStyle = '#ddd6fe';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-r * 0.8, r * 0.8);
            ctx.lineTo(r * 0.8, -r * 0.8);
            ctx.stroke();

            // Lưỡi hái
            polygon([
                [r * 0.5, -r * 0.6],
                [r * 1.45, -r * 1.35],
                [r * 1.15, -r * 0.35],
                [r * 0.7, -r * 0.1]
            ], accent);

            // Thân
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.7, 0, Math.PI * 2);
            ctx.fill();

            eye(0, -2, 3);
        }

        // 4. TANKER - QUÁI TANK
        else if (type === 'tanker') {

            ctx.rotate(e.heading || 0);

            // Giáp ngoài
            polygon([
                [-r, -r * 0.65],
                [-r * 0.65, -r],
                [r * 0.65, -r],
                [r, -r * 0.65],
                [r, r * 0.65],
                [r * 0.65, r],
                [-r * 0.65, r],
                [-r, r * 0.65]
            ], color);

            // Lõi giáp
            ctx.fillStyle = '#334155';
            ctx.fillRect(-r * 0.55, -r * 0.55, r * 1.1, r * 1.1);

            ctx.strokeStyle = accent;
            ctx.lineWidth = 3;
            ctx.strokeRect(-r * 0.55, -r * 0.55, r * 1.1, r * 1.1);

            // Hai mắt
            eye(-r * 0.25, -r * 0.12, 3);
            eye(r * 0.25, -r * 0.12, 3);
        }

        // 5. WITCH - PHÙ THỦY
        else if (type === 'witch') {

            // Áo choàng
            polygon([
                [0, -r * 1.1],
                [r * 0.9, r * 0.9],
                [0, r * 0.55],
                [-r * 0.9, r * 0.9]
            ], color);

            // Mũ phù thủy
            polygon([
                [-r * 0.8, -r * 0.35],
                [0, -r * 1.65],
                [r * 0.8, -r * 0.35]
            ], '#581c87');

            ctx.fillStyle = accent;
            ctx.fillRect(-r * 0.85, -r * 0.4, r * 1.7, r * 0.18);

            // Mặt
            ctx.fillStyle = '#f5d0fe';
            ctx.beginPath();
            ctx.arc(0, -r * 0.1, r * 0.45, 0, Math.PI * 2);
            ctx.fill();

            eye(-r * 0.2, -r * 0.1, 2.5);
            eye(r * 0.2, -r * 0.1, 2.5);

            // Trượng phép
            ctx.strokeStyle = accent;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(r * 0.8, -r * 0.1);
            ctx.lineTo(r * 1.25, r * 0.9);
            ctx.stroke();

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.arc(r * 0.8, -r * 0.2, 4, 0, Math.PI * 2);
            ctx.fill();
        }

        // 6. COWBOY - CAO BỒI
        else if (type === 'cowboy') {

            // Thân
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
            ctx.fill();

            // Mũ cao bồi
            ctx.fillStyle = '#78350f';
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.55, r * 1.25, r * 0.3, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#d97706';
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.75, r * 0.65, r * 0.5, 0, Math.PI, Math.PI * 2);
            ctx.fill();

            // Khăn cổ
            ctx.fillStyle = accent;
            ctx.fillRect(-r * 0.5, r * 0.25, r, r * 0.2);

            // Súng
            ctx.fillStyle = '#334155';
            ctx.fillRect(r * 0.55, 0, r * 0.9, r * 0.2);

            eye(-r * 0.25, -r * 0.1, 2.5);
            eye(r * 0.25, -r * 0.1, 2.5);
        }

        // 7. KNIGHT - KỴ SĨ
        else if (type === 'knight') {

            ctx.rotate(e.heading || 0);

            // Khiên
            polygon([
                [-r * 0.9, -r * 0.6],
                [-r * 1.4, -r * 0.3],
                [-r * 1.25, r * 0.65],
                [-r * 0.8, r]
            ], '#475569');

            // Thân giáp
            polygon([
                [r, 0],
                [0, -r * 0.85],
                [-r * 0.75, -r * 0.45],
                [-r * 0.75, r * 0.45],
                [0, r * 0.85]
            ], color);

            // Mũi giáp
            ctx.fillStyle = accent;
            ctx.fillRect(-r * 0.2, -r * 0.12, r * 0.8, r * 0.24);

            // Mắt
            eye(r * 0.1, 0, 3);
        }

        // 8. DESTROYER - KẺ HỦY DIỆT
        else if (type === 'destroyer') {

            ctx.rotate(e.rotation || 0);

            // Thân vuông
            ctx.fillStyle = color;
            ctx.fillRect(-r, -r, r * 2, r * 2);

            ctx.strokeStyle = accent;
            ctx.lineWidth = 3;
            ctx.strokeRect(-r, -r, r * 2, r * 2);

            // Gai bốn góc
            polygon([
                [-r, -r],
                [-r * 1.6, -r * 1.6],
                [-r * 0.4, -r]
            ], accent);

            polygon([
                [r, -r],
                [r * 1.6, -r * 1.6],
                [r * 0.4, -r]
            ], accent);

            polygon([
                [-r, r],
                [-r * 1.6, r * 1.6],
                [-r * 0.4, r]
            ], accent);

            polygon([
                [r, r],
                [r * 1.6, r * 1.6],
                [r * 0.4, r]
            ], accent);

            // Lõi năng lượng
            ctx.fillStyle = '#450a0a';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.48, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#fca5a5';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
            ctx.fill();
        }

        // 9. SUMMONER - TRIỆU HỒI
        else if (type === 'summoner') {

            // Vòng phép
            ctx.strokeStyle = accent;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2);
            ctx.stroke();

            // Thân
            polygon([
                [0, -r],
                [r * 0.85, 0],
                [0, r],
                [-r * 0.85, 0]
            ], color);

            // Lõi phép
            ctx.fillStyle = '#ede9fe';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2);
            ctx.fill();

            // Các hạt phép
            for (let i = 0; i < 4; i++) {
                const a = elapsed * 2 + i * Math.PI / 2;

                ctx.fillStyle = accent;
                ctx.beginPath();
                ctx.arc(
                    Math.cos(a) * r * 1.35,
                    Math.sin(a) * r * 1.35,
                    3,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }
        }

        // XÓA HIỆU ỨNG SÁNG TRƯỚC KHI VẼ MÁU
        ctx.shadowBlur = 0;

        // THANH MÁU
        if (e.hp < e.maxHp) {

            const w = r * 2;

            ctx.fillStyle = '#450a0a';
            ctx.fillRect(-w / 2, -r - 12, w, 4);

            ctx.fillStyle = '#ef4444';
            ctx.fillRect(
                -w / 2,
                -r - 12,
                w * Math.max(0, e.hp / e.maxHp),
                4
            );
        }

        ctx.restore();
    }
}


// ============================================
// 35. VẼ BOSS
// ============================================

function drawBosses() {

    for (const b of bosses) {

        ctx.save();

        ctx.translate(b.x, b.y);

        let color = '#f43f5e';

        if (b.type === 2) color = '#f97316';
        if (b.type === 3) color = '#a855f7';

        ctx.shadowColor = color;
        ctx.shadowBlur = 25;

        ctx.fillStyle = color;

        ctx.beginPath();

        ctx.arc(
            0,
            0,
            b.r,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;

        ctx.stroke();

        ctx.fillStyle = '#ffffff';

        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.fillText(
            'BOSS ' + b.type,
            0,
            0
        );

        ctx.restore();
    }
}

// ============================================
// 36. VẼ ĐẠN
// ============================================

function drawBullets() {

    for (const b of bullets) {

        ctx.save();

        const color = b.big ? '#facc15' : '#e0f2fe';

        ctx.shadowColor = b.big ? '#f59e0b' : '#38bdf8';
        ctx.shadowBlur = b.big ? 18 : 10;

        ctx.fillStyle = color;

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();

        // Lõi sáng
        ctx.fillStyle = '#ffffff';

        ctx.beginPath();
        ctx.arc(
            b.x,
            b.y,
            Math.max(1, b.r * 0.4),
            0,
            Math.PI * 2
        );
        ctx.fill();

        ctx.restore();
    }

    for (const b of enemyBullets) {

        ctx.save();

        ctx.fillStyle = '#fb7185';
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 12;

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    ctx.shadowBlur = 0;
}

// ============================================
// 37. VẼ ĐỒNG MINH
// ============================================

function drawAllies() {

    // FreezeBot
    if (freezeBot) {

        ctx.save();

        ctx.strokeStyle = 'rgba(56,189,248,0.16)';
        ctx.fillStyle = 'rgba(56,189,248,0.035)';

        ctx.lineWidth = 2;

        ctx.beginPath();

        ctx.arc(
            freezeBot.x,
            freezeBot.y,
            380,
            0,
            Math.PI * 2
        );

        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';

        ctx.beginPath();

        ctx.arc(
            freezeBot.x,
            freezeBot.y,
            freezeBot.r,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }

    // Robot vàng
    for (const r of goldenRobots) {

        ctx.fillStyle = '#facc15';

        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 12;

        ctx.beginPath();

        ctx.arc(
            r.x,
            r.y,
            r.r,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.shadowBlur = 0;

        // Thanh máu robot
        ctx.fillStyle = '#713f12';

        ctx.fillRect(
            r.x - 10,
            r.y - r.r - 7,
            20,
            4
        );

        ctx.fillStyle = '#facc15';

        ctx.fillRect(
            r.x - 10,
            r.y - r.r - 7,
            20 * Math.max(0, r.hp / r.maxHp),
            4
        );
    }

    // Lính triệu hồi
    for (const m of minions) {

        ctx.fillStyle = '#4ade80';

        ctx.beginPath();

        ctx.arc(
            m.x,
            m.y,
            m.r,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }

    // Drone
    if (drone) {

        ctx.fillStyle = '#22d3ee';

        ctx.beginPath();

        ctx.arc(
            drone.x,
            drone.y,
            drone.r,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }
}

// ============================================
// 38. VẼ HIỆU ỨNG
// ============================================


function drawEffects() {

    // HIỆU ỨNG TIA SÉT
    for (const f of lightningFX) {

        ctx.save();

        ctx.globalAlpha = Math.max(0, f.life / f.max);

        const startY = f.y - 130;
        const segments = 12;

        // Sét người chơi màu vàng
        // Sét Witch màu đen
        const isWitch = f.type === 'witch';

        // Viền ngoài giúp sét đen vẫn nhìn thấy trên nền tối
        ctx.strokeStyle = isWitch ? '#cbd5e1' : '#fff7ad';
        ctx.lineWidth = 7;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        ctx.shadowBlur = isWitch ? 0 : 18;
        ctx.shadowColor = '#facc15';

        ctx.beginPath();
        ctx.moveTo(f.x, startY);

        for (let i = 1; i <= segments; i++) {

            const progress = i / segments;

            const y = startY + (f.y - startY) * progress;

            const offset =
                i === segments ? 0 :
                Math.sin(i * 12.7 + f.y) * 13;

            ctx.lineTo(f.x + offset, y);
        }

        ctx.stroke();

        // Lõi tia sét
        ctx.strokeStyle = isWitch ? '#111111' : '#facc15';
        ctx.lineWidth = 3;
        ctx.shadowBlur = isWitch ? 0 : 12;
        ctx.shadowColor = '#facc15';

        ctx.stroke();

        // Điểm va chạm
        ctx.shadowBlur = 15;
        ctx.fillStyle = isWitch ? '#64748b' : '#fef08a';

        ctx.beginPath();
        ctx.arc(f.x, f.y, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    // VÒNG CẢNH BÁO CỦA WITCH
    for (const m of witchMarks) {

        ctx.save();

        ctx.globalAlpha = Math.min(1, m.t);

        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 3;

        ctx.beginPath();

        ctx.arc(
            m.x,
            m.y,
            m.r,
            0,
            Math.PI * 2
        );

        ctx.stroke();

        ctx.restore();
    }

    // CHỮ NỔI
    for (const f of floatingTexts) {

        ctx.save();

        ctx.globalAlpha = Math.min(1, f.life);

        ctx.fillStyle = f.color || '#ffffff';

        ctx.font = 'bold 16px Arial';

        ctx.textAlign = 'center';

        ctx.fillText(
            f.text,
            f.x,
            f.y
        );

        ctx.restore();
    }
}


// ============================================
// 39. HUD
// ============================================

function updateHUD() {

    scoreEl.textContent = score;

    const minutes = Math.floor(elapsed / 60);
    const seconds = Math.floor(elapsed % 60);

    timeEl.textContent =
        `${minutes}:${String(seconds).padStart(2, '0')}`;

    bestEl.textContent = Math.max(
        score,
        bestScore
    );

    healthFill.style.width =
        Math.max(0, player.hp / player.maxHp * 100) + '%';

    energyFill.style.width =
        Math.max(0, player.energy / player.maxEnergy * 100) + '%';

    healthText.textContent =
        `${player.hp.toFixed(1)}/${player.maxHp} HP`;
}
// ============================================
// 40. VẼ TOÀN BỘ GAME
// ============================================

function draw() {

    ctx.clearRect(0, 0, W, H);

    drawBackground();

    ctx.save();

    ctx.translate(
        W / 2 - player.x,
        H / 2 - player.y
    );

    drawChests();
    drawEnemies();
    drawBosses();
    drawBullets();
    drawAllies();
    drawEffects();

    ctx.restore();

    drawPlayer();
}

// ============================================
// 41. CẬP NHẬT GAME
// ============================================

function update(dt) {

    if (!gameStarted || paused || ended) return;

    elapsed += dt;

    updatePlayer(dt);

    updateActive(dt);

    updateSpawning(dt);

    updateEnemies(dt);

    updateBosses(dt);

    updateBullets(dt);

    updateEnemyBullets(dt);

    updateAllies(dt);

    updateLightning(dt);

    updateChests(dt);

    updateFloating(dt);

    // Guardian cấp 2: FreezeBot đi theo người chơi
    if (level('guardian') >= 2 && freezeBot) {

        freezeBot.x +=
            (player.x - freezeBot.x) * Math.min(1, dt * 2);

        freezeBot.y +=
            (player.y + 45 - freezeBot.y) * Math.min(1, dt * 2);
    }

    checkBossQueue();
}

// ============================================
// 42. KẾT THÚC GAME
// ============================================

function endGame() {

    if (ended) return;

    ended = true;
    
    paused = true;
stopMusic();
    bestScore = Math.max(bestScore, score);

    localStorage.setItem(BEST_KEY, bestScore);

    finalScoreEl.textContent = score;

    updateHUD();

    gameOverEl.classList.remove('hidden');
}

// ============================================
// 43. TẠM DỪNG GAME
// ============================================

function togglePause() {

    if (ended) return;

    paused = !paused;

    const el = $('pauseScreen');

    if (el) {

        el.style.display = paused ? 'flex' : 'none';
    }
}

// ============================================
// 44. CHƠI LẠI
// ============================================

function resetGame() {

    score = 0;

    elapsed = 0;

    paused = false;
    ended = false;

    nextSkillScore = 40;

    killCountForScore = 0;
    killCountForSacrifice = 0;
    lightningKillCount = 0;

    player.x = 0;
    player.y = 0;

  player.maxHp = 1;
player.hp = 1;

player.maxEnergy = 100;
player.energy = 100;

player.invuln = 0;
player.hurtCD = 0;
player.shootCD = 0;
player.damageTimer = 0;
    player.invincibleTimer = 0;
    player.damageTimer = 0;

    enemies = [];
    bullets = [];
    enemyBullets = [];

    bosses = [];
    bossQueue = [];
    bossSpawned = new Set();

    chests = [];

    minions = [];
    goldenRobots = [];

    freezeBot = null;
    drone = null;

    witchMarks = [];
    lightningFX = [];
    floatingTexts = [];

    robotBoost = 0;
    timeStop = 0;

    timers = {

        normal: 1,

        gun: 5,
        scythe: 8,
        tanker: 10,
        witch: 10,
        cowboy: 0,
        knight: 0,
        destroyer: 0,
        summoner: 0,

        guardian: 3,
        freeze: 10,
        chest: 5,
        regen: 10,
        lightning: 3
    };

// Xóa toàn bộ kỹ năng
skillLevels = {};

activeStates = {};
activeEffects = [];

dashState = null;

// Reset bộ đếm kỹ năng
clickCount = 0;
clickCD = 0;

auraTime = 0;
robotBoost = 0;
timeStop = 0;

killCountForSacrifice = 0;
killCountForScore = 0;
lightningKillCount = 0;

  gameOverEl.classList.add('hidden');
    if ($('pauseScreen')) {
        $('pauseScreen').style.display = 'none';
    }

  skillScreen.classList.add('hidden');
    paused = false;

    updateSlots();

    updateHUD();

    refreshBossBar();
    startMusic();
}
if (restartBtn) {
    restartBtn.addEventListener('click', resetGame);
}
// ============================================

// ============================================

// MENU CHÍNH + KẾT NỐI ONLINE
// ============================================

const socket = io();

const mainMenu = $('mainMenu');
const onlineMenu = $('onlineMenu');
const roomLobby = $('roomLobby');

const offlineBtn = $('offlineBtn');
const onlineBtn = $('onlineBtn');
const backMenuBtn = $('backMenuBtn');
const createRoomBtn = $('createRoomBtn');
const joinRoomBtn = $('joinRoomBtn');
const roomCodeInput = $('roomCodeInput');

const currentRoomCode = $('currentRoomCode');
const roomPlayerCount = $('roomPlayerCount');
const roomStatus = $('roomStatus');
const startGameBtn = $('startGameBtn');

let isRoomHost = false;
let currentOnlineRoom = null;

// MỞ PHÒNG CHỜ
function showRoomLobby(code) {
    currentOnlineRoom = code;

    mainMenu.classList.add('hidden');
    onlineMenu.classList.remove('hidden');
    roomLobby.classList.remove('hidden');

    currentRoomCode.textContent = code;

    createRoomBtn.classList.add('hidden');
    roomCodeInput.parentElement.classList.add('hidden');
    backMenuBtn.classList.add('hidden');

    roomStatus.textContent = 'Đang chờ người chơi...';
}

// CHƠI OFFLINE
offlineBtn.addEventListener('click', () => {
    mainMenu.classList.add('hidden');
    onlineMenu.classList.add('hidden');
    roomLobby.classList.add('hidden');

    gameStarted = true;
    resetGame();
});

// MỞ MENU ONLINE
onlineBtn.addEventListener('click', () => {
    mainMenu.classList.add('hidden');
    onlineMenu.classList.remove('hidden');
});

// QUAY LẠI
backMenuBtn.addEventListener('click', () => {
    onlineMenu.classList.add('hidden');
    mainMenu.classList.remove('hidden');
});

// TẠO PHÒNG
createRoomBtn.addEventListener('click', () => {
    if (!socket.connected) {
        alert('Chưa kết nối được máy chủ!');
        return;
    }

    socket.emit('createRoom');
});

// TẠO PHÒNG THÀNH CÔNG
socket.on('roomCreated', data => {
    isRoomHost = true;

    showRoomLobby(data.code);

    startGameBtn.classList.remove('hidden');

    roomPlayerCount.textContent = '1/6';
    roomStatus.textContent = 'Bạn là chủ phòng!';
});

// THAM GIA PHÒNG
joinRoomBtn.addEventListener('click', () => {
    const code = roomCodeInput.value.trim().toUpperCase();

    if (code.length !== 6) {
        alert('Mã phòng phải có 6 ký tự!');
        return;
    }

    if (!socket.connected) {
        alert('Chưa kết nối được máy chủ!');
        return;
    }

    socket.emit('joinRoom', code);
});

// THAM GIA THÀNH CÔNG
socket.on('roomJoined', data => {
    isRoomHost = false;

    showRoomLobby(data.code);

    startGameBtn.classList.add('hidden');

    roomStatus.textContent = 'Đang chờ chủ phòng bắt đầu...';
});

// CẬP NHẬT SỐ NGƯỜI
socket.on('playerList', data => {
    roomPlayerCount.textContent =
        data.players + '/' + data.maxPlayers;

    if (data.hostId === socket.id) {
        isRoomHost = true;
        startGameBtn.classList.remove('hidden');
        roomStatus.textContent = 'Bạn là chủ phòng!';
    } else {
        isRoomHost = false;
        startGameBtn.classList.add('hidden');
        roomStatus.textContent = 'Đang chờ chủ phòng bắt đầu...';
    }
});

// CHỦ PHÒNG BẤM BẮT ĐẦU
startGameBtn.addEventListener('click', () => {
    if (!isRoomHost) {
        alert('Chỉ chủ phòng mới được bắt đầu!');
        return;
    }

    socket.emit('startGame');
});

// NHẬN LỆNH BẮT ĐẦU TỪ MÁY CHỦ
socket.on('gameStarted', data => {
    gameStarted = true;

    mainMenu.classList.add('hidden');
    onlineMenu.classList.add('hidden');
    roomLobby.classList.add('hidden');

    resetGame();
});

// CHUYỂN QUYỀN CHỦ PHÒNG
socket.on('roomHost', data => {
    if (data.isHost) {
        isRoomHost = true;
        startGameBtn.classList.remove('hidden');
        roomStatus.textContent = 'Bạn đã trở thành chủ phòng!';
    }
});

// LỖI PHÒNG
socket.on('roomError', message => {
    alert(message);
});

// ============================================
// 45. VÒNG LẶP GAME
// ============================================

// ============================================
// 45. VÒNG LẶP GAME
// ============================================

let lastFrameTime = 0;

function gameLoop(timestamp) {

    if (!lastFrameTime) {
        lastFrameTime = timestamp;
    }

    let dt = (timestamp - lastFrameTime) / 1000;

    lastFrameTime = timestamp;

    dt = Math.min(dt, 0.05);

    update(dt);

    draw();

    requestAnimationFrame(gameLoop);
}

// ============================================
// 46. KHỞI ĐỘNG
// ============================================

updateHUD();

updateSlots();

makeBossBar();

requestAnimationFrame(gameLoop);

// ============================================
// HẾT PHẦN 5/5
// ============================================
