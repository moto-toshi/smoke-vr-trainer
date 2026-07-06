/*
========================================
 Smoke VR Trainer
 sensor.js
 Ver 1.0.0

 役割
 ・スマホの傾きセンサーを使う
 ・しゃがんだ想定の判定を行う
========================================
*/


//--------------------------------------
// センサー開始
//--------------------------------------

function startCrouchSensor(onCrouchChange) {

    // iPhoneなど、一部端末ではセンサー使用に許可が必要
    if (
        typeof DeviceOrientationEvent !== "undefined" &&
        typeof DeviceOrientationEvent.requestPermission === "function"
    ) {

        DeviceOrientationEvent.requestPermission()
            .then((permissionState) => {

                if (permissionState === "granted") {

                    window.addEventListener("deviceorientation", (event) => {
                        handleOrientation(event, onCrouchChange);
                    });

                } else {

                    alert("傾きセンサーの使用が許可されませんでした。");

                }

            })
            .catch((error) => {

                console.error(error);

            });

    } else {

        // AndroidやPCブラウザなど
        window.addEventListener("deviceorientation", (event) => {
            handleOrientation(event, onCrouchChange);
        });

    }

}


//--------------------------------------
// 傾き情報を処理
//--------------------------------------

function handleOrientation(event, onCrouchChange) {

    const beta = event.beta;

    if (beta === null) {

        return;

    }

    // 試作段階の判定
    // beta が 45 より大きい場合、しゃがんだ想定にする
    if (beta > 45) {

        onCrouchChange(true);

    } else {

        onCrouchChange(false);

    }

}