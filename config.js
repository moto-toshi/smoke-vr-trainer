/*
========================================
 Smoke VR Trainer
 config.js
 Ver 1.1.0

 役割
 ・訓練シナリオの設定
 ・煙濃度の設定
========================================
*/

const CONFIG = {

    scenarios: {

        underSmoke: {
            name: "煙の下を避難",
            smokeMode: "upper",
            crouchEnabled: true
        },

        fullSmoke: {
            name: "煙充満",
            smokeMode: "full",
            crouchEnabled: false
        }

    },

    smokeDensity: {

        light: {
            name: "薄い",
            opacity: 0.55
        },

        normal: {
            name: "普通",
            opacity: 0.80
        },

        heavy: {
            name: "濃い",
            opacity: 0.98
        }

    }

};