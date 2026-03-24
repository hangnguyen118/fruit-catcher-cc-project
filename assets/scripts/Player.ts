import {
  _decorator,
  Component,
  EventKeyboard,
  Input,
  input,
  KeyCode,
  Vec3,
} from "cc";
const { ccclass, property } = _decorator;
export const BLOCK_SIZE = 30;
export const MIN_X = -600;
export const MAX_X = 600;

@ccclass("Player")
export class Player extends Component {
  private _isMoving: boolean = false;
  private _moveTime: number = 0;
  private _curMoveTime: number = 0;
  private _curPos: Vec3 = new Vec3(0, 0, 0);
  private _targetPos: Vec3 = new Vec3(0, 0, 0);
  private _tempPos: Vec3 = new Vec3(0, 0, 0);
  private _keys: Set<KeyCode> = new Set();
  private _step: number = 0;

  start() {
    input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
    input.on(Input.EventType.KEY_UP, this.onKeyUp, this);
  }
  onKeyDown(event: EventKeyboard) {
    switch (event.keyCode) {
      case KeyCode.KEY_A:
        this._keys.add(KeyCode.KEY_A);
        this.flip(1);
        break;
      case KeyCode.KEY_D:
        this._keys.add(KeyCode.KEY_D);
        this.flip(-1);
        break;
      default:
        break;
    }
  }
  getStep() {
    if (this._keys.has(KeyCode.KEY_A) && !this._keys.has(KeyCode.KEY_D))
      return -1;
    if (this._keys.has(KeyCode.KEY_D) && !this._keys.has(KeyCode.KEY_A))
      return 1;
    return 0;
  }
  flip(dir: number) {
    const scale = this.node.getScale();
    scale.x = dir > 0 ? 1 : -1;
    this.node.setScale(scale);
  }
  moveByStep(step: number) {
    if (this._isMoving || step === 0) {
      return;
    }
    this._isMoving = true;
    this._curMoveTime = 0;
    this.node.getPosition(this._curPos);
    const nextX = this._curPos.x + step * BLOCK_SIZE;
    if (nextX < MIN_X || nextX > MAX_X) {
      return;
    }
    Vec3.set(this._targetPos, nextX, this._curPos.y, this._curPos.z);
  }
  onKeyUp(event: EventKeyboard) {
    this._keys.delete(event.keyCode);
  }

  update(deltaTime: number) {
    if (this._isMoving) {
      this._curMoveTime += deltaTime;
      const t = Math.min(this._curMoveTime / this._moveTime, 1);
      if (t >= 1) {
        this.node.setPosition(this._targetPos);
        this._isMoving = false;
      } else {
        Vec3.lerp(this._tempPos, this._curPos, this._targetPos, t);
        this.node.setPosition(this._tempPos);
      }
    }
    this.moveByStep(this.getStep());
  }
  protected onDestroy(): void {
    input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
    input.off(Input.EventType.KEY_UP, this.onKeyUp, this);
  }
}
