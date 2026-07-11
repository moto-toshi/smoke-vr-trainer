/*
========================================
 Smoke VR Trainer
 state.js
 Ver 4.0.0

 役割
 ・現在の画面状態を記録する
 ・設定画面とVR画面の状態を管理する

 実際の画面表示・非表示は
 script.js が担当します。
========================================
*/


// -------------------------------------
// 使用する画面状態
// -------------------------------------

const STATE = {

  SETTING: "SETTING",

  VR: "VR"

};


// -------------------------------------
// 現在の画面状態
// -------------------------------------

let currentState = STATE.SETTING;


// -------------------------------------
// 画面状態を変更する
// -------------------------------------

function changeState(nextState) {

  // 定義されていない状態を防ぐ
  if (
    nextState !== STATE.SETTING &&
    nextState !== STATE.VR
  ) {

    console.warn(
      `未対応の画面状態です: ${nextState}`
    );

    return false;

  }


  currentState = nextState;


  console.log(
    `画面状態を変更しました: ${currentState}`
  );


  return true;

}


// -------------------------------------
// 現在の画面状態を取得する
// -------------------------------------

function getCurrentState() {

  return currentState;

}


// -------------------------------------
// 指定した状態か確認する
// -------------------------------------

function isCurrentState(state) {

  return currentState === state;

}