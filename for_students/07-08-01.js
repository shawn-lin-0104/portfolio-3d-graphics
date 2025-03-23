/*jshint esversion: 6 */
// @ts-check

// get things we need
import { GrWorld } from "../libs/CS559-Framework/GrWorld.js";
import {
  GrSimpleRoundabout,
  Tea
} from "./07-08-parkobjects.js";

let parkDiv = document.getElementById("div1");
let world = new GrWorld({ groundplanesize: 20, where: parkDiv, renderparams: {preserveDrawingBuffer:true}, id:"canvas" });

let carousel = new GrSimpleRoundabout({ x: 0, y: 0, z: 0 });
world.add(carousel);


world.add(new Tea({ x: 10, y: 0, z: 0 }));

world.go();
