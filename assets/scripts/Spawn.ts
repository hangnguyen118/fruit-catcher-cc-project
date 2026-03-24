import { _decorator, Component, instantiate, Node, Prefab } from "cc";
import { BLOCK_SIZE, MAX_X, MIN_X } from "./Player";
const { ccclass, property } = _decorator;

@ccclass("Spawn")
export class Spawn extends Component {
  @property(Prefab)
  fruitPrefab: Prefab = null!;

  @property(Node)
  container: Node = null!;

  private _timer = 0;
  private _spawnTime = 1;

  update(dt: number) {
    this._timer += dt;

    if (this._timer >= this._spawnTime) {
      this._timer = 0;
      this.spawnFruit();
    }
  }

  spawnFruit() {
    const fruit = instantiate(this.fruitPrefab);
    const steps = (MAX_X - MIN_X - 20) / BLOCK_SIZE;
    const index = Math.floor(Math.random() * (steps + 1));
    const x = MIN_X + index * BLOCK_SIZE;
    fruit.setPosition(x, 600, 0);
    this.container.addChild(fruit);
  }
}
