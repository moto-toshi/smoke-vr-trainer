/*
========================================
 Smoke VR Trainer
 state.js
 Ver 1.0.0

 役割
 ・設定画面とVR画面の切り替え
========================================
*/


//--------------------------------------
// 画面状態
//--------------------------------------

const STATE = {

    SETTING: "SETTING",

    VR: "VR"

};


//--------------------------------------
// 現在の状態
//--------------------------------------

let currentState = STATE.SETTING;


//--------------------------------------
// 画面要素
//--------------------------------------

const settingScreen = document.getElementById("settingScreen");

const vrScreen = document.getElementById("vrScreen");


//--------------------------------------
// 画面切り替え
//--------------------------------------

function changeState(nextState) {

    currentState = nextState;

    if (nextState === STATE.SETTING) {

        settingScreen.style.display = "flex";

        vrScreen.style.display = "none";

    }

    if (nextState === STATE.VR) {

        settingScreen.style.display = "none";

        vrScreen.style.display = "flex";

    }

}


//--------------------------------------
// 現在の状態を取得
//--------------------------------------

function getCurrentState() {

    return currentState;

}