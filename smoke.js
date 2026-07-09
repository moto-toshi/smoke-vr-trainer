/*
========================================
 Smoke VR Trainer
 smoke.js
 Ver 3.2.0

 役割
 ・Canvasで煙をリアルタイム生成する
 ・巨大な煙の塊を重ねる
 ・黒灰色の濃い煙を表現する
 ・煙を重ねるアプリとして見た目を改善する
========================================
*/


//--------------------------------------
// Canvas取得
//--------------------------------------

const smokeCanvases = document.querySelectorAll(".smokeCanvas");

const smokeSystems = [];


//--------------------------------------
// 煙設定を反映
//--------------------------------------

function applySmokeSettings(scenario, density, isCrouching) {

    smokeSystems.forEach((system) => {

        system.scenario = scenario;

        system.density = density;

        system.isCrouching = isCrouching;

    });

}


//--------------------------------------
// 煙システム初期化
//--------------------------------------

function initSmokeSystem() {

    smokeCanvases.forEach((canvas) => {

        const ctx = canvas.getContext("2d");

        const system = {

            canvas: canvas,

            ctx: ctx,

            smokeClouds: [],

            smallSmoke: [],

            scenario: null,

            density: null,

            isCrouching: false

        };


        // 大きな煙の塊
        for (let i = 0; i < 38; i++) {

            system.smokeClouds.push(createLargeSmokeCloud());

        }


        // 細かい煙
        for (let i = 0; i < 55; i++) {

            system.smallSmoke.push(createSmallSmoke());

        }

        smokeSystems.push(system);

    });


    animateSmoke();

}


//--------------------------------------
// 大きな煙の塊を作成
//--------------------------------------

function createLargeSmokeCloud() {

    return {

        x: Math.random(),

        y: Math.random(),

        size: 0.75 + Math.random() * 1.65,

        speedX: -0.00025 + Math.random() * 0.0005,

        speedY: -0.00025 - Math.random() * 0.00045,

        alpha: 0.65 + Math.random() * 0.35,

        tone: 12 + Math.random() * 35,

        wobble: Math.random() * Math.PI * 2

    };

}


//--------------------------------------
// 小さな煙を作成
//--------------------------------------

function createSmallSmoke() {

    return {

        x: Math.random(),

        y: Math.random(),

        size: 0.22 + Math.random() * 0.55,

        speedX: -0.0005 + Math.random() * 0.001,

        speedY: -0.0004 - Math.random() * 0.0008,

        alpha: 0.35 + Math.random() * 0.55,

        tone: 25 + Math.random() * 55,

        wobble: Math.random() * Math.PI * 2

    };

}


//--------------------------------------
// 煙アニメーション
//--------------------------------------

function animateSmoke() {

    smokeSystems.forEach((system) => {

        drawSmoke(system);

    });

    requestAnimationFrame(animateSmoke);

}


//--------------------------------------
// 煙描画
//--------------------------------------

function drawSmoke(system) {

    const canvas = system.canvas;

    const ctx = system.ctx;

    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width;

    canvas.height = rect.height;


    const w = canvas.width;

    const h = canvas.height;


    ctx.clearRect(0, 0, w, h);


    if (!system.scenario || !system.density) {

        return;

    }


    const level = getDensityLevel(system.density.name);

    let smokeStartY = 0;


    if (system.scenario.smokeMode === "upper") {

        if (system.isCrouching) {

            smokeStartY = h * 0.50;

        } else {

            smokeStartY = h * 0.25;

        }

    }


    // 背景を暗くする煙膜
    drawDarkBase(ctx, w, h, smokeStartY, level, system.scenario.smokeMode);


    // 大きな煙の塊
    system.smokeClouds.forEach((cloud) => {

        moveSmoke(cloud);

        const px = cloud.x * w;

        const py = cloud.y * h;

        if (py > smokeStartY || system.scenario.smokeMode === "full") {

            drawCloudSmoke(ctx, px, py, cloud.size * w, cloud.alpha, cloud.tone, level, cloud.wobble);

        }

    });


    // 細かい煙
    system.smallSmoke.forEach((p) => {

        moveSmoke(p);

        const px = p.x * w;

        const py = p.y * h;

        if (py > smokeStartY || system.scenario.smokeMode === "full") {

            drawSoftSmoke(ctx, px, py, p.size * w, p.alpha, p.tone, level);

        }

    });


    // 仕上げの煙膜
    drawFinalVeil(ctx, w, h, smokeStartY, level, system.scenario.smokeMode);

}


//--------------------------------------
// 煙を移動
//--------------------------------------

function moveSmoke(p) {

    p.x += p.speedX;

    p.y += p.speedY;

    p.wobble += 0.006;


    p.x += Math.sin(p.wobble) * 0.00025;


    if (p.x < -0.8) p.x = 1.4;

    if (p.x > 1.8) p.x = -0.4;

    if (p.y < -0.8) p.y = 1.4;

}


//--------------------------------------
// 濃度レベル
//--------------------------------------

