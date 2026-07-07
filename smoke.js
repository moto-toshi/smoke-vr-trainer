/*
========================================
 Smoke VR Trainer
 smoke.js
 Ver 3.1.0

 役割
 ・Canvasで煙をリアルタイム生成する
 ・「煙を重ねるアプリ」として見た目を改善する
 ・濃い煙を参考画像に近い黒灰色へ調整する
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

            particles: [],

            scenario: null,

            density: null,

            isCrouching: false

        };


        // 煙粒子を増やす
        for (let i = 0; i < 160; i++) {

            system.particles.push(createSmokeParticle());

        }

        smokeSystems.push(system);

    });


    animateSmoke();

}


//--------------------------------------
// 煙粒子を作成
//--------------------------------------

function createSmokeParticle() {

    return {

        x: Math.random(),

        y: Math.random(),

        size: 0.22 + Math.random() * 0.55,

        speedX: -0.0006 + Math.random() * 0.0012,

        speedY: -0.0004 - Math.random() * 0.0010,

        alpha: 0.35 + Math.random() * 0.65,

        tone: 18 + Math.random() * 55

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

            smokeStartY = h * 0.48;

        } else {

            smokeStartY = h * 0.28;

        }

    }


    // 濃い煙ほど暗い膜を先に重ねる
    drawDarkBase(ctx, w, h, smokeStartY, level, system.scenario.smokeMode);


    system.particles.forEach((p) => {

        p.x += p.speedX;

        p.y += p.speedY;


        if (p.x < -0.5) p.x = 1.3;

        if (p.x > 1.5) p.x = -0.3;

        if (p.y < -0.5) p.y = 1.3;


        const px = p.x * w;

        const py = p.y * h;


        if (py > smokeStartY || system.scenario.smokeMode === "full") {

            drawSmokeBlob(ctx, px, py, p.size * w, p.alpha, p.tone, level);

        }

    });


    // 最後に全体の煙膜をかける
    drawSmokeVeil(ctx, w, h, smokeStartY, level, system.scenario.smokeMode);

}


//--------------------------------------
// 濃度レベルを取得
//--------------------------------------

function getDensityLevel(name) {

    if (name === "薄い") {

        return 0.35;

    }

    if (name === "普通") {

        return 0.70;

    }

    if (name === "濃い") {

        return 1.15;

    }

    return 0.70;

}


//--------------------------------------
// 暗い下地
//--------------------------------------

function drawDarkBase(ctx, w, h, smokeStartY, level, mode) {

    const gradient = ctx.createLinearGradient(0, 0, 0, h);

    if (mode === "upper") {

        gradient.addColorStop(0, `rgba(12,14,18,${0.70 * level})`);

        gradient.addColorStop(0.45, `rgba(25,28,35,${0.55 * level})`);

        gradient.addColorStop(0.68, `rgba(55,58,65,${0.25 * level})`);

        gradient.addColorStop(0.82, `rgba(80,80,85,0)`);

        gradient.addColorStop(1, `rgba(80,80,85,0)`);

    } else {

        gradient.addColorStop(0, `rgba(10,12,16,${0.75 * level})`);

        gradient.addColorStop(0.5, `rgba(25,28,35,${0.65 * level})`);

        gradient.addColorStop(1, `rgba(55,58,65,${0.55 * level})`);

    }

    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, w, h);

}


//--------------------------------------
// 煙の塊
//--------------------------------------

function drawSmokeBlob(ctx, x, y, radius, alpha, tone, level) {

    const gradient = ctx.createRadialGradient(

        x,

        y,

        radius * 0.05,

        x,

        y,

        radius

    );


    const a1 = Math.min(alpha * 0.95 * level, 0.95);

    const a2 = Math.min(alpha * 0.60 * level, 0.75);

    const a3 = Math.min(alpha * 0.25 * level, 0.35);


    gradient.addColorStop(0, `rgba(${tone}, ${tone + 4}, ${tone + 12}, ${a1})`);

    gradient.addColorStop(0.35, `rgba(${tone + 18}, ${tone + 22}, ${tone + 30}, ${a2})`);

    gradient.addColorStop(0.70, `rgba(${tone + 45}, ${tone + 48}, ${tone + 55}, ${a3})`);

    gradient.addColorStop(1, `rgba(${tone + 60}, ${tone + 60}, ${tone + 65}, 0)`);


    ctx.fillStyle = gradient;

    ctx.beginPath();

    ctx.arc(x, y, radius, 0, Math.PI * 2);

    ctx.fill();

}


//--------------------------------------
// 全体の煙膜
//--------------------------------------

function drawSmokeVeil(ctx, w, h, smokeStartY, level, mode) {

    const gradient = ctx.createLinearGradient(0, 0, 0, h);


    if (mode === "upper") {

        gradient.addColorStop(0, `rgba(35,38,48,${0.95 * level})`);

        gradient.addColorStop(0.42, `rgba(55,60,70,${0.82 * level})`);

        gradient.addColorStop(0.62, `rgba(95,100,110,${0.48 * level})`);

        gradient.addColorStop(0.78, `rgba(135,138,145,${0.16 * level})`);

        gradient.addColorStop(0.88, `rgba(150,150,155,0)`);

        gradient.addColorStop(1, `rgba(150,150,155,0)`);

    } else {

        gradient.addColorStop(0, `rgba(35,38,48,${0.98 * level})`);

        gradient.addColorStop(0.45, `rgba(55,60,70,${0.92 * level})`);

        gradient.addColorStop(0.75, `rgba(85,90,100,${0.82 * level})`);

        gradient.addColorStop(1, `rgba(120,125,135,${0.68 * level})`);

    }


    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, w, h);

}