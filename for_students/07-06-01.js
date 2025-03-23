/*jshint esversion: 6 */
// @ts-check

/**
 * Minimal Starter Code for the QuadCopter assignment
 */

import * as T from "../libs/CS559-Three/build/three.module.js";
import { OrbitControls } from "../libs/CS559-Three/examples/jsm/controls/OrbitControls.js";


let renderer = new T.WebGLRenderer({preserveDrawingBuffer:true});
renderer.setSize(600, 400);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);
renderer.domElement.id = "canvas";

let scene = new T.Scene();
let camera = new T.PerspectiveCamera(
        40,
        renderer.domElement.width / renderer.domElement.height,
        1,
        1000
    );

camera.position.z = 10;
camera.position.y = 5;
camera.position.x = 5;
camera.lookAt(0, 0, 0);

// since we're animating, add OrbitControls
let controls = new OrbitControls(camera, renderer.domElement);

scene.add(new T.AmbientLight("white", 0.2));

// two lights - both a little off white to give some contrast
let dirLight1 = new T.DirectionalLight(0xf0e0d0, 1);
dirLight1.position.set(0, 10, 0);
scene.add(dirLight1);

let dirLight2 = new T.DirectionalLight(0xd0e0f0, 1);
dirLight2.position.set(-1, 1, -0.2);
scene.add(dirLight2);

dirLight1.castShadow = true;

// make a ground plane
let groundBox = new T.BoxGeometry(10, 0.1, 10);
let groundMesh = new T.Mesh(
        groundBox,
        new T.MeshStandardMaterial({ color: 0x88b888, roughness: 0.9 })
    );
// put the top of the box at the ground level (0)
groundMesh.position.y = -0.05;
groundMesh.receiveShadow = true;
scene.add(groundMesh);

let tempGeom = new T.BoxGeometry(0.6, 0.5, 0.8);
let tempMaterial = new T.MeshStandardMaterial({ color: "red" });
let tempMesh = new T.Mesh(tempGeom, tempMaterial);

tempMesh.castShadow = true;
let stick_1 = new T.Mesh(new T.BoxGeometry(1, 0.1, 0.2), new T.MeshStandardMaterial({ color: "green" }));
let stick_2 = new T.Mesh(new T.BoxGeometry(1, 0.1, 0.2), new T.MeshStandardMaterial({ color: "green" }));
let stick_3 = new T.Mesh(new T.BoxGeometry(1, 0.1, 0.2), new T.MeshStandardMaterial({ color: "green" }));
let stick_4 = new T.Mesh(new T.BoxGeometry(1, 0.1, 0.2), new T.MeshStandardMaterial({ color: "green" }));

let propeller_1 = new T.Mesh(new T.BoxGeometry(0.75, 0.1, 0.2), new T.MeshStandardMaterial({ color: "blue" }));
let propeller_2 = new T.Mesh(new T.BoxGeometry(0.75, 0.1, 0.2), new T.MeshStandardMaterial({ color: "blue" }));
let propeller_3 = new T.Mesh(new T.BoxGeometry(0.75, 0.1, 0.2), new T.MeshStandardMaterial({ color: "blue" }));
let propeller_4 = new T.Mesh(new T.BoxGeometry(0.75, 0.1, 0.2), new T.MeshStandardMaterial({ color: "blue" }));

stick_1.position.set(0.3, 0, 0.4);
stick_1.rotation.y = -Math.PI / 4;
stick_2.position.set(-0.3, 0, 0.4);
stick_2.rotation.y = Math.PI / 4;
stick_3.position.set(0.3, 0, -0.4);
stick_3.rotation.y = Math.PI / 4;
stick_4.position.set(-0.3, 0, -0.4);
stick_4.rotation.y = -Math.PI / 4;
tempMesh.add(stick_1);
tempMesh.add(stick_2);
tempMesh.add(stick_3);
tempMesh.add(stick_4);

propeller_1.position.set(1.1/2, 0.1/2, -1.5/2);
propeller_2.position.set(-1.1/2, 0.1/2, -1.5/2);
propeller_3.position.set(-1.1/2, 0.1/2, 1.5/2);
propeller_4.position.set(1.1/2, 0.1/2, 1.5/2);

tempMesh.add(propeller_1);
tempMesh.add(propeller_2);
tempMesh.add(propeller_3);
tempMesh.add(propeller_4);

stick_1.castShadow = true;
stick_2.castShadow = true;
stick_3.castShadow = true;
stick_4.castShadow = true;
propeller_1.castShadow = true;
propeller_2.castShadow = true;
propeller_3.castShadow = true;
propeller_4.castShadow = true;

scene.add(tempMesh);
//tempMesh.scale.set(0.5, 0.5, 0.5);
tempMesh.position.y = 2;

let radardish = new T.ConeGeometry(1, 2, 32);
let radardishMesh = new T.Mesh(radardish, new T.MeshStandardMaterial({ color: "yellow" }));
radardishMesh.scale.set(0.5, 0.5, 0.5);
radardishMesh.position.y = 1;
radardishMesh.rotation.x = Math.PI;

radardishMesh.castShadow = true;

let cylinder = new T.CylinderGeometry(0.8, 0.8, 3.5, 32);
let cylinderMesh = new T.Mesh(cylinder, new T.MeshStandardMaterial({ color: "purple" }));
cylinderMesh.scale.set(0.1, 2, 0.1);
cylinderMesh.lookAt(tempMesh.position);
cylinderMesh.position.y = 0.5;
radardishMesh.add(cylinderMesh);

let support = new T.CylinderGeometry(1, 1, 1, 32);
let supportMesh = new T.Mesh(support, new T.MeshStandardMaterial({ color: "purple" }));
supportMesh.position.y = 0.5;
supportMesh.scale.set(0.1, 1, 0.1);

supportMesh.castShadow = true;
scene.add(supportMesh);


scene.add(radardishMesh);

// animation loop
function animateLoop(timestamp) {
    //** EXAMPLE CODE - STUDENT SHOULD REPLACE */
    // move in a circle
    let theta = timestamp / 1000;
    let theta_2 = timestamp / 35;
    let x = 3 * Math.cos(theta);
    let z = 3 * Math.sin(theta);
    tempMesh.position.x = x;
    tempMesh.position.z = z;

    tempMesh.lookAt(radardishMesh.position);
    tempMesh.rotateX(0.35 * Math.PI);
    tempMesh.rotateY(Math.PI / 2);
    tempMesh.rotateZ(-Math.PI / 2);

    //tempMesh.rotateX(0.35 * Math.PI);

    // rotate the donut
    propeller_1.rotation.y = theta_2;
    propeller_2.rotation.y = theta_2;
    propeller_3.rotation.y = theta_2;
    propeller_4.rotation.y = theta_2;

    // make the radar dish point to the tempMesh
    radardishMesh.lookAt(tempMesh.position);
    radardishMesh.rotateX(Math.PI / 2);
    radardishMesh.rotateZ(Math.PI);
    radardishMesh.position.y = 0.5;

    // make the cylinder point to the tempMesh
    cylinderMesh.lookAt(tempMesh.position);
    cylinderMesh.rotateX(Math.PI / 2);
    cylinderMesh.position.y = -3.5;
    cylinderMesh.position.x = 0;
    cylinderMesh.position.z = 0;

    renderer.render(scene, camera);
    window.requestAnimationFrame(animateLoop);
  }
window.requestAnimationFrame(animateLoop);