function getDensityLevel(name) {

    if (name === "薄い") {

        return 0.35;

    }

    if (name === "普通") {

        return 0.75;

    }

    if (name === "濃い") {

        return 1.35;

    }

    return 0.75;

}


//--------------------------------------
// 暗い下地
//--------------------------------------

function drawDarkBase(ctx, w, h, smokeStartY, level, mode) {

    const gradient = ctx.createLinearGradient(0, 0, 0, h);


    if (mode === "upper") {

        gradient.addColorStop(0, `rgba(8,10,14,${Math.min(0.82 * level, 0.98)})`);

        gradient.addColorStop(0.42, `rgba(18,22,30,${Math.min(0.68 * level, 0.92)})`);

        gradient.addColorStop(0.64, `rgba(45,48,58,${Math.min(0.34 * level, 0.55)})`);

        gradient.addColorStop(0.82, `rgba(70,70,75,0)`);

        gradient.addColorStop(1, `rgba(70,70,75,0)`);

    } else {

        gradient.addColorStop(0, `rgba(6,8,12,${Math.min(0.88 * level, 0.98)})`);

        gradient.addColorStop(0.45, `rgba(18,22,30,${Math.min(0.78 * level, 0.96)})`);

        gradient.addColorStop(1, `rgba(45,48,58,${Math.min(0.70 * level, 0.92)})`);

    }


    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, w, h);

}


//--------------------------------------
// 大きなモクモク煙
//--------------------------------------

function drawCloudSmoke(ctx, x, y, radius, alpha, tone, level, wobble) {

    const blobCount = 7;

    for (let i = 0; i < blobCount; i++) {

        const angle = (Math.PI * 2 / blobCount) * i + wobble;

        const distance = radius * (0.10 + Math.sin(wobble + i) * 0.05);

        const bx = x + Math.cos(angle) * distance;

        const by = y + Math.sin(angle) * distance * 0.65;

        const br = radius * (0.45 + Math.sin(wobble + i * 1.7) * 0.12);

        drawSoftSmoke(ctx, bx, by, br, alpha * 0.78, tone, level);

    }


    // 中心の濃い煙
    drawSoftSmoke(ctx, x, y, radius * 0.72, alpha, tone - 4, level);

}


//--------------------------------------
// 柔らかい煙粒子
//--------------------------------------

function drawSoftSmoke(ctx, x, y, radius, alpha, tone, level) {

    const gradient = ctx.createRadialGradient(

        x,

        y,

        radius * 0.02,

        x,

        y,

        radius

    );


    const a1 = Math.min(alpha * 1.05 * level, 0.96);

    const a2 = Math.min(alpha * 0.72 * level, 0.82);

    const a3 = Math.min(alpha * 0.32 * level, 0.45);


    const r1 = Math.max(5, tone);

    const r2 = Math.max(10, tone + 20);

    const r3 = Math.max(25, tone + 55);


    gradient.addColorStop(0, `rgba(${r1}, ${r1 + 3}, ${r1 + 12}, ${a1})`);

    gradient.addColorStop(0.36, `rgba(${r2}, ${r2 + 5}, ${r2 + 15}, ${a2})`);

    gradient.addColorStop(0.72, `rgba(${r3}, ${r3 + 5}, ${r3 + 12}, ${a3})`);

    gradient.addColorStop(1, `rgba(${r3 + 25}, ${r3 + 25}, ${r3 + 30}, 0)`);


    ctx.fillStyle = gradient;

    ctx.beginPath();

    ctx.arc(x, y, radius, 0, Math.PI * 2);

    ctx.fill();

}


//--------------------------------------
// 仕上げの煙膜
//--------------------------------------

function drawFinalVeil(ctx, w, h, smokeStartY, level, mode) {

    const gradient = ctx.createLinearGradient(0, 0, 0, h);


    if (mode === "upper") {

        gradient.addColorStop(0, `rgba(28,32,42,${Math.min(0.92 * level, 0.96)})`);

        gradient.addColorStop(0.40, `rgba(45,50,62,${Math.min(0.78 * level, 0.88)})`);

        gradient.addColorStop(0.60, `rgba(85,90,100,${Math.min(0.46 * level, 0.62)})`);

        gradient.addColorStop(0.76, `rgba(120,122,128,${Math.min(0.16 * level, 0.25)})`);

        gradient.addColorStop(0.88, `rgba(150,150,155,0)`);

        gradient.addColorStop(1, `rgba(150,150,155,0)`);

    } else {

        gradient.addColorStop(0, `rgba(28,32,42,${Math.min(0.96 * level, 0.98)})`);

        gradient.addColorStop(0.45, `rgba(45,50,62,${Math.min(0.90 * level, 0.96)})`);

        gradient.addColorStop(0.75, `rgba(80,85,95,${Math.min(0.82 * level, 0.92)})`);

        gradient.addColorStop(1, `rgba(110,115,125,${Math.min(0.72 * level, 0.86)})`);

    }


    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, w, h);

}