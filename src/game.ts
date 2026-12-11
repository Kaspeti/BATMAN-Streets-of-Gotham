import { AUTO, Types, Game, Scale } from 'phaser';
import scenes from './scenes';

const config = {
  type: AUTO,
  parent: 'game-container',
  title: 'Белоконь: Операция «Багажник»',
  backgroundColor: '#192424',
  autoFocus: true,
  width: 800,
  height: 600,
  pixelArt: true,
  scale: { mode: Scale.FIT, autoCenter: Scale.CENTER_BOTH },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 300 },
      debug: false,
    },
  },
  scene: scenes,
} as Types.Core.GameConfig;

const game = new Game(config);
