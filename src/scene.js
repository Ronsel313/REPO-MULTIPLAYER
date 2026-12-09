import * as THREE from
'https://unpkg.com/three@0.160.0/build/three.module.js';

export let scene;
export let camera;
export let renderer;

export function setupScene(){

scene = new THREE.Scene();

camera =
new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

renderer = new THREE.WebGLRenderer({
antialias:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

document.body.appendChild(
renderer.domElement
);

camera.position.set(
0,
20,
25
);
}
