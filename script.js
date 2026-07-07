/*
========================================
 Smoke VR Trainer
 script.js
 Ver 1.0.0

 役割
 ・全体の流れを管理する
 ・設定値を取得する
 ・カメラ、煙、センサー、画面切替をつなぐ
========================================
*/


//--------------------------------------
// 画面要素
//--------------------------------------

const startBtn = document.getElementById("startBtn");


//--------------------------------------
// 現在の訓練状態
//--------------------------------------

let currentScenario = null;

let currentDensity = null;

let isCrouching = false;


//--------------------------------------
// 煙体験開始ボタン
//--------------------------------------

startBtn.addEventListener("click", async () => {

    currentScenario = getSelectedScenario();

    currentDensity = getSelectedDensity();


    const cameraStarted = await startCamera();

    if (!cameraStarted) {

        return;

    }


    applySmokeSettings(currentScenario, currentDensity, false);


    changeState(STATE.VR);


    if (currentScenario.crouchEnabled) {

        startCrouchSensor((crouching) => {

            if (isCrouching === crouching) {

                return;

            }

            isCrouching = crouching;

            applySmokeSettings(currentScenario, currentDensity, isCrouching);

        });

    }

});


//--------------------------------------
// 選択された訓練シナリオを取得
//--------------------------------------

function getSelectedScenario() {

    const selectedValue = document.querySelector('input[name="scenario"]:checked').value;

    return CONFIG.scenarios[selectedValue];

}


//--------------------------------------
// 選択された煙濃度を取得
//--------------------------------------

function getSelectedDensity() {

    const selectedValue = document.querySelector('input[name="density"]:checked').value;

    return CONFIG.smokeDensity[selectedValue];

}

initSmokeSystem();