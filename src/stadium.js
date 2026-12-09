import * as THREE from
'https://unpkg.com/three@0.160.0/build/three.module.js';

export function createStadium(scene){

const grass =
new THREE.Mesh(
new THREE.PlaneGeometry(100,60),
new THREE.MeshStandardMaterial({
color:"green"
})
);

grass.rotation.x =
-Math.PI/2;

scene.add(grass);

}
