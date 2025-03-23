/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrWorld } from "../libs/CS559-Framework/GrWorld.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";
import { AutoUI } from "../libs/CS559-Framework/AutoUI.js";

// your buildings are defined in another file... you should import them
// here

function degreesToRadians(deg) {
    return (deg * Math.PI) / 180;
}

//let world = new GrWorld();
let cDiv = document.getElementById("construction");
let world = new GrWorld({ groundplanesize: 10, where: cDiv, renderparams: {preserveDrawingBuffer:true, shadowMapEnable: true}, id:"canvas" });
console.log(world.groundplane);
let fiji = new T.TextureLoader().load("./fiji.png");

world.renderer.shadowMap.enabled = true;
// place your buildings and trees into the world here
export class GrCrane extends GrObject {
    constructor(params = {}) {
      let crane = new T.Group();
  
      let exSettings = {
        steps: 2,
        depth: 0.5,
        bevelEnabled: false
      };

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
        
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        // note that we have to make the Object3D before we can call
        // super and we have to call super before we can use this
        // This is also where we define parameters for UI sliders.
        // These have format "name," "min", "max", "starting value."
        // Sliders are standardized to have 30 "steps" per slider,
        // so if your starting value does not fall on one of the 30 steps,
        // the starting value in the UI may be slightly different from the starting value you gave.
        super(`Fiji`, mesh, [
        ["x", -4, 4, 0],
        ["z", -4, 4, 0],
        ["theta", 0, 360, 0]
        /*
        ["wire", 1, 3.5, 2],
        ["arm_rotation", 0, 360, 0] */
        ]);
        // Here, we store the crane, arm, and wire groups as part of the "GrCrane" object.
        // This allows us to modify transforms as part of the update function.
        this.whole_ob = mesh;

        // put the object in its place
        this.whole_ob.position.x = params.x ? Number(params.x) : 0;
        this.whole_ob.position.y = params.y ? Number(params.y) : 0;
        this.whole_ob.position.z = params.z ? Number(params.z) : 0;
        let scale = params.size ? Number(params.size) : 2;
        this.whole_ob.scale.set(scale, scale, scale);
    }
  
    // Wire up the wire position and arm rotation to match parameters,
    // given in the call to "super" above.
    update(paramValues) {
      this.whole_ob.position.x = paramValues[0];
      this.whole_ob.position.z = paramValues[1];
      this.whole_ob.rotation.y = degreesToRadians(paramValues[2]);
      /* this.wire.position.x = paramValues[3];
      this.arm.rotation.y = degreesToRadians(paramValues[4]); */
    }
  }

world.groundplane.mesh.receiveShadow = true;
let light = new T.DirectionalLight("white", 5);
light.position.set(12, 12, 12);
light.castShadow = true;
world.scene.add(light);

let crane = new GrCrane({ x: 2, z: -2 });
world.add(crane);
let c_ui = new AutoUI(crane, 300, cDiv, 1, true);

/* let shadowHelper = new T.CameraHelper(light.shadow.camera);
world.scene.add(shadowHelper);
 */

world.go();


