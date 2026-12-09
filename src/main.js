import { setupScene } from "./scene.js";
import { createPlayer } from "./player.js";
import { createBall } from "./ball.js";
import { createBots } from "./bots.js";

setupScene();

createPlayer();
createBall();
createBots(4);
