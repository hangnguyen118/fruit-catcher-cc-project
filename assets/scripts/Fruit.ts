import {
  _decorator,
  assert,
  AudioClip,
  AudioSource,
  Collider2D,
  Component,
  Contact2DType,
  director,
  IPhysics2DContact,
  Label,
} from "cc";
const { ccclass, property } = _decorator;

@ccclass("Fruit")
export class Fruit extends Component {
  private _isHit = false;
  @property(AudioSource)
  _audioSource: AudioSource = null!;
  @property(AudioClip)
  hitClip: AudioClip = null!;
  @property(AudioClip)
  missClip: AudioClip = null!;

  start() {
    let collider = this.getComponent(Collider2D);
    if (collider) {
      collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }
    let audioSource = this.getComponent(AudioSource);
    assert(audioSource != null, "AudioSource component is required");
    this._audioSource = audioSource;
    // assert(clip != null, "AudioClip component is required");
    // this._clip = clip;
  }
  onBeginContact(
    self: Collider2D,
    other: Collider2D,
    contact: IPhysics2DContact | null,
  ) {
    if (this._isHit) return;
    this._isHit = true;
    if (other.node.name === "Player") {
      this._audioSource.playOneShot(this.hitClip, 1);
      director.emit("ADD_SCORE", 1);
    } else {
      this._audioSource.playOneShot(this.missClip, 1);
      director.emit("ADD_MISS", 1);
    }
  }
  //   playOneShot() {
  //     this._audioSource.play();
  //   }
  update() {
    if (this._isHit) {
      this.node.destroy();
    }
  }
}
