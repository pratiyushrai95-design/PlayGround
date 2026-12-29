import * as THREE from 'three';
import './style.css';
import { SPELLS } from './spells.js';

const app=document.querySelector('#app');
app.innerHTML=`<div id="canvas"></div><div id="hud"><div class="panel"><b>Wildermere</b><div>HP <i id="hp"><span></span></i></div><div>Mana <i id="mp"><span></span></i></div><div id="quest"></div></div><div id="region">Verdant Hollow</div></div><div id="cross"></div><div id="prompt"></div><div id="actions"><button id="save">Save</button><button id="load">Load</button><button id="spellbook">Spellbook</button></div><div id="quick"><button data-spell="Fire">🔥<small>Fire</small></button><button data-spell="Frost">❄<small>Frost</small></button><button data-spell="Wind">≋<small>Wind</small></button><button data-spell="STONEFLOAT">◆<small>Stonefloat</small></button></div><div id="spellpanel"><header><b>Wildermere Spellbook</b><button id="close">×</button></header><div id="registry"></div></div><div id="toast"></div><div id="start"><div><h1>WILDERMERE</h1><p>Verdant Hollow</p><button id="begin">Enter the Village</button></div></div>`;

const scene=new THREE.Scene();scene.background=new THREE.Color(0x91bdd1);scene.fog=new THREE.Fog(0x91bdd1,35,105);
const camera=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,200);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;document.querySelector('#canvas').append(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xddeeff,0x3d542f,1.8));const sun=new THREE.DirectionalLight(0xffe7b3,2);sun.position.set(-20,35,15);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);

const ground=new THREE.Mesh(new THREE.PlaneGeometry(120,120,60,60),new THREE.MeshStandardMaterial({color:0x668f43,roughness:.9}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const pos=ground.geometry.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i);pos.setZ(i,Math.sin(x*.12)*.18+Math.cos(y*.1)*.15)}ground.geometry.computeVertexNormals();

function box(w,h,d,c,x=0,y=h/2,z=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:c,roughness:.8}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;scene.add(m);return m}
function tree(x,z,s=1){const g=new THREE.Group();const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.28*s,.42*s,2.2*s,7),new THREE.MeshStandardMaterial({color:0x68472d}));trunk.position.y=1.1*s;trunk.castShadow=true;g.add(trunk);for(let i=0;i<3;i++){const leaves=new THREE.Mesh(new THREE.IcosahedronGeometry((1.1-i*.18)*s,1),new THREE.MeshStandardMaterial({color:i==1?0x77a84a:0x4f8237,roughness:.85}));leaves.position.set((i-1)*.45*s,2.2*s+i*.18*s,0);leaves.castShadow=true;g.add(leaves)}g.position.set(x,0,z);scene.add(g)}
for(let i=0;i<24;i++){const a=i*.9,r=16+(i%5)*4;tree(Math.cos(a)*r,Math.sin(a)*r,.7+((i%3)*.15));}
// Village
box(7,3,5,0xb9a27f,-10,.0,-8);box(7,1,6,0x7b3d32,-10,3.5,-8).rotation.z=.02;
box(6,2.8,5,0xd1b98e,9,0,-5);const roof=box(6,1.2,5.8,0x633a32,9,3.4,-5);roof.rotation.x=.1;
box(.8,.8,.8,0x9f6a38,0,0.4,0);box(2,.15,2,0x6a4b32,0,.08,1.5);

const player=new THREE.Group();const body=new THREE.Mesh(new THREE.CapsuleGeometry(.38,1.15,5,8),new THREE.MeshStandardMaterial({color:0x3d77a8,roughness:.7}));body.position.y=1;body.castShadow=true;player.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.35,12,8),new THREE.MeshStandardMaterial({color:0xd9aa82}));head.position.y=2.1;player.add(head);scene.add(player);

function enemy(x,z,type='Gloom Wolf'){const g=new THREE.Group();const mat=new THREE.MeshStandardMaterial({color:type==='Gloom Wolf'?0x3b4650:0x5a3c6a,roughness:.75});const core=new THREE.Mesh(new THREE.DodecahedronGeometry(.75,0),mat);core.position.y=.8;core.castShadow=true;g.add(core);const ear=new THREE.Mesh(new THREE.ConeGeometry(.25,.7,5),mat);ear.position.set(0,1.5,.25);g.add(ear);g.position.set(x,0,z);scene.add(g);return {group:g,hp:45,type,alive:true,hit:0}}
const enemies=[enemy(8,7),enemy(13,12),enemy(-12,8,'Gloom Wolf')];

let hp=100,mp=100,score=0,keys={},selected='Fire',started=false,last=0;
const state={hp,mp,score,x:0,z:4,unlocked:['Fire','Frost','Wind','STONEFLOAT'],equipped:['Fire','Frost','Wind','STONEFLOAT']};

