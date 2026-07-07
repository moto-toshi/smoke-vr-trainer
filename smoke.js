/*
========================================
 Smoke VR Trainer
 smoke.js
 Ver 3.0.0

 役割
 ・Canvasで煙をリアルタイム生成する
 ・シナリオごとに煙の範囲を変更する
 ・煙濃度を反映する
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


        // 煙粒子を作成
        for (let i = 0; i < 90; i++) {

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

        size: 0.18 + Math.random() * 0.35,

        speedX: -0.0004 + Math.random() * 0.0008,

        speedY: -0.0005 - Math.random() * 0.0008,

        alpha: 0.20 + Math.random() * 0.55,

        tone: 35 + Math.random() * 70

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


    let smokeOpacity = system.density.opacity;

    let smokeStartY = 0;


    if (system.scenario.smokeMode === "upper") {

        if (system.isCrouching) {

            smokeStartY = h * 0.42;

        } else {

            smokeStartY = h * 0.25;

        }

    }


    system.particles.forEach((p) => {

        p.x += p.speedX;

        p.y += p.speedY;


        if (p.x < -0.4) p.x = 1.2;

        if (p.x > 1.4) p.x = -0.2;

        if (p.y < -0.4) p.y = 1.2;


        const px = p.x * w;

        const py = p.y * h;


        if (py > smokeStartY || system.scenario.smokeMode === "full") {

            drawSmokeBlob(ctx, px, py, p.size * w, p.alpha * smokeOpacity, p.tone);

        }

    });


    // 全体の煙膜
    drawSmokeVeil(ctx, w, h, smokeStartY, smokeOpacity, system.scenario.smokeMode);

}


//--------------------------------------
// 煙の塊を描く
//--------------------------------------

function drawSmokeBlob(ctx, x, y, radius, alpha, tone) {

    const gradient = ctx.createRadialGradient(

        x,

        y,

        radius * 0.1,

        x,

        y,

        radius

    );


    gradient.addColorStop(0, `rgba(${tone}, ${tone + 5}, ${tone + 18}, ${alpha})`);

    gradient.addColorStop(0.45, `rgba(${tone + 25}, ${tone + 30}, ${tone + 42}, ${alpha * 0.55})`);

    gradient.addColorStop(1, `rgba(${tone + 60}, ${tone + 60}, ${tone + 70}, 0)`);


    ctx.fillStyle = gradient;

    ctx.beginPath();

    ctx.arc(x, y, radius, 0, Math.PI * 2);

    ctx.fill();

}


//--------------------------------------
// 全体の煙膜
//--------------------------------------

function drawSmokeVeil(ctx, w, h, smokeStartY, opacity, mode) {

    let gradient;


    if (mode === "upper") {

        gradient = ctx.createLinearGradient(0, 0, 0, h);

        gradient.addColorStop(0, `rgba(35,40,50,${opacity * 0.85})`);

        gradient.addColorStop(0.45, `rgba(70,75,85,${opacity * 0.60})`);

        gradient.addColorStop(0.68, `rgba(120,125,135,${opacity * 0.25})`);

        gradient.addColorStop(0.82, `rgba(150,150,160,0)`);

        gradient.addColorStop(1, `rgba(150,150,160,0)`);

    } else {

        gradient = ctx.createLinearGradient(0, 0, 0, h);

        gradient.addColorStop(0, `rgba(30,35,45,${opacity * 0.95})`);

        gradient.addColorStop(0.5, `rgba(70,75,85,${opacity * 0.85})`);

        gradient.addColorStop(1, `rgba(115,120,130,${opacity * 0.75})`);

    }


    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, w, h);

}