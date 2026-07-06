/*
========================================
 Smoke VR Trainer
 smoke.js
 Ver 1.0.0

 役割
 ・煙の表示方法を切り替える
 ・煙濃度を反映する
========================================
*/


//--------------------------------------
// 煙を表示する要素
//--------------------------------------

const smokeElements = document.querySelectorAll(".smoke");


//--------------------------------------
// 煙設定を反映
//--------------------------------------

function applySmokeSettings(scenario, density, isCrouching) {

    smokeElements.forEach((smoke) => {

        smoke.style.opacity = density.opacity;

        if (scenario.smokeMode === "full") {

            smoke.style.background = getFullSmokeBackground();

        }

        if (scenario.smokeMode === "upper") {

            if (isCrouching) {

                smoke.style.background = getUpperSmokeCrouchingBackground();

            } else {

                smoke.style.background = getUpperSmokeStandingBackground();

            }

        }

    });

}


//--------------------------------------
// 煙の下を避難：立っている状態
//--------------------------------------

function getUpperSmokeStandingBackground() {

    return `
        linear-gradient(
            to bottom,
            rgba(120,120,120,0.75) 0%,
            rgba(150,150,150,0.65) 45%,
            rgba(180,180,180,0.35) 65%,
            rgba(180,180,180,0.00) 75%,
            rgba(180,180,180,0.00) 100%
        ),
        radial-gradient(
            circle,
            rgba(230,230,230,0.35) 0%,
            rgba(230,230,230,0.10) 45%,
            transparent 75%
        )
    `;

}


//--------------------------------------
// 煙の下を避難：しゃがんだ状態
//--------------------------------------

function getUpperSmokeCrouchingBackground() {

    return `
        linear-gradient(
            to bottom,
            rgba(120,120,120,0.75) 0%,
            rgba(150,150,150,0.60) 35%,
            rgba(180,180,180,0.25) 50%,
            rgba(180,180,180,0.00) 58%,
            rgba(180,180,180,0.00) 100%
        ),
        radial-gradient(
            circle,
            rgba(230,230,230,0.30) 0%,
            rgba(230,230,230,0.08) 45%,
            transparent 75%
        )
    `;

}


//--------------------------------------
// 煙充満
//--------------------------------------

function getFullSmokeBackground() {

    return `
        linear-gradient(
            to bottom,
            rgba(130,130,130,0.85) 0%,
            rgba(150,150,150,0.80) 45%,
            rgba(170,170,170,0.75) 100%
        ),
        radial-gradient(
            circle,
            rgba(230,230,230,0.40) 0%,
            rgba(230,230,230,0.18) 45%,
            transparent 75%
        )
    `;

}