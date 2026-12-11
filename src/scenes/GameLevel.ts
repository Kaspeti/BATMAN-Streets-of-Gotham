import { Scene } from 'phaser';
import { LEVELS, LEVEL_ORDER } from '../data/levels';
import { createInputKeys } from '../controls/controls.utils';

const bosses=['Сникерс-Мутант','Королева Жужжалла','Погрузчик-3000','Карамельный Кошмар','Шоколадовоз','Сникерсомат','Антибелоконь','Шоколадный барон'];
const colors=[0xa76039,0x697b38,0x827665,0x8e633c,0x656b67,0x426b70,0x805a69,0x513b36];
export default class GameLevel extends Scene {
  private id='level-01';
  private chapter=0;
  private hero!: Phaser.Physics.Arcade.Sprite;
  private foes: {s:Phaser.Physics.Arcade.Sprite,hp:number,boss:boolean,next:number}[]=[];
  private items!: Phaser.Physics.Arcade.StaticGroup;
  private inputKeys!: ReturnType<typeof createInputKeys>;
  private hp=5; private score=0; private apples=0; private boxes=0;
  private face=1; private nextHit=0; private nextHurt=0; private done=false;
  private hud!: Phaser.GameObjects.Text;
  private notice!: Phaser.GameObjects.Text;
  private exit!: Phaser.GameObjects.Rectangle;
  constructor(){super({key:'GameLevel'});}
  init(data:{levelId:string}){this.id=data.levelId||'level-01';this.chapter=Math.max(0,LEVEL_ORDER.indexOf(this.id));}
  private texture(key:string,w:number,h:number,draw:(g:Phaser.GameObjects.Graphics)=>void){
    if(this.textures.exists(key))return;
    const g=this.make.graphics({x:0,y:0},false);draw(g);g.generateTexture(key,w,h);g.destroy();
  }
  create(){
    this.hp=5;this.score=0;this.apples=0;this.boxes=0;this.foes=[];this.done=false;this.face=1;this.nextHit=0;this.nextHurt=0;
    const width=3200+this.chapter*160;
    this.physics.world.setBounds(0,0,width,600);
    this.cameras.main.setBounds(0,0,width,600).setBackgroundColor('#c2a277');
    this.texture('bel-hero',48,64,g=>{
      const r=(c:number,x:number,y:number,w:number,h:number)=>{g.fillStyle(c);g.fillRect(x,y,w,h);};
      r(0x28251f,14,2,22,24);r(0xe4b18a,16,7,18,18);r(0x9c7545,14,2,22,7);r(0x704c32,19,19,17,7);r(0x302a25,29,12,3,3);
      r(0xf4eee1,8,27,32,24);r(0x584e42,15,27,20,23);
      for(let x=16;x<35;x+=6)r(0x9a8b75,x,28,2,22);
      for(let y=31;y<49;y+=6)r(0x9a8b75,15,y,20,2);
      r(0xe4b18a,8,43,7,9);r(0xe4b18a,35,43,7,9);r(0x30363b,15,50,9,12);r(0x30363b,27,50,9,12);r(0x1c1c1b,12,60,13,4);r(0x1c1c1b,27,60,13,4);
    });
    this.texture('bel-apple',20,20,g=>{g.fillStyle(0xa32e27);g.fillCircle(10,11,8);g.fillStyle(0xf2a65e);g.fillRect(5,6,3,5);g.fillStyle(0x47612e);g.fillRect(10,1,7,4);});
    this.texture('bel-box',28,24,g=>{g.fillStyle(0xb8874b);g.fillRect(0,0,28,24);g.fillStyle(0xf5dfaa);g.fillRect(3,5,22,14);g.fillStyle(0x79502c);g.fillRect(8,10,12,4);});
    this.texture('bel-enemy',44,48,g=>{g.fillStyle(0x482b22);g.fillRect(5,2,34,36);g.fillStyle(0xc17a42);g.fillRect(8,5,28,10);g.fillStyle(0xe5cc9a);g.fillRect(8,17,28,13);g.fillStyle(0x28201a);g.fillRect(12,19,5,5);g.fillRect(27,19,5,5);g.fillRect(10,37,8,11);g.fillRect(27,37,8,11);});
    this.texture('bel-platform',100,20,g=>{g.fillStyle(0x6d4933);g.fillRect(0,0,100,20);g.fillStyle(0xc39965);g.fillRect(0,0,100,5);});
    const bg=this.add.graphics().setDepth(-10);
    bg.fillStyle(0xead09a);bg.fillRect(0,0,width,600);
    for(let x=0;x<width;x+=180){
      bg.fillStyle(0xaaa074);bg.fillTriangle(x,300,x+130,125,x+280,300);
      if(this.chapter===1){bg.fillStyle(0x694b30);bg.fillRect(x+70,260,18,240);bg.fillStyle(0x9a7738);bg.fillCircle(x+80,240,76);bg.fillStyle(0xb74429);for(let j=0;j<5;j++)bg.fillCircle(x+35+j*20,220+(j%2)*35,7);}
      else{bg.fillStyle(colors[this.chapter]);bg.fillRect(x,280,170,240);bg.fillStyle(0x554539);bg.fillRect(x,270,170,12);for(let j=0;j<3;j++){bg.fillStyle(0xf2c67b);bg.fillRect(x+15+j*50,320,30,50);}}
    }
    const ground=this.physics.add.staticGroup();
    for(let x=50;x<width;x+=100)ground.create(x,560,'bel-platform').setScale(1,4).refreshBody();
    for(let x=350;x<width-350;x+=330)ground.create(x,430-(Math.floor(x/330)%2)*70,'bel-platform').setScale(1.7,1).refreshBody();
    this.hero=this.physics.add.sprite(90,460,'bel-hero').setCollideWorldBounds(true);
    this.hero.setGravityY(500);this.physics.add.collider(this.hero,ground);
    this.items=this.physics.add.staticGroup();
    for(let x=240;x<width-300;x+=190){this.items.create(x,490,'bel-apple');if(Math.floor(x/190)%3===0)this.items.create(x+55,490,'bel-box');}
    this.physics.add.overlap(this.hero,this.items,(_p,o)=>{const item=o as Phaser.Physics.Arcade.Sprite;if(!item.active)return;if(item.texture.key==='bel-apple'){this.apples++;this.score+=10;}else{this.boxes++;this.score+=50;this.hp=Math.min(5,this.hp+1);}item.destroy();});
    for(let x=480;x<width-450;x+=440)this.spawn(x,false,ground);
    this.spawn(width-220,true,ground);
    this.exit=this.add.rectangle(width-65,480,80,80,0x2a2923).setStrokeStyle(3,0xe8c98c);
    this.add.text(width-65,480,'ВЫХОД',{fontSize:'13px',color:'#ffffff'}).setOrigin(.5);
    this.cameras.main.startFollow(this.hero,true,.12,.12);
    this.hud=this.add.text(16,12,'',{fontSize:'18px',color:'#ffe2a8',backgroundColor:'#24241e',padding:{x:8,y:5}}).setScrollFactor(0).setDepth(9000);
    this.notice=this.add.text(400,70,'Собери 5 яблок, 2 коробки и победи босса',{fontSize:'17px',color:'#fff2d5',backgroundColor:'#382d20'}).setOrigin(.5).setScrollFactor(0).setDepth(9000);
    this.inputKeys=createInputKeys(this);
  }
  private spawn(x:number,boss:boolean,ground:Phaser.Physics.Arcade.StaticGroup){
    const s=this.physics.add.sprite(x,460,'bel-enemy').setScale(boss?2:1).setTint(boss?0xe9a46e:0xffffff);
    s.setGravityY(500);s.setCollideWorldBounds(true);this.physics.add.collider(s,ground);
    this.foes.push({s,hp:boss?8+this.chapter:2,boss,next:0});
  }
  update(time:number){
    if(this.done)return;
    const {cursors:c,keys:k}=this.inputKeys;
    const dir=Number(c.right.isDown||k.D.isDown)-Number(c.left.isDown||k.A.isDown);
    this.hero.setVelocityX(dir*220);
    if(dir){this.face=dir;this.hero.setFlipX(dir<0);this.hero.setAngle(Math.sin(time/65)*3);}else this.hero.setAngle(0);
    if((c.up.isDown||c.space.isDown||k.W.isDown)&&this.hero.body?.blocked.down)this.hero.setVelocityY(-510);
    if(k.ONE.isDown&&time>=this.nextHit){
      this.nextHit=time+420;
      const swing=this.add.rectangle(this.hero.x+this.face*34,this.hero.y,52,7,0xf5d5a0).setDepth(4);
      this.time.delayedCall(140,()=>swing.destroy());
      for(const e of this.foes){if(e.hp>0&&Math.abs(e.s.x-this.hero.x)<(e.boss?95:70)&&Math.abs(e.s.y-this.hero.y)<75){e.hp--;e.s.setVelocityX(this.face*160);e.s.setTint(0xffffff);if(e.hp===0){e.s.destroy();this.score+=e.boss?500:100;}}}
    }
    for(const e of this.foes){
      if(e.hp<=0)continue;
      const dx=this.hero.x-e.s.x;
      if(Math.abs(dx)<340)e.s.setVelocityX(Math.sign(dx)*(e.boss?75+this.chapter*8:95));else e.s.setVelocityX(0);
      e.s.setFlipX(dx<0);
      if(e.boss&&Math.abs(dx)<220&&time>e.next){e.next=time+1800;if(e.s.body?.blocked.down)e.s.setVelocityY(-320);}
      if(Math.abs(dx)<(e.boss?60:34)&&Math.abs(e.s.y-this.hero.y)<55&&time>this.nextHurt){this.hp--;this.nextHurt=time+1100;this.hero.setTint(0xff7777);this.time.delayedCall(250,()=>this.hero.clearTint());}
    }
    const boss=this.foes.find(e=>e.boss)!;
    this.hud.setText(LEVELS[this.id].name+'  |  HP '+this.hp+'/5  |  Яблоки '+this.apples+'  |  Коробки '+this.boxes+'  |  '+this.score);
    if(Math.abs(this.hero.x-(this.physics.world.bounds.width-220))<400)this.notice.setText(bosses[this.chapter]+' — '+Math.max(0,boss.hp)+' HP');
    if(this.hp<=0){this.done=true;this.scene.start('GameOver',{score:this.score,levelName:LEVELS[this.id].name,levelId:this.id});}
    else if(boss.hp<=0&&this.apples>=5&&this.boxes>=2&&Math.abs(this.hero.x-this.exit.x)<70){this.done=true;this.scene.start('LevelComplete',{score:this.score,rescued:this.boxes,levelName:LEVELS[this.id].name,levelId:this.id});}
  }
}
