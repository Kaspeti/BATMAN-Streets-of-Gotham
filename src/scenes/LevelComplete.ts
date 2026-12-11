import { Scene } from 'phaser';
import Button from '../ui/Button';

/**
 * Displayed when a level is completed successfully.
 * Shows final score, rescue count, and navigation options.
 * Accepts `levelId` so "ПОВТОРИТЬ" can re-launch the same episode.
 */
export default class LevelComplete extends Scene {
  constructor() {
    super({ key: 'LevelComplete' });
  }

  create(data: {
    score: number;
    rescued: number;
    levelName: string;
    levelId: string;
  }): void {
    const { width, height } = this.cameras.main;
    const {
      score = 0,
      rescued = 0,
      levelName = 'Unknown',
      levelId = 'level-01',
    } = data;

    this.cameras.main.setBackgroundColor('#0f1a0f');

    // Title
    this.add
      .text(width / 2, height / 2 - 120, 'ЗАДАНИЕ ВЫПОЛНЕНО', {
        fontSize: '42px',
        color: '#ffcc00',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    // Level name
    this.add
      .text(width / 2, height / 2 - 70, levelName, {
        fontSize: '18px',
        color: '#aaaaaa',
      })
      .setOrigin(0.5);

    // Score
    this.add
      .text(width / 2, height / 2 - 20, `ОЧКИ: ${score}`, {
        fontSize: '28px',
        color: '#ffffff',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    // Rescued count
    this.add
      .text(width / 2, height / 2 + 20, `КОРОБКИ ПАСТИЛЫ: ${rescued}`, {
        fontSize: '18px',
        color: '#00ff88',
      })
      .setOrigin(0.5);

    // Buttons
    new Button({
      scene: this,
      x: width / 2,
      y: height / 2 + 90,
      text: levelId==='level-08'?'В ГЛАВНОЕ МЕНЮ':'СЛЕДУЮЩАЯ ГЛАВА',
      width: 250,
      height: 45,
      bgColor: 0x1a2a3a,
      onClick: () => {
        const n=Number(levelId.slice(-2));
        if(n<8)this.scene.start('EpisodeIntro',{levelId:'level-'+String(n+1).padStart(2,'0')});
        else this.scene.start('GameMenu');
      },
    });

    new Button({
      scene: this,
      x: width / 2,
      y: height / 2 + 150,
      text: 'PLAY AGAIN',
      width: 250,
      height: 45,
      bgColor: 0x2a3a1a,
      onClick: () => {
        this.scene.start('GameLevel', { levelId });
      },
    });
  }
}
