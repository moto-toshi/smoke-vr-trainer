/*
========================================
 Smoke VR Trainer
 camera.js
 Ver 4.0.0

 役割
 ・カメラ映像用のvideo要素を左右に作成する
 ・スマホの背面カメラを1回だけ起動する
 ・同じカメラ映像を左右の画面で共有する
========================================
*/


// -------------------------------------
// カメラ映像の状態
// -------------------------------------

let cameraStream = null;

let cameraLeftVideo = null;

let cameraRightVideo = null;


// -------------------------------------
// 左右にカメラ表示要素を作成
// -------------------------------------

function createCameraLayers() {

  const leftEye = document.getElementById("leftEye");

  const rightEye = document.getElementById("rightEye");


  if (!leftEye || !rightEye) {

    throw new Error(
      "左右のVR表示領域が見つかりません。index.htmlを確認してください。"
    );

  }


  // すでに作成済みなら、重複して作らない
  if (cameraLeftVideo && cameraRightVideo) {

    return;

  }


  // 左目用カメラ映像
  cameraLeftVideo = createCameraVideoElement();

  cameraLeftVideo.id = "cameraLeft";


  // 右目用カメラ映像
  cameraRightVideo = createCameraVideoElement();

  cameraRightVideo.id = "cameraRight";


  leftEye.appendChild(cameraLeftVideo);

  rightEye.appendChild(cameraRightVideo);

}


// -------------------------------------
// カメラ用video要素を作成
// -------------------------------------

function createCameraVideoElement() {

  const video = document.createElement("video");

  video.className = "cameraLayer";

  video.autoplay = true;

  video.muted = true;

  video.playsInline = true;

  video.setAttribute("playsinline", "");

  video.setAttribute("webkit-playsinline", "");

  return video;

}


// -------------------------------------
// カメラを起動
// -------------------------------------

async function startCamera() {

  createCameraLayers();


  // すでに起動済みなら、同じ映像を再利用する
  if (cameraStream) {

    attachStreamToCameraVideos(cameraStream);

    return true;

  }


  // カメラAPIが使えない場合
  if (
    !navigator.mediaDevices ||
    !navigator.mediaDevices.getUserMedia
  ) {

    throw new Error(
      "このブラウザではカメラ機能を使用できません。"
    );

  }


  try {

    cameraStream =
      await navigator.mediaDevices.getUserMedia({

        video: {

          // スマホの背面カメラを優先
          facingMode: {
            ideal: "environment"
          },

          // 極端に高い解像度を要求せず、
          // スマホの負荷を抑える
          width: {
            ideal: 1280
          },

          height: {
            ideal: 720
          }

        },

        audio: false

      });


    attachStreamToCameraVideos(cameraStream);


    // iPhoneなどで自動再生されない場合に備え、
    // play()を明示的に実行
    await Promise.all([

      cameraLeftVideo.play(),

      cameraRightVideo.play()

    ]);


    return true;

  } catch (error) {

    console.error(
      "カメラ起動エラー:",
      error
    );


    cameraStream = null;


    throw new Error(
      getCameraErrorMessage(error)
    );

  }

}


// -------------------------------------
// 同じカメラ映像を左右へ設定
// -------------------------------------

function attachStreamToCameraVideos(stream) {

  cameraLeftVideo.srcObject = stream;

  cameraRightVideo.srcObject = stream;

}


// -------------------------------------
// カメラを停止
// -------------------------------------

function stopCamera() {

  if (!cameraStream) {

    return;

  }


  cameraStream
    .getTracks()
    .forEach((track) => {

      track.stop();

    });


  cameraStream = null;


  if (cameraLeftVideo) {

    cameraLeftVideo.srcObject = null;

  }


  if (cameraRightVideo) {

    cameraRightVideo.srcObject = null;

  }

}


// -------------------------------------
// エラー内容を日本語へ変換
// -------------------------------------

function getCameraErrorMessage(error) {

  switch (error.name) {

    case "NotAllowedError":

      return (
        "カメラの使用が許可されませんでした。" +
        "ブラウザのカメラ権限を確認してください。"
      );


    case "NotFoundError":

      return (
        "使用できるカメラが見つかりませんでした。"
      );


    case "NotReadableError":

      return (
        "カメラを起動できませんでした。" +
        "ほかのアプリがカメラを使用していないか確認してください。"
      );


    case "OverconstrainedError":

      return (
        "指定した条件に対応するカメラが見つかりませんでした。"
      );


    case "SecurityError":

      return (
        "安全な接続ではないため、カメラを使用できません。" +
        "HTTPSのページから開いてください。"
      );


    default:

      return (
        "カメラを起動できませんでした。" +
        "カメラの許可とブラウザ設定を確認してください。"
      );

  }

}