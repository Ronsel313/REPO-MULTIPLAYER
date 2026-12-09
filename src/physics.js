export function updatePhysics(
ball
){

ball.x += ball.vx;
ball.z += ball.vz;

ball.vx *= 0.98;
ball.vz *= 0.98;

}
