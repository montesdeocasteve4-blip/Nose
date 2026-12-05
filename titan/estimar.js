// Estimación aproximada de la duración de la primera partida (segundos). Uso: node titan/estimar.js
const sp={pradera:4,selva:4,desierto:4,oceano:4,nieve:3,volcan:3},need={pradera:3,selva:3,desierto:4,oceano:4,nieve:5,volcan:5};
const CICLO=3.6,V=58,BUSCAR=22,LAZO=6,FALLOS=1.3;        // s por ataque, px/s, buscar bestia, círculo, factor de errores
const tit={selva:{n:3,miss:2},desierto:{n:3,miss:2},oceano:{n:3,miss:2},volcan:{n:3,miss:2}};
const trayecto={pradera:900,selva:1500,desierto:1500,oceano:1700,nieve:1500,volcan:1700};   // px recorridos por bioma
const speedMul={pradera:1,selva:1.55,desierto:1.55,oceano:1.35,nieve:1.35,volcan:1.35};
const reliq=4*55,cofre={pradera:0,selva:70,desierto:70,oceano:80,nieve:80,volcan:90},rompe={selva:45},ruinas={desierto:120},menu={pradera:30,selva:40,desierto:40,oceano:40,nieve:40,volcan:40};
let tot=0;const out=[];
for(const z of Object.keys(sp)){
  const cap=sp[z]*(BUSCAR+need[z]*CICLO*FALLOS+LAZO+4);
  const ti=tit[z]?tit[z].n*(tit[z].miss*CICLO*1.6+LAZO+6)+40:0;
  const tr=trayecto[z]/(V*speedMul[z]);
  const s=cap+ti+tr+reliq+(cofre[z]||0)+(rompe[z]||0)+(ruinas[z]||0)+menu[z];
  tot+=s;out.push([z,Math.round(s/60*10)/10]);
}
console.log(out.map(([z,m])=>z+': '+m+' min').join('\n'));console.log('TOTAL aprox: '+Math.round(tot/60)+' min (muy aproximado)');
