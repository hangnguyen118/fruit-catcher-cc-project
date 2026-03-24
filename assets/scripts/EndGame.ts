import {
  _decorator,
  AudioClip,
  AudioSource,
  Component,
  director,
  Label,
  Node,
} from "cc";
const { ccclass, property } = _decorator;

@ccclass("EndGame")
export class EndGame extends Component {
  @property(Label)
  endGameLabel: Label = null!;
  @property(Label)
  score: Label = null!;
  @property(AudioClip)
  clickButton: AudioClip = null!;
  private _audioSource: AudioSource = null!;

  start() {
    const score = Number(localStorage.getItem("score") || "0");
    const highScore = Number(localStorage.getItem("highScore") || "0");
    if (score > highScore) {
      this.endGameLabel.string = "Congratulations! New Best Score!";
      this.score.string =
        "Your score: " + score + " (Previous best: " + highScore + ")";
      localStorage.setItem("highScore", score.toString());
    } else {
      this.endGameLabel.string = "You Lost! Better luck next time!";
      this.score.string = "Your score: " + score;
    }
    let audioSource = this.getComponent(AudioSource);
    if (audioSource) {
      this._audioSource = audioSource;
    }
  }
  onClickRestart() {
    this._audioSource.playOneShot(this.clickButton, 1);
    director.loadScene("game");
  }
  update(deltaTime: number) {}
}
