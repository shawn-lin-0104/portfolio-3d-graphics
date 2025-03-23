/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrWorld } from "../libs/CS559-Framework/GrWorld.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";
import { House, House_Triangle} from "./08-06-buildings.js";

// your buildings are defined in another file... you should import them
// here

let world = new GrWorld();

// place your buildings and trees into the world here


// place your buildings and trees into the world here
world.add(new House());
let h2 = new House_Triangle();
h2.objects[0].translateX(-4);
world.add(h2);

let t1 = new T.TextureLoader().load("./house.png");
let p1 = new T.PlaneGeometry(1, 1, 1, 1);
let m1 = new T.MeshBasicMaterial({ map: t1, side: T.DoubleSide });
let g1 = new T.Mesh(p1, m1);
g1.translateY(3);
world.scene.add(g1);


world.go();


