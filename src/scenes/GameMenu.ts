import { Scene } from 'phaser';
export default class GameMenu extends Scene {
  constructor() { super({key:'GameMenu'}); }
  create(): void {
    this.cameras.main.setBackgroundColor('#191c17');
    const g=this.add.graphics();
    g.fillStyle(0x30291f); g.fillRect(0,390,800,210);
    g.fillStyle(0x8c5031); g.fillRect(60,220,680,170);
    for(let y=224;y<390;y+=18) for(let x=64+(y%36?0:20);x<720;x+=40){
      g.fillStyle(0x6e3d29);g.fillRect(x,y,36,14);
    }
    g.fillStyle(0x22241e);g.fillTriangle(35,220,400,125,765,220);
    for(let x=110;x<730;x+=100){g.fillStyle(0xe4b565);g.fillRect(x,260,45,65);}
    g.fillStyle(0x171915);g.fillRect(0,390,800,210);
    this.add.text(400,60,'БЕЛОКОНЬ',{fontFamily:'monospace',fontSize:'54px',fontStyle:'bold',color:'#f4d18c'}).setOrigin(.5);
    this.add.text(400,112,'ОПЕРАЦИЯ «БАГАЖНИК»',{fontSize:'25px',color:'#e4b565'}).setOrigin(.5);
    this.add.text(400,350,'БЕЛЁВСКАЯ ПАСТИЛА',{fontSize:'22px',color:'#ffe4b2',backgroundColor:'#34291e'}).setOrigin(.5);
    const button=this.add.rectangle(400,465,300,65,0x382d20).setStrokeStyle(3,0xe4b565).setInteractive();
    this.add.text(400,465,'НАЧАТЬ ИГРУ',{fontSize:'26px',color:'#f4d18c'}).setOrigin(.5);
    const start=()=>this.scene.start('LevelSelect');
    button.once('pointerdown',start);
    this.input.keyboard?.once('keydown-ENTER',start);
    this.add.text(400,550,'v0.2 • версия разработки',{fontSize:'15px',color:'#c2a983'}).setOrigin(.5);
  }
}