function toast(t){const e=document.querySelector('#toast');e.textContent=t;e.className='show';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',1800)}
function updateHUD(){document.querySelector('#hp span').style.width=hp+'%';document.querySelector('#mp span').style.width=mp+'%';document.querySelector('#quest').textContent=`Gloom spirits: ${score}/3`;}
updateHUD();

addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE')attack();if(e.code==='KeyQ')openBook();if(e.code==='Escape')closeBook()});addEventListener('keyup',e=>keys[e.code]=false);
function openBook(){document.querySelector('#spellpanel').classList.add('open')};function closeBook(){document.querySelector('#spellpanel').classList.remove('open')};

const registry=document.querySelector('#registry');SPELLS.forEach(([name,kind,desc])=>{const c=document.createElement('button');c.innerHTML=`<b>${name}</b><small>${kind} · ${desc}</small>`;c.onclick=()=>{if(['Fire','Frost','Wind','STONEFLOAT'].includes(name)){selected=name;toast(name+' equipped')}else toast(name+' discovered — locked in this vertical slice')};registry.append(c)});
document.querySelector('#close').onclick=closeBook;document.querySelector('#spellbook').onclick=openBook;
document.querySelectorAll('#quick button').forEach(b=>b.onclick=()=>{selected=b.dataset.spell;toast(selected+' equipped')});

document.querySelector('#begin').onclick=()=>{document.querySelector('#start').remove();started=true};
document.querySelector('#save').onclick=()=>{state.hp=hp;state.mp=mp;state.score=score;state.x=player.position.x;state.z=player.position.z;localStorage.setItem('wildermere-save',JSON.stringify({...state,version:1}));toast('Game saved')};
document.querySelector('#load').onclick=()=>{try{const s=JSON.parse(localStorage.getItem('wildermere-save'));if(!s||s.version!==1)throw 0;hp=s.hp;mp=s.mp;score=s.score;player.position.set(s.x||0,0,s.z||4);updateHUD();toast('Save restored')}catch{toast('No valid save found')}};

function cast(){if(!started||mp<8)return;mp-=8;const dir=new THREE.Vector3();camera.getWorldDirection(dir);dir.y=0;dir.normalize();const colors={Fire:0xff7038,Frost:0x82d8ff,Wind:0xbaffbd,STONEFLOAT:0xf0b76b};const spell=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),new THREE.MeshBasicMaterial({color:colors[selected]||0xffaa55}));spell.position.copy(player.position).add(new THREE.Vector3(0,1.2,0)).add(dir);scene.add(spell);spell.userData.vel=dir.multiplyScalar(20);spell.userData.life=1.2;activeShots.push(spell)}
const activeShots=[];
function attack(){cast()}

function animate(t){requestAnimationFrame(animate);const dt=Math.min((t-last)/1000,.04);last=t;if(started){let dx=(keys.KeyD?1:0)-(keys.KeyA?1:0),dz=(keys.KeyS?1:0)-(keys.KeyW?1:0);if(dx||dz){const v=new THREE.Vector3(dx,0,dz).normalize();player.position.addScaledVector(v,dt*5);player.rotation.y=Math.atan2(v.x,v.z)}player.position.x=THREE.MathUtils.clamp(player.position.x,-38,38);player.position.z=THREE.MathUtils.clamp(player.position.z,-38,38);if(keys.Space&&!animate.cool){animate.cool=true;cast();setTimeout(()=>animate.cool=false,350)}mp=Math.min(100,mp+dt*3);hp=Math.min(100,hp+dt*.2)}
for(const e of enemies){if(!e.alive)continue;const d=e.group.position.distanceTo(player.position);if(d<12){const dir=player.position.clone().sub(e.group.position).setY(0).normalize();e.group.position.addScaledVector(dir,dt*1.1);e.group.lookAt(player.position)}if(d<1.1&&started){hp=Math.max(0,hp-dt*8);updateHUD();if(hp===0){toast('The Hollow overcame you');player.position.set(0,0,4);hp=100}}}
for(let i=activeShots.length-1;i>=0;i--){const s=activeShots[i];s.position.addScaledVector(s.userData.vel,dt);s.userData.life-=dt;for(const e of enemies){if(e.alive&&e.group.position.distanceTo(s.position)<1.1){e.hp-=selected==='Fire'?18:12;s.userData.life=0;if(e.hp<=0){e.alive=false;e.group.visible=false;score++;updateHUD();toast('Gloom spirit dispersed')}}}if(s.userData.life<=0){scene.remove(s);activeShots.splice(i,1)}}
const target=player.position.clone().add(new THREE.Vector3(0,3.4,8));camera.position.lerp(target,1-Math.pow(.001,dt));camera.lookAt(player.position.x,1,player.position.z);renderer.render(scene,camera)}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
