import {
  _decorator,
  AudioClip,
  AudioSource,
  Component,
  director,
  EditBox,
} from "cc";
const { ccclass, property } = _decorator;

@ccclass("Menu")
export class Menu extends Component {
  @property(EditBox)
  nameInput: EditBox = null!;
  @property(AudioClip)
  clickButton: AudioClip = null!;
  @property(AudioSource)
  private _audioSource: AudioSource = null!;
  start() {
    let audioSource = this.getComponent(AudioSource);
    if (audioSource) {
      this._audioSource = audioSource;
    }
  }
  onClickStart() {
    const playerName = this.nameInput.string.trim();
    if (!playerName) {
      alert("Please enter your name!");
      return;
    }
    localStorage.setItem("playerName", playerName);
    this._audioSource.playOneShot(this.clickButton, 1);
    director.loadScene("game");
  }

  update(deltaTime: number) {}
}
