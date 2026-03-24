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

@ccclass("Game")
export class Game extends Component {
  @property(Label)
  playerLabel: Label = null!;
  @property(Label)
  scoreLabel: Label = null!;
  @property(Label)
  highScoreLabel: Label = null!;
  @property(Label)
  missPoint: Label = null!;
  @property(AudioClip)
  clickButton: AudioClip = null!;
  @property(AudioSource)
  private _audioSource: AudioSource = null!;
  //   @property(AudioClip)
  //   backgroundMusic: AudioClip = null!;
  private score: number = 0;
  private miss: number = 0;
  start() {
    const playerName = localStorage.getItem("playerName") || "Unknown";
    const score = 0;
    const highScore = localStorage.getItem("highScore") || "0";

    this.playerLabel.string = "User name: " + playerName;
    this.scoreLabel.string = "Score: " + score;
    this.highScoreLabel.string = "High score: " + highScore;

    director.on("ADD_SCORE", this.onAddScore, this);
    director.on("ADD_MISS", this.onAddMiss, this);
    let audioSource = this.getComponent(AudioSource);
    if (audioSource) {
      this._audioSource = audioSource;
    }
  }
  onAddScore(point: number) {
    this.score += point;
    this.scoreLabel.string = "Score: " + this.score;
  }
  onAddMiss(point: number) {
    this.miss += point;
    if (this.miss >= 3) {
      director.loadScene("endgame");
    }
    this.missPoint.string = "Miss: " + this.miss + "/3";
  }
  onDestroy() {
    localStorage.setItem("score", this.score.toString());
    director.off("ADD_SCORE", this.onAddScore, this);
    director.off("ADD_MISS", this.onAddMiss, this);
  }
  onStopGame() {
    this._audioSource.playOneShot(this.clickButton, 1);
    director.loadScene("endgame");
  }
  update(deltaTime: number) {}
}
