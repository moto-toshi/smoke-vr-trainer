/*
========================================
 Smoke VR Trainer
 smoke.js
 Ver 4.0.0

 役割
 ・左右のVR画面へ煙動画要素を作成する
 ・選択された煙濃度に応じて動画を切り替える
 ・「濃い」の場合だけ前景煙を重ねる
========================================
*/


// -------------------------------------
// 煙動画要素
// -------------------------------------

let backgroundSmokeLeft = null;

let backgroundSmokeRight = null;

let foregroundSmokeLeft = null;

let foregroundSmokeRight = null;


// -------------------------------------
// 現在の煙設定
// -------------------------------------

let currentSmokeDensity = null;


// -------------------------------------
// 左右に煙動画レイヤーを作成
// -------------------------------------

function createSmokeLayers() {

  const leftEye = document.getElementById("leftEye");

  const rightEye = document.getElementById("rightEye");


  if (!leftEye || !rightEye) {

    throw new Error(
      "左右のVR表示領域が見つかりません。index.htmlを確認してください。"
    );

  }


  // すでに作成済みの場合は重複して作らない
  if (
    backgroundSmokeLeft &&
    backgroundSmokeRight &&
    foregroundSmokeLeft &&
    foregroundSmokeRight
  ) {

    return;

  }


  // -----------------------------------
  // 左目用
  // -----------------------------------

  backgroundSmokeLeft =
    createSmokeVideoElement("backgroundSmokeLayer");

  backgroundSmokeLeft.id =
    "backgroundSmokeLeft";


  foregroundSmokeLeft =
    createSmokeVideoElement("foregroundSmokeLayer");

  foregroundSmokeLeft.id =
    "foregroundSmokeLeft";


  leftEye.appendChild(backgroundSmokeLeft);

  leftEye.appendChild(foregroundSmokeLeft);


  // -----------------------------------
  // 右目用
  // -----------------------------------

  backgroundSmokeRight =
    createSmokeVideoElement("backgroundSmokeLayer");

  backgroundSmokeRight.id =
    "backgroundSmokeRight";


  foregroundSmokeRight =
    createSmokeVideoElement("foregroundSmokeLayer");

  foregroundSmokeRight.id =
    "foregroundSmokeRight";


  rightEye.appendChild(backgroundSmokeRight);

  rightEye.appendChild(foregroundSmokeRight);

}


// -------------------------------------
// 煙動画用video要素を作成
// -------------------------------------

function createSmokeVideoElement(className) {

  const video = document.createElement("video");

  video.className = className;

  video.autoplay = true;

  video.muted = true;

  video.loop = true;

  video.playsInline = true;

  video.preload = "auto";

  video.setAttribute("playsinline", "");

  video.setAttribute("webkit-playsinline", "");

  video.setAttribute("muted", "");

  return video;

}


// -------------------------------------
// 煙濃度を設定して再生
// -------------------------------------

async function startSmoke(densityKey) {

  createSmokeLayers();


  const densitySetting =
    CONFIG.smokeDensity[densityKey];


  if (!densitySetting) {

    throw new Error(
      `煙濃度「${densityKey}」の設定が見つかりません。`
    );

  }


  currentSmokeDensity = densityKey;


  // 背景煙を設定
  setVideoSource(
    backgroundSmokeLeft,
    densitySetting.backgroundVideo
  );

  setVideoSource(
    backgroundSmokeRight,
    densitySetting.backgroundVideo
  );


  // 背景煙の透明度を設定
  backgroundSmokeLeft.style.opacity =
    densitySetting.backgroundOpacity;

  backgroundSmokeRight.style.opacity =
    densitySetting.backgroundOpacity;


  // 前景煙が設定されている場合
  if (densitySetting.foregroundVideo) {

    setVideoSource(
      foregroundSmokeLeft,
      densitySetting.foregroundVideo
    );

    setVideoSource(
      foregroundSmokeRight,
      densitySetting.foregroundVideo
    );


    foregroundSmokeLeft.style.opacity =
      densitySetting.foregroundOpacity;

    foregroundSmokeRight.style.opacity =
      densitySetting.foregroundOpacity;


    foregroundSmokeLeft.classList.add(
      "isVisible"
    );

    foregroundSmokeRight.classList.add(
      "isVisible"
    );

  } else {

    hideForegroundSmoke();

  }


  try {

    // ユーザーが開始ボタンを押した直後に実行するため、
    // スマホでも動画再生が許可されやすい
    const playPromises = [

      backgroundSmokeLeft.play(),

      backgroundSmokeRight.play()

    ];


    if (densitySetting.foregroundVideo) {

      playPromises.push(
        foregroundSmokeLeft.play()
      );

      playPromises.push(
        foregroundSmokeRight.play()
      );

    }


    await Promise.all(playPromises);


    // 左右の煙動画をできるだけ同じ位置に合わせる
    synchronizeSmokeVideos();


    return true;

  } catch (error) {

    console.error(
      "煙動画の再生エラー:",
      error
    );


    throw new Error(
      "煙動画を再生できませんでした。" +
      "動画ファイル名と保存場所を確認してください。"
    );

  }

}


// -------------------------------------
// video要素へ動画ファイルを設定
// -------------------------------------

function setVideoSource(video, sourcePath) {

  if (!video || !sourcePath) {

    return;

  }


  // 同じ動画が設定済みなら読み直さない
  const currentPath =
    video.getAttribute("src");


  if (currentPath === sourcePath) {

    return;

  }


  video.pause();

  video.setAttribute(
    "src",
    sourcePath
  );

  video.load();

}


// -------------------------------------
// 前景煙を非表示
// -------------------------------------

function hideForegroundSmoke() {

  const foregroundVideos = [

    foregroundSmokeLeft,

    foregroundSmokeRight

  ];


  foregroundVideos.forEach((video) => {

    if (!video) {

      return;

    }


    video.pause();

    video.classList.remove(
      "isVisible"
    );

    video.style.opacity = 0;

    video.removeAttribute("src");

    video.load();

  });

}


// -------------------------------------
// 左右の煙動画を同期
// -------------------------------------

function synchronizeSmokeVideos() {

  synchronizeVideoPair(
    backgroundSmokeLeft,
    backgroundSmokeRight
  );


  if (
    foregroundSmokeLeft &&
    foregroundSmokeRight &&
    foregroundSmokeLeft.classList.contains("isVisible")
  ) {

    synchronizeVideoPair(
      foregroundSmokeLeft,
      foregroundSmokeRight
    );

  }

}


// -------------------------------------
// 2つの動画の再生位置を合わせる
// -------------------------------------

function synchronizeVideoPair(leftVideo, rightVideo) {

  if (!leftVideo || !rightVideo) {

    return;

  }


  try {

    rightVideo.currentTime =
      leftVideo.currentTime;

  } catch (error) {

    // 読み込み直後など、再生位置を変更できない場合は無視
    console.warn(
      "煙動画の同期を待機します。",
      error
    );

  }

}


// -------------------------------------
// 煙動画を停止
// -------------------------------------

function stopSmoke() {

  const allSmokeVideos = [

    backgroundSmokeLeft,

    backgroundSmokeRight,

    foregroundSmokeLeft,

    foregroundSmokeRight

  ];


  allSmokeVideos.forEach((video) => {

    if (!video) {

      return;

    }


    video.pause();

    video.currentTime = 0;

  });


  currentSmokeDensity = null;

}


// -------------------------------------
// 現在の煙濃度を取得
// -------------------------------------

function getCurrentSmokeDensity() {

  return currentSmokeDensity;

}