/*
========================================
 Smoke VR Trainer
 script.js
 Ver 4.0.0

 役割
 ・設定画面の操作を受け取る
 ・選択された煙濃度を取得する
 ・カメラと煙動画を開始する
 ・設定画面からVR画面へ切り替える
========================================
*/


// -------------------------------------
// 画面要素
// -------------------------------------

const startButton =
  document.getElementById("startButton");

const errorMessage =
  document.getElementById("errorMessage");

const settingScreen =
  document.getElementById("settingScreen");

const vrScreen =
  document.getElementById("vrScreen");


// -------------------------------------
// 初期化
// -------------------------------------

document.addEventListener(
  "DOMContentLoaded",
  initializeApp
);


// -------------------------------------
// アプリを初期化
// -------------------------------------

function initializeApp() {

  // カメラ表示用video要素を左右に作成
  createCameraLayers();


  // 煙表示用video要素を左右に作成
  createSmokeLayers();


  // config.jsで指定した初期濃度を選択
  setDefaultDensity();


  // 開始ボタンへ処理を登録
  startButton.addEventListener(
    "click",
    handleStartButtonClick
  );


  // 初期画面を設定画面にする
  showSettingScreen();

}


// -------------------------------------
// 初期煙濃度を設定
// -------------------------------------

function setDefaultDensity() {

  const defaultDensity =
    CONFIG.defaultDensity || "normal";


  const defaultRadio =
    document.querySelector(
      `input[name="density"][value="${defaultDensity}"]`
    );


  if (defaultRadio) {

    defaultRadio.checked = true;

  }

}


// -------------------------------------
// 煙体験開始ボタン
// -------------------------------------

async function handleStartButtonClick() {

  clearErrorMessage();

  setStartButtonLoading(true);


  try {

    const selectedDensity =
      getSelectedDensity();


    if (!selectedDensity) {

      throw new Error(
        "煙濃度を選択してください。"
      );

    }


    /*
      開始ボタンを押した直後に実行します。

      スマホでは、ユーザー操作をきっかけに
      カメラや動画を開始する必要があります。
    */

    await startCamera();

    await startSmoke(
      selectedDensity
    );


    showVrScreen();

  } catch (error) {

    console.error(
      "煙体験開始エラー:",
      error
    );


    // 煙開始に失敗した場合は、
    // 起動済みのカメラも停止する
    stopSmoke();

    stopCamera();


    showSettingScreen();


    showErrorMessage(
      error.message ||
      "煙体験を開始できませんでした。"
    );

  } finally {

    setStartButtonLoading(false);

  }

}


// -------------------------------------
// 選択された煙濃度を取得
// -------------------------------------

function getSelectedDensity() {

  const selectedRadio =
    document.querySelector(
      'input[name="density"]:checked'
    );


  if (!selectedRadio) {

    return null;

  }


  return selectedRadio.value;

}


// -------------------------------------
// 設定画面を表示
// -------------------------------------

function showSettingScreen() {

  settingScreen.style.display =
    "flex";


  vrScreen.classList.remove(
    "isVisible"
  );


  vrScreen.style.display =
    "none";


  vrScreen.setAttribute(
    "aria-hidden",
    "true"
  );


  /*
    state.jsが読み込まれている場合は、
    内部状態も設定画面へ変更します。
  */

  if (
    typeof changeState === "function" &&
    typeof STATE !== "undefined"
  ) {

    changeState(
      STATE.SETTING
    );

  }

}


// -------------------------------------
// VR画面を表示
// -------------------------------------

function showVrScreen() {

  settingScreen.style.display =
    "none";


  vrScreen.style.display =
    "flex";


  vrScreen.classList.add(
    "isVisible"
  );


  vrScreen.setAttribute(
    "aria-hidden",
    "false"
  );


  /*
    state.jsが読み込まれている場合は、
    内部状態もVR画面へ変更します。
  */

  if (
    typeof changeState === "function" &&
    typeof STATE !== "undefined"
  ) {

    changeState(
      STATE.VR
    );

  }

}


// -------------------------------------
// 開始ボタンを処理中表示にする
// -------------------------------------

function setStartButtonLoading(
  isLoading
) {

  startButton.disabled =
    isLoading;


  startButton.textContent =
    isLoading
      ? "準備中…"
      : "煙体験開始";

}


// -------------------------------------
// エラーメッセージを表示
// -------------------------------------

function showErrorMessage(message) {

  errorMessage.textContent =
    message;

}


// -------------------------------------
// エラーメッセージを消去
// -------------------------------------

function clearErrorMessage() {

  errorMessage.textContent =
    "";

}


// -------------------------------------
// ページを離れる際に停止
// -------------------------------------

window.addEventListener(
  "pagehide",
  () => {

    stopSmoke();

    stopCamera();

  }
);