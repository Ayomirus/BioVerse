// BioVerse 2.3 — detailed mitochondrion teaching model
// Procedural Three.js geometry. All dimensions are illustrative, not molecular scale.
export function createDetailedMitochondrion(THREE){
  const group=new THREE.Group();
  group.name="detailed-mitochondrion";
  const outerMat=new THREE.MeshPhysicalMaterial({color:0x2d9e9b,roughness:.28,metalness:.04,transparent:true,opacity:.2,side:THREE.DoubleSide,clearcoat:.8,emissive:0x063c3b,emissiveIntensity:.28});
  const outerInnerMat=new THREE.MeshPhysicalMaterial({color:0x55d9c8,roughness:.35,transparent:true,opacity:.13,side:THREE.BackSide});
  const interspaceMat=new THREE.MeshPhysicalMaterial({color:0x64b8a8,roughness:.42,transparent:true,opacity:.09,side:THREE.DoubleSide});
  const innerMat=new THREE.MeshPhysicalMaterial({color:0x46c9a9,roughness:.3,metalness:.06,transparent:true,opacity:.3,side:THREE.DoubleSide,clearcoat:1,emissive:0x075b4c,emissiveIntensity:.42});
  const cristaMat=new THREE.MeshPhysicalMaterial({color:0x9af5d2,roughness:.25,metalness:.08,clearcoat:1,emissive:0x147e65,emissiveIntensity:.7});
  const matrixMat=new THREE.MeshPhysicalMaterial({color:0x246d62,roughness:.5,transparent:true,opacity:.12,side:THREE.DoubleSide});
  const outer=new THREE.Mesh(new THREE.SphereGeometry(1,64,48),outerMat);
  outer.scale.set(1.22,.59,.53);group.add(outer);
  const outerInner=new THREE.Mesh(new THREE.SphereGeometry(1,56,40),outerInnerMat);
  outerInner.scale.set(1.18,.555,.495);group.add(outerInner);
  const interspace=new THREE.Mesh(new THREE.SphereGeometry(1,56,40),interspaceMat);
  interspace.scale.set(1.09,.49,.43);group.add(interspace);
  const matrix=new THREE.Mesh(new THREE.SphereGeometry(1,56,40),matrixMat);
  matrix.scale.set(.99,.405,.35);group.add(matrix);
  const inner=new THREE.Mesh(new THREE.SphereGeometry(1,56,40),innerMat);
  inner.scale.set(1.01,.425,.37);group.add(inner);
  // Cristae: repeated folded inner-membrane ridges spanning the matrix.
  const folds=[];
  for(let i=0;i<9;i++){
    const x=-.72+i*.18,points=[];
    for(let j=0;j<=24;j++){
      const u=j/24,angle=u*Math.PI*2;
      points.push(new THREE.Vector3(x+Math.sin(angle)*.045,Math.cos(angle)*(.23+(i%2)*.018),Math.sin(angle*.5)*.19));
    }
    const fold=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),48,.035,8,false),cristaMat);
    fold.rotation.y=(i-4)*.035;group.add(fold);folds.push(fold);
  }
  // ATP synthase F0F1-like teaching representations seated along crista membranes.
  const rotorMat=new THREE.MeshStandardMaterial({color:0xf3d68c,roughness:.28,metalness:.18,emissive:0x60431a,emissiveIntensity:.32});
  const stalkMat=new THREE.MeshStandardMaterial({color:0xd8f0d7,roughness:.32,metalness:.12});
  const rotors=[];
  for(let i=0;i<14;i++){
    const x=-.69+(i%7)*.205,y=(i%2?1:-1)*(.22+(i%3)*.018),z=(Math.floor(i/7)-.5)*.28;
    const complex=new THREE.Group();complex.position.set(x,y,z);
    const stalk=new THREE.Mesh(new THREE.CylinderGeometry(.018,.025,.095,10),stalkMat);stalk.rotation.x=Math.PI/2;complex.add(stalk);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.052,16,12),rotorMat);head.scale.set(1,.72,1.15);head.position.z=.055;complex.add(head);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.052,.009,6,16),stalkMat);ring.position.z=.055;complex.add(ring);
    group.add(complex);rotors.push(complex);
  }
  // Outer-membrane channel proteins, deliberately sparse so the membrane remains readable.
  const poreMat=new THREE.MeshStandardMaterial({color:0x8bd9c5,roughness:.35,metalness:.12});
  for(let i=0;i<10;i++){
    const a=i/10*Math.PI*2;
    const pore=new THREE.Mesh(new THREE.TorusGeometry(.045,.012,7,16),poreMat);
    pore.position.set(Math.cos(a)*1.02,Math.sin(a)*.42,Math.sin(a*2)*.22);
    pore.rotation.y=a;group.add(pore);
  }
  // A restrained matrix granule / mtDNA nucleoid feature for spatial context.
  const dnaMat=new THREE.MeshStandardMaterial({color:0xe6c47b,roughness:.42,emissive:0x57401c,emissiveIntensity:.22});
  const dnaCurve=new THREE.CatmullRomCurve3(Array.from({length:32},(_,i)=>{const a=i/31*Math.PI*4;return new THREE.Vector3(Math.cos(a)*.15,Math.sin(a)*.09,Math.sin(a*.5)*.12-.04);}));
  const nucleoid=new THREE.Mesh(new THREE.TubeGeometry(dnaCurve,80,.012,6,false),dnaMat);nucleoid.position.set(-.12,.04,.05);group.add(nucleoid);
  group.scale.setScalar(1.05);
  return {group,update(time,active){
    const pulse=active?(1+Math.sin(time*.004)*.32):1;
    cristaMat.emissiveIntensity=.55*pulse;
    rotors.forEach((rotor,i)=>{if(active)rotor.rotation.z+=.018+(i%3)*.004;});
  }};
}
