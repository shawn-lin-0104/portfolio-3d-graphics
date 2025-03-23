/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrWorld } from "../libs/CS559-Framework/GrWorld.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";
import { Skybox, Car} from "./08-07-car.js";

// your vehicles are defined in another file... you should import them
// here


let parentOfCanvas = document.getElementById("div1");
let world = new GrWorld({ where: parentOfCanvas, groundplane: false, lookfrom: new T.Vector3(0, 0, -100), far: 20000 });


world.orbit_controls.maxDistance = 50;

let box1 = new Skybox();
world.add(box1);

// place your vehicles into the world here

world.add(new Car());

world.go();

