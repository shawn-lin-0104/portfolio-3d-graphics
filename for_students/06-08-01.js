// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { OrbitControls } from "../libs/CS559-Three/examples/jsm/controls/OrbitControls.js";

let renderer = new T.WebGLRenderer({ preserveDrawingBuffer: true });
renderer.setSize(500, 500);
renderer.shadowMap.enabled = true; // Enable shadow mapping
document.getElementById("div1").appendChild(renderer.domElement);
renderer.domElement.id = "canvas";

let scene = new T.Scene();
let camera = new T.PerspectiveCamera();
camera.position.z = 20;
camera.position.y = 20;
camera.position.x = 10;
camera.lookAt(0, 5, 0);

let controls = new OrbitControls(camera, renderer.domElement);

// make a ground plane
let groundBox = new T.BoxGeometry(20, 0.1, 20);
let groundMesh = new T.Mesh(
    groundBox,
    new T.MeshStandardMaterial({ color: 0x888888 })
);
groundMesh.position.y = -0.05;
groundMesh.receiveShadow = true; // Ground receives shadows
scene.add(groundMesh);

let ambientLight = new T.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

let point = new T.PointLight("white", 1, 0, 0);
point.position.set(8, 20, 6);
point.castShadow = true; // Point light casts shadows
scene.add(point);

let sphere_blueprint = new T.SphereGeometry(1);

let bottom = new T.Mesh(sphere_blueprint, new T.MeshStandardMaterial({ color: "white", roughness: 0.7 }));
bottom.scale.set(3, 3, 3);
bottom.position.set(0, 3, 0);
bottom.castShadow = true; // Bottom sphere casts shadows
scene.add(bottom);

let body = new T.Mesh(sphere_blueprint, new T.MeshStandardMaterial({ color: "white", roughness: 0.7 }));
body.scale.set(2, 2, 2);
body.position.set(0, 7, 0);
body.castShadow = true; // Body sphere casts shadows
scene.add(body);

let head = new T.Mesh(sphere_blueprint, new T.MeshStandardMaterial({ color: "white", roughness: 0.7 }));
head.position.set(0, 9.9, 0);
head.castShadow = true; // Head sphere casts shadows
scene.add(head);

let eye_1 = new T.Mesh(sphere_blueprint, new T.MeshStandardMaterial({ color: "black" }));
eye_1.scale.set(0.1, 0.1, 0.1);
eye_1.position.set(0.2, 10.5, 0.9);
eye_1.castShadow = true; // Eye casts shadows
scene.add(eye_1);

let eye_2 = new T.Mesh(sphere_blueprint, new T.MeshStandardMaterial({ color: "black" }));
eye_2.scale.set(0.1, 0.1, 0.1);
eye_2.position.set(-0.2, 10.5, 0.9);
eye_2.castShadow = true; // Eye casts shadows
scene.add(eye_2);

let nose = new T.Mesh(new T.ConeGeometry(0.5, 2), new T.MeshStandardMaterial({ color: "red" }));
nose.rotateX(Math.PI / 2);
nose.position.set(0, 10.2, 0.85);
nose.castShadow = true; // Nose casts shadows

let mouth_1 = new T.Mesh(sphere_blueprint, new T.MeshStandardMaterial({ color: "black" }));
mouth_1.scale.set(0.1, 0.1, 0.1);
nose.add(mouth_1);
mouth_1.position.set(0.4, 0.1, 0.3);

let mouth_2 = new T.Mesh(sphere_blueprint, new T.MeshStandardMaterial({ color: "black" }));
mouth_2.scale.set(0.1, 0.1, 0.1);
nose.add(mouth_2);
mouth_2.position.set(0.2, 0.1, 0.4);

let mouth_3 = new T.Mesh(sphere_blueprint, new T.MeshStandardMaterial({ color: "black" }));
mouth_3.scale.set(0.1, 0.1, 0.1);
nose.add(mouth_3);
mouth_3.position.set(0, 0.1, 0.45);

let mouth_4 = new T.Mesh(sphere_blueprint, new T.MeshStandardMaterial({ color: "black" }));
mouth_4.scale.set(0.1, 0.1, 0.1);
nose.add(mouth_4);
mouth_4.position.set(-0.2, 0.1, 0.4);

let mouth_5 = new T.Mesh(sphere_blueprint, new T.MeshStandardMaterial({ color: "black" }));
mouth_5.scale.set(0.1, 0.1, 0.1);
nose.add(mouth_5);
mouth_5.position.set(-0.4, 0.1, 0.3);

scene.add(nose);

let left_hand = new T.Mesh(new T.ConeGeometry(0.8, 3), new T.MeshStandardMaterial({ color: "grey" }));
left_hand.rotateZ(-Math.PI / 4);
left_hand.position.set(2.3, 9, 0);
left_hand.castShadow = true; // Left hand casts shadows
scene.add(left_hand);

let right_hand = new T.Mesh(new T.ConeGeometry(0.8, 3), new T.MeshStandardMaterial({ color: "grey" }));
right_hand.rotateZ(Math.PI / 4);
right_hand.position.set(-2.3, 9, 0);
right_hand.castShadow = true; // Right hand casts shadows
scene.add(right_hand);

function animate(timestamp) {
    renderer.render(scene, camera);
    window.requestAnimationFrame(animate);
}
window.requestAnimationFrame(animate);