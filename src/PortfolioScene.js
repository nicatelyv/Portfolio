import { Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, CylinderGeometry,
  PlaneGeometry, CanvasTexture, SRGBColorSpace, Scene, PerspectiveCamera, WebGLRenderer,
  HemisphereLight, DirectionalLight, TextureLoader } from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

function mesh(parent, geometry, material, x, y, z) {
  const item = new Mesh(geometry,material);
  item.position.set(x,y,z);
  parent.add(item);
  return item;
}

function box(parent, size, position, color, bevel=.05) {
  return mesh(parent,new RoundedBoxGeometry(...size,3,bevel),
    new MeshStandardMaterial({color,roughness:.38,metalness:.18}),...position);
}

function print(width,height,paint) {
  const paper = document.createElement('canvas');
  paper.width=width;
  paper.height=height;
  paint(paper.getContext('2d'));
  const texture=new CanvasTexture(paper);
  texture.colorSpace=SRGBColorSpace;
  return texture;
}

function face(parent,width,height,map,x,y,z) {
  map.colorSpace=SRGBColorSpace;
  mesh(parent,new PlaneGeometry(width,height),new MeshBasicMaterial({map}),x,y,z);
}

function dashboard() {
  return print(1280,720,ctx=>{
    ctx.fillStyle='#f6f2e8';
    ctx.fillRect(0,0,1280,720);
    ctx.fillStyle='#163e34';
    ctx.fillRect(0,0,315,720);
    ctx.fillStyle='white';
    ctx.font='bold 46px Arial';
    ctx.fillText('Menu Desk',40,87);
    ctx.font='30px Arial';
    ['Menyu','Qaimələr','Serverlər'].forEach((label,i)=>ctx.fillText(label,40,210+i*84));
    ctx.fillStyle='#172c25';
    ctx.font='bold 50px Arial';
    ctx.fillText('Menyu kataloqu',380,110);
    ctx.font='32px Arial';
    ['Məhsul','Kateqoriya','Qiymət'].forEach((label,i)=>ctx.fillText(label,380+i*300,225));
    for(let i=0;i<5;i++){
      ctx.fillStyle=i%2?'#e1e0d7':'#d2d9d2';
      for(let j=0;j<3;j++)ctx.fillRect(380+300*j,290+78*i,210-j*40,17);
    }
  });
}

function computer(parent,texture,desktop) {
  box(parent,[4.85,2.85,.18],[0,.26,0],0x969998,.09);
  box(parent,[4.81,2.81,.09],[0,.26,.075],0x161719,.045);
  face(parent,4.57,2.57,texture,0,.26,.124);
  if(desktop){
    box(parent,[.74,.96,.14],[0,-1.22,-.15],0x989a99);
    box(parent,[2.15,.10,1.06],[0,-1.66,0],0xb7b9ba);
    return;
  }
  box(parent,[4.85,.14,2.55],[0,-1.22,1.15],0xafb3b9);
  box(parent,[4.36,.025,1.16],[0,-1.14,.78],0x242527);
  const keys=print(960,256,ctx=>{
    ctx.fillStyle='#171719';
    ctx.fillRect(0,0,960,256);
    ctx.strokeStyle='#767779';
    ctx.lineWidth=3;
    for(let row=0;row<5;row++){
      for(let col=0;col<15;col++)ctx.strokeRect(col*64+2,row*51+2,60,47);
    }
  });
  const keyboard=mesh(parent,new PlaneGeometry(4.33,1.15),new MeshBasicMaterial({map:keys}),0,-1.123,.78);
  keyboard.rotation.x=-Math.PI/2;
  box(parent,[1.56,.015,.78],[0,-1.144,1.88],0x969ba0);
}

function domino(parent,x,angle,values) {
  const tile=new Group();
  parent.add(tile);
  tile.position.set(x,0,x>0?.23:0);
  tile.rotation.z=angle;
  box(tile,[1.55,3.1,.48],[0,0,0],0xf5ebd7,.12);
  box(tile,[1.4,.025,.01],[0,0,.24],0x534b40);
  const dots={1:[[0,0]],4:[[-1,-1],[-1,1],[1,-1],[1,1]]};
  dots[5]=[...dots[4],[0,0]];
  dots[6]=[...dots[4],[-1,0],[1,0]];
  values.forEach((value,i)=>dots[value].forEach(([a,b])=>{
    const pip=mesh(tile,new CylinderGeometry(.113,.113,.014,32),new MeshStandardMaterial({color:0x191a19}),a*.38,(i?-.77:.77)+b*.4,.244);
    pip.rotation.x=Math.PI/2;
  }));
}

function cards(parent) {
  ['Q♣','A♦','K♠'].forEach((label,i)=>{
    const card=new Group();
    parent.add(card);
    card.position.set((i-1)*1.14,i===1?.17:-.16,i*.15);
    card.rotation.z=(1-i)*.34;
    box(card,[1.95,2.82,.06],[0,0,0],0xfff4df,.03);
    const ink=print(480,700,ctx=>{
      ctx.fillStyle='#fff4df';
      ctx.fillRect(0,0,480,700);
      ctx.fillStyle=i===1?'#ae3326':'#1e2323';
      ctx.font='bold 78px Georgia';
      ctx.fillText(label[0],22,85);
      ctx.font='68px Georgia';
      ctx.fillText(label[1],24,155);
      ctx.font='260px Georgia';
      ctx.textAlign='center';
      ctx.fillText(label[1],240,427);
    });
    face(card,1.92,2.79,ink,0,0,.032);
  });
}

export function mountScene(canvas,project,ready,fail) {
  const renderer=new WebGLRenderer({canvas,alpha:true,antialias:true});
  const scene=new Scene();
  const camera=new PerspectiveCamera(29,16/9,.1,50);
  camera.position.z=9.6;
  const model=new Group();
  scene.add(model,new HemisphereLight(0xffffff,0x8c8682,1.65));
  const key=new DirectionalLight(0xfff6e6,2.1);
  key.position.set(-4,6,5);
  scene.add(key);
  const rim=new DirectionalLight(0xd7eaff,2);
  rim.position.set(4,3,-3);
  scene.add(rim);
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible=true, disposed=false, loaded=false, frame=0, x=0, y=0;
  const laptop=['electronics-store','nerd'].includes(project.slug);
  function render(time) {
    frame=0;
    if(disposed || !visible || !loaded || document.hidden)return;
    const phase=motion.matches?0:time*.00065;
    const yaw=-.26+Math.sin(phase)*.19+(motion.matches?0:x);
    const pitch=(laptop ? .26 : .1)+Math.cos(phase)*.04+(motion.matches?0:y);
    model.rotation.y+=(yaw-model.rotation.y)*.1;
    model.rotation.x+=(pitch-model.rotation.x)*.1;
    model.position.y=Math.sin(phase*1.6)*.07;
    renderer.render(scene,camera);
    if(!motion.matches)schedule();
  }
  function schedule(){
    if(!frame&&!disposed)frame=requestAnimationFrame(render);
  }
  function resize(){
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75));
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
    schedule();
  }
  function move(event){
    const rect=canvas.getBoundingClientRect();
    x=(event.clientX-rect.left)/rect.width-.5;
    y=((event.clientY-rect.top)/rect.height-.5)*.42;
  }
  function reset(){x=0;y=0;}
  function show(texture){
    if(disposed){texture?.dispose();return;}
    if(laptop)model.scale.setScalar(.84);
    if(texture)computer(model,texture,!laptop);
    model.rotation.set(laptop ? .26 : .1,-.26,0);
    loaded=true;
    resize();
    ready();
  }
  if(project.slug==='dominobaku'){
    domino(model,-1.07,.24,[6,4]);
    domino(model,1.03,-.22,[5,1]);
    show();
  }else if(project.slug==='durak'){
    cards(model);
    show();
  }else if(project.slug==='menu-desk')show(dashboard());
  else new TextureLoader().load(project.image,show,undefined,fail);
  const size=new ResizeObserver(resize);
  size.observe(canvas);
  const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});
  view.observe(canvas);
  canvas.addEventListener('pointermove',move);
  canvas.addEventListener('pointerleave',reset);
  canvas.addEventListener('pointerup',reset);
  canvas.addEventListener('webglcontextlost',fail);
  motion.addEventListener('change',schedule);
  document.addEventListener('visibilitychange',schedule);
  return ()=>{
    disposed=true;
    cancelAnimationFrame(frame);
    size.disconnect();
    view.disconnect();
    canvas.removeEventListener('pointermove',move);
    canvas.removeEventListener('pointerleave',reset);
    canvas.removeEventListener('pointerup',reset);
    canvas.removeEventListener('webglcontextlost',fail);
    motion.removeEventListener('change',schedule);
    document.removeEventListener('visibilitychange',schedule);
    scene.traverse(item=>{
      if(!item.isMesh)return;
      item.geometry.dispose();
      item.material.map?.dispose();
      item.material.dispose();
    });
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
