/*
========================================
 Smoke VR Trainer
 camera.js
 Ver 1.0.0

 役割
 ・スマホ／PCのカメラを起動する
 ・左右2画面の video に同じカメラ映像を表示する
========================================
*/


//--------------------------------------
// カメラ映像を表示する要素
//--------------------------------------

const cameraVideos = document.querySelectorAll(".camera");


//--------------------------------------
// カメラ開始
//--------------------------------------

async function startCamera() {

    try {

        const stream = await navigator.mediaDevices.getUserMedia({

            video: {

                facingMode: { ideal: "environment" }

            },

            audio: false

        });


        cameraVideos.forEach((video) => {

            video.srcObject = stream;

        });


        return true;

    } catch (error) {

        alert("カメラを起動できませんでした。カメラの許可を確認してください。");

        console.error(error);

        return false;

    }

}