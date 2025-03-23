/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

// define your vehicles here - remember, they need to be imported
// into the "main" program
export class Car extends GrObject {
    constructor(){
        let group = new T.Group();

        let front_1 = new T.CylinderGeometry(0.5, 0.5, 0.5, 32);
        let wheelMaterial = new T.MeshPhongMaterial({ color: "grey" });
        let frontMesh_1 = new T.Mesh(front_1, wheelMaterial);
        frontMesh_1.position.y = 0.5;
        frontMesh_1.position.x = -2;
        frontMesh_1.position.z = 1;
        frontMesh_1.rotation.x = Math.PI / 2;
        group.add(frontMesh_1);

        let front_2 = new T.CylinderGeometry(0.5, 0.5, 0.5, 32);
        let frontMesh_2= new T.Mesh(front_2, wheelMaterial);
        frontMesh_2.position.y = 0.5;
        frontMesh_2.position.x = -2;
        frontMesh_2.position.z = -1;
        frontMesh_2.rotation.x = Math.PI / 2;
        group.add(frontMesh_2);

        let back_1 = new T.CylinderGeometry(0.5, 0.5, 0.5, 32);
        let backMesh_1 = new T.Mesh(back_1, wheelMaterial);
        backMesh_1.position.y = 0.5;
        backMesh_1.position.x = 2;
        backMesh_1.position.z = 1;
        backMesh_1.rotation.x = Math.PI / 2;
        group.add(backMesh_1);

        let back_2 = new T.CylinderGeometry(0.5, 0.5, 0.5, 32);
        let backMesh_2= new T.Mesh(back_2, wheelMaterial);
        backMesh_2.position.y = 0.5;
        backMesh_2.position.x = 2;
        backMesh_2.position.z = -1;
        backMesh_2.rotation.x = Math.PI / 2;
        group.add(backMesh_2);

        let body = new T.BoxGeometry(7, 1, 1.999);
        let bodyMaterial = new T.MeshPhongMaterial({ color: "aqua" });
        let bodyMesh = new T.Mesh(body, bodyMaterial);
        bodyMesh.position.y = 1;
        group.add(bodyMesh);

        let body_2 = new T.BoxGeometry(4, 1, 1.999);
        let bodyMesh_2 = new T.Mesh(body_2, bodyMaterial);
        bodyMesh_2.position.y = 1.8;
        group.add(bodyMesh_2);

        let window = new T.BoxGeometry(1, 0.75, 1.5);
        
        let textureLoader = new T.TextureLoader();
        let windowTexture = textureLoader.load("./front.png");
        let windowMaterial_r = new T.MeshPhongMaterial({map: windowTexture, reflectivity: 0.8 });
        let windowMesh = new T.Mesh(window, windowMaterial_r);
        windowMesh.position.y = 1.8;
        windowMesh.position.x = -1.6;
        group.add(windowMesh);

        let window_back = new T.BoxGeometry(1, 0.75, 1.5);
        let windowMaterial = new T.MeshPhongMaterial({ color: "black" });
        let windowMesh_back = new T.Mesh(window_back, windowMaterial);
        windowMesh_back.position.y = 1.8;
        windowMesh_back.position.x = 1.6;
        group.add(windowMesh_back);

        let window_2 = new T.BoxGeometry(0.75, 0.75, 2);
        let windowMesh_2 = new T.Mesh(window_2, windowMaterial);
        windowMesh_2.position.y = 1.8;
        windowMesh_2.position.x = -1;
        group.add(windowMesh_2);

        let window_3 = new T.BoxGeometry(0.75, 0.75, 2);
        let windowMesh_3 = new T.Mesh(window_3, windowMaterial);
        windowMesh_3.position.y = 1.8;
        windowMesh_3.position.x = 0;
        group.add(windowMesh_3);

        let window_4 = new T.BoxGeometry(0.75, 0.75, 2);
        let windowMesh_4 = new T.Mesh(window_4, windowMaterial);
        windowMesh_4.position.y = 1.8;
        windowMesh_4.position.x = 1;
        group.add(windowMesh_4);

        let light = new T.SphereGeometry(0.25, 32, 32);
        let lightMaterial = new T.MeshPhongMaterial({ color: "yellow", shininess: 1000 });
        let lightMesh = new T.Mesh(light, lightMaterial);
        lightMesh.position.x = -3.5;
        lightMesh.position.y = 1;
        lightMesh.position.z = 0.5;
        group.add(lightMesh);

        let light_2 = new T.SphereGeometry(0.25, 32, 32);
        let lightMesh_2 = new T.Mesh(light_2, lightMaterial);
        lightMesh_2.position.x = -3.5;
        lightMesh_2.position.y = 1;
        lightMesh_2.position.z = -0.5;
        group.add(lightMesh_2);

        
        group.scale.set(3, 3, 3);

        super("car", group);
    }
}

export class Skybox extends GrObject {
    constructor(params = {}) {
        let geometry = new T.SphereGeometry(10000, 100, 100);
        let loader = new T.TextureLoader();
        let texture = loader.load("./sky.jpg");
        let material = new T.MeshPhongMaterial({ map: texture, side: T.BackSide, flatShading: true });
        let mesh = new T.Mesh(geometry, material);
        super("Skybox", mesh);
    }
}