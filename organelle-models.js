// BioVerse 2.4 — detailed organelle teaching models
// Procedural Three.js geometry; illustrative scale, not molecular reconstruction.
export function createDetailedOrganelleModels(THREE) {
  const models = {};
  const material = (color, extra={}) => new THREE.MeshPhysicalMaterial({
    color, roughness:.38, metalness:.04, clearcoat:.65, ...extra
  });
  const sphere = (r, mat, w=40, h=28) => new THREE.Mesh(new THREE.SphereGeometry(r,w,h),mat);
  const tube = (points, radius, mat, segments=48) =>
    new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),segments,radius,7,false),mat);
  const make = (name, position, scale=1) => {
    const group=new THREE.Group(); group.name="detailed-"+name;
    group.position.copy(position); group.scale.setScalar(scale); group.visible=false;
    models[name]={group,update:()=>{}}; return group;
  };

  // Nucleus: double envelope, pores, chromatin and nucleolus.
  {
    const g=make("nucleus",new THREE.Vector3(-.05,.05,.12),1.12);
    const envelope=material(0x9277d5,{transparent:true,opacity:.22,side:THREE.DoubleSide});
    const inner=material(0x594b9d,{transparent:true,opacity:.18,side:THREE.BackSide});
    const shell=sphere(.72,envelope); shell.scale.set(1, .88, .82); g.add(shell);
    const innerShell=sphere(.65,inner); innerShell.scale.set(1,.88,.82); g.add(innerShell);
    const poreMat=material(0xe0c5ff,{roughness:.25,emissive:0x5a3b91,emissiveIntensity:.4});
    for(let i=0;i<18;i++){const a=i/18*Math.PI*2,z=Math.sin(i*2.4)*.48;
      const p=new THREE.Mesh(new THREE.TorusGeometry(.045,.012,7,14),poreMat);
      p.position.set(Math.cos(a)*.68,Math.sin(a)*.58,z);p.rotation.y=a;g.add(p);}
    const chrom=material(0xcbb8ff,{roughness:.48,emissive:0x39266f,emissiveIntensity:.35});
    for(let i=0;i<10;i++){const pts=[];for(let j=0;j<22;j++){const t=j/21*Math.PI*4;
      pts.push(new THREE.Vector3(Math.cos(t+i)*(.12+(i%3)*.045),Math.sin(t*1.2+i)*(.13+(i%2)*.04),Math.sin(t*.7+i*2)*.22));}
      g.add(tube(pts,.012,chrom,40));}
    const nucleolus=sphere(.19,material(0xf0b7ed,{emissive:0x713b78,emissiveIntensity:.5}));
    nucleolus.position.set(.2,-.12,.28);g.add(nucleolus);
  }

  // Golgi: curved cisternae with distinct budding and incoming/outgoing vesicles.
  {
    const g=make("golgi",new THREE.Vector3(-1.05,-.95,.45),1.35);
    const stackMat=material(0xb58bff,{roughness:.3,emissive:0x43206e,emissiveIntensity:.35});
    for(let i=0;i<7;i++){const pts=[];for(let j=0;j<=28;j++){const x=-.62+j/28*1.24;
      const y=Math.sin(j/28*Math.PI)*(.12+i*.012)+(i-3)*.105;
      pts.push(new THREE.Vector3(x,y,Math.sin(j/28*Math.PI)*.12));}
      g.add(tube(pts,.035,stackMat,48));}
    const ves=material(0xf0c5ff,{roughness:.25,emissive:0x653a83,emissiveIntensity:.3});
    [[-.78,.28,.08],[-.62,-.3,.18],[.72,.32,.1],[.88,-.2,.22],[.55,-.42,-.12]].forEach(p=>{
      const v=sphere(.085,ves,18,12);v.position.set(...p);g.add(v);});
  }

  // ER: connected rough sheets and smooth tubules; ribosomes are attached to rough regions.
  {
    const g=make("er",new THREE.Vector3(.7,.25,-.12),1.2);
    const erMat=material(0x4b9de5,{transparent:true,opacity:.72,side:THREE.DoubleSide});
    const ribo=material(0x9beaf2,{roughness:.3,emissive:0x175b70,emissiveIntensity:.35});
    for(let k=0;k<5;k++){const pts=[];for(let j=0;j<=32;j++){const t=j/32*Math.PI*1.65;
      pts.push(new THREE.Vector3(Math.cos(t)*(.36+k*.09),Math.sin(t)*(.28+k*.055)+(k-2)*.08,Math.sin(t*1.7)*.08));}
      g.add(tube(pts,.045,erMat,52));
      for(let j=2;j<30;j+=4){const t=j/32*Math.PI*1.65;
        const dot=sphere(.026,ribo,10,8);dot.position.set(Math.cos(t)*(.39+k*.09),Math.sin(t)*(.31+k*.055)+(k-2)*.08,Math.sin(t*1.7)*.08+.035);g.add(dot);}}
    const smooth=material(0x72c6e8,{roughness:.32});
    for(let k=0;k<3;k++){const pts=[];for(let j=0;j<=30;j++){const t=j/30*Math.PI*1.8;
      pts.push(new THREE.Vector3(.42+Math.cos(t)*(.25+k*.08),-.35+Math.sin(t)*(.18+k*.05),-.15+Math.sin(t*2)*.06));}
      g.add(tube(pts,.032,smooth,48));}
  }

  // Ribosome: two unequal subunits and a short mRNA teaching strand.
  {
    const g=make("ribosome",new THREE.Vector3(.9,.45,.85),1.7);
    const large=material(0x45c7d4,{roughness:.34,emissive:0x0d5965,emissiveIntensity:.4});
    const small=material(0x8be4dc,{roughness:.38,emissive:0x165e59,emissiveIntensity:.3});
    const a=sphere(.34,large);a.scale.set(1.25,.78,.82);a.position.y=.16;g.add(a);
    const b=sphere(.25,small);b.scale.set(1.2,.72,.85);b.position.set(.02,-.2,.02);g.add(b);
    const mrna=material(0xf1d18b,{roughness:.3});
    g.add(tube([new THREE.Vector3(-.55,-.37,-.1),new THREE.Vector3(-.25,-.4,-.1),new THREE.Vector3(.1,-.38,-.1),new THREE.Vector3(.48,-.35,-.1)],.018,mrna,36));
    for(let i=0;i<5;i++){const bead=sphere(.045,material(0xf2b9a4),12,8);bead.position.set(.2+i*.1,.42+i*.06,.05);g.add(bead);}
  }

  // Lysosome: membrane boundary and enzyme-rich interior granules.
  {
    const g=make("lysosome",new THREE.Vector3(.85,.95,.7),1.75);
    const shell=material(0xe8a65c,{transparent:true,opacity:.28,side:THREE.DoubleSide,emissive:0x6b3510,emissiveIntensity:.22});
    const inner=material(0x9b572d,{transparent:true,opacity:.16,side:THREE.BackSide});
    g.add(sphere(.48,shell));g.add(sphere(.42,inner));
    const enzyme=material(0xf4d38b,{roughness:.5,emissive:0x67421c,emissiveIntensity:.28});
    for(let i=0;i<22;i++){const phi=Math.acos(1-2*(i+.5)/22),theta=Math.PI*(1+Math.sqrt(5))*i;
      const bead=sphere(.035+(i%3)*.008,enzyme,10,8);
      bead.position.set(Math.cos(theta)*Math.sin(phi)*.31,Math.sin(theta)*Math.sin(phi)*.31,Math.cos(phi)*.31);g.add(bead);}
  }

  // Plasma membrane: curved bilayer patch, hydrophilic heads, tails and integral proteins.
  {
    const g=make("membrane",new THREE.Vector3(1.65,.25,.1),1.3);
    const head=material(0x62d8d2,{roughness:.25,emissive:0x155b58,emissiveIntensity:.3});
    const tail=material(0xd4e9a1,{roughness:.45});
    const protein=material(0xb18af0,{roughness:.3,emissive:0x493174,emissiveIntensity:.3});
    for(let i=0;i<15;i++){const x=-.72+i*.103,y=Math.sin(i/14*Math.PI)*.2;
      for(const side of [-1,1]){const h=sphere(.045,head,12,8);h.position.set(x,y+side*.13,0);g.add(h);
        const t=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.14,7),tail);t.position.set(x,y+side*.035,0);g.add(t);}}
    for(const x of [-.42,.08,.48]){const p=sphere(.09,protein,18,12);p.scale.set(.7,2.6,.9);p.position.set(x,.02,.01);g.add(p);}
    const curve=[];for(let i=0;i<=40;i++){const x=-.82+i/40*1.64;curve.push(new THREE.Vector3(x,Math.sin(i/40*Math.PI)*.2,0));}
    g.add(tube(curve,.012,head,60));
  }
  return models;
}
