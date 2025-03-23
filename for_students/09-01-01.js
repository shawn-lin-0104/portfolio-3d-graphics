// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrWorld } from "../libs/CS559-Framework/GrWorld.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";
import * as InputHelpers from "../libs/CS559/inputHelpers.js";

let fiji = new T.TextureLoader().load("./fiji.png");

export class Fiji extends GrObject {
    constructor() {
        let geometry = new T.BufferGeometry();

        const vertices = new Float32Array([

            // back
            0, 0, 0,
            1, 0, 0,
            0, 2, 0,
            1, 2, 0,
            0, 2, 0,
            1, 0, 0,

            //front
            0, 0, 1,
            1, 0, 1,
            0, 2, 1,
            1, 2, 1,
            0, 2, 1,
            1, 0, 1,

            //right
            1, 0, 1,
            1, 0, 0,
            1, 2, 1,
            1, 2, 0,
            1, 2, 1,
            1, 0, 0,

            //left
            0, 0, 0,
            0, 0, 1,
            0, 2, 0,
            0, 2, 1,
            0, 2, 0,
            0, 0, 1, 

            // top
            0, 2, 0,
            1, 2, 0,
            0.5, 2.5, 0.5,

            0, 2, 1,
            1, 2, 1,
            0.5, 2.5, 0.5,

            0, 2, 0,
            0, 2, 1,
            0.5, 2.5, 0.5,

            1, 2, 0,
            1, 2, 1,
            0.5, 2.5, 0.5,

            //cap
            0.25, 2.3, 0.70,
            0.75, 2.3, 0.70,
            0.25, 2.75, 0.70,
            0.75, 2.75, 0.70,
            0.25, 2.75, 0.70,
            0.75, 2.3, 0.70,

            0.25, 2.3, 0.30,
            0.75, 2.3, 0.30,
            0.25, 2.75, 0.30,
            0.75, 2.75, 0.30,
            0.25, 2.75, 0.30,
            0.75, 2.3, 0.30,

            0.25, 2.3, 0.3,
            0.25, 2.3, 0.7,
            0.25, 2.75, 0.3,
            0.25, 2.75, 0.7,
            0.25, 2.75, 0.3,
            0.25, 2.3, 0.7,

            0.75, 2.3, 0.3,
            0.75, 2.3, 0.7,
            0.75, 2.75, 0.3,
            0.75, 2.75, 0.7,
            0.75, 2.75, 0.3,
            0.75, 2.3, 0.7,

            //top
            0.25, 2.75, 0.7,
            0.75, 2.75, 0.7,
            0.25, 2.75, 0.3,
            0.75, 2.75, 0.3,
            0.25, 2.75, 0.3,
            0.75, 2.75, 0.7

        ]);

        geometry.setAttribute('position', new T.BufferAttribute(vertices, 3));
        geometry.computeVertexNormals();

        // Adjust UVs to mirror the texture
        const uvs = new Float32Array([

            // back
            0.4, 0,
            0.18, 0,
            0.4, 0.35,
            0.18, 0.35,
            0.4, 0.35,
            0.18, 0,

            // front
            0.14, 0.5,
            0.39, 0.5,
            0.14, 0.85,
            0.39, 0.85,
            0.14, 0.85,
            0.39, 0.5,
            
            //right
            0.7, 0,
            0.915, 0,
            0.7, 0.3,
            0.915, 0.3,
            0.7, 0.3,
            0.915, 0,

            //left
            0.7, 0.5,
            0.915, 0.5,
            0.7, 0.8,
            0.915, 0.8,
            0.7, 0.8,
            0.915, 0.5,

            0.18, 0.35,
            0.4, 0.35,
            0.29, 0.4,

            0.18, 0.35,
            0.4, 0.35,
            0.29, 0.4,

            0.18, 0.35,
            0.4, 0.35,
            0.29, 0.4,

            0.18, 0.35,
            0.4, 0.35,
            0.29, 0.4,

            //cap
            0.25, 0.45,
            0.3, 0.45,
            0.25, 0.48,
            0.3, 0.48,
            0.25, 0.48,
            0.3, 0.45,

            0.25, 0.45,
            0.3, 0.45,
            0.25, 0.48,
            0.3, 0.48,
            0.25, 0.48,
            0.3, 0.45,

            0.25, 0.45,
            0.3, 0.45,
            0.25, 0.48,
            0.3, 0.48,
            0.25, 0.48,
            0.3, 0.45,

            0.25, 0.45,
            0.3, 0.45,
            0.25, 0.48,
            0.3, 0.48,
            0.25, 0.48,
            0.3, 0.45,

            //top
            0.25, 0.45,
            0.25, 0.45,
            0.25, 0.45,
            0.25, 0.45,
            0.25, 0.45,
            0.25, 0.45

        ]);

        geometry.setAttribute('uv', new T.BufferAttribute(uvs, 2));
        geometry.computeVertexNormals();

        let material = new T.MeshStandardMaterial({
            color: "white",
            roughness: 1,
            metalness: 0.1,
            map: fiji,
            side: T.DoubleSide
        });
        let mesh = new T.Mesh(geometry, material);

        super("Fiji", mesh);
    }
}

let parentOfCanvas = document.getElementById("div1");
let world = new GrWorld({ where: parentOfCanvas });
world.add(new Fiji());
let p1 = new T.PlaneGeometry(1, 1, 1, 1);
let m1 = new T.MeshBasicMaterial({ map: fiji, side: T.DoubleSide });
let g1 = new T.Mesh(p1, m1);
g1.translateY(3);
world.scene.add(g1);
world.go();
