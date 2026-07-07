/*
========================================
 Smoke VR Trainer
 smoke.js
 Ver 1.1.0

 役割
 ・煙の表示方法を切り替える
 ・煙濃度を反映する
 ・モクモクした煙を表現する
========================================
*/

const smokeElements = document.querySelectorAll(".smoke");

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

function getUpperSmokeStandingBackground() {

    return `
        radial-gradient(circle at 25% 20%,
            rgba(45,45,55,0.95) 0%,
            rgba(70,70,80,0.80) 18%,
            rgba(110,110,120,0.45) 34%,
            transparent 58%
        ),
        radial-gradient(circle at 75% 28%,
            rgba(35,35,42,0.92) 0%,
            rgba(65,65,72,0.78) 20%,
            rgba(120,120,130,0.42) 38%,
            transparent 62%
        ),
        radial-gradient(circle at 48% 45%,
            rgba(55,55,62,0.88) 0%,
            rgba(90,90,100,0.70) 22%,
            rgba(150,150,160,0.35) 44%,
            transparent 70%
        ),
        radial-gradient(circle at 10% 55%,
            rgba(80,80,90,0.75) 0%,
            rgba(130,130,140,0.45) 28%,
            transparent 60%
        ),
        linear-gradient(
            to bottom,
            rgba(50,50,58,0.98) 0%,
            rgba(70,70,78,0.92) 35%,
            rgba(105,105,115,0.62) 58%,
            rgba(150,150,160,0.25) 72%,
            rgba(180,180,190,0.00) 84%,
            rgba(180,180,190,0.00) 100%
        )
    `;

}

function getUpperSmokeCrouchingBackground() {

    return `
        radial-gradient(circle at 25% 15%,
            rgba(45,45,55,0.95) 0%,
            rgba(70,70,80,0.80) 18%,
            rgba(110,110,120,0.42) 34%,
            transparent 58%
        ),
        radial-gradient(circle at 76% 22%,
            rgba(35,35,42,0.90) 0%,
            rgba(65,65,72,0.72) 20%,
            rgba(120,120,130,0.34) 38%,
            transparent 62%
        ),
        radial-gradient(circle at 50% 35%,
            rgba(55,55,62,0.82) 0%,
            rgba(90,90,100,0.58) 22%,
            rgba(150,150,160,0.25) 44%,
            transparent 70%
        ),
        radial-gradient(circle at 12% 42%,
            rgba(80,80,90,0.60) 0%,
            rgba(130,130,140,0.32) 28%,
            transparent 60%
        ),
        linear-gradient(
            to bottom,
            rgba(50,50,58,0.98) 0%,
            rgba(70,70,78,0.88) 28%,
            rgba(105,105,115,0.48) 45%,
            rgba(150,150,160,0.16) 58%,
            rgba(180,180,190,0.00) 68%,
            rgba(180,180,190,0.00) 100%
        )
    `;

}

function getFullSmokeBackground() {

    return `
        radial-gradient(circle at 20% 18%,
            rgba(35,35,42,0.98) 0%,
            rgba(70,70,80,0.92) 20%,
            rgba(120,120,135,0.68) 42%,
            transparent 72%
        ),
        radial-gradient(circle at 78% 25%,
            rgba(25,25,32,0.98) 0%,
            rgba(65,65,75,0.92) 22%,
            rgba(125,125,140,0.65) 44%,
            transparent 74%
        ),
        radial-gradient(circle at 48% 50%,
            rgba(45,45,52,0.96) 0%,
            rgba(85,85,95,0.88) 24%,
            rgba(145,145,160,0.62) 48%,
            transparent 78%
        ),
        radial-gradient(circle at 8% 72%,
            rgba(35,35,42,0.90) 0%,
            rgba(90,90,105,0.75) 28%,
            rgba(150,150,165,0.45) 50%,
            transparent 78%
        ),
        linear-gradient(
            to bottom,
            rgba(35,35,42,0.99) 0%,
            rgba(55,55,65,0.98) 32%,
            rgba(75,75,85,0.96) 62%,
            rgba(95,95,105,0.92) 100%
        )
    `;

}