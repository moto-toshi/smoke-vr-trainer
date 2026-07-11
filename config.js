/*
========================================
 Smoke VR Trainer
 config.js
 Ver 4.0.0

 役割
 ・煙濃度ごとに使用する動画を設定する
 ・動画ファイルの保存場所を一元管理する
========================================
*/

const CONFIG = {

  // -----------------------------------
  // 初期設定
  // -----------------------------------

  defaultDensity: "normal",


  // -----------------------------------
  // 煙濃度ごとの動画設定
  // -----------------------------------

  smokeDensity: {

    // 薄い
    light: {

      name: "薄い",

      backgroundVideo: "assets/light.mp4",

      foregroundVideo: null,

      backgroundOpacity: 0.55,

      foregroundOpacity: 0

    },


    // 普通
    normal: {

      name: "普通",

      backgroundVideo: "assets/normal.mp4",

      foregroundVideo: null,

      backgroundOpacity: 0.78,

      foregroundOpacity: 0

    },


    // 濃い
    heavy: {

      name: "濃い",

      backgroundVideo: "assets/heavy.mp4",

      foregroundVideo: "assets/foreground.mp4",

      backgroundOpacity: 0.95,

      foregroundOpacity: 0.88

    }

  }

};