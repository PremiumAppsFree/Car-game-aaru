# fields with crops in the village, rough grass on open ground, street fronts and set-back storeys in the city
r("BUILD.mumbai=i=>E1.street",open('fields.js').read()+"""let FN=0;
{const v=BUILD.village,c=BUILD.coast,ct=BUILD.city;
 BUILD.village=i=>{const g=v(i);g.add(FARM.wild(190,11,60,-.2,++FN,CH));return g};
 BUILD.coast=i=>{const g=c(i);const land=FARM.wild(230,12,40,-.12,++FN,CH);g.add(land);const plots=[];for(let z=0;z<CH;z+=30)for(let k=0;k<3;k++)plots.push({x:104+k*27,z:z+15,y:-.3,sx:24,sz:27});g.add(FARM.farm(plots,FN));return g};
 BUILD.city=i=>{const g=ct(i),L=g.userData.towers;if(L){const n=++FN,[up,masts]=FARM.tiers(L,n),bg=box(1,1,1);bg.translate(0,.5,0);{const u=bg.attributes.uv;for(let j=8;j<12;j++)u.setXY(j,0,0)}g.add(inst(bg,CITYA.m,up),inst(bg,mat({color:0x3a4046,roughness:.5,metalness:.6}),masts,0),FARM.city(L,n))}return g}}
BUILD.mumbai=i=>E1.street""",1)
r("const pm2=mat({map:tGrass,roughness:1});g.add(inst(pd,pm2,f,0),","g.add(FARM.farm(f,i9++),",1)
r(" village(){const g=new T.Group(),pd=new T.PlaneGeometry(1,1);"," village(){const g=new T.Group(),pd=new T.PlaneGeometry(1,1);",1)
r("const BUILD={","let i9=1;const BUILD={",1)
r("g.add(inst(bg,bm,l),inst(bg,CITYA.roofM,CITYA.roof(l)));","g.add(inst(bg,bm,l),inst(bg,CITYA.roofM,CITYA.roof(l)));g.userData.towers=l;",1)
