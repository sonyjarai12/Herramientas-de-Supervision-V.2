const CAT0=[
// ---- MT: Tabla 3.1 Estructuras MT
{cod:'1002',tipo:'MT',comp:'EMT · Poste',desc:'Poste en mal estado de conservación o inapropiado para la función de apoyo',crit:'Poste que ha reducido su resistencia mecánica por deterioro en su estructura, exposición a la inclinación o colapso.',norma:'Art. 31º inc. b) LCE'},
{cod:'1008',tipo:'MT',comp:'EMT · Poste',desc:'Poste inclinado más de 5º',crit:'Estructura inclinada expuesta a la rotura o caída.',norma:'Art. 31º inc. b) LCE'},
{cod:'1012',tipo:'MT',comp:'EMT · Poste',desc:'Estructura expuesta al impacto vehicular',crit:'Estructura ubicada en la calzada, esquinas, curvas y/o bermas no definidas, medio o alto tránsito vehicular.',norma:'Regla 217.A.1.a CNE-S'},
{cod:'1034',tipo:'MT',comp:'EMT · Equipos',desc:'Partes rígidas bajo tensión no protegidas, incumplen DS respecto a edificación',crit:'DH: 2,5 m, DV: 4,0 m accesible y no accesible.',norma:'Regla 234.C.1 CNE-S (Tabla 234-1)',ds:true},
{cod:'1036',tipo:'MT',comp:'EMT · Equipos',desc:'Partes rígidas bajo tensión no protegidas, incumplen DS respecto a líneas de comunicaciones',crit:'DV: 1,8 m, DH: 1,5 m con cable de comunicación.',norma:'Reglas 233.C.1 y 233.B.1 CNE-S',ds:true},
{cod:'1042',tipo:'MT',comp:'EMT · Terminal de cable',desc:'Protección mecánica de cable de MT rota, inexistente, insuficiente o de material inadecuado',crit:'Altura de protección mínima requerida = 2,4 m.',norma:'Regla 360.A CNE-S'},
{cod:'1072',tipo:'MT',comp:'EMT · Retenida',desc:'Retenida en mal estado',crit:'Cable de retenida roto, con hilos rotos o destensada, que exponga la inclinación, caída del poste o contacto con puntos energizados.',norma:'Art. 31º inc. b) LCE'},
{cod:'1074',tipo:'MT',comp:'EMT · Retenida',desc:'Retenida sin conexión efectiva de puesta a tierra o sin aislador de retenida',crit:'Cuando no existe el aislador de retenida o la conexión a una puesta a tierra efectiva.',norma:'Reglas 279.A.2 y 215.C.2 CNE-S'},
{cod:'1082',tipo:'MT',comp:'EMT · Puesta a tierra',desc:'Sistema de puesta a tierra inexistente, incompleto o en mal estado en estructura con terminal de cable y/o equipos',crit:'No existe puesta a tierra efectiva o con elemento deteriorado en EMT con terminal y/o equipos con elementos metálicos a menos de 2,5 m.',norma:'Reglas 033.A y 215.C.1 CNE-S; Art. 31º inc. b) LCE'},
{cod:'1086',tipo:'MT',comp:'EMT · Puesta a tierra',desc:'Resistencia de puesta a tierra mayor a la máxima normada',crit:'Resistencia > 25 Ω para un punto (estructuras de la tipificación 1082).',norma:'Regla 036.B CNE-S'},
// Tabla 3.2 SED SAM/SAB
{cod:'2002',tipo:'MT',comp:'SED aérea · Poste',desc:'Poste de SED en mal estado de conservación o inapropiado para la función de apoyo',crit:'Poste que ha reducido su resistencia mecánica por deterioro en su estructura, exposición al colapso.',norma:'Art. 31º inc. b) LCE'},
{cod:'2004',tipo:'MT',comp:'SED aérea · Poste',desc:'Poste de SED inclinado más de 5º',crit:'Estructura inclinada expuesta a la rotura o caída.',norma:'Art. 31º inc. b) LCE'},
{cod:'2008',tipo:'MT',comp:'SED aérea · Poste',desc:'Estructura de SED expuesta al impacto vehicular',crit:'Estructura ubicada en la calzada, esquinas, curvas y/o bermas no definidas, medio o alto tránsito vehicular.',norma:'Regla 217.A.1.a CNE-S'},
{cod:'2024',tipo:'MT',comp:'SED aérea · Equipos',desc:'Partes rígidas bajo tensión no protegidas incumplen DS respecto a edificación',crit:'DH: 2,5 m, DV: 4,0 m accesible y no accesible.',norma:'Regla 234.C.1 CNE-S (Tabla 234-1)',ds:true},
{cod:'2026',tipo:'MT',comp:'SED aérea · Equipos',desc:'Partes rígidas bajo tensión no protegidas incumplen DS respecto a líneas de comunicaciones',crit:'DV: 1,8 m, DH: 1,50 m con cable de comunicación.',norma:'Reglas 233.B.1 y 233.C.1 CNE-S',ds:true},
{cod:'2034',tipo:'MT',comp:'SED aérea · Cables',desc:'Protección mecánica de cable de MT rota, inexistente o insuficiente',crit:'Altura de protección mínima requerida = 2,4 m.',norma:'Regla 360.A CNE-S'},
{cod:'2040',tipo:'MT',comp:'SED aérea · Cruceta/soporte',desc:'Mal estado de conservación de cruceta, ménsula, soporte de transformador o de otros equipos',crit:'Cruceta, ménsula y/o soporte por desprenderse o romperse, por mal estado de su estructura o elementos de fijación.',norma:'Art. 31º inc. b) LCE'},
{cod:'2072',tipo:'MT',comp:'SED aérea · Retenida',desc:'Retenida de SED en mal estado',crit:'Cable de retenida roto, con hilos rotos o destensado, que exponga la inclinación, caída del poste o contacto con puntos energizados.',norma:'Art. 31º inc. b) LCE'},
{cod:'2074',tipo:'MT',comp:'SED aérea · Retenida',desc:'Retenida de SED sin conexión a puesta a tierra o sin aislador de retenida',crit:'No existe el aislador de retenida adecuado o la conexión a una puesta a tierra efectiva.',norma:'Reglas 279.A.2 y 215.C.2 CNE-S'},
{cod:'2082',tipo:'MT',comp:'SED aérea · Puesta a tierra',desc:'Sistema de puesta a tierra de SED inexistente, incompleto o en mal estado',crit:'No existe puesta a tierra efectiva o con elemento deteriorado que no ofrece continuidad.',norma:'Reglas 033.A y 123.A CNE-S; Art. 31º inc. b) LCE'},
{cod:'2086',tipo:'MT',comp:'SED aérea · Puesta a tierra',desc:'Resistencia de puesta a tierra de SED mayor a la máxima normada',crit:'Resistencia de puesta a tierra: 25 Ω para un punto.',norma:'Regla 036.B CNE-S'},
{cod:'2104',tipo:'MT',comp:'SED aérea · Tablero BT',desc:'Tablero y/o caja portamedidor sin conexión a puesta a tierra',crit:'Parte metálica sin conexión a puesta a tierra.',norma:'Regla 180.A.9 CNE-S'},
{cod:'2106',tipo:'MT',comp:'SED aérea · Tablero BT',desc:'Tablero y/o caja portamedidor fácilmente accesible, en mal estado',crit:'Gabinete roto o con agujeros por corrosión, puerta abierta, sin seguro o en mal estado, bisagra deteriorada.',norma:'Art. 31º inc. b) LCE; Art. 19º c) RSSTAE'},
{cod:'2132',tipo:'MT',comp:'SED aérea · Ubicación',desc:'Distancia de SED a estación de combustible menor a la normada',crit:'Incumplimiento de la distancia establecida en la norma vigente.',norma:'Regla 127 CNE-S',ds:true},
// Tabla 3.3 casetas
{cod:'3052',tipo:'MT',comp:'SED caseta/bóveda',desc:'Sin rejillas o con rejillas de ventilación y de ingreso rotas, hundidas o sin cierre seguro',crit:'Rejillas a nivel del piso que por su mal estado pueden ocasionar accidentes o permitir el ingreso; ausencia de seguros.',norma:'Art. 31º inc. b) LCE'},
{cod:'3054',tipo:'MT',comp:'SED caseta/bóveda',desc:'Sin puerta o con puerta rota, arqueada o sin cierre seguro',crit:'Mal estado de la puerta, o ausencia de seguro que permita el acceso de personas extrañas a la SED.',norma:'Art. 31º inc. b) LCE'},
{cod:'3074',tipo:'MT',comp:'SED caseta · Gabinete',desc:'Gabinete y/o caja portamedidor en mal estado',crit:'Gabinete roto o con agujeros por corrosión, puerta abierta, sin seguro o en mal estado, bisagra deteriorada.',norma:'Art. 19º c) RSSTAE'},
// Tabla 3.4 compacta
{cod:'4026',tipo:'MT',comp:'SED compacta · Tablero',desc:'Tablero y/o caja portamedidor sin conexión a puesta a tierra',crit:'Parte metálica sin conexión a puesta a tierra.',norma:'Regla 180.A.9 CNE-S'},
{cod:'4028',tipo:'MT',comp:'SED compacta · Tablero',desc:'Tablero y/o caja portamedidor en mal estado',crit:'Gabinete roto o con agujeros por corrosión, puerta abierta, sin seguro o en mal estado, bisagra deteriorada.',norma:'Art. 31º inc. b) LCE; Art. 19º c) RSSTAE'},
{cod:'4042',tipo:'MT',comp:'SED compacta · Puesta a tierra',desc:'Resistencia de puesta a tierra mayor a la máxima permitida',crit:'Resistencia > 25 Ω.',norma:'Regla 036.B CNE-S'},
{cod:'4049',tipo:'MT',comp:'SED compacta · Puesta a tierra',desc:'Sistema de puesta a tierra inexistente, incompleto o en mal estado',crit:'No existe puesta a tierra efectiva o con elemento deteriorado que no ofrece continuidad.',norma:'Reglas 033.A y 123.A CNE-S; Art. 31º inc. b) LCE'},
{cod:'4072',tipo:'MT',comp:'SED compacta · Carcasa',desc:'Sin puerta o rejilla, o con puerta o rejilla rota, arqueada y sin cierre seguro',crit:'Mal estado de la puerta o rejilla, posible acceso de personas extrañas a partes con tensión.',norma:'Art. 31º inc. b) LCE'},
// Tabla 3.5 conductores MT
{cod:'5010',tipo:'MT',comp:'Tramo MT',desc:'Conductor de MT incumple DS respecto al nivel de terreno',crit:'DV: entre 5,0 m a 7,0 m según tipo de vía (Tabla 232-1 CNE-S).',norma:'Regla 232 CNE-S (Tabla 232-1)',ds:true},
{cod:'5016',tipo:'MT',comp:'Tramo MT',desc:'Conductor de MT incumple DS respecto a letrero, cartel, chimenea, antena, tanque u otras instalaciones similares',crit:'DH: 2,5 m, DV: 4,0 m accesible, DV: 3,5 m no accesible.',norma:'Regla 234.C.1 CNE-S (Tabla 234-1)',ds:true},
{cod:'5018',tipo:'MT',comp:'Tramo MT',desc:'Conductor de MT incumple DS respecto a estructura y/o cable de comunicación',crit:'DV: 1,8 m, DH: 1,50 m con cable de comunicación.',norma:'Reglas 233.B.1 y 233.C.1 CNE-S (Tabla 233-1)',ds:true},
{cod:'5026',tipo:'MT',comp:'Tramo MT',desc:'Conductor de MT incumple distancia de seguridad respecto a edificación',crit:'DH: 2,5 m, DV: 4,0 m accesible y no accesible.',norma:'Regla 234.C.1 CNE-S',ds:true},
{cod:'5030',tipo:'MT',comp:'Tramo MT',desc:'Conductor de MT incumple distancia de seguridad respecto a estación de combustible',crit:'Distancia horizontal de la línea al surtidor o tanque más cercano menor a la fijada en el CNE-S.',norma:'Regla 219.A.3 CNE-S',ds:true},
{cod:'5032',tipo:'MT',comp:'Tramo MT',desc:'Conductor de MT incumple distancia de seguridad respecto a una instalación de baja tensión',crit:'DH: 1,5 m, DV: 1,2 m.',norma:'Reglas 233.B.1 (Tabla 233-1) y 234.B.1 CNE-S',ds:true},
{cod:'5038',tipo:'MT',comp:'Tramo MT',desc:'Conductor de MT está sobre edificación',crit:'Línea de MT sobre una edificación con DV mayor a 4 m.',norma:'Regla 230.A.3 CNE-S'},
// ---- Anexo 4 · Tabla 4.1 Estructuras BT
{cod:'6002',tipo:'EBT',comp:'Poste',desc:'Poste en mal estado de conservación',crit:'Poste que ha reducido su resistencia mecánica por deterioro en su estructura, alta probabilidad de colapsar.',norma:'Art. 31º inc. b) LCE',vars:['Poste en mal estado de conservación','Poste inapropiado para la función de apoyo']},
{cod:'6004',tipo:'EBT',comp:'Poste',desc:'Estructura de BT con cimentación debilitada',crit:'Estructura con inclinación mayor a 5º o con notorias deficiencias en la cimentación, alta probabilidad de colapsar.',norma:'Art. 31º inc. b) LCE',vars:['Estructura de BT con cimentación debilitada','Poste inclinado más de 5º']},
{cod:'6006',tipo:'EBT',comp:'Poste',desc:'Caja portafusible de poste con partes energizadas expuestas y accesibles',crit:'Caja portafusible sin tapa con partes vivas expuestas o aisladas precariamente a una altura menor de 2,50 m.',norma:'Art. 31º inc. b) LCE'},
{cod:'6008',tipo:'EBT',comp:'Poste',desc:'Protección mecánica de cable rota, inexistente, insuficiente o de material inapropiado',crit:'Altura mínima de la protección = 2,40 m.',norma:'Art. 31º inc. b) LCE; Regla 360.A CNE-S'},
{cod:'6024',tipo:'EBT',comp:'Retenida',desc:'Retenida en mal estado',crit:'Cable de retenida roto, con hilos rotos o destensado, que exponga la inclinación, caída del poste o contacto con puntos energizados.',norma:'Art. 31º inc. b) LCE'},
{cod:'6026',tipo:'EBT',comp:'Alumbrado público',desc:'Pastoral de AP en mal estado o por desprenderse',crit:'Pastoral deteriorado, corroído, roto, por desprenderse o mal estado de elementos de fijación.',norma:'Art. 31º inc. b) LCE'},
{cod:'6028',tipo:'EBT',comp:'Alumbrado público',desc:'Artefacto de AP desprendido o por desprenderse',crit:'Mal estado o ausencia de los elementos de fijación del artefacto de AP.',norma:'Art. 31º inc. b) LCE'},
// Tabla 4.2 Conductores BT
{cod:'7002',tipo:'CBT',comp:'Vano de BT',desc:'Conductor con aislamiento deteriorado o inadecuado',crit:'Conductor desnudo, forrado (CPI) o aislado (autoportante) con el aislamiento deteriorado, o aislamiento inadecuado para la intemperie.',norma:'Reglas 278.A.1 y 230.A.4 CNE-S'},
{cod:'7004',tipo:'CBT',comp:'Vano de BT',desc:'Conductor de baja tensión sobre edificación o en contacto con techo o soporte metálico',crit:'Conductor sobre edificación o en contacto con techo o soporte metálico.',norma:'Art. 31º inc. b) LCE; Regla 230.A.3 CNE-S'},
{cod:'7006',tipo:'CBT',comp:'Vano de BT',desc:'Conductor de BT incumple DS respecto al nivel de terreno',crit:'Incumplimiento de la distancia vertical de la Tabla 232-1 del CNE-S.',norma:'Regla 232.B.1 CNE-S (Tabla 232-1)',ds:true},
{cod:'7008',tipo:'CBT',comp:'Vano de BT',desc:'Conductor de BT incumple DS respecto a grifo',crit:'Distancia horizontal de la línea al surtidor o tanque más cercano menor a la fijada en el CNE-S.',norma:'Regla 219.A.3 CNE-S',ds:true},
// Tabla 4.3 Conexiones eléctricas
{cod:'8002',tipo:'CE',comp:'Acometida aérea',desc:'Conductor de acometida con empalme',crit:'Conductor de acometida inapropiado, con aislamiento roto o picado, o con empalme(s) intermedio(s).',norma:'Art. 31º inc. b) LCE; Num. 5.14 y 6.2.1 DGE-11-CE-1',vars:['Conductor de acometida con empalme','Conductor de acometida con aislamiento deteriorado','Conductor de acometida inapropiado']},
{cod:'8004',tipo:'CE',comp:'Acometida aérea',desc:'Acometida sin protección mecánica',crit:'Conductor no empotrado o sin protección mecánica al ingreso de la caja portamedidor; posibilidad de electrizamiento de la caja.',norma:'Art. 31º inc. b) LCE; Num. 6.5 DGE-11-CE-1 (plano CE-3)',vars:['Acometida sin protección mecánica','Acometida no empotrada']},
{cod:'8006',tipo:'CE',comp:'Acometida aérea',desc:'Conductor de acometida no cumple distancia de seguridad respecto al nivel del terreno',crit:'3,00 m sobre suelo, veredas o vías no transitables; 5,50 m sobre vías públicas; 3,00 m sobre techos accesibles; 1,80 m sobre techos no accesibles.',norma:'Num. 6.3.1.1 y 6.3.1.3 DGE-11-CE-1',ds:true,vars:['Conductor de acometida no cumple distancia de seguridad respecto al nivel del terreno','Conductor de acometida no cumple distancia de seguridad respecto al techo']},
{cod:'8008',tipo:'CE',comp:'Acometida aérea',desc:'Conductor de acometida en contacto con parte metálica de la edificación',crit:'Contacto con partes metálicas de la edificación: techos, columnas, vigas o rejas.',norma:'Num. 6.3.1.4 DGE-11-CE-1'},
{cod:'8010',tipo:'CE',comp:'Acometida aérea',desc:'Acometida fijada precariamente',crit:'Elementos de fijación de la acometida inexistentes, inapropiados o en mal estado.',norma:'Num. 6.2.1 DGE-11-CE-1; Art. 31º inc. b) LCE'},
{cod:'8012',tipo:'CE',comp:'Caja de medición',desc:'Medidor expuesto sin caja de medición',crit:'Medidor instalado sin caja portamedidor, accesible a la manipulación.',norma:'Art. 31º inc. b) LCE; Num. 9.3 DGE-11-CE-1'},
{cod:'8016',tipo:'CE',comp:'Caja de medición',desc:'Caja portamedidor sin cerradura',crit:'Caja abierta, sin tapa o sin cerradura, con elementos energizados en el interior.',norma:'Art. 31º inc. b) LCE; Num. 9.3 DGE-11-CE-1',vars:['Caja portamedidor sin cerradura','Caja portamedidor abierta','Caja portamedidor sin tapa']},
{cod:'8026',tipo:'CE',comp:'Caja de medición',desc:'Caja portamedidor con fijación defectuosa',crit:'Caja no empotrada o mal fijada, expuesta a manipulación.',norma:'Art. 31º inc. b) LCE; Num. 9.1 y 9.3 DGE-11-CE-1',vars:['Caja portamedidor con fijación defectuosa','Caja portamedidor sin fijación']}
];

"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let tt;function toast(m,ms){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),ms||2800)}
const pad2=n=>String(n).padStart(2,'0'),pad3=n=>String(n).padStart(3,'0');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* ================= Almacenamiento ================= */
/* Fotos guardadas como bytes (ArrayBuffer) y no como Blob: en iPhone los Blob dentro de IndexedDB se pierden o fallan */
async function packRec(r){const c={...r};for(const k of ['foto','thumb']){const b=c[k];if(b&&typeof b==='object'&&typeof b.arrayBuffer==='function'){c[k+'Buf']=await b.arrayBuffer();c[k+'Type']=b.type||'image/jpeg';delete c[k]}}return c}
function unpackRec(r){for(const k of ['foto','thumb']){if(r[k+'Buf']){r[k]=new Blob([r[k+'Buf']],{type:r[k+'Type']||'image/jpeg'});delete r[k+'Buf'];delete r[k+'Type']}}return r}
const DB={db:null,ok:false,mem:{kv:{},recs:[]},
 open(){return new Promise(res=>{try{const r=indexedDB.open('p228app',2);
  r.onupgradeneeded=e=>{const d=r.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('recs'))d.createObjectStore('recs',{keyPath:'id',autoIncrement:true})};
  r.onsuccess=async()=>{this.db=r.result;try{await this.set('__t',1);this.ok=true}catch(e){}res()};r.onerror=()=>res();r.onblocked=()=>res()}catch(e){res()}})},
 tx(st,mode,fn){return new Promise((res,rej)=>{const t=this.db.transaction(st,mode),s=t.objectStore(st);let out;const q=fn(s);if(q)q.onsuccess=()=>out=q.result;t.oncomplete=()=>res(out);t.onerror=t.onabort=()=>rej(t.error||new Error('IndexedDB'))})},
 async get(k){return this.db?this.tx('kv','readonly',s=>s.get(k)):this.mem.kv[k]},
 async set(k,v){if(this.db)return this.tx('kv','readwrite',s=>s.put(v,k));this.mem.kv[k]=v},
 /* Lee los registros uno por uno: si alguno está dañado se salta y se anota, sin perder los demás */
 async all(){if(!this.db)return this.mem.recs;const keys=await this.tx('recs','readonly',s=>s.getAllKeys());const out=[];this.bad=[];
  await new Promise(res=>{const t=this.db.transaction('recs','readonly'),s=t.objectStore('recs');for(const k of keys){const q=s.get(k);q.onsuccess=()=>{if(q.result)out.push(q.result)};q.onerror=e=>{e.preventDefault();e.stopPropagation();this.bad.push(k)}}t.oncomplete=res;t.onerror=e=>{e.preventDefault();res()};t.onabort=()=>res()});
  for(const r of out)unpackRec(r);if(this.bad.length)try{logErr('leer registros',new Error(this.bad.length+' registro(s) dañado(s) no se pudieron leer'))}catch(e){}
  out.sort((a,b)=>a.id-b.id);return out},
 async put(r){if(this.db){const c=await packRec(r);if(c.id==null)delete c.id;const id=await this.tx('recs','readwrite',s=>s.put(c));return id}if(r.id==null){r.id=Date.now()+Math.random();this.mem.recs.push(r)}return r.id},
 async del(id){if(this.db)return this.tx('recs','readwrite',s=>s.delete(id));this.mem.recs=this.mem.recs.filter(x=>x.id!==id)}
};

/* ================= Estado ================= */
const S={cfg:{supId:null,stamp:true,copy:true,autoBk:true,bkN:10},sups:[],cat:[],all:[],a4:null,a4meta:null,editId:null,foto:null,view:'reg',gps:null,ext:[],ptManual:null};
const sup=()=>{let s=S.sups.find(x=>x.id===S.cfg.supId);if(s)return s;
 /* La supervisión activa desapareció de la lista pero sus registros siguen: se recrea con el mismo id */
 const mine=S.all.filter(r=>r.supId===S.cfg.supId);if(S.cfg.supId&&mine.length){const o=newSup('Recuperada ('+mine.length+' registros)');o.id=S.cfg.supId;const r0=mine.find(r=>r.mReg);if(r0){o.tipo='MT';o.mtProc='R';o.alim=r0.alim||r0.sed||''}try{saveSups()}catch(e){}return o}
 if(!S.sups.length)return s;
 /* La supervisión activa no existe: se elige la que tiene más registros (nunca se deja la pantalla sin supervisión) */
 const cnt=id=>S.all.filter(r=>r.supId===id).length;s=[...S.sups].sort((a,b)=>cnt(b.id)-cnt(a.id))[0];S.cfg.supId=s.id;try{saveCfg()}catch(e){}return s};
const recs=()=>S.all.filter(r=>r.supId===S.cfg.supId);
const saveCfg=()=>DB.set('cfg',S.cfg), saveSups=()=>{const v=JSON.parse(JSON.stringify(S.sups));return DB.set('sups',v).then(()=>DB.set('sups_bk',v)).catch(e=>{try{logErr('guardar supervisiones',e)}catch(_){}try{toast('⚠ No se pudo guardar la lista de supervisiones. Haga un respaldo ZIP.',6000)}catch(_){}})}, saveCat=()=>DB.set('cat',S.cat);
function newSup(nombre){const o={id:uid(),nombre:nombre||'Supervisión '+new Date().toLocaleDateString('es-PE'),creada:Date.now(),anexo:'ANEXO 2',titulo:'Panel Fotográfico de las Deficiencias',sed:'',tipo:'CE',seds:[],bkCount:0,bkAt:null,supervisor:S.cfg.supervisor||''};S.sups.push(o);return o}
const sedObj=c=>(sup()?.seds||[]).find(x=>x.cod===c);
function ensureSed(cod,dist){const sp=sup();cod=(cod||'').trim().toUpperCase();if(!cod||!sp)return;let o=sedObj(cod);if(!o){o={cod,distrito:dist||''};sp.seds.push(o)}else if(dist&&o.distrito!==dist)o.distrito=dist;saveSups()}

/* ================= Base de suministros ================= */
const UBI={'160101':'Iquitos','160103':'Fernando Lores','160104':'Indiana','160105':'Las Amazonas','160112':'Belén','160113':'San Juan Bautista','160201':'Yurimaguas','160205':'Jeberos','160206':'Lagunas','160301':'Nauta','160401':'Ramón Castilla','160403':'Yavarí','160501':'Requena','160510':'Jenaro Herrera','160601':'Contamana','160701':'Barranca'};
class SumDB{constructor(text){this.lines=text.split('\n').filter(Boolean);this.lines.sort((a,b)=>this.k(a)-this.k(b));this.keys=new Float64Array(this.lines.length);
  this.med=new Map();const rk=[],rs=[];this.sedSector=new Map();const sc={};
  this.lines.forEach((l,i)=>{this.keys[i]=this.k(l);const p=l.split('\t');if(p[3])this.med.set(p[3].replace(/^0+/,''),i);
   if(p[6]&&p[7]){rk.push([+p[6],p[7]])}
   if(p[7]&&p[8]){const o=sc[p[7]]=sc[p[7]]||{};o[p[8]]=(o[p[8]]||0)+1}});
  rk.sort((a,b)=>a[0]-b[0]);this.rkey=new Float64Array(rk.map(x=>x[0]));this.rsed=rk.map(x=>x[1]);
  for(const [sed,o] of Object.entries(sc))this.sedSector.set(sed,Object.entries(o).sort((a,b)=>b[1]-a[1])[0][0])}
 k(l){return +l.slice(0,l.indexOf('\t'))}
 get size(){return this.lines.length}
 parse(i){const p=this.lines[i].split('\t');return{sum:p[0],dir:p[1]||'',tit:p[2]||'',med:(p[3]||'').replace(/^0+/,''),ubi:p[4]||'',sis:p[5]||'',ruta:p[6]||'',sed:p[7]||'',sector:p[8]||''}}
 find(q){const d=String(q).replace(/\D/g,'');if(!d)return null;const k=+d;let lo=0,hi=this.keys.length-1;while(lo<=hi){const m=(lo+hi)>>1,v=this.keys[m];if(v===k)return this.parse(m);if(v<k)lo=m+1;else hi=m-1}return null}
 findMed(q){const d=String(q||'').trim().replace(/^0+/,'');if(!d)return null;let i=this.med.get(d);if(i==null&&/^\d+$/.test(d))i=this.med.get(String(+d));return i==null?null:this.parse(i)}
 /* SED aproximada por ruta de lectura: vecinos anterior/siguiente de la misma ruta (7 primeros dígitos) */
 sedRuta(ruta){if(!ruta||!this.rkey.length)return null;const k=+ruta,pre=String(ruta).slice(0,7);let lo=0,hi=this.rkey.length;while(lo<hi){const m=(lo+hi)>>1;if(this.rkey[m]<k)lo=m+1;else hi=m}
  const cand=[];for(const j of [lo-1,lo,lo+1]){if(j<0||j>=this.rkey.length)continue;const rk=String(this.rkey[j]);if(rk.slice(0,7)===pre&&this.rkey[j]!==k)cand.push({d:Math.abs(this.rkey[j]-k),sed:this.rsed[j]})}
  if(!cand.length)return null;cand.sort((a,b)=>a.d-b.d);const agree=cand.length>1&&cand[0].sed===cand[1].sed;return{sed:cand[0].sed,seguro:agree}}}
async function gunzipB64(b64){const bin=atob(b64);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));return await new Response(ds).text()}
async function loadSumDB(){try{const custom=await DB.get('sumdbText');S.a4meta=await DB.get('sumdbMeta');
 if(custom){S.a4=new SumDB(custom);return}
 const b64=window.SUMDB_B64||(document.getElementById('sumdb')||{}).textContent;if(b64){S.a4=new SumDB(await gunzipB64(b64.trim()));S.a4meta={nombre:'Base incluida ELOR 26/11/09 (Loreto)',count:S.a4.size,emb:true}}}catch(e){console.error(e);toast('No se pudo cargar la base de suministros')}}

/* ================= Navegación ================= */
function go(v){S.view=v;$$('.view').forEach(e=>e.hidden=e.id!=='v-'+v);$$('.nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
 if(v==='lista')renderList();if(v==='datos')renderDatos();if(v==='exp')renderExp();if(v==='sup')renderSup();if(v==='reg')renderBkBanner();if(v==='mapa')renderMap();window.scrollTo(0,0)}
$$('.nav button').forEach(b=>b.onclick=()=>go(b.dataset.v));
$('#supBtn').onclick=()=>go('sup');

/* ================= GPS ================= */
let gpsWatch=null;
function startGPS(){if(gpsWatch!=null||!navigator.geolocation)return renderGPS();try{gpsWatch=navigator.geolocation.watchPosition(p=>{S.gps={lat:p.coords.latitude,lon:p.coords.longitude,acc:p.coords.accuracy,t:Date.now()};renderGPS()},e=>{S.gpsErr=e.message||('código '+e.code);renderGPS()},{enableHighAccuracy:true,maximumAge:15000,timeout:30000})}catch(e){S.gpsErr=e.message;renderGPS()}}
function renderGPS(){renderGeo();if(typeof updateMe==='function')updateMe();const b=$('#gpsBox');if(!b)return;if(!S.cfg.stamp){b.textContent='';return}
 if(S.gps){const u=utm(S.gps.lat,S.gps.lon);b.innerHTML=`📍 GPS: <b>${u.txt}</b> (±${Math.round(S.gps.acc)} m)`}
 else b.innerHTML=S.gpsErr?`📍 GPS no disponible (${esc(S.gpsErr)}). Se usarán las coordenadas que traiga la foto, si las tiene.`:(navigator.geolocation?'📍 Buscando señal GPS…':'📍 Este navegador no da GPS; se usarán las coordenadas de la foto si las tiene.')}

/* UTM WGS84 */
function utm(lat,lon,fz){const a=6378137,f=1/298.257223563,k0=.9996,e2=f*(2-f),ep2=e2/(1-e2);const zone=fz||Math.floor((lon+180)/6)+1;const lon0=((zone-1)*6-180+3)*Math.PI/180;
 const φ=lat*Math.PI/180,λ=lon*Math.PI/180,N=a/Math.sqrt(1-e2*Math.sin(φ)**2),T=Math.tan(φ)**2,C=ep2*Math.cos(φ)**2,A=Math.cos(φ)*(λ-lon0);
 const M=a*((1-e2/4-3*e2**2/64-5*e2**3/256)*φ-(3*e2/8+3*e2**2/32+45*e2**3/1024)*Math.sin(2*φ)+(15*e2**2/256+45*e2**3/1024)*Math.sin(4*φ)-(35*e2**3/3072)*Math.sin(6*φ));
 const E=k0*N*(A+(1-T+C)*A**3/6+(5-18*T+T*T+72*C-58*ep2)*A**5/120)+500000;
 let Nn=k0*(M+N*Math.tan(φ)*(A*A/2+(5-T+9*C+4*C*C)*A**4/24+(61-58*T+T*T+600*C-330*ep2)*A**6/720));if(lat<0)Nn+=10000000;
 const band='CDEFGHJKLMNPQRSTUVWXX'[Math.floor((lat+80)/8)]||'';const e=Math.round(E),n=Math.round(Nn);return{zone,band,e,n,txt:`${zone}${band} ${e} ${n}`}}

/* ================= EXIF ================= */
function parseExif(buf){const r={};try{const v=new DataView(buf);if(v.getUint16(0)!==0xFFD8)return r;let o=2;
 while(o<v.byteLength-4){const m=v.getUint16(o);if((m&0xFF00)!==0xFF00)break;const len=v.getUint16(o+2);
  if(m===0xFFE1&&v.getUint32(o+4)===0x45786966)tiff(v,o+10,r);
  else if(m>=0xFFC0&&m<=0xFFC3&&!r.w){r.h=v.getUint16(o+5);r.w=v.getUint16(o+7)}
  if(m===0xFFDA)break;o+=2+len}}catch(e){}return r}
function tiff(v,t,r){const le=v.getUint16(t)===0x4949,g16=p=>v.getUint16(p,le),g32=p=>v.getUint32(p,le);
 const str=(e,c)=>{const p=c>4?t+g32(e+8):e+8;let s='';for(let i=0;i<c-1;i++){const ch=v.getUint8(p+i);if(!ch)break;s+=String.fromCharCode(ch)}return s};
 const rat3=e=>{const p=t+g32(e+8);const q=i=>{const d=g32(p+i*8+4);return d?g32(p+i*8)/d:0};return q(0)+q(1)/60+q(2)/3600};
 const ifd=(p,fn)=>{const n=g16(p);for(let i=0;i<n;i++){const e=p+2+i*12;fn(g16(e),e,g32(e+4))}};
 let exifP,gpsP;ifd(t+g32(t+4),(tag,e,c)=>{if(tag===0x0112)r.ori=g16(e+8);if(tag===0x8769)exifP=t+g32(e+8);if(tag===0x8825)gpsP=t+g32(e+8);if(tag===0x0132&&!r.dt)r.dt=str(e,c)});
 if(exifP)ifd(exifP,(tag,e,c)=>{if(tag===0x9003)r.dt=str(e,c)});
 if(gpsP){let la,lo,laR='N',loR='E';ifd(gpsP,(tag,e,c)=>{if(tag===1)laR=str(e,c);if(tag===2)la=rat3(e);if(tag===3)loR=str(e,c);if(tag===4)lo=rat3(e)});
  if(la!=null&&lo!=null&&(la||lo)){r.lat=laR==='S'?-la:la;r.lon=loR==='W'?-lo:lo}}}
const exifDate=s=>{const m=/^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5],+m[6]):null};
const MES=['ene.','feb.','mar.','abr.','may.','jun.','jul.','ago.','set.','oct.','nov.','dic.'];
function fmtFecha(d){let h=d.getHours();const ap=h<12?'a. m.':'p. m.';h=h%12||12;return `${d.getDate()} ${MES[d.getMonth()]} ${d.getFullYear()}, ${pad2(h)}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())} ${ap}`}

/* ================= Fotos ================= */
async function decodeImg(blob){
 const tries=[()=>createImageBitmap(blob,{imageOrientation:'from-image'}),()=>createImageBitmap(blob),
  ()=>new Promise((res,rej)=>{const i=new Image(),u=URL.createObjectURL(blob);i.onload=()=>{res(i)};i.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))};i.src=u})];
 let last;for(const t of tries){try{const b=await t();if((b.width||b.naturalWidth)>0)return b}catch(e){last=e}}throw last||new Error('decode')}
async function procFoto(src){
 const {buf,type,lastMod}=src;const ex=parseExif(buf);const blob=new Blob([buf],{type:type||'image/jpeg'});
 let bmp;try{bmp=await decodeImg(blob)}catch(e){const heic=/heic|heif/i.test(type)||/ftypheic|ftypmif1|ftypheix/.test(new TextDecoder().decode(new Uint8Array(buf.slice(4,12))));
  throw new Error(heic?'La foto está en formato HEIC/HEIF. En la cámara configure el formato JPG (Ajustes de cámara → Formato → JPEG/«Más compatible»).':'El navegador no pudo leer la imagen ('+(type||'tipo desconocido')+', '+Math.round(buf.byteLength/1024)+' KB). Pruebe con «Galería / otra app».')}
 const w=bmp.width||bmp.naturalWidth,h=bmp.height||bmp.naturalHeight,k=Math.min(1,1800/Math.max(w,h));const cw=Math.round(w*k),ch=Math.round(h*k);
 const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d');g.drawImage(bmp,0,0,cw,ch);if(bmp.close)try{bmp.close()}catch(e){}
 // metadatos
 let fecha=exifDate(ex.dt),fsrc='EXIF de la foto';if(!fecha&&lastMod&&Date.now()-lastMod<86400000*60){fecha=new Date(lastMod);fsrc='fecha del archivo'}if(!fecha){fecha=new Date();fsrc='hora actual'}
 let lat=ex.lat,lon=ex.lon,gsrc='GPS de la foto';if(S.ptManual){lat=S.ptManual.lat;lon=S.ptManual.lon;gsrc=S.ptManual.src}else if(lat==null&&S.gps&&Date.now()-S.gps.t<180000){lat=S.gps.lat;lon=S.gps.lon;gsrc='GPS del teléfono'}
 const u=lat!=null?utm(lat,lon):null;
 const stOn=stampOn(src);if(stOn){const lines=[fmtFecha(fecha)];if(u)lines.push(u.txt);lines.push('Perú','Departamento de '+(typeof curReg==='function'&&curReg()!=='TODAS'?regT(curReg()):'Loreto'));
  const fs=Math.max(14,Math.round(Math.min(cw,ch)*0.042));g.font=`${fs}px Arial, Helvetica, sans-serif`;g.textAlign='right';g.textBaseline='top';
  const x=cw-Math.round(fs*.6);let y=Math.round(fs*.5);g.lineJoin='round';
  for(const l of lines){g.lineWidth=Math.max(2,fs/7);g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(l,x,y);g.fillStyle='#fff';g.fillText(l,x,y);y+=Math.round(fs*1.2)}}
 const out=await new Promise(r=>cv.toBlob(r,'image/jpeg',.85));cv.width=cv.height=0;if(!out)throw new Error('No hay memoria suficiente para procesar la foto. Cierre otras apps e intente de nuevo.');
 return{blob:out,fw:cw,fh:ch,fecha:fecha.getTime(),fsrc,lat,lon,utm:u?u.txt:'',gsrc:u?gsrc:'sin coordenadas',stamped:stOn}}
function showFoto(){setTimeout(renderGeo,0);const pv=$('#pv');if(pv._u){URL.revokeObjectURL(pv._u);pv._u=null}
 if(S.foto){pv._u=URL.createObjectURL(S.foto.blob);pv.innerHTML=`<img src="${pv._u}">`;$('#fotoInfo').innerHTML=`🕒 ${esc(fmtFecha(new Date(S.foto.fecha)))} <span class="mut">(${esc(S.foto.fsrc)})</span><br>📍 ${S.foto.utm?esc(S.foto.utm)+' <span class="mut">('+esc(S.foto.gsrc)+')</span>':'<span class="bad">sin coordenadas</span>'}`}
 else{pv.textContent='Sin foto';$('#fotoInfo').textContent=''}}
async function onFile(e){const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
 $('#pv').textContent='Procesando…';
 try{const buf=await f.arrayBuffer(),gal=e.target.id!=='inCam';S.fotoSrc={buf,type:f.type,lastMod:f.lastModified,name:f.name,gal};S.foto=await procFoto(S.fotoSrc);syncStampBox();showFoto();await saveDraft();
  if(!gal&&!IS_IOS){/* foto de la cámara de la app: copia inmediata en Descargas para no perderla */try{dlDirect(new Blob([buf],{type:f.type||'image/jpeg'}),`P228_original_${stampName(Date.now())}.jpg`);S.foto.copied=true}catch(_){}}}
 catch(err){S.foto=null;showFoto();dlgMsg('No se pudo usar la foto',err.message||String(err))}}
['#bCam','#bGal'].forEach(s=>$(s).addEventListener('pointerdown',()=>{try{const ae=document.activeElement;if(ae&&ae!==document.body&&ae.blur)ae.blur()}catch(e){}}));$('#inCam').onchange=onFile;$('#inGal').onchange=onFile;
const IS_IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
/* Estampado: por separado para la cámara de la app y para fotos de galería / otra app (PhotoTime ya trae su sello) */
function stampOn(src){return src&&src.gal?!!S.cfg.stampGal:S.cfg.stamp!==false}
function syncStampBox(){const gal=!S.fotoSrc||S.fotoSrc.gal;$('#optStamp').checked=stampOn(S.fotoSrc||{gal:true});$('#lStamp').textContent=gal?'Estampar fecha y coordenadas (fotos de galería / otra app)':'Estampar fecha y coordenadas (cámara de la app)'}
$('#optStamp').onchange=async()=>{if(S.fotoSrc&&!S.fotoSrc.gal)S.cfg.stamp=$('#optStamp').checked;else S.cfg.stampGal=$('#optStamp').checked;saveCfg();renderGPS();if(S.cfg.stamp)startGPS();if(S.fotoSrc){try{S.foto=await procFoto(S.fotoSrc);showFoto()}catch(e){}}};

/* Borrador: si el navegador se cierra al abrir la cámara, no se pierde lo escrito */
async function saveDraft(){if(S.editId)return;const d=collect();d.ts=Date.now();if(S.foto){d.foto={...S.foto};if(S.foto.blob&&S.foto.blob.arrayBuffer){try{d.foto.blobBuf=await S.foto.blob.arrayBuffer();delete d.foto.blob}catch(e){}}}if(d.mu)delete d.mu;if(S.muRow)d.muCod=S.muRow.cod;try{await DB.set('draft',d)}catch(e){try{logErr('borrador',e)}catch(_){}}}
let drT;function draftSoon(){clearTimeout(drT);drT=setTimeout(saveDraft,600)}
async function restoreDraft(){const d=await DB.get('draft');if(d&&d.foto&&d.foto.blobBuf){d.foto.blob=new Blob([d.foto.blobBuf],{type:'image/jpeg'});delete d.foto.blobBuf}if(!d||d.supId!==S.cfg.supId)return;if(!(d.cod||d.desc||d.foto))return;
 setTipo(d.tipo||'CE');$('#fSed').value=d.sed||'';$('#fDist').value=d.distrito||'';$('#fCod').value=d.cod||'';$('#fUbic').value=d.ubic||'';fillTip(d.tipV||'');if(d.tipV==='__otro')$('#fTipOtro').value=d.tip;$('#fDesc').value=d.desc||'';$('#fRef').value=d.ref||'-';if(d.tipo==='MT')mtFill(d);
 if(d.foto){S.foto=d.foto;showFoto()}if(d.muCod&&d.tipo==='MT'){muEnsure().then(()=>{try{muPick(d.muCod)}catch(e){}})}lookupA4(true);toast('Se recuperó el registro que estaba sin guardar')}
const clearDraft=()=>DB.set('draft',null).catch(()=>{});

/* ================= Formulario ================= */
function refreshLists(){const sp=sup();
 $('#dlSed').innerHTML=(sp?.seds||[]).map(s=>`<option value="${esc(s.cod)}">${esc(s.distrito)}</option>`).join('');
 $('#dlDist').innerHTML=[...new Set((sp?.seds||[]).map(s=>s.distrito).filter(Boolean))].map(d=>`<option value="${esc(d)}">`).join('');
 $('#dlUbic').innerHTML=[...new Set(recs().map(r=>r.ubic).filter(Boolean))].slice(-60).map(d=>`<option value="${esc(d)}">`).join('');
 $('#sedChip').textContent=curTipo()==='MT'?'Alim.: '+(sp?.alim||'—'):'SED: '+(sp?.sed||'—');fillAlimList();$('#supName').textContent=sp?sp.nombre:'—';$('#nCount').textContent=recs().length;renderBkBanner();if(S.mu&&S.muFor===S.cfg.supId)muRender()}
function setTipo(t){const sp=sup();if(sp)sp.tipo=t;$$('#tipoSeg button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
 const mt=t==='MT';if(S.grpMT!=null&&S.grpMT!==mt&&!S.editId){const el=$('#fSed');el.value=(mt?sp?.alim:sp?.sed)||'';el.dataset.auto='1';el.dataset.src=mt?'':(sp?.sed?'SED de la supervisión':'');const so=!mt&&sedObj(el.value);if(so&&so.distrito)$('#fDist').value=so.distrito}S.grpMT=mt;
 $('#lCod').textContent=t==='CE'?'N.º de suministro':mt?'Punto inspeccionado (código de la instalación)':'Código de la instalación (poste / estructura / vano)';
 $('#fCod').inputMode=t==='CE'?'numeric':'text';$('#medBox').hidden=t!=='CE';fillTip();applyMt();renderSedHint();lookupA4();$('#sedChip').textContent=mt?'Alim.: '+(sp?.alim||'—'):'SED: '+(sp?.sed||'—')}
const curTipo=()=>sup()?.tipo||'CE';
$$('#tipoSeg button').forEach(b=>b.onclick=()=>{if(b.dataset.t!==curTipo())S.tipOtros=false;setTipo(b.dataset.t);saveSups()});
function fillTip(keep){const t=curTipo(),cur=keep??$('#fTip').value;const own=S.cat.filter(c=>c.tipo===t),oth=S.cat.filter(c=>c.tipo!==t);
 if(keep&&oth.some(c=>c.cod===keep))S.tipOtros=true;
 const o=c=>`<option value="${esc(c.cod)}">${esc(c.cod)} — ${esc(c.desc.length>60?c.desc.slice(0,58)+'…':c.desc)}</option>`;
 $('#fTip').innerHTML=`<option value="">— Seleccione tipificación ${t} —</option>`+own.map(o).join('')+(S.tipOtros&&oth.length?`<optgroup label="Otras tipificaciones (CE/EBT/CBT/MT)">${oth.map(o).join('')}</optgroup>`:'')+'<option value="__otro">Otro código…</option>';
 $('#bTipOtros').textContent=S.tipOtros?`Solo ${t} ▴`:'Otros ▾';
 $('#fTip').value=[...$('#fTip').options].some(x=>x.value===cur)?cur:'';onTip(false)}
const curCat=()=>S.cat.find(c=>c.cod===$('#fTip').value);
function onTip(setDesc=true){const v=$('#fTip').value,c=curCat();$('#fTipOtro').hidden=v!=='__otro';$('#dsBox').hidden=!(c&&c.ds);
 if(curTipo()==='MT'){if(c&&$('#fTPunto').dataset.auto!=='0'){const tp=tpOf(c);if(tp)$('#fTPunto').value=tp}applyMt()}
 $('#critBox').hidden=!c;if(c)$('#critBox').innerHTML=`<b>${esc(c.comp)}</b> · ${esc(c.crit)}<br><span class="mut">${esc(c.norma)}</span>`;
 $('#varBox').innerHTML=c&&c.vars?c.vars.map(x=>`<button type="button" data-v="${esc(x)}">${esc(x)}</button>`).join(''):'';
 if(setDesc){$('#fDesc').value=c?(c.vars?c.vars[0]:c.desc):'';$('#fDS').value=''}}
$('#fTip').onchange=()=>{onTip(true);draftSoon()};
$('#varBox').onclick=e=>{const b=e.target.closest('button');if(!b)return;const ds=$('#fDS').value.trim();$('#fDesc').value=b.dataset.v+(ds?`; DS=${ds.replace(',','.')} m`:'');draftSoon()};
$('#fDS').oninput=()=>{let d=$('#fDesc').value.replace(/;\s*DS\s*=.*$/i,'').trim();const v=$('#fDS').value.trim().replace(',','.');$('#fDesc').value=v?`${d}; DS=${v} m`:d;draftSoon()};
$('#fSed').onchange=()=>{const c=$('#fSed').value.trim().toUpperCase();$('#fSed').value=c;
 if(curTipo()==='MT'){const A=window.ALIMS||{};if(c&&sup()){sup().alim=c;addAlim(c);saveSups();refreshLists()}if(c&&A[c]&&!$('#fDist').value)$('#fDist').value=A[c][1].split(' / ')[0];renderSedHint();return}const o=sedObj(c);if(o&&o.distrito)$('#fDist').value=o.distrito;if(c&&sup()){sup().sed=c;ensureSed(c,$('#fDist').value.trim());refreshLists()}};
['#fDist','#fUbic','#fDesc','#fRef','#fTipOtro'].forEach(s=>$(s).addEventListener('input',draftSoon));
let lkT;function lookupA4(now,from){clearTimeout(lkT);const run=()=>{
 const box=$('#a4box');box.innerHTML='';S.sedBy=null;if($('#fSed').dataset.auto!=='0'&&/base|ruta|cercan/.test($('#fSed').dataset.src||'')){$('#fSed').dataset.src=''}if(curTipo()!=='CE'){autoSedGeo();return}
 if(!S.a4){box.innerHTML='<div class="hint">Base de suministros no disponible.</div>';return}
 let c=$('#fCod').value.trim(),m=$('#fMed').value.trim(),r=null,via='';
 if(from==='med'&&m){r=S.a4.findMed(m);via='med';if(r){$('#fCod').value=r.sum;$('#fCod').dataset.auto='1'}}
 else if(c.replace(/\D/g,'').length>=6){r=S.a4.find(c);via='sum';if(r&&r.med&&(!m||$('#fMed').dataset.auto!=='0')){$('#fMed').value=r.med;$('#fMed').dataset.auto='1'}}
 else if(m){r=S.a4.findMed(m);via='med';if(r){$('#fCod').value=r.sum}}
 if(!c&&!m)return;
 if(r){const ub=r.ubi?(UBI[r.ubi]||'ubigeo '+r.ubi):'';
  box.innerHTML=`<div class="found">${via==='med'?`🔎 Medidor <b>${esc(r.med)}</b> → Suministro <b>${esc(r.sum)}</b><br>`:''}✔ <b>${esc(r.dir||'(sin dirección)')}</b><br><span class="mut">${esc([r.med&&via!=='med'?'Med. '+r.med:'',ub,r.sis].filter(Boolean).join(' · '))}</span>${r.dir?`<div><button type="button" class="btn sec sm" id="bUseDir" style="margin-top:6px">↺ Usar esta dirección</button></div>`:''}</div>`;
  const bu=$('#bUseDir');if(bu)bu.onclick=()=>{$('#fUbic').value=r.dir;$('#fUbic').dataset.auto='1';draftSoon()};
  if(r.dir&&(!$('#fUbic').value||$('#fUbic').dataset.auto==='1')){$('#fUbic').value=r.dir;$('#fUbic').dataset.auto='1'}
  if(!$('#fDist').value&&ub&&!/^ubigeo/.test(ub))$('#fDist').value=ub;
  // SED automática: base 2023 → ruta de lectura → cercanía GPS
  if(r.sed){S.sedBy='base';setSedAuto(r.sed,'base 2023')}else{const q=S.a4.sedRuta(r.ruta);if(q){S.sedBy='ruta';setSedAuto(q.sed,'aprox. por ruta de lectura'+(q.seguro?'':' (verificar)'))}else autoSedGeo()}}
 else{autoSedGeo();box.innerHTML=`<div class="nf">${via==='med'?'Medidor':'Suministro'} no encontrado en la base. Verifique el número o escriba ${via==='med'?'el suministro o ':''}la ubicación.</div>`}};
 if(now===true)run();else lkT=setTimeout(run,300)}
$('#fCod').oninput=()=>{$('#fMed').dataset.auto=$('#fMed').dataset.auto==='0'?'0':'1';lookupA4(false,'sum');draftSoon()};
$('#fUbic').addEventListener('input',()=>$('#fUbic').dataset.auto='0');
$('#fMed').oninput=()=>{$('#fMed').dataset.auto='0';lookupA4(false,'med');draftSoon()};
$('#fSed').addEventListener('input',()=>{$('#fSed').dataset.auto='0';$('#fSed').dataset.src='escrita a mano';renderSedHint()});

function collect(){const tipV=$('#fTip').value,tip=tipV==='__otro'?$('#fTipOtro').value.trim():tipV;
 const d={supId:S.cfg.supId,tipo:curTipo(),sed:$('#fSed').value.trim().toUpperCase(),distrito:$('#fDist').value.trim(),cod:$('#fCod').value.trim(),med:curTipo()==='CE'?$('#fMed').value.trim().replace(/^0+/,''):'',tipV,tip,desc:$('#fDesc').value.trim(),ubic:$('#fUbic').value.trim(),ref:$('#fRef').value.trim()||'-'};
 return d.tipo==='MT'?mtCollect(d):d}
async function save(same){
 const d=collect(),miss=[],mt=d.tipo==='MT';if(!d.sed)miss.push(mt?'alimentador':'SED');if(!d.cod&&!mt)miss.push('código');if(mt&&d.mReg&&!S.muRow){toast(S.mu?'Escriba un código de deficiencia que esté en la muestra':'Primero suba la muestra (Excel) o elija «Nuevas»');return}if(mt&&mtShow('defCod')&&!d.defCod)miss.push('código de deficiencia');if(!d.tip)miss.push('tipificación');if(!d.desc)miss.push('descripción');
 if(miss.length){toast('Falta: '+miss.join(', '));return}
 if(!S.foto&&!(await ask('¿Guardar sin foto?','Podrá agregarla después editando el registro.')))return;
 const supChk=S.editId?(S.all.find(x=>x.id===S.editId)||{}).supId:S.cfg.supId;const dup=S.all.find(x=>x.supId===supChk&&x.id!==S.editId&&dupKey(x)===dupKey(d));
 if(dup){const n=planNumbers().get(dup.id);const a=await ask3('Posible deficiencia duplicada',`Ya existe la Foto ${pad2(n)} con ${d.tipo==='CE'?'el suministro':'el código'} ${mt?(d.cod||d.defCod):d.cod} y tipificación ${d.tip}.`,'Guardar igual','Ver la existente','Cancelar');if(a===2){editRec(dup.id);return}if(a!==1)return}
 const muP=d.mReg?S.muPt:null;if(!curPt()&&!muP){const a=await ask3('Punto sin coordenadas','Esta deficiencia no tiene georreferencia (no hay GPS en la foto ni del teléfono).','Guardar sin coordenadas','Reintentar GPS','Cancelar');if(a===2){fixGPS();return}if(a!==1)return}
 delete d.tipV;if(d.tipo==='CE'&&S.a4){const f=S.a4.find(d.cod);d.dirBase=f?f.dir:'';d.ubigeo=f?f.ubi:'';if(f&&!d.med)d.med=f.med}else{d.dirBase='';d.ubigeo=''}d.sedSrc=$('#fSed').dataset.src||'';const otraSup=S.editId&&(S.all.find(x=>x.id===S.editId)||{}).supId!==S.cfg.supId;if(!otraSup){if(mt){sup().alim=d.sed;addAlim(d.sed)}else{ensureSed(d.sed,d.distrito);sup().sed=d.sed}}if(mt&&!d.mReg)mtBump(d.defCod);
 let r;if(S.editId){r=S.all.find(x=>x.id===S.editId);d.supId=r.supId;Object.assign(r,d)}else r=Object.assign({ts:Date.now()},d);
 if(S.foto){if(r.foto!==S.foto.blob||!r.thumb)r.thumb=await makeThumb(S.foto.blob);Object.assign(r,{foto:S.foto.blob,fw:S.foto.fw,fh:S.foto.fh,fecha:S.foto.fecha})}
 const pt=curPt()||muP;if(pt){const u=utm(pt.lat,pt.lon);Object.assign(r,{lat:pt.lat,lon:pt.lon,utm:u.txt,gsrc:pt.src})}
 try{const id=await DB.put(r);if(!S.editId){r.id=id;S.all.push(r)}}catch(e){dlgMsg('¡No se pudo guardar!','Error del almacenamiento: '+(e.message||e)+'. Haga un respaldo de inmediato.');return}
 if(S.foto&&S.cfg.copy&&S.foto.isNew!==false&&!S.foto.copied){dlDirect(S.foto.blob,`P228_${safe(sup().nombre)}_${safe(d.sed)}_${safe(d.cod)}_${d.tip}_${stampName(S.foto.fecha)}.jpg`)}
 const wasEdit=!!S.editId;S.editId=null;await saveSups();await clearDraft();refreshLists();
 toast(wasEdit?'Cambios guardados':`Guardada ✔ · ${recs().length} registros`);
 resetForm(same?{keepCod:true}:{});if(wasEdit)go('lista')}
function resetForm(o={}){const sp=sup();setTimeout(()=>{try{syncStampBox()}catch(e){}},0);if(S.preEdit&&!S.editId&&sp){sp.tipo=S.preEdit.tipo;sp.mtProc=S.preEdit.proc;S.preEdit=null;S.tipOtros=false;setTipo(sp.tipo||'CE')}S.foto=null;S.fotoSrc=null;S.ptManual=null;$('#fUbic').dataset.auto='1';showFoto();$('#editBanner').hidden=true;$('#editBtns').hidden=true;$('#bSaveSame').hidden=false;
 if(!o.keepCod){$('#fCod').value='';$('#fMed').value='';$('#fMed').dataset.auto='1';$('#fUbic').value='';$('#a4box').innerHTML=''}
 $('#fRef').value='-';$('#fDS').value='';$('#fDesc').value=$('#fDesc').value.replace(/;\s*DS\s*=.*$/i,'').trim();
 if(o.keepCod){$('#fTip').value='';onTip(false);$('#fDesc').value=''}
 const mtR=curTipo()==='MT';if(!o.keepCod){$('#fSed').value=(mtR?sp?.alim:sp?.sed)||'';$('#fSed').dataset.auto='1';$('#fSed').dataset.src=!mtR&&sp?.sed?'SED de la supervisión':'';renderSedHint()}const so=!mtR&&sedObj($('#fSed').value);if(so)$('#fDist').value=so.distrito||'';
 mtReset(false);
 setTipo(curTipo());if(o.keepCod)lookupA4(true)}
async function saveOnce(same){if(S.saving)return;S.saving=true;$('#bSave').disabled=$('#bSaveSame').disabled=true;try{await save(same)}catch(e){logErr('guardar',e);dlgMsg('No se pudo guardar',(e&&e.message)||String(e))}finally{S.saving=false;$('#bSave').disabled=$('#bSaveSame').disabled=false}}
$('#bSave').onclick=()=>saveOnce(false);$('#bSaveSame').onclick=()=>saveOnce(true);
$('#bCancel').onclick=()=>{S.editId=null;resetForm();go('lista')};
$('#bDel').onclick=async()=>{if(!(await ask('¿Eliminar esta deficiencia?','Se borrará el registro y su foto.')))return;const id=S.editId;await DB.del(id);S.all=S.all.filter(r=>r.id!==id);S.editId=null;refreshLists();resetForm();toast('Eliminada');go('lista')};
function editRec(id){const r=S.all.find(x=>x.id===id);if(!r)return;if(!S.editId&&sup())S.preEdit={tipo:sup().tipo,proc:sup().mtProc};S.editId=id;setTipo(r.tipo);
 $('#fSed').value=r.sed;$('#fSed').dataset.auto='0';$('#fSed').dataset.src=r.sedSrc||'';$('#fDist').value=r.distrito;$('#fCod').value=r.cod;$('#fMed').value=r.med||'';$('#fMed').dataset.auto='0';$('#fUbic').value=r.ubic;$('#fUbic').dataset.auto='0';
 if(!S.cat.some(c=>c.cod===r.tip)){fillTip('__otro');$('#fTipOtro').value=r.tip}else fillTip(r.tip);
 $('#fDesc').value=r.desc;$('#fRef').value=r.ref||'-';mtFill(r);applyMt();S.ptManual=r.lat!=null?{lat:r.lat,lon:r.lon,src:'guardada'}:null;S.fotoSrc=null;S.foto=r.foto?{blob:r.foto,fw:r.fw,fh:r.fh,fecha:r.fecha||r.ts,fsrc:'guardada',lat:r.lat,lon:r.lon,utm:r.utm||'',gsrc:'guardada',isNew:false}:null;showFoto();
 const n=planNumbers(S.all.filter(x=>x.supId===r.supId)).get(id);$('#editBanner').hidden=false;$('#editBanner').textContent=`Editando · Foto N.º ${pad2(n)}`+(r.supId!==S.cfg.supId?` · ${supOf(r).nombre||''}${supOf(r).supervisor?' ('+supOf(r).supervisor+')':''}`:'');
 $('#editBtns').hidden=false;$('#bSaveSame').hidden=true;go('reg');lookupA4(true)}

/* ================= Lista ================= */
function renderList(){const sel=$('#flSed'),cur=sel.value,R=recs();sel.innerHTML='<option value="">Todas las SED</option>'+[...new Set(R.map(r=>r.sed))].map(s=>`<option>${esc(s)}</option>`).join('');sel.value=cur;
 const q=$('#flQ').value.toLowerCase(),t=$('#flTipo').value,s=sel.value,nums=planNumbers();
 const rs=R.filter(r=>(!s||r.sed===s)&&(!t||r.tipo===t)&&(!q||[r.cod,r.desc,r.ubic,r.tip,r.sed].join(' ').toLowerCase().includes(q))).sort((a,b)=>nums.get(a.id)-nums.get(b.id));
 $('#lista').innerHTML=rs.length?rs.map(r=>`<div class="item" data-id="${r.id}">${r.foto?`<img data-id="${r.id}" alt="">`:'<div class="ph">sin foto</div>'}<div><div class="t">${pad2(nums.get(r.id))} · ${esc(r.cod)}</div><div><span class="tag ${r.tipo}">${r.tipo}</span><span class="tag">${esc(r.tip)}</span><span class="tag">${esc(r.sed)}</span></div><div class="s">${esc(r.desc)}</div><div class="s">${esc(r.ubic)}</div></div></div>`).join(''):'<div class="card mut">Aún no hay deficiencias en esta supervisión.</div>';
 listImgs()}
$('#lista').onclick=e=>{const it=e.target.closest('.item');if(it)editRec(+it.dataset.id||it.dataset.id)};
['#flSed','#flTipo'].forEach(s=>$(s).onchange=renderList);$('#flQ').oninput=renderList;

/* ================= Diálogos ================= */
function dlg(html){const d=$('#dlg');d.innerHTML=html;if(!d.open)d.showModal();return d}
function dlgMsg(t,m){const d=dlg(`<h3>${esc(t)}</h3><p>${esc(m)}</p><div class="btns"><button class="btn" id="dOk">Entendido</button></div>`);$('#dOk').onclick=()=>d.close()}
function ask(t,m,ok='Sí',no='Cancelar'){return new Promise(res=>{const d=dlg(`<h3>${esc(t)}</h3>${m?`<p>${esc(m)}</p>`:''}<div class="btns h"><button class="btn sec" id="dNo">${esc(no)}</button><button class="btn" id="dOk">${esc(ok)}</button></div>`);$('#dNo').onclick=()=>{d.close();res(false)};$('#dOk').onclick=()=>{d.close();res(true)}})}

/* ================= Supervisiones y respaldo ================= */
function renderBkBanner(){const b=$('#bkBanner'),sp=sup();if(!b||!sp)return;const pend=recs().length-(sp.bkCount||0);
 if(S.cfg.autoBk&&pend>=S.cfg.bkN){b.hidden=false;b.innerHTML=`<span>⚠ ${pend} registros sin respaldo</span><button class="btn er sm" id="bkNow">Respaldar</button>`;$('#bkNow').onclick=backupZip}else b.hidden=true}
function renderSup(){const sp=sup();const n=recs().length;
 $('#supActual').innerHTML=sp?`<div class="t" style="font-weight:700;font-size:16px">${esc(sp.nombre)}</div><div class="mut">Supervisor: <b>${esc(sp.supervisor||'— (sin asignar)')}</b></div><div class="mut">${n} registros · ${n-(sp.bkCount||0)>0?`<span class="bad">${n-(sp.bkCount||0)} sin respaldo</span>`:'<span class="ok">respaldada</span>'}${sp.bkAt?' · último respaldo '+new Date(sp.bkAt).toLocaleString('es-PE'):''}</div><div class="btns h" style="margin-top:8px"><button class="btn sec sm" id="bSupRen">Editar nombre / supervisor</button></div>`:'';
 if(sp)$('#bSupRen').onclick=async()=>{const d=dlg(`<h3>Datos de la supervisión</h3><label>Nombre</label><input id="dN" value="${esc(sp.nombre)}"><label>Supervisor</label><input id="dS" list="dlSupv" value="${esc(sp.supervisor||'')}">${supvDatalist()}<div class="btns h"><button class="btn sec" id="dX">Cancelar</button><button class="btn" id="dOk">Guardar</button></div>`);$('#dX').onclick=()=>d.close();$('#dOk').onclick=()=>{const v=$('#dN').value.trim();if(v)sp.nombre=v;sp.supervisor=$('#dS').value.trim();S.cfg.supervisor=sp.supervisor;saveCfg();saveSups();refreshLists();renderSup();d.close()}};
 $('#supList').innerHTML=S.sups.slice().sort((a,b)=>b.creada-a.creada).map(s=>{const c=S.all.filter(r=>r.supId===s.id).length;return `<div class="sup ${s.id===S.cfg.supId?'on':''}"><div class="t">${esc(s.nombre)}</div><div class="s">${c} registros · creada ${new Date(s.creada).toLocaleDateString('es-PE')}${c-(s.bkCount||0)>0?' · <span class="bad">'+(c-(s.bkCount||0))+' sin respaldo</span>':''}</div><div class="b">${s.id!==S.cfg.supId?`<button class="btn sm" data-open="${s.id}">Abrir</button>`:'<span class="ok">● En uso</span>'}<button class="btn er sm" data-delsup="${s.id}">Eliminar</button></div></div>`}).join('');
 $('#optCopy').checked=S.cfg.copy;$('#optAutoBk').checked=S.cfg.autoBk;$('#optBkN').value=S.cfg.bkN;storageStatus()}
$('#supList').onclick=async e=>{const o=e.target.closest('[data-open]'),d=e.target.closest('[data-delsup]');
 if(o){S.preEdit=null;S.cfg.supId=o.dataset.open;await saveCfg();S.editId=null;resetForm();refreshLists();renderSup();toast('Supervisión abierta')}
 if(d){const s=S.sups.find(x=>x.id===d.dataset.delsup),rs=S.all.filter(r=>r.supId===s.id);
  if(!(await ask(`¿Eliminar «${s.nombre}»?`,`Se borrarán ${rs.length} registros y sus fotos de este teléfono.${rs.length-(s.bkCount||0)>0?' ¡ATENCIÓN: tiene registros SIN respaldo!':''}`,'Continuar')))return;
  const d2=dlg(`<h3>Confirmación final</h3><p>Escriba <b>ELIMINAR</b> para confirmar.</p><input id="dC"><div class="btns h"><button class="btn sec" id="dX">Cancelar</button><button class="btn er" id="dOk">Eliminar</button></div>`);$('#dX').onclick=()=>d2.close();
  $('#dOk').onclick=async()=>{if($('#dC').value.trim().toUpperCase()!=='ELIMINAR')return;d2.close();for(const r of rs)await DB.del(r.id);S.all=S.all.filter(r=>r.supId!==s.id);S.sups=S.sups.filter(x=>x!==s);if(!S.sups.length)newSup();if(!sup())S.cfg.supId=S.sups[0].id;await saveSups();await saveCfg();resetForm();refreshLists();renderSup();toast('Supervisión eliminada')}}};
$('#bSupNew').onclick=()=>{const d=dlg(`<h3>Nueva supervisión</h3><label>Nombre (aparece en los archivos)</label><input id="dN" placeholder="Mariscal Ramón Castilla - Nov 2026"><label>Supervisor</label><input id="dS" list="dlSupv" value="${esc(S.cfg.supervisor||'')}">${supvDatalist()}<div class="hint">La supervisión actual queda guardada; puede volver a abrirla cuando quiera.</div><div class="btns h"><button class="btn sec" id="dX">Cancelar</button><button class="btn" id="dOk">Crear</button></div>`);
 $('#dX').onclick=()=>d.close();$('#dOk').onclick=async()=>{const o=newSup($('#dN').value.trim());o.supervisor=$('#dS').value.trim();S.cfg.supervisor=o.supervisor;S.cfg.supId=o.id;await saveSups();await saveCfg();d.close();resetForm();refreshLists();renderSup();toast('Supervisión creada')}};
['#optCopy','#optAutoBk','#optBkN'].forEach(s=>$(s).onchange=()=>{S.cfg.copy=$('#optCopy').checked;S.cfg.autoBk=$('#optAutoBk').checked;S.cfg.bkN=Math.max(3,+$('#optBkN').value||10);saveCfg();renderBkBanner()});
async function storageStatus(){const el=$('#stStatus');let t='';
 if(!DB.ok)t+='<span class="bad">✖ Este navegador NO está guardando datos de forma permanente.</span> ';
 try{const p=navigator.storage&&navigator.storage.persisted?await navigator.storage.persisted():null;t+=p?'<span class="ok">✔ Almacenamiento protegido</span> (el navegador no lo borrará por falta de espacio)':'Almacenamiento normal (puede pedir protección con el botón).';
  const e=navigator.storage&&navigator.storage.estimate?await navigator.storage.estimate():null;if(e)t+=`<br>Usado: ${(e.usage/1048576).toFixed(0)} MB de ${(e.quota/1048576/1024).toFixed(1)} GB disponibles.`}catch(x){}
 el.innerHTML=t+(navigator.storage&&navigator.storage.persist?' <button class="btn sec sm" id="bPersist">Proteger almacenamiento</button>':'');
 const b=$('#bPersist');if(b)b.onclick=async()=>{const ok=await navigator.storage.persist();toast(ok?'Almacenamiento protegido':'El navegador no lo concedió (en Android suele concederse si instala la app o la usa seguido)');storageStatus()}}

const stampName=t=>{const d=new Date(t);return `${d.getFullYear()}${pad2(d.getMonth()+1)}${pad2(d.getDate())}_${pad2(d.getHours())}${pad2(d.getMinutes())}${pad2(d.getSeconds())}`};
const safe=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w\-]+/g,'_').replace(/_+/g,'_').slice(0,40);
let CAPTURE=null;
function dirBase(r){if(r.dirBase)return r.dirBase;if(r.tipo!=='CE'||!S.a4)return '';const f=S.a4.find(r.cod);return f?f.dir:''}
const IS_MOBILE=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function dlDirect(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},10*60*1000)}
/* En celular el archivo se entrega con un botón: el toque del usuario permite «Compartir / Guardar en Archivos» y el enlace del archivo no se borra mientras esté abierto (antes se borraba a los 8 s y al volver a descargar o imprimir fallaba) */
function dl(blob,name){if(CAPTURE){CAPTURE.push({blob,name});return}
 if(!IS_MOBILE){dlDirect(blob,name);return}
 const url=URL.createObjectURL(blob),kb=blob.size/1024,sz=kb>1024?(kb/1024).toFixed(1)+' MB':Math.round(kb)+' KB';let file=null;try{file=new File([blob],name,{type:blob.type||'application/octet-stream'})}catch(e){}
 const canShare=!!(file&&navigator.canShare&&navigator.canShare({files:[file]}));
 const d=$('#dlgFile')||(()=>{const x=document.createElement('dialog');x.id='dlgFile';document.body.appendChild(x);return x})();
 d.innerHTML=`<h3>Archivo listo</h3><p style="word-break:break-all"><b>${esc(name)}</b><br><span class="mut">${sz}</span></p><div class="btns">${canShare?'<button class="btn acc" id="fShare">📤 Guardar en Archivos / Compartir</button>':''}<a class="btn" id="fDl" href="${url}" download="${esc(name)}" style="text-align:center;text-decoration:none">⬇ Descargar</a><button class="btn sec" id="fX">Cerrar</button></div><div class="hint">En iPhone use «Guardar en Archivos» y abra el PDF desde la app Archivos; desde ahí puede imprimir o compartir sin errores.</div>`;
 const close=()=>{d.close();setTimeout(()=>URL.revokeObjectURL(url),60000)};
 if(canShare)$('#fShare').onclick=async()=>{try{await navigator.share({files:[file],title:name})}catch(e){if(e.name!=='AbortError')toast('No se pudo compartir; use «Descargar»')}};
 $('#fX').onclick=close;if(!d.open)d.showModal()}
async function shareOrDl(blob,name,title){try{const f=new File([blob],name,{type:blob.type||'application/octet-stream'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title});return}}catch(e){if(e&&e.name==='AbortError'){dl(blob,name);return}}dl(blob,name)}
async function backupZip(){const sp=sup(),R=recs();if(!R.length){toast('No hay registros');return}toast('Preparando respaldo…',8000);
 try{const z=new JSZip(),nums=planNumbers(),rows=[];
  for(const r of R){const o={...r};delete o.foto;delete o.thumb;if(r.foto){o.fotoFile=`fotos/${pad2(nums.get(r.id))}_${safe(r.sed)}_${safe(r.cod)}_${r.tip}_${r.id}.jpg`;z.file(o.fotoFile,r.foto)}rows.push(o)}
  z.file('datos.json',JSON.stringify({app:'P228',v:2,exportado:Date.now(),sup:sp,recs:rows},null,1));
  try{const mu=await DB.get('mu_'+sp.id);if(mu)z.file('muestra.json',JSON.stringify(mu))}catch(e){}
  const blob=await z.generateAsync({type:'blob',compression:'STORE'});
  const name=`Respaldo_P228_${safe(sp.nombre)}_${stampName(Date.now())}.zip`;
  sp.bkCount=R.length;sp.bkAt=Date.now();await saveSups();refreshLists();if(S.view==='sup')renderSup();
  await shareOrDl(blob,name,'Respaldo P-228 '+sp.nombre)}catch(e){console.error(e);dlgMsg('Error al respaldar',e.message||String(e))}}
$('#bBkZip').onclick=backupZip;
$('#bRestore').onclick=()=>$('#inRestore').click();
$('#inRestore').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;toast('Leyendo el respaldo «'+f.name+'»…',60000);
 try{let data,z=null;if(/\.json$/i.test(f.name))data=JSON.parse(await f.text());else{try{z=await JSZip.loadAsync(f)}catch(e){throw new Error('El archivo «'+f.name+'» no es un respaldo ZIP de la app. Elija el archivo Respaldo_P228_….zip')}const dj=z.file('datos.json');if(!dj)throw new Error('El ZIP no contiene datos.json: no es un respaldo de la app.');data=JSON.parse(await dj.async('string'))}
  if(!data.recs)throw new Error('Archivo no válido');
  const sp0=data.sup||{nombre:'Restaurada',seds:[]};let tgt=S.sups.find(x=>x.id===sp0.id);
  if(tgt&&!(await ask('Esa supervisión ya existe en el teléfono',`«${tgt.nombre}». ¿Reemplazarla con el respaldo (${data.recs.length} registros)?`,'Reemplazar')))return;
  if(tgt){for(const r of S.all.filter(r=>r.supId===tgt.id))await DB.del(r.id);S.all=S.all.filter(r=>r.supId!==tgt.id);Object.assign(tgt,sp0)}else{tgt={...sp0};if(!tgt.id)tgt.id=uid();S.sups.push(tgt)}
  let kk=0;for(const r0 of data.recs){kk++;if(kk%5===1)toast(`Restaurando ${kk} de ${data.recs.length}…`,60000);const r={...r0};delete r.id;delete r.fotoFile;r.supId=tgt.id;
   if(r0.fotoFile&&z&&z.file(r0.fotoFile))r.foto=new Blob([await z.file(r0.fotoFile).async('uint8array')],{type:'image/jpeg'});
   else if(typeof r0.foto==='string'&&r0.foto.startsWith('data:'))r.foto=await (await fetch(r0.foto)).blob();
   try{r.id=await DB.put(r);S.all.push(r)}catch(e){logErr('restaurar registro',e);(S._rf=S._rf||[]).push(r0.defCod||r0.cod||'?')}}
  if(S._rf&&S._rf.length){const n=S._rf.length;S._rf=null;dlgMsg('Restauración incompleta',`${n} registro(s) no se pudieron guardar en el teléfono. Revise el espacio libre y vuelva a intentarlo; el resto sí se restauró.`)}
  if(z&&z.file('muestra.json')){try{await DB.set('mu_'+tgt.id,JSON.parse(await z.file('muestra.json').async('string')))}catch(e){}}S.muFor=null;
  tgt.bkCount=data.recs.length;S.cfg.supId=tgt.id;await saveSups();await saveCfg();resetForm();refreshLists();renderSup();toast(`Restaurado: ${data.recs.length} registros`);setTimeout(()=>thumbBackfill(),1500)}
 catch(err){console.error(err);dlgMsg('No se pudo restaurar',err.message||String(err))}};

/* ================= Datos: base, SED, catálogo ================= */
function renderDatos(){setTimeout(()=>{try{renderDiag()}catch(e){}},0);const m=S.a4meta;$('#a4status').innerHTML=S.a4?`<b>${S.a4.size.toLocaleString('es-PE')}</b> suministros · ${esc(m?m.nombre:'')}`:'Sin base cargada.';$('#bA4Clear').hidden=!(m&&!m.emb);
 const sp=sup();$('#sedList').innerHTML=sp&&sp.seds.length?`<table class="t"><tr><th>SED</th><th>Distrito</th><th>Reg.</th><th></th></tr>${sp.seds.map((s,i)=>`<tr><td><b>${esc(s.cod)}</b></td><td>${esc(s.distrito)}</td><td>${recs().filter(r=>r.sed===s.cod).length}</td><td style="text-align:right"><button class="btn sec sm" data-sed="${i}">Editar</button></td></tr>`).join('')}</table>`:'<div class="mut">Aún no hay SED. Se agregan al registrar o con el botón inferior.</div>';
 renderCat()}
function renderCat(){const f=$('#catFil').value;$('#catList').innerHTML=`<table class="t">${S.cat.map((c,i)=>(!f||c.tipo===f)?`<tr><td><b>${esc(c.cod)}</b></td><td>${esc(c.tipo)}</td><td>${esc(c.desc)}</td><td style="text-align:right"><button class="btn sec sm" data-cat="${i}">Editar</button></td></tr>`:'').join('')}</table>`}
$('#catFil').onchange=renderCat;
function sedDialog(i){const sp=sup();const s=i==null?{cod:'',distrito:''}:sp.seds[i];
 const d=dlg(`<h3>${i==null?'Nueva SED':'Editar SED'}</h3><label>Cod. SED</label><input id="dC" value="${esc(s.cod)}" autocapitalize="characters"><label>Distrito / localidad</label><input id="dD" value="${esc(s.distrito)}"><div class="btns h"><button class="btn sec" id="dX">Cancelar</button>${i!=null?'<button class="btn er" id="dE">Quitar</button>':''}<button class="btn" id="dOk">Guardar</button></div>`);
 $('#dX').onclick=()=>d.close();if(i!=null)$('#dE').onclick=()=>{sp.seds.splice(i,1);saveSups();d.close();renderDatos();refreshLists()};
 $('#dOk').onclick=async()=>{const c=$('#dC').value.trim().toUpperCase();if(!c)return;const old=s.cod;s.cod=c;s.distrito=$('#dD').value.trim();if(i==null)sp.seds.push(s);
  else if(old!==c){for(const r of recs().filter(r=>r.sed===old)){r.sed=c;await DB.put(r)}if(sp.sed===old)sp.sed=c}
  for(const r of recs().filter(r=>r.sed===c&&r.distrito!==s.distrito&&s.distrito)){r.distrito=s.distrito;await DB.put(r)}
  await saveSups();d.close();renderDatos();refreshLists();if(!S.editId)resetForm({keepCod:false})}}
$('#bSedAdd').onclick=()=>sedDialog();$('#sedList').onclick=e=>{const b=e.target.closest('[data-sed]');if(b)sedDialog(+b.dataset.sed)};
$('#sedChip').onclick=()=>{const sp=sup();
 if(curTipo()==='MT'){const d=dlg(`<h3>Alimentador en supervisión</h3><div class="hint" style="margin:0 0 8px">Se aplica solo a cada nueva deficiencia MT. El acta F2 se arma por alimentador y por día.</div><input id="dA" list="dlAlim" value="${esc(sp.alim||'')}" placeholder="L14243" autocapitalize="characters"><div class="btns h"><button class="btn sec" id="dX">Cancelar</button><button class="btn" id="dOk">Usar este alimentador</button></div>`);
  $('#dX').onclick=()=>d.close();$('#dOk').onclick=()=>{const c=$('#dA').value.trim().toUpperCase();if(!c)return;sp.alim=c;addAlim(c);saveSups();d.close();if(!S.editId){$('#fSed').value=c;renderSedHint()}refreshLists()};return}
 const d=dlg(`<h3>SED en supervisión</h3><div class="hint" style="margin:0 0 8px">Se aplica sola a cada nueva deficiencia.</div><select id="dS"><option value="">— elegir —</option>${sp.seds.map(s=>`<option value="${esc(s.cod)}">${esc(s.cod)}${s.distrito?' · '+esc(s.distrito):''}</option>`).join('')}</select><label>o escribir una nueva</label><input id="dN" placeholder="0801140E" autocapitalize="characters"><label>Distrito / localidad (si es nueva)</label><input id="dDi" list="dlDist"><div class="btns h"><button class="btn sec" id="dX">Cancelar</button><button class="btn" id="dOk">Usar esta SED</button></div>`);
 $('#dS').value=sp.sed;$('#dX').onclick=()=>d.close();
 $('#dOk').onclick=()=>{const n=$('#dN').value.trim().toUpperCase(),c=n||$('#dS').value;if(!c)return;if(n)ensureSed(n,$('#dDi').value.trim());sp.sed=c;saveSups();d.close();if(!S.editId){$('#fSed').value=c;const o=sedObj(c);$('#fDist').value=o?o.distrito:''}refreshLists()}};
function catDialog(i){const c=i==null?{cod:'',tipo:curTipo(),comp:'',desc:'',crit:'',norma:''}:S.cat[i];
 const d=dlg(`<h3>${i==null?'Nueva tipificación':'Tipificación '+esc(c.cod)}</h3><div class="row"><div><label>Código</label><input id="dC" value="${esc(c.cod)}" inputmode="numeric"></div><div><label>Tipo</label><select id="dT">${['CE','EBT','CBT','MT'].map(t=>`<option ${t===c.tipo?'selected':''}>${t}</option>`).join('')}</select></div></div><label>Texto corto (va al Excel/anexo)</label><textarea id="dD">${esc(c.desc)}</textarea><label>Variantes de texto (una por línea)</label><textarea id="dV">${esc((c.vars||[]).join('\n'))}</textarea><label>Criterio de identificación</label><textarea id="dCr">${esc(c.crit||'')}</textarea><label class="tg"><input type="checkbox" id="dDS" ${c.ds?'checked':''}> Pide distancia medida (DS)</label><div class="btns h"><button class="btn sec" id="dX">Cancelar</button>${i!=null?'<button class="btn er" id="dE">Eliminar</button>':''}<button class="btn" id="dOk">Guardar</button></div>`);
 $('#dX').onclick=()=>d.close();if(i!=null)$('#dE').onclick=()=>{S.cat.splice(i,1);saveCat();d.close();renderCat();fillTip()};
 $('#dOk').onclick=()=>{const cod=$('#dC').value.trim(),desc=$('#dD').value.trim();if(!cod||!desc){toast('Complete código y texto');return}
  const vars=$('#dV').value.split('\n').map(x=>x.trim()).filter(Boolean),o={...c,cod,tipo:$('#dT').value,desc,crit:$('#dCr').value.trim()};if(vars.length)o.vars=vars;else delete o.vars;o.ds=$('#dDS').checked;
  if(i==null)S.cat.push(o);else S.cat[i]=o;S.cat.sort((a,b)=>a.cod.localeCompare(b.cod));saveCat();d.close();renderCat();fillTip()}}
$('#bCatAdd').onclick=()=>catDialog();$('#catList').onclick=e=>{const b=e.target.closest('[data-cat]');if(b)catDialog(+b.dataset.cat)};
$('#bCatReset').onclick=async()=>{if(!(await ask('¿Restaurar el catálogo oficial?','Se perderán las ediciones hechas al catálogo (los registros no cambian).')))return;S.cat=JSON.parse(JSON.stringify(CAT0));saveCat();renderCat();fillTip()};

/* Importar base de suministros */
const cellVal=v=>{if(v==null)return'';if(v instanceof Date)return v.toISOString().slice(0,10);if(typeof v==='object'){if(v.richText)return v.richText.map(x=>x.text).join('');if('result'in v)return cellVal(v.result);if('text'in v)return cellVal(v.text);return String(v)}return String(v).trim()};
const RX={sum:/^\s*suministro\s*$|n[°º.]?\s*sumin|nro\.?\s*sum|cod.*sumin/i,dir:/direcci[oó]n|domicilio/i,tit:/titular|nombre|raz[oó]n/i,med:/n[uú]mero de medidor|medidor/i,ubi:/ubigeo/i,sis:/sistema/i};
$('#bA4').onclick=()=>$('#inA4').click();
$('#inA4').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;toast('Leyendo archivo…',20000);
 try{let header,iter;
  if(/\.xlsx$/i.test(f.name)){const wb=new ExcelJS.Workbook();await wb.xlsx.load(await f.arrayBuffer());const ws=[...wb.worksheets].sort((a,b)=>b.actualRowCount-a.actualRowCount)[0];const rows=[];ws.eachRow((row)=>rows.push(Array.from(row.values.slice(1),cellVal)));
   let hr=0;rows.slice(0,25).forEach((r,i)=>{if(r.some(c=>RX.sum.test(c))&&hr===0)hr=i});header=rows[hr];iter=rows.slice(hr+1)}
  else{const txt=await f.text();const lines=txt.split(/\r?\n/);const sep=(lines[0].match(/\t/g)||[]).length?'\t':((lines[0].match(/;/g)||[]).length>(lines[0].match(/,/g)||[]).length?';':',');
   header=lines[0].split(sep).map(x=>x.replace(/^"|"$/g,'').trim());iter={[Symbol.iterator]:function*(){for(let i=1;i<lines.length;i++)if(lines[i])yield lines[i].split(sep).map(x=>x.replace(/^"|"$/g,'').trim())}}}
  const idx=k=>header.findIndex(h=>RX[k].test(h));const I={sum:idx('sum'),dir:idx('dir'),tit:idx('tit'),med:idx('med'),ubi:idx('ubi'),sis:idx('sis')};
  if(I.tit===I.dir)I.tit=header.findIndex((h,i)=>i!==I.dir&&RX.tit.test(h));
  if(I.sum<0||I.dir<0)throw new Error('No se encontraron las columnas «Suministro» y «Dirección».');
  const onlyL=$('#optLoreto').checked,out=[];const cl=s=>String(s||'').replace(/\s+/g,' ').trim();
  for(const r of iter){const s=String(r[I.sum]||'').replace(/\D/g,'').replace(/^0+/,'');if(!s)continue;const ub=I.ubi>=0?cl(r[I.ubi]):'';if(onlyL&&I.ubi>=0&&!ub.startsWith('16'))continue;
   out.push([s,cl(r[I.dir]),I.tit>=0?cl(r[I.tit]):'',I.med>=0?cl(r[I.med]):'',ub,I.sis>=0?cl(r[I.sis]):''].join('\t'))}
  if(!out.length)throw new Error('No se encontraron suministros'+(onlyL?' de Loreto':''));
  const text=out.join('\n');S.a4=new SumDB(text);S.a4meta={nombre:f.name+' · '+new Date().toLocaleDateString('es-PE'),count:S.a4.size};await DB.set('sumdbText',text);await DB.set('sumdbMeta',S.a4meta);renderDatos();toast(`Base actualizada: ${S.a4.size.toLocaleString('es-PE')} suministros`)}
 catch(err){console.error(err);dlgMsg('No se pudo importar',err.message||String(err))}};
$('#bA4Clear').onclick=async()=>{await DB.set('sumdbText',null);await DB.set('sumdbMeta',null);S.a4=null;S.a4meta=null;await loadSumDB();renderDatos();toast('Se usa la base incluida')};

/* ================= Plan del anexo ================= */
function buildPlan(){const items=[{t:'cover'}];let n=0;const R=recs();
 for(const tipo of ['CE','EBT','CBT','MT']){const rs=R.filter(r=>r.tipo===tipo).sort((a,b)=>(a.ts||0)-(b.ts||0));if(!rs.length)continue;
  if(tipo==='CE')items.push({t:'section',title:'Panel de deficiencias de Conexiones Eléctricas'});
  for(const sed of [...new Set(rs.map(r=>r.sed))]){items.push({t:'sed',tipo,sed});const g=rs.filter(r=>r.sed===sed);for(let i=0;i<g.length;i+=2)items.push({t:'page',recs:g.slice(i,i+2).map(r=>({r,n:++n}))})}}
 return items}
function planNumbers(){const m=new Map();buildPlan().forEach(i=>i.t==='page'&&i.recs.forEach(x=>m.set(x.r.id,x.n)));return m}
const flat=plan=>plan.filter(i=>i.t==='page').flatMap(i=>i.recs);
const bytes=async r=>r.foto?new Uint8Array(await r.foto.arrayBuffer()):null;
function problems(){const p=[];recs().forEach(r=>{if(!r.foto)p.push(`Falta foto: ${r.cod} (${r.tip})`);if(!r.ubic)p.push(`Sin ubicación: ${r.cod}`)});return p}
function renderExp(){const sp=sup();$('#xAnexo').value=sp.anexo;$('#xTitulo').value=sp.titulo;const R=recs();
 const by={};R.forEach(r=>{(by[r.sed]=by[r.sed]||{CE:0,EBT:0,CBT:0,MT:0})[r.tipo]++});const pr=problems();
 $('#resumen').innerHTML=`<div class="mut" style="margin-bottom:6px">${esc(sp.nombre)}</div><div class="kpi"><div><b>${R.length}</b><span>deficiencias</span></div><div><b>${R.filter(r=>r.foto).length}</b><span>con foto</span></div><div><b>${Object.keys(by).length}</b><span>SED</span></div></div>`+
  (R.length?`<table class="t" style="margin-top:10px"><tr><th>SED</th><th>CE</th><th>EBT</th><th>CBT</th><th>MT</th></tr>${Object.entries(by).map(([s,v])=>`<tr><td><b>${esc(s)}</b></td><td>${v.CE}</td><td>${v.EBT}</td><td>${v.CBT}</td><td>${v.MT}</td></tr>`).join('')}</table>`:'<div class="mut" style="margin-top:8px">No hay registros para exportar.</div>')+
  (pr.length?`<div class="warn"><b>Revisar antes de exportar:</b><ul>${pr.slice(0,8).map(x=>`<li>${esc(x)}</li>`).join('')}${pr.length>8?`<li>… y ${pr.length-8} más</li>`:''}</ul></div>`:'')}
['xAnexo','xTitulo'].forEach(id=>$('#'+id).oninput=()=>{const sp=sup();sp.anexo=$('#xAnexo').value.trim()||'ANEXO 2';sp.titulo=$('#xTitulo').value.trim()||'Panel Fotográfico de las Deficiencias';saveSups()});
async function guard(fn,msg){if(!recs().length){toast('No hay deficiencias registradas');return}toast(msg,15000);try{await fn()}catch(e){console.error(e);dlgMsg('Error al generar',e.message||String(e))}}

/* ================= Georreferencia del punto ================= */
function supvDatalist(){let names=[];try{const st=JSON.parse(localStorage.getItem('osi_scrcm_state_v2')||'{}');names=(st.supervisores||[]).map(x=>x.name).filter(Boolean)}catch(e){}
 names=[...new Set([...names,...S.sups.map(x=>x.supervisor).filter(Boolean)])];return `<datalist id="dlSupv">${names.map(n=>`<option value="${esc(n)}">`).join('')}</datalist>`}
function curPt(){if(S.ptManual)return S.ptManual;if(S.foto&&S.foto.lat!=null&&S.foto.isNew!==false)return{lat:S.foto.lat,lon:S.foto.lon,src:S.foto.gsrc};if(S.gps&&Date.now()-S.gps.t<180000)return{lat:S.gps.lat,lon:S.gps.lon,src:'GPS del teléfono'};return null}
function renderGeo(){const b=$('#geoBox');if(!b)return;const p=curPt();
 b.innerHTML=`<b>📌 Georreferencia del punto:</b> ${p?`${esc(utm(p.lat,p.lon).txt)} <span class="mut">(${esc(p.src)})</span>`:'<span class="bad">sin coordenadas aún</span>'}<div class="b"><button type="button" class="btn sec sm" id="bPtGps">📍 Fijar con GPS actual</button><button type="button" class="btn sec sm" id="bPtUtm">✎ Escribir UTM</button>${S.ptManual?'<button type="button" class="btn sec sm" id="bPtAuto">Automático</button>':''}</div>`;
 $('#bPtGps').onclick=fixGPS;$('#bPtUtm').onclick=utmDialog;
 const a=$('#bPtAuto');if(a)a.onclick=async()=>{S.ptManual=null;await restamp();renderGeo()};autoSedGeo()}
function startGPSGeo(){if(gpsWatch==null)startGPS()}

/* ================= Mapa Observaciones ================= */
const TCOL={CE:'#D32F2F',EBT:'#1E5AA8',CBT:'#8E24AA',MT:'#EF6C00'};
let MAP=null,mapLayer=null;
function initLeaflet(){if(MAP||typeof L==='undefined')return;
 if(L.Icon&&L.Icon.Default)L.Icon.Default.imagePath='vendor/images/';
 MAP=L.map('mapObs',{zoomControl:true}).setView([-3.75,-73.25],7);
 // Misma configuración de capas que «Cambio de medidores»
 const baseLayers={
  'Calles (Esri)':L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{attribution:'Tiles © Esri',maxZoom:19}),
  'Satélite (Esri)':L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{attribution:'Tiles © Esri',maxZoom:19}),
  'Topográfico (Esri)':L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',{attribution:'Tiles © Esri',maxZoom:19}),
  'OpenStreetMap':L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:19})};
 baseLayers['Calles (Esri)'].addTo(MAP);L.control.layers(baseLayers,null,{position:'bottomright',collapsed:true}).addTo(MAP);
 const Loc=L.Control.extend({options:{position:'topleft'},onAdd(){const d=L.DomUtil.create('div','leaflet-bar');d.innerHTML='<a href="#" title="Mi ubicación" style="font-size:18px;font-weight:700;color:#1E5AA8">◎</a>';d.onclick=e=>{e.preventDefault();verMe()};return d}});MAP.addControl(new Loc());
 const Fol=L.Control.extend({options:{position:'topleft'},onAdd(){const d=L.DomUtil.create('div','leaflet-bar');d.innerHTML='<a href="#" id="mpFollowBtn" title="Seguir mi ubicación" style="font-size:16px;background:#fff;color:#1E5AA8">🧭</a>';L.DomEvent.disableClickPropagation(d);d.onclick=e=>{e.preventDefault();setFollow(!meFollow);toast(meFollow?'Siguiendo su ubicación':'Seguimiento desactivado')};return d}});MAP.addControl(new Fol());MAP.on('dragstart',()=>{if(meFollow){setFollow(false);toast('Seguimiento desactivado (movió el mapa)')}});
 mapLayer=L.layerGroup().addTo(MAP)}
const ptId=r=>`${r.supId}-${r.id}`;
function myPoints(scope){const nums=planNumbers();const list=scope==='sup'?recs():S.all;
 return list.filter(r=>r.lat!=null).map(r=>{const sp=S.sups.find(x=>x.id===r.supId)||{};return{id:ptId(r),rid:r.id,own:true,item:r.supId===S.cfg.supId?nums.get(r.id):null,supervision:sp.nombre||'',supervisor:sp.supervisor||'',tipo:r.tipo,tpunto:isMT(r)?r.tpunto:'',sed:r.sed,alim:isMT(r)?r.sed:undefined,distrito:r.distrito,cod:isMT(r)&&r.defCod?r.defCod:r.cod,tip:r.tip,desc:r.desc,ubic:r.ubic,fecha:r.fecha||r.ts,lat:r.lat,lon:r.lon,foto:r.foto}})}
function mapPoints(){const src=$('#mpSrc').value,t=$('#mpTipo').value,sv=$('#mpSupv').value;let pts=[];
 if(src==='sup')pts=myPoints('sup');else if(src==='mias')pts=myPoints('all');else if(src==='todo')pts=[...myPoints('all'),...S.ext];else pts=S.ext.slice();
 return pts.filter(p=>(!t||p.tipo===t)&&(!sv||p.supervisor===sv))}
function renderMap(){
 const all=[...myPoints('all'),...S.ext];const sel=$('#mpSupv'),cur=sel.value;sel.innerHTML='<option value="">Todos los supervisores</option>'+[...new Set(all.map(p=>p.supervisor||''))].filter(Boolean).map(n=>`<option>${esc(n)}</option>`).join('');sel.value=cur;
 const exts=[...new Set(S.ext.map(p=>p.archivo))];$('#mpExtList').innerHTML=S.ext.length?`Importados: <b>${S.ext.length}</b> puntos de ${exts.length} archivo(s) (${esc(exts.join(', '))}) · <a href="#" id="mpClr">quitar importados</a>`:'Aún no hay puntos importados de otros supervisores.';
 const c=$('#mpClr');if(c)c.onclick=async e=>{e.preventDefault();if(!(await ask('¿Quitar los puntos importados?','Sus propios registros no se tocan.')))return;S.ext=[];await DB.set('extPts',[]);renderMap()};
 if(typeof L==='undefined'){$('#mpInfo').innerHTML='<span class="bad">No se encontró Leaflet (carpeta vendor/).</span>';return}
 initLeaflet();drawPoints(false);setTimeout(()=>{MAP.invalidateSize();drawPoints(true);startGPS();updateMe();muMapDraw(!!(S.mu&&$('#mpMu').checked)||!mapPoints().length||!!S.muFocus)},120)}
function drawPoints(fit){mapLayer.clearLayers();const pts=mapPoints(),drag=$('#mpDrag').checked;const sinGeo=recs().filter(r=>r.lat==null).length;
 $('#mpInfo').innerHTML=`${pts.length} puntos en el mapa${sinGeo?` · <span class="bad">${sinGeo} registros de esta supervisión sin georreferencia</span>`:''}`;
 const ll=[];
 const hideReg=S.mu&&$('#mpMu')&&$('#mpMu').checked;
 for(const p of pts){if(hideReg&&p.own&&isReg(S.all.find(x=>x.id===p.rid)))continue;const col=TCOL[p.tipo]||'#555';
  const html=p.own?`<div style="width:16px;height:16px;border-radius:50%;background:${col};border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.45)"></div>`:`<div style="width:16px;height:16px;border-radius:50%;background:#fff;border:4px solid ${col};box-shadow:0 1px 4px rgba(0,0,0,.45)"></div>`;
  const m=L.marker([p.lat,p.lon],{icon:p.tpunto==='SED'?triIcon(col,20):L.divIcon({className:'',html,iconSize:[16,16],iconAnchor:[8,8]}),draggable:drag&&p.own}).addTo(mapLayer);
  m.bindPopup(()=>{const u=utm(p.lat,p.lon);let img='';if(p.foto){const url=URL.createObjectURL(p.foto);img=`<img src="${url}">`;setTimeout(()=>URL.revokeObjectURL(url),60000)}
   return `<div class="pop"><b>${p.item?'Foto '+pad2(p.item)+' · ':''}${esc(p.cod)}</b> <span style="color:${col};font-weight:700">${esc(p.tipo)} ${esc(p.tip)}</span><br>${esc(p.desc)}<br><span style="color:#667">${esc(p.ubic||'')}</span><br>${p.alim?'Alim.':'SED'} ${esc(p.sed)} · ${esc(p.distrito||'')}<br>${esc(p.supervisor||'')}${p.supervision?' · '+esc(p.supervision):''}<br>${p.fecha?esc(fmtFecha(new Date(p.fecha))):esc(p.fechaTxt||'')}<br><span style="color:#667">${u.txt}</span>${p.own&&p.item?`<br><a href="#" data-edit="${p.rid}">Editar registro</a>`:''}${img}</div>`});
  if(p.own)m.on('dragend',async()=>{const r=S.all.find(x=>x.id===p.rid);const q=m.getLatLng();r.lat=q.lat;r.lon=q.lng;r.utm=utm(q.lat,q.lng).txt;r.gsrc='ajustado en mapa';await DB.put(r);toast('Ubicación actualizada: '+r.utm)});
  ll.push([p.lat,p.lon])}
 if(fit&&ll.length)MAP.fitBounds(ll,{padding:[30,30],maxZoom:17})}
['#mpSrc','#mpTipo','#mpSupv'].forEach(s=>$(s).onchange=()=>drawPoints(true));$('#mpDrag').onchange=()=>drawPoints(false);
document.addEventListener('click',e=>{const a=e.target.closest('[data-edit]');if(a){e.preventDefault();editRec(+a.dataset.edit||a.dataset.edit)}});

/* Tabla de georreferencia (compartida por Excel del anexo, exportar puntos y consolidado) */
const GEO_H=['ID punto','Item','Supervisión','Supervisor','Tipo','Cod. SED','Distrito','Código de la Instalación','Tipificación','Descripción','Ubicación','Fecha y hora','Latitud','Longitud','Zona UTM','Este (m)','Norte (m)'];
function geoRows(pts){return pts.map(p=>{const u=utm(p.lat,p.lon);return[p.id,p.item||'',p.supervision,p.supervisor,p.tipo,p.sed,p.distrito,/^\d+$/.test(p.cod)?Number(p.cod):p.cod,p.tip,p.desc,p.ubic,p.fecha?fmtFecha(new Date(p.fecha)):(p.fechaTxt||''),+p.lat.toFixed(7),+p.lon.toFixed(7),`${u.zone}${u.band}`,u.e,u.n]})}
function addGeoSheet(wb,pts,name='Georreferencia'){const ws=wb.addWorksheet(name);const bd={top:{style:'thin'},left:{style:'thin'},bottom:{style:'thin'},right:{style:'thin'}};
 ws.addRow(GEO_H);ws.getRow(1).eachCell(c=>{c.font={bold:true};c.alignment={horizontal:'center',vertical:'middle',wrapText:true};c.border=bd;c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFD9E1F2'}}});ws.getRow(1).height=32;
 geoRows(pts).forEach(r=>{const row=ws.addRow(r);row.eachCell({includeEmpty:true},c=>c.border=bd)});
 [26,6,26,24,6,11,20,16,10,48,34,24,12,12,9,10,11].forEach((w,i)=>ws.getColumn(i+1).width=w);ws.views=[{state:'frozen',ySplit:1}];ws.autoFilter={from:{row:1,column:1},to:{row:pts.length+1,column:GEO_H.length}};return ws}
async function exportMine(){const pts=myPoints('sup');if(!pts.length){toast('No hay puntos georreferenciados en esta supervisión');return}
 const wb=new ExcelJS.Workbook();addGeoSheet(wb,pts);const buf=await wb.xlsx.writeBuffer();
 await shareOrDl(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),`Puntos_P228_${safe(sup().supervisor||'supervisor')}_${safe(sup().nombre)}.xlsx`,'Puntos P-228')}
function kml(pts){const x=s=>String(s??'').replace(/[<&>]/g,c=>({'<':'&lt;','&':'&amp;','>':'&gt;'}[c]));const sty=Object.entries(TCOL).map(([t,c])=>`<Style id="${t}"><IconStyle><color>ff${c.slice(5,7)}${c.slice(3,5)}${c.slice(1,3)}</color><scale>0.9</scale><Icon><href>http://maps.google.com/mapfiles/kml/shapes/placemark_circle.png</href></Icon></IconStyle></Style>`).join('');
 return `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>Observaciones P-228</name>${sty}${pts.map(p=>`<Placemark><name>${x(p.cod)} · ${x(p.tip)}</name><styleUrl>#${x(p.tipo)}</styleUrl><description>${x(p.desc)} | ${x(p.ubic)} | SED ${x(p.sed)} | ${x(p.supervisor)} | ${x(p.supervision)}</description><Point><coordinates>${p.lon},${p.lat},0</coordinates></Point></Placemark>`).join('')}</Document></kml>`}
async function exportAll(){const pts=[...myPoints('all'),...S.ext];if(!pts.length){toast('No hay puntos');return}
 const seen=new Set(),u=pts.filter(p=>!seen.has(p.id)&&seen.add(p.id));
 const wb=new ExcelJS.Workbook();addGeoSheet(wb,u,'Consolidado');const buf=await wb.xlsx.writeBuffer();const st=stampName(Date.now());
 dl(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),`Consolidado_observaciones_P228_${st}.xlsx`);
 setTimeout(()=>dl(new Blob([kml(u)],{type:'application/vnd.google-earth.kml+xml'}),`Consolidado_observaciones_P228_${st}.kml`),700);toast(`Consolidado: ${u.length} puntos`)}
async function importPts(files){let add=0,skip=0;const known=new Set([...myPoints('all').map(p=>p.id),...S.ext.map(p=>p.id)]);
 for(const f of files){try{
  if(/\.zip$/i.test(f.name)){const z=await JSZip.loadAsync(f);const d=JSON.parse(await z.file('datos.json').async('string'));const sp=d.sup||{};
   for(const r of d.recs){if(r.lat==null)continue;const id=`${sp.id}-${r.id}`;if(known.has(id)){skip++;continue}known.add(id);S.ext.push({id,own:false,supervision:sp.nombre||'',supervisor:sp.supervisor||'',tipo:r.tipo,sed:r.sed,distrito:r.distrito,cod:r.cod,tip:r.tip,desc:r.desc,ubic:r.ubic,fecha:r.fecha||r.ts,lat:r.lat,lon:r.lon,archivo:f.name});add++}continue}
  const wb=new ExcelJS.Workbook();await wb.xlsx.load(await f.arrayBuffer());
  for(const ws of wb.worksheets){let hr=0,H=null;ws.eachRow((row,n)=>{if(H)return;const v=row.values.slice(1).map(cellVal);if(v.includes('Latitud')&&v.includes('Longitud')){H=v;hr=n}});if(!H)continue;
   const ix=k=>H.indexOf(k);ws.eachRow((row,n)=>{if(n<=hr)return;const v=row.values.slice(1).map(cellVal);const lat=parseFloat(v[ix('Latitud')]),lon=parseFloat(v[ix('Longitud')]);if(!isFinite(lat)||!isFinite(lon))return;
    const g=k=>ix(k)>=0?v[ix(k)]:'';const id=g('ID punto')||`${f.name}-${n}`;if(known.has(id)){skip++;return}known.add(id);
    S.ext.push({id,own:false,supervision:g('Supervisión'),supervisor:g('Supervisor'),tipo:g('Tipo'),sed:g('Cod. SED'),distrito:g('Distrito'),cod:g('Código de la Instalación'),tip:g('Tipificación'),desc:g('Descripción'),ubic:g('Ubicación'),fechaTxt:g('Fecha y hora'),lat,lon,archivo:f.name});add++})}}
  catch(e){console.error(e);toast('No se pudo leer '+f.name)}}
 await DB.set('extPts',S.ext);$('#mpSrc').value='todo';renderMap();toast(`Importados ${add} puntos${skip?` (${skip} repetidos omitidos)`:''}`)}
$('#mpExpMine').onclick=()=>exportMine().catch(e=>dlgMsg('Error',e.message));
$('#mpExpAll').onclick=()=>exportAll().catch(e=>dlgMsg('Error',e.message));
$('#mpImp').onclick=()=>$('#inPts').click();
$('#inPts').onchange=e=>{const fs=[...e.target.files];e.target.value='';if(fs.length)importPts(fs)};

/* Excel */
async function makeXlsx(){
 const plan=buildExportPlan(),rows=flat(plan);const wb=new ExcelJS.Workbook();const AC=sup().acta&&(sup().acta.codA||sup().acta.patMT)?(()=>{const c=actaCfg(),m=new Map();computeActas().forEach(a=>a.defs.forEach(d=>m.set(d.r.id,{a:nroActaA(c,a),d:a.mt?(d.r.defCod||''):nroDef(c,d.n)})));return m})():null;wb.creator='Supervisión P-228';
 const ws=wb.addWorksheet('Resumen deficiencias');const bd={top:{style:'thin'},left:{style:'thin'},bottom:{style:'thin'},right:{style:'thin'}};
 const H=['Item','Distrito','Cod. SED /\nAlimentador','Tipo \nInstalación\n(EBT/CBT/CE)','Código de la\nInstalación','N.º de\nmedidor','Tipificación','Descripción de la deficiencia','Ubicación','Dirección según\nbase de datos','Fecha y hora\nde la foto','Coordenadas UTM\n(WGS84)','Supervisor','N° Acta','N° Deficiencia','Tipo de punto\n(MT)','Estado\noriginal (MT)','Estado\nconstatado (MT)','DV / DH (MT)','Referencia 2\n(MT)','Comentario (MT)'];
 const W=[8,24.9,13,14,17.6,14,12,60,42,42,22,24,24,30,26,12,13,13,18,18,40];ws.getColumn(1).width=3;H.forEach((h,i)=>{ws.getColumn(i+2).width=W[i];const c=ws.getCell(2,i+2);c.value=h;c.font={bold:true,name:'Calibri',size:11};c.alignment={horizontal:'center',vertical:'middle',wrapText:true};c.border=bd;c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFD9E1F2'}}});
 ws.getRow(2).height=48;
 rows.forEach(({r,n},i)=>{const row=ws.getRow(i+3);const num=/^\d+$/.test(r.cod)?Number(r.cod):r.cod;const ac=AC&&AC.get(r.id);[n,r.distrito,r.sed,r.tipo,num,r.med||'',r.tip,r.desc,r.ubic,dirBase(r),r.fecha?fmtFecha(new Date(r.fecha)):'',r.utm||'',supOf(r).supervisor||'',ac?ac.a:(isMT(r)?'':''),ac?ac.d:(isMT(r)?(r.defCod||''):''),isMT(r)?r.tpunto||'':'',isMT(r)?r.estO||'':'',isMT(r)?r.estV||'':'',isMT(r)?dvdhTxt(r):'',isMT(r)?r.ref2||'':'',isMT(r)?r.coment||'':''].forEach((v,j)=>{const c=row.getCell(j+2);c.value=v;c.border=bd;c.font={name:'Calibri',size:11};const wl=(j>=7&&j<=9)||j===20;c.alignment={vertical:'middle',wrapText:wl,horizontal:wl?'left':'center'}});row.getCell(7).numFmt='@';row.getCell(8).numFmt='@'});
 ws.views=[{state:'frozen',ySplit:2}];ws.autoFilter={from:{row:2,column:2},to:{row:rows.length+2,column:22}};
 // consolidado
 const w2=wb.addWorksheet('Consolidado SED-Alim');const tips=[...new Set(rows.map(x=>x.r.tip))].sort();const seds=[...new Set(rows.map(x=>x.r.sed))];
 w2.getColumn(1).width=3;w2.getColumn(2).width=14;w2.getColumn(3).width=24;const hdr=['Cod. SED / Alim.','Distrito',...tips,'Total'];
 hdr.forEach((h,i)=>{const c=w2.getCell(2,i+2);c.value=h;c.font={bold:true};c.alignment={horizontal:'center'};c.border=bd;c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFD9E1F2'}};if(i>1)w2.getColumn(i+2).width=13});
 const colL=i=>ExcelJS.ColumnLetter?ExcelJS.ColumnLetter(i):String.fromCharCode(64+i);
 seds.forEach((s,ri)=>{const r=ri+3;const sr=rows.filter(x=>x.r.sed===s);w2.getCell(r,2).value=s;w2.getCell(r,3).value=sr[0].r.distrito;
  tips.forEach((t,ci)=>{const col=ci+4;w2.getCell(r,col).value={formula:`COUNTIFS('Resumen deficiencias'!$D:$D,$B${r},'Resumen deficiencias'!$H:$H,"${t}")`,result:sr.filter(x=>x.r.tip===t).length}});
  const tc=tips.length+4;w2.getCell(r,tc).value={formula:`SUM(D${r}:${colL(tc-1)}${r})`,result:sr.length};w2.getCell(r,tc).font={bold:true};
  for(let c=2;c<=tc;c++){w2.getCell(r,c).border=bd;if(c>3)w2.getCell(r,c).alignment={horizontal:'center'}}});
 const tr=seds.length+3;w2.getCell(tr,2).value='TOTAL';w2.getCell(tr,2).font={bold:true};
 for(let c=4;c<=tips.length+4;c++){const L=colL(c);const tot=c===tips.length+4?rows.length:rows.filter(x=>x.r.tip===tips[c-4]).length;w2.getCell(tr,c).value={formula:`SUM(${L}3:${L}${tr-1})`,result:tot};w2.getCell(tr,c).font={bold:true};w2.getCell(tr,c).alignment={horizontal:'center'}}
 for(let c=2;c<=tips.length+4;c++)w2.getCell(tr,c).border=bd;
 addGeoSheet(wb,expPoints());
 const buf=await wb.xlsx.writeBuffer();dl(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),fname('Resumen_deficiencias','xlsx'))}

/* Word */
async function makeDocx(){
 const D=window.docx,plan=buildExportPlan(),mm=D.convertMillimetersToTwip,kids=[];
 const none={style:D.BorderStyle.NONE,size:0,color:'FFFFFF'},nb={top:none,bottom:none,left:none,right:none},one={style:D.BorderStyle.SINGLE,size:4,color:'000000'},ab={top:one,bottom:one,left:one,right:one};
 const run=(t,o={})=>new D.TextRun({text:t,font:'Calibri',size:o.size||20,bold:!!o.b});
 const sp=(h,pb)=>new D.Paragraph({pageBreakBefore:!!pb,spacing:{before:0,after:0,line:mm(h),lineRule:D.LineRuleType.EXACT},children:[new D.TextRun({text:'',size:2})]});
 const ctr=(t,o={})=>new D.Paragraph({alignment:D.AlignmentType.CENTER,spacing:{before:0,after:o.after||0},children:[new D.TextRun({text:t,font:o.font||'Calibri',size:o.size||32,bold:true})]});
 let first=true;
 const tcell=(txt,w,o={})=>new D.TableCell({width:{size:w,type:D.WidthType.DXA},borders:ab,verticalAlign:D.VerticalAlign.CENTER,margins:{left:70,right:70,top:30,bottom:30},children:[new D.Paragraph({alignment:o.left?D.AlignmentType.LEFT:D.AlignmentType.CENTER,spacing:{before:0,after:0},children:String(txt??'').split('\n').map((l,i)=>new D.TextRun({text:l,font:'Calibri',size:20,bold:o.b,break:i?1:0}))})]});
 for(const it of plan){const pb=!first;first=false;
  if(it.t==='cover'){kids.push(sp(100),ctr(sup().anexo,{after:200}),ctr(sup().titulo))}
  else if(it.t==='section')kids.push(sp(108,pb),ctr(it.title));
  else if(it.t==='sed')kids.push(sp(92,pb),ctr(it.mt?'ALIMENTADOR':it.tipo==='CE'?'COD SED':`DEFICIENCIAS ${it.tipo} SED`,{size:80,font:'Times New Roman',after:300}),ctr(it.sed,{size:it.mt&&it.sed.length>9?104:144,font:'Times New Roman'}));
  else{
   // Una página = una tabla con 2 filas de ALTO EXACTO (como el modelo): así Word siempre pone 2 fotos por hoja
   const P0={before:0,after:0};
   kids.push(new D.Paragraph({pageBreakBefore:true,spacing:{before:0,after:mm(6)},children:[new D.TextRun({text:'',size:2})]}));
   const rowsT=[];
   it.recs.forEach(({r,n},k)=>{
    let img;
    if(r.foto){const px=v=>Math.round(v/25.4*96);img=new D.Paragraph({alignment:D.AlignmentType.RIGHT,spacing:P0,children:[new D.ImageRun({type:'jpg',data:(BYTES.get(r.id).u||BYTES.get(r.id)),transformation:(()=>{const o=BYTES.get(r.id);if(o&&o.ar){const b=fitBox(o.ar,DH,85);return{width:px(b.w),height:px(b.h)}}return{width:px(DW),height:px(DH)}})()})]})}
    else img=new D.Paragraph({alignment:D.AlignmentType.CENTER,spacing:P0,children:[run('Sin foto')]});
    const L=anexoRows(r,n,true);
    const hm=[7,7,7,11,10,7,13,7,37];
    const inner=new D.Table({width:{size:4245,type:D.WidthType.DXA},columnWidths:[1885,2360],borders:{top:one,bottom:one,left:one,right:one,insideHorizontal:one,insideVertical:one},rows:L.map(([a,b],i)=>new D.TableRow({height:{value:mm(hm[i]),rule:D.HeightRule.ATLEAST},children:[tcell(a,1885,{b:true}),tcell(b,2360,{left:i===8})]}))});
    if(k===1)rowsT.push(new D.TableRow({height:{value:mm(8),rule:D.HeightRule.EXACT},children:[new D.TableCell({borders:nb,columnSpan:2,children:[new D.Paragraph({spacing:P0,children:[new D.TextRun({text:'',size:2})]})]})]}));
    rowsT.push(new D.TableRow({cantSplit:true,height:{value:mm(112),rule:D.HeightRule.EXACT},children:[
     new D.TableCell({width:{size:mm(87),type:D.WidthType.DXA},borders:nb,margins:{right:mm(2)},verticalAlign:D.VerticalAlign.CENTER,children:[img]}),
     new D.TableCell({width:{size:4245,type:D.WidthType.DXA},borders:nb,verticalAlign:D.VerticalAlign.TOP,children:[inner,new D.Paragraph({spacing:P0,children:[new D.TextRun({text:'',size:2})]})]})]}))});
   kids.push(new D.Table({width:{size:mm(162),type:D.WidthType.DXA},columnWidths:[mm(87),4245],borders:{top:none,bottom:none,left:none,right:none,insideHorizontal:none,insideVertical:none},rows:rowsT}))}}
 const doc=new D.Document({creator:'Supervisión P-228',title:sup().titulo,sections:[{properties:{page:{size:{width:mm(210),height:mm(297)},margin:{top:1417,right:1274,bottom:993,left:1418}}},children:kids}]});
 dl(await D.Packer.toBlob(doc),fname(`Anexo_${anxN(sup().anexo)}_Panel_fotografico`,'docx'))}
const BYTES=new Map(),DW=58,DH=106;
async function loadBytes(){BYTES.clear();for(const r of expList())if(r.foto)BYTES.set(r.id,S.cfg.fotoFit==='cover'?await coverBytes(r,DW,DH):await fitBytes(r))}
$('#xXlsx').onclick=()=>guard(makeXlsx,'Generando Excel…');
$('#xPdf').onclick=()=>guard(makePDF,'Generando PDF…');
$('#xDocx').onclick=()=>guard(async()=>{await loadBytes();await makeDocx()},'Generando Word…');
$('#xAll').onclick=()=>{const c=actaCfg();if(!c.codA){abrirActas();toast('Complete la cabecera de las actas y toque «Generar todo»')}else generarTodo()};
$('#xActas').onclick=abrirActas;


/* ================= v29: utilidades nuevas ================= */
const TORD={CE:0,EBT:1,CBT:2,MT:3};
const dupKey=r=>{if(r.tipo==='MT'&&r.mReg)return `MR|${String(r.defCod||'#'+(r.id??r.ts??Math.random())).trim().toUpperCase()}`;if(r.tipo==='MT'&&r.alim!=null){const k=String(r.cod||'').trim()?'P'+String(r.cod).trim().toUpperCase():String(r.defCod||'').trim()?'D'+String(r.defCod).trim().toUpperCase():'#'+(r.id??r.ts??Math.random());return `MT|${r.sed}|${k}|${r.tip}`}return `${r.tipo}|${String(r.cod||'').trim().replace(/^0+/,'').toUpperCase()}|${r.tip}`};
function ask3(t,m,a1,a2,no='Cancelar'){return new Promise(res=>{const d=dlg(`<h3>${esc(t)}</h3>${m?`<p>${esc(m)}</p>`:''}<div class="btns"><button class="btn" id="d1">${esc(a1)}</button><button class="btn sec" id="d2">${esc(a2)}</button><button class="btn sec" id="dNo">${esc(no)}</button></div>`);$('#d1').onclick=()=>{d.close();res(1)};$('#d2').onclick=()=>{d.close();res(2)};$('#dNo').onclick=()=>{d.close();res(0)}})}

/* --- GPS en el momento + UTM manual --- */
async function restamp(){if(S.fotoSrc){try{S.foto=await procFoto(S.fotoSrc);showFoto();saveDraft()}catch(e){}}}
function fixGPS(){if(!navigator.geolocation){dlgMsg('GPS no disponible','Este navegador no permite obtener la ubicación. Use «Escribir UTM».');return}
 const b=$('#bPtGps');if(b){b.disabled=true;b.textContent='⏳ Obteniendo ubicación…'}
 navigator.geolocation.getCurrentPosition(async p=>{S.gps={lat:p.coords.latitude,lon:p.coords.longitude,acc:p.coords.accuracy,t:Date.now()};S.gpsErr=null;
  S.ptManual={lat:S.gps.lat,lon:S.gps.lon,src:`GPS fijado (±${Math.round(p.coords.accuracy)} m)`};await restamp();renderGeo();renderGPS();toast('Ubicación fijada: '+utm(S.gps.lat,S.gps.lon).txt)},
 e=>{renderGeo();const ios=/iPhone|iPad/.test(navigator.userAgent);
  const msg=e.code===1?(ios?'Permiso de ubicación denegado. En el iPhone: Ajustes → Privacidad y seguridad → Localización → (su navegador) → «Mientras se usa la app» y active «Ubicación exacta». Luego recargue la página.':'Permiso de ubicación denegado. Toque el candado junto a la dirección → Permisos → Ubicación → Permitir, y active la ubicación del teléfono.'):e.code===3?'El GPS no respondió a tiempo. Salga al aire libre, espere unos segundos e intente de nuevo, o use «Escribir UTM».':'No se pudo obtener la ubicación ('+(e.message||e.code)+'). Active la ubicación del teléfono o use «Escribir UTM».';
  dlgMsg('No se obtuvo la ubicación',msg)},{enableHighAccuracy:true,timeout:25000,maximumAge:0})}
function utmInv(zone,E,N,south=true){const a=6378137,f=1/298.257223563,k0=.9996,e2=f*(2-f),ep2=e2/(1-e2),e1=(1-Math.sqrt(1-e2))/(1+Math.sqrt(1-e2));
 const x=E-500000,y=south?N-10000000:N,M=y/k0,mu=M/(a*(1-e2/4-3*e2*e2/64-5*e2**3/256));
 const p1=mu+(3*e1/2-27*e1**3/32)*Math.sin(2*mu)+(21*e1*e1/16-55*e1**4/32)*Math.sin(4*mu)+(151*e1**3/96)*Math.sin(6*mu)+(1097*e1**4/512)*Math.sin(8*mu);
 const N1=a/Math.sqrt(1-e2*Math.sin(p1)**2),T1=Math.tan(p1)**2,C1=ep2*Math.cos(p1)**2,R1=a*(1-e2)/Math.pow(1-e2*Math.sin(p1)**2,1.5),D=x/(N1*k0);
 const lat=p1-(N1*Math.tan(p1)/R1)*(D*D/2-(5+3*T1+10*C1-4*C1*C1-9*ep2)*D**4/24+(61+90*T1+298*C1+45*T1*T1-252*ep2-3*C1*C1)*D**6/720);
 const lon=(D-(1+2*T1+C1)*D**3/6+(5-2*C1+28*T1-3*C1*C1+8*ep2+24*T1*T1)*D**5/120)/Math.cos(p1);
 return{lat:lat*180/Math.PI,lon:((zone-1)*6-180+3)+lon*180/Math.PI}}
function utmDialog(){const p=curPt();const u=p?utm(p.lat,p.lon):null;
 const d=dlg(`<h3>Escribir coordenadas UTM (WGS84)</h3><div class="row"><div><label>Zona</label><select id="dZ"><option value="18">18 M (Iquitos, Yurimaguas, Nauta…)</option><option value="19">19 M (Caballococha, Islandia…)</option></select></div></div><div class="row"><div><label>Este (m)</label><input id="dE" inputmode="numeric" value="${u?u.e:''}" placeholder="694319"></div><div><label>Norte (m)</label><input id="dN" inputmode="numeric" value="${u?u.n:''}" placeholder="9585396"></div></div><div class="hint">Loreto está en el hemisferio sur (banda M).</div><div class="btns h"><button class="btn sec" id="dX">Cancelar</button><button class="btn" id="dOk">Usar estas coordenadas</button></div>`);
 if(u)$('#dZ').value=String(u.zone);$('#dX').onclick=()=>d.close();
 $('#dOk').onclick=async()=>{const E=+$('#dE').value.replace(',','.'),N=+$('#dN').value.replace(',','.'),Z=+$('#dZ').value;
  if(!(E>100000&&E<900000&&N>8800000&&N<10000000)){toast('Revise: Este entre 100000 y 900000; Norte entre 8800000 y 10000000');return}
  const g=utmInv(Z,E,N);S.ptManual={lat:g.lat,lon:g.lon,src:'UTM ingresado a mano'};d.close();await restamp();renderGeo()}}

/* --- SED automática --- */
function renderSedHint(){const h=$('#sedHint');if(!h)return;if(curTipo()==='MT'){h.innerHTML=alimHint();return}const el=$('#fSed'),src=el.dataset.src||'',v=el.value.trim();
 let t=src?`SED: ${esc(src)}`:'';if(v&&SEDS.set.size&&!SEDS.set.has(v))t+=` <span class="bad">· código no encontrado en la lista de subestaciones</span>`;
 const sp=sup();if(v&&sp&&sp.sed&&v!==sp.sed&&/base|aprox/.test(src))t+=` <span class="mut">· distinta a la SED en supervisión (${esc(sp.sed)})</span>`;h.innerHTML=t}
function setSedAuto(sed,src){if(curTipo()==='MT')return;const el=$('#fSed');if(el.dataset.auto==='0'&&el.value)return;el.value=sed;el.dataset.auto='1';el.dataset.src=src;const o=sedObj(sed);if(o&&o.distrito)$('#fDist').value=o.distrito;renderSedHint()}
function autoSedGeo(){if(curTipo()==='MT')return;const el=$('#fSed');if(el.dataset.auto==='0'&&el.value)return;if(curTipo()==='CE'&&S.sedBy)return;
 const p=curPt();if(!p)return;const q=SEDS.near(p.lat,p.lon);if(q)setSedAuto(q.sed,`aprox. por cercanía GPS (${q.d} m)`)}
const SEDS={set:new Set(),list:[],ready:false,
 async load(){try{const P=window.SEDPTS;if(!P)return;this.list=P.sub;P.sub.forEach(s=>this.set.add(s[0]));P.seds.forEach(s=>this.set.add(s));
  const bin=atob(P.b64);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  const buf=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();const v=new DataView(buf),n=buf.byteLength/10;
  this.x=new Int32Array(n);this.y=new Int32Array(n);this.s=new Uint16Array(n);this.seds=P.seds;this.grid=new Map();
  for(let i=0;i<n;i++){const x=v.getUint32(i*10,true)+P.x0,y=v.getUint32(i*10+4,true)+P.y0;this.x[i]=x;this.y[i]=y;this.s[i]=v.getUint16(i*10+8,true);const k=(Math.floor(x/200))+'_'+(Math.floor(y/200));let a=this.grid.get(k);if(!a)this.grid.set(k,a=[]);a.push(i)}
  this.ready=true;const dl=$('#dlSedAll');if(dl)dl.innerHTML=[...this.set].sort().map(s=>`<option value="${esc(s)}">`).join('')}catch(e){console.error('SEDPTS',e)}},
 near(lat,lon){if(!this.ready)return null;const u=utm(lat,lon,18);const cx=Math.floor(u.e/200),cy=Math.floor(u.n/200);let best=[];
  for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++){const a=this.grid.get((cx+dx)+'_'+(cy+dy));if(!a)continue;for(const i of a){const d=Math.hypot(this.x[i]-u.e,this.y[i]-u.n);if(d<=400)best.push([d,this.s[i]])}}
  if(!best.length)return null;best.sort((a,b)=>a[0]-b[0]);best=best.slice(0,5);const c={};best.forEach(b=>c[b[1]]=(c[b[1]]||0)+1);
  const top=Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0];return{sed:this.seds[+top],d:Math.round(best[0][0])}}};

/* --- Lista: por supervisión (respaldo de cada supervisor), por SED, duplicadas --- */
function renderList(){const fs=$('#flSup');let sv=fs.value||'cur';
 fs.innerHTML=`<option value="cur">Supervisión actual: ${esc(sup().nombre)}</option>`+S.sups.filter(s=>s.id!==S.cfg.supId).map(s=>`<option value="${s.id}">${esc(s.nombre)}${s.supervisor?' · '+esc(s.supervisor):''} (${S.all.filter(r=>r.supId===s.id).length})</option>`).join('')+`<option value="all">Todas las supervisiones (${S.all.length})</option>`;
 if(![...fs.options].some(o=>o.value===sv))sv='cur';fs.value=sv;
 const R=sv==='all'?S.all:S.all.filter(r=>r.supId===(sv==='cur'?S.cfg.supId:sv));
 const sel=$('#flSed'),cur=sel.value;const seds=[...new Set(R.map(r=>r.sed))].sort();sel.innerHTML='<option value="">Todas las SED / alimentadores</option>'+seds.map(s=>`<option>${esc(s)}</option>`).join('');sel.value=seds.includes(cur)?cur:'';
 const q=$('#flQ').value.toLowerCase(),t=$('#flTipo').value,s=sel.value;
 const numsBy={};const num=r=>{if(!numsBy[r.supId])numsBy[r.supId]=planNumbers(S.all.filter(x=>x.supId===r.supId));return numsBy[r.supId].get(r.id)};
 const cnt={};R.forEach(r=>{const k=dupKey(r);cnt[k]=(cnt[k]||0)+1});const isDup=r=>cnt[dupKey(r)]>1;
 const rs=R.filter(r=>(!s||r.sed===s)&&(t==='__dup'?isDup(r):(!t||r.tipo===t))&&(!q||[r.cod,r.med,r.desc,r.ubic,r.tip,r.sed,r.defCod,r.coment].join(' ').toLowerCase().includes(q)))
  .sort((a,b)=>a.supId===b.supId?num(a)-num(b):(supOf(a).nombre||'').localeCompare(supOf(b).nombre||''));
 const multi=sv==='all';
 $('#lista').innerHTML=`<div class="mut" style="margin:0 2px 8px">${rs.length} deficiencia(s)${s?' · '+esc(s):''}</div>`+(rs.length?rs.map(r=>`<div class="item" data-id="${r.id}">${r.foto?`<img data-id="${r.id}" alt="">`:'<div class="ph">sin foto</div>'}<div><div class="t">${pad2(num(r))} · ${esc(isMT(r)&&r.defCod?r.defCod+(r.cod?' · '+r.cod:''):r.cod)}${isDup(r)?' <span class="tag dup">DUPLICADA</span>':''}</div><div><span class="tag ${r.tipo}">${r.tipo}</span><span class="tag">${esc(r.tip)}</span><span class="tag">${isMT(r)?'Alim. ':''}${esc(r.sed)}</span>${isMT(r)&&r.estV?`<span class="tag">${esc(r.estV)}</span>`:''}${multi||r.supId!==S.cfg.supId?`<span class="tag">${esc(supOf(r).supervisor||supOf(r).nombre||'')}</span>`:''}${r.lat==null?'<span class="tag dup">sin GPS</span>':''}</div><div class="s">${esc(r.desc)}</div><div class="s">${esc(r.ubic)}</div></div></div>`).join(''):'<div class="card mut">No hay deficiencias para mostrar.</div>');
 listImgs()}
$('#flSup').onchange=()=>{$('#flSed').value='';renderList()};

/* ================= Exportar: varias supervisiones ================= */
function expSel(){let a=(S.cfg.expSel||[]).filter(id=>S.sups.some(x=>x.id===id));if(!a.length)a=[S.cfg.supId];return a}
function expAll(){const sel=expSel();return S.all.filter(r=>sel.includes(r.supId))}
function expDups(){const g={};expAll().forEach(r=>{(g[dupKey(r)]=g[dupKey(r)]||[]).push(r)});return Object.values(g).filter(a=>a.length>1).map(a=>a.sort((x,y)=>(x.ts||0)-(y.ts||0)))}
function expList(){let R=expAll();if(S.cfg.exDup){const drop=new Set();expDups().forEach(a=>a.slice(1).forEach(r=>drop.add(r.id)));R=R.filter(r=>!drop.has(r.id))}return R}
function expName(){const sel=expSel();return sel.length===1?(S.sups.find(x=>x.id===sel[0])||{}).nombre:'Consolidado_'+sel.length+'_supervisiones'}
const fname=(pre,ext)=>`${pre}_-_${safe(expName())}.${ext}`;
const supOf=r=>S.sups.find(x=>x.id===r.supId)||{};
function buildPlan(list){const items=[{t:'cover'}];let n=0;const R=list||recs();
 for(const tipo of ['CE','EBT','CBT','MT']){const rs=R.filter(r=>r.tipo===tipo).sort((a,b)=>(a.ts||0)-(b.ts||0));if(!rs.length)continue;
  if(tipo==='CE')items.push({t:'section',title:'Panel de deficiencias de Conexiones Eléctricas'});
  for(const sed of [...new Set(rs.map(r=>r.sed))]){items.push({t:'sed',tipo,sed});const g=rs.filter(r=>r.sed===sed);for(let i=0;i<g.length;i+=2)items.push({t:'page',recs:g.slice(i,i+2).map(r=>({r,n:++n}))})}}
 return items}
function planNumbers(list){const m=new Map();buildPlan(list).forEach(i=>i.t==='page'&&i.recs.forEach(x=>m.set(x.r.id,x.n)));return m}
function problems(){const p=[];expList().forEach(r=>{if(!r.foto)p.push(`Falta foto: ${r.cod} (${r.tip})`);if(!r.ubic)p.push(`Sin ubicación: ${r.cod}`);if(r.lat==null)p.push(`Sin coordenadas: ${r.cod} (${r.tip})`)});return p}
function renderExp(){if(!sup())return;$('#xFitCover').checked=S.cfg.fotoFit==='cover';const sp=sup();$('#xAnexo').value=sp.anexo;$('#xTitulo').value=sp.titulo;const sel=expSel();
 $('#xSups').innerHTML=S.sups.slice().sort((a,b)=>b.creada-a.creada).map(s=>{const c=S.all.filter(r=>r.supId===s.id).length;return `<label class="tg"><input type="checkbox" data-xs="${s.id}" ${sel.includes(s.id)?'checked':''}> ${esc(s.nombre)} <span class="mut">· ${esc(s.supervisor||'sin supervisor')} · ${c} reg.</span></label>`}).join('');
 const dups=expDups();$('#xDup').innerHTML=dups.length?`<div class="warn"><b>${dups.length} deficiencia(s) duplicada(s)</b> (mismo ${'suministro/código'} y tipificación):<ul>${dups.slice(0,10).map(a=>`<li>${esc(a[0].cod)} · ${esc(a[0].tip)}: ${a.map(r=>esc(supOf(r).supervisor||supOf(r).nombre||'')).join(' / ')}</li>`).join('')}${dups.length>10?`<li>… y ${dups.length-10} más</li>`:''}</ul><label class="tg"><input type="checkbox" id="xExDup" ${S.cfg.exDup?'checked':''}> Excluir duplicadas del anexo (se deja la primera registrada)</label></div>`:'';
 const e=$('#xExDup');if(e)e.onchange=()=>{S.cfg.exDup=e.checked;saveCfg();renderExp()};
 const R=expList();const by={};R.forEach(r=>{(by[r.sed]=by[r.sed]||{CE:0,EBT:0,CBT:0,MT:0})[r.tipo]++});const pr=problems();
 $('#resumen').innerHTML=`<div class="mut" style="margin-bottom:6px">${esc(expName())}</div><div class="kpi"><div><b>${R.length}</b><span>deficiencias</span></div><div><b>${R.filter(r=>r.foto).length}</b><span>con foto</span></div><div><b>${Object.keys(by).length}</b><span>SED / alim.</span></div></div>`+
  (R.length?`<table class="t" style="margin-top:10px"><tr><th>SED / Alim.</th><th>CE</th><th>EBT</th><th>CBT</th><th>MT</th></tr>${Object.entries(by).map(([s,v])=>`<tr><td><b>${esc(s)}</b></td><td>${v.CE}</td><td>${v.EBT}</td><td>${v.CBT}</td><td>${v.MT}</td></tr>`).join('')}</table>`:'<div class="mut" style="margin-top:8px">No hay registros para exportar.</div>')+
  (pr.length?`<div class="warn"><b>Revisar antes de exportar:</b><ul>${pr.slice(0,8).map(x=>`<li>${esc(x)}</li>`).join('')}${pr.length>8?`<li>… y ${pr.length-8} más</li>`:''}</ul></div>`:'')}
$('#xSups').addEventListener('change',e=>{const c=e.target.closest('[data-xs]');if(!c)return;S.cfg.expSel=$$('#xSups [data-xs]').filter(x=>x.checked).map(x=>x.dataset.xs);if(!S.cfg.expSel.length){S.cfg.expSel=[S.cfg.supId]}saveCfg();renderExp()});
async function guard(fn,msg){if(!expList().length){toast('No hay deficiencias para exportar');return}toast(msg,15000);try{await fn()}catch(e){console.error(e);dlgMsg('Error al generar',e.message||String(e))}}
function expPoints(){const nums=new Map();buildExportPlan().forEach(i=>i.t==='page'&&i.recs.forEach(x=>nums.set(x.r.id,x.n)));return expList().filter(r=>r.lat!=null).map(r=>{const sp=supOf(r);return{id:ptId(r),rid:r.id,own:true,item:nums.get(r.id),supervision:sp.nombre||'',supervisor:sp.supervisor||'',tipo:r.tipo,sed:r.sed,alim:isMT(r)?r.sed:undefined,distrito:r.distrito,cod:isMT(r)&&r.defCod?r.defCod:r.cod,tip:r.tip,desc:r.desc,ubic:r.ubic,fecha:r.fecha||r.ts,lat:r.lat,lon:r.lon}})}

/* --- Mi ubicación en el Mapa Observaciones (punto azul + círculo de precisión) --- */
let meDot=null,meAcc=null,meFollow=false;
function updateMe(){if(!MAP||!S.gps||typeof L==='undefined')return;const ll=[S.gps.lat,S.gps.lon];
 if(!meDot){meAcc=L.circle(ll,{radius:S.gps.acc||20,color:'#1E5AA8',weight:1,fillColor:'#1E5AA8',fillOpacity:.12,interactive:false}).addTo(MAP);
  meDot=L.marker(ll,{icon:L.divIcon({className:'',html:'<div class="me-dot"></div>',iconSize:[20,20],iconAnchor:[10,10]}),zIndexOffset:1000}).addTo(MAP).bindPopup(()=>`<b>Usted está aquí</b><br>${utm(S.gps.lat,S.gps.lon).txt}<br><span style="color:#667">Precisión ±${Math.round(S.gps.acc||0)} m</span>`)}
 else{meDot.setLatLng(ll);meAcc.setLatLng(ll).setRadius(S.gps.acc||20)}
 if(meFollow)MAP.panTo(ll)}
const triIcon=(col,sz=18)=>L.divIcon({className:'',html:`<svg width="${sz}" height="${sz}" viewBox="0 0 20 20" style="display:block;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))"><polygon points="10,1.5 19,18 1,18" fill="${col}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`,iconSize:[sz,sz],iconAnchor:[sz/2,sz*0.62]});
function setFollow(on){meFollow=on;const b=document.getElementById('mpFollowBtn');if(b){b.style.background=on?'#1E5AA8':'#fff';b.style.color=on?'#fff':'#1E5AA8'}if(on){if(S.gps&&MAP){updateMe();MAP.setView([S.gps.lat,S.gps.lon],Math.max(MAP.getZoom(),17))}else{toast('Esperando GPS…');startGPS()}}}
function verMe(){const go=()=>{updateMe();MAP.setView([S.gps.lat,S.gps.lon],Math.max(MAP.getZoom(),17));meDot&&meDot.openPopup()};
 if(S.gps&&Date.now()-S.gps.t<60000){go();return}
 if(!navigator.geolocation){dlgMsg('GPS no disponible','Este navegador no permite obtener la ubicación.');return}
 toast('Buscando su ubicación…',6000);startGPS();
 navigator.geolocation.getCurrentPosition(p=>{S.gps={lat:p.coords.latitude,lon:p.coords.longitude,acc:p.coords.accuracy,t:Date.now()};go()},
  e=>{const ios=/iPhone|iPad/.test(navigator.userAgent);dlgMsg('No se obtuvo su ubicación',e.code===1?(ios?'Permiso de ubicación denegado. En el iPhone: Ajustes → Privacidad y seguridad → Localización → (su navegador) → «Mientras se usa la app» y active «Ubicación exacta». Luego recargue la página.':'Permiso de ubicación denegado. Toque el candado junto a la dirección → Permisos → Ubicación → Permitir, y active la ubicación del teléfono.'):'El GPS no respondió. Salga al aire libre y vuelva a tocar ◎.')},{enableHighAccuracy:true,timeout:25000,maximumAge:0})}

$('#xFitCover').onchange=()=>{S.cfg.fotoFit=$('#xFitCover').checked?'cover':'contain';saveCfg();toast($('#xFitCover').checked?'Las fotos se recortarán para llenar el recuadro':'Las fotos saldrán completas, sin recortar')};

/* ================= Actas de Fiscalización BT (F5-PO241-PE-01-G03) ================= */
const OFI={'1002':'Poste en mal estado de conservación o inapropiado para la función de apoyo.','1008':'Poste inclinado más de 5º.','1012':'Estructura expuesta al impacto vehicular.','1034':'Partes rígidas bajo tensión no protegidas, incumplen DS respecto a edificación.','1036':'Partes rígidas bajo tensión no protegidas, incumplen DS respecto a líneas de comunicaciones.','1042':'Protección mecánica de cable de MT rota, inexistente, insuficiente o de material inadecuado.','1072':'Retenida en mal estado.','1074':'Retenida sin conexión efectiva de puesta a tierra o sin aislador de retenida.','1082':'Sistema de puesta a tierra inexistente, incompleto o en mal estado en estructuras con terminal de cable y/o equipos de maniobra, regulación, medición, protección.','1086':'Resistencia de puesta a tierra > máxima normada.',
'2002':'Poste en mal estado de conservación o inapropiado para la función de apoyo.','2004':'Poste inclinado más de 5º.','2008':'Estructura expuesta al impacto vehicular.','2024':'Partes rígidas bajo tensión no protegidas incumplen DS respecto a edificación.','2026':'Partes rígidas bajo tensión no protegidas incumplen DS respecto a líneas de comunicaciones.','2034':'Protección mecánica de cable de MT rota, inexistente o insuficiente.','2040':'Mal estado de conservación de cruceta, ménsula, soporte de transformador o de otros equipos.','2072':'Retenida en mal estado.','2074':'Retenida sin conexión a puesta a tierra o sin aislador de retenida.','2082':'Sistema de puesta a tierra inexistente, incompleto o en mal estado.','2086':'Resistencia de puesta a tierra > máxima normada.','2104':'Tablero y/o caja portamedidor sin conexión a puesta a tierra.','2106':'Tablero y/o caja portamedidor fácilmente accesible, en mal estado.','2132':'Distancia de SED a estación de combustible menor al normado.',
'3052':'Sin rejillas o con rejillas de ventilación y de ingreso rotas, hundidas o sin cierre seguro.','3054':'Sin puerta o con puerta rota, arqueada o sin cierre seguro.','3074':'Gabinete y/o Caja portamedidor en mal estado.','4026':'Tablero y/o caja portamedidor sin conexión a P.T.','4028':'Tablero y/o caja portamedidor en mal estado.','4042':'Resistencia de puesta a tierra > Máxima permitida.','4049':'Sistema de puesta a tierra inexistente, incompleto o en mal estado.','4072':'Sin puerta o rejilla, o con puerta o rejilla rota, arqueada y sin cierre seguro.',
'5010':'Conductor incumple DS respecto al nivel de terreno.','5016':'Conductor incumple DS respecto a letrero, cartel, chimenea, antena, tanque y otras instalaciones similares.','5018':'Conductor incumple DS respecto a estructura y/o cable de comunicación.','5026':'Conductor incumple distancia de seguridad respecto a edificación.','5030':'Conductor incumple distancia de seguridad respecto a estación de combustible.','5032':'Conductor incumple distancia de seguridad respecto a una instalación de baja tensión.','5038':'Conductor está sobre edificación.',
'6002':'Poste en mal estado de conservación o inapropiado para la función de apoyo.','6004':'Poste inclinado más de 5º o con deficiencias en la cimentación.','6006':'Caja portafusible de poste con partes energizadas expuestas y accesibles.','6008':'Protección mecánica de cable rota, inexistente, insuficiente o material inapropiado.','6024':'Retenida en mal estado.','6026':'Pastoral de AP en mal estado o por desprenderse.','6028':'Artefacto de AP desprendido o por desprenderse.',
'7002':'Conductor desnudo, forrado o aislado con aislamiento deteriorado o inadecuado.','7004':'Conductor de baja tensión sobre edificación o en contacto con techo o soporte metálico.','7006':'Conductor incumple DS respecto al nivel de terreno.','7008':'Conductor incumple DS respecto a grifo.',
'8002':'Conductor inapropiado, o con aislamiento deteriorado o con empalmes intermedios.','8004':'Conductor no empotrado o sin protección mecánica adecuada donde no sea factible su empotramiento.','8006':'Conductor no cumple con distancia de seguridad respecto al nivel de terreno o techo.','8008':'Conductor en contacto con la parte metálica de la edificación.','8010':'Acometida fijada precariamente sin elementos apropiados.','8012':'Medidor expuesto sin caja de medición.','8016':'Caja abierta, sin tapa o sin cerradura.','8026':'Caja sin fijación o con fijación defectuosa.'};
const PROV={'1601':'Maynas','1602':'Alto Amazonas','1603':'Loreto','1604':'Mariscal Ramón Castilla','1605':'Requena','1606':'Ucayali','1607':'Datem del Marañón','1608':'Putumayo'};
const MAXF=20;
function actaCfg(){const sp=sup();const y=String(new Date().getFullYear());const dft={emp:'EOR',codA:'',codD:'',anio:y,nActa:1,nDef:1,patMT:'',nActaMT:1,agente:'Electro Oriente S.A.',repN:'',repD:'',supN:sp.supervisor||'',supD:''};sp.acta=sp.acta||{};for(const k in dft)if(sp.acta[k]==null)sp.acta[k]=dft[k];sp.actaOv=sp.actaOv||{};return sp.acta}
const nroActa=(c,n)=>`IFBT-${c.emp}-${c.codA||'SUP'}-${c.anio}-${n}`;
const nroDef=(c,n)=>`${c.emp}-${c.codD||c.codA||'SUP'}-${c.anio}-${pad3(n)}`;
const ddmmyy=t=>{const d=new Date(t);return `${pad2(d.getDate())}/${pad2(d.getMonth()+1)}/${d.getFullYear()}`};
const hhmm=t=>{const d=new Date(t);return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`};
const mode=a=>{const c={};a.filter(Boolean).forEach(x=>c[x]=(c[x]||0)+1);return Object.entries(c).sort((x,y)=>y[1]-x[1])[0]?.[0]||''};
function computeActas(){const c=actaCfg(),sp=sup(),ov=sp.actaOv,R=expList();const g=new Map();
 R.forEach(r=>{const t=r.fecha||r.ts,day=ddmmyy(t),mt=isMT(r),k=(mt?(isReg(r)?'MR|':'MT|'):'')+r.sed+'|'+day;if(!g.has(k))g.set(k,{sed:r.sed,day,t0:t,mt,reg:mt&&isReg(r),recs:[]});const o=g.get(k);o.recs.push(r);o.t0=Math.min(o.t0,t)});
 const grupos=[...g.values()].sort((a,b)=>(a.mt-b.mt)||(a.t0-b.t0));const actas=[];let na=+c.nActa||1,nm=+c.nActaMT||1,nd=+c.nDef||1;
 grupos.forEach(G=>{G.recs.sort((a,b)=>(TORD[a.tipo]-TORD[b.tipo])||((a.fecha||a.ts)-(b.fecha||b.ts)));
  for(let i=0;i<G.recs.length;i+=MAXF){const rs=G.recs.slice(i,i+MAXF),key=`${G.mt?(G.reg?'MR|':'MT|'):''}${G.sed}|${G.day}|${i/MAXF}`,o=ov[key]||{};
   if(G.mt){const ts=rs.map(r=>r.fecha||r.ts),A=(window.ALIMS||{})[G.sed];
    const pv=mode(rs.map(r=>r.prov?String(r.prov).replace(/\b\w/g,x=>x.toUpperCase()).replace(/\B\w/g,x=>x.toLowerCase()):''));
    const dft={fecha:G.day,hi:hhmm(Math.min(...ts)),hf:hhmm(Math.max(...ts)),set:(sp.setAlim||{})[G.sed]||'',dep:regT(rs.find(r=>r.region)?.region||(curReg()==='TODAS'?'LORETO':curReg())),prov:pv||(A?A[0]:'')};
    actas.push(Object.assign({key,mt:true,reg:G.reg,sed:G.sed,n:nm++,defs:rs.map(r=>({r,n:nd++}))},dft,o));continue}
   const ts=rs.map(r=>r.fecha||r.ts);const ubis=rs.map(r=>r.ubigeo||(r.tipo==='CE'&&S.a4?(S.a4.find(r.cod)||{}).ubi:''));const ubi=mode(ubis);
   const dft={fecha:G.day,hi:hhmm(Math.min(...ts)),hf:hhmm(Math.max(...ts)),sector:(S.a4&&S.a4.sedSector.get(G.sed))||'',ubigeo:ubi,dpd:ubi?`Loreto/${PROV[ubi.slice(0,4)]||''}/${UBI[ubi]||''}`:'Loreto//',loc:mode(rs.map(r=>r.distrito))};
   actas.push(Object.assign({key,sed:G.sed,n:na++,defs:rs.map(r=>({r,n:nd++}))},dft,o))}});
 return actas}

/* ---------- Diálogo (igual al de Actas F7 de Cambio de medidores) ---------- */
function abrirActas(){if(!expList().length){toast('No hay deficiencias para generar actas');return}
 const c=actaCfg(),A=computeActas(),d=$('#dlgActas');const N=expList().length;
 const inp=(id,v,w,ph='')=>`<input id="${id}" value="${esc(v)}" style="width:${w}px;text-align:center" placeholder="${esc(ph)}">`;
 d.innerHTML=`<div class="ahead"><h3>Actas de fiscalización</h3><button class="btn sec sm" id="aX">✕</button></div>
 <div class="abox">${esc(expName())}<br><b>${N} deficiencias → ${A.length} acta${A.length>1?'s':''}</b><br><span class="mut">BT: un acta F5 por SED y por día. MT: un acta F2 por alimentador y por día. Cada acta admite hasta ${MAXF} deficiencias.</span></div>
 <div class="asec">Cabecera del acta (se imprime arriba)</div>
 <div class="ayel"><label style="margin-top:0">Formato del N° de Acta</label>
  <div class="anum">IFBT <span>-</span><div><small>Empresa</small>${inp('acEmp',c.emp,64)}</div><span>-</span><div><small>Cód. supervisión</small>${inp('acCodA',c.codA,130,'20250147-02')}</div><span>-</span><div><small>Año</small>${inp('acAnio',c.anio,64)}</div><span>-</span><div><small>Desde N° acta</small>${inp('acNA',c.nActa,70)}</div></div>
  <label>Formato del N° de Deficiencia</label>
  <div class="anum"><div><small>Cód. supervisión (deficiencias)</small>${inp('acCodD',c.codD,130,'igual al del acta')}</div><span>-</span><div><small>Desde N° deficiencia</small>${inp('acND',c.nDef,80)}</div><button type="button" class="btn sec sm" id="acNum">Numerar</button></div>
  <div class="hint" id="acEj"></div>
  <div class="row"><div><label>Agente fiscalizado</label><input id="acAg" value="${esc(c.agente)}"></div></div>
  <div class="row"><div><label>Representante del Agente Fiscalizado</label><input id="acRepN" value="${esc(c.repN)}" placeholder="Ing. Nombre Apellidos"><input id="acRepD" value="${esc(c.repD)}" placeholder="DNI" style="margin-top:6px"></div>
   <div><label>Empresa Supervisora</label><input id="acSupN" value="${esc(c.supN)}" placeholder="Ing. Nombre Apellidos"><input id="acSupD" value="${esc(c.supD)}" placeholder="DNI" style="margin-top:6px"></div></div>
  <div class="hint">Déjelos vacíos si prefiere firmar las actas a mano.</div></div>
 ${A.some(a=>a.mt)?`<label>Formato del N° de Acta MT (F2) <span class="mut">— {n} = correlativo</span></label>
  <div class="anum"><div><small>Formato</small>${inp('acPatMT',c.patMT,260,'IFMT-ELOR/SUP2400139-S2-24-{n}')}</div><span>·</span><div><small>Desde N° acta MT</small>${inp('acNM',c.nActaMT,70)}</div></div>`:''}
 ${A.some(a=>!a.mt)?`<div class="asec">Actas BT – formato F5 (editables)</div>
 <div class="atw"><table class="t at"><tr><th>N° Acta</th><th>SED</th><th>Fecha</th><th>Hora inicio</th><th>Hora fin</th><th>Sector típico</th><th>Ubigeo</th><th>Dpto/Prov/Distrito</th><th>Localidad</th><th>Def.</th></tr>
 ${A.filter(a=>!a.mt).map((a,i)=>`<tr data-k="${esc(a.key)}"><td class="an">${esc(nroActa(c,a.n))}</td><td><b>${esc(a.sed)}</b></td><td><input data-f="fecha" value="${esc(a.fecha)}" style="width:92px"></td><td><input data-f="hi" value="${esc(a.hi)}" style="width:64px"></td><td><input data-f="hf" value="${esc(a.hf)}" style="width:64px"></td><td><input data-f="sector" value="${esc(a.sector)}" style="width:46px"></td><td><input data-f="ubigeo" value="${esc(a.ubigeo)}" style="width:72px"></td><td><input data-f="dpd" value="${esc(a.dpd)}" style="width:210px"></td><td><input data-f="loc" value="${esc(a.loc)}" style="width:130px"></td><td>${a.defs.length}<br><span class="mut">${esc(nroDef(c,a.defs[0].n).split('-').pop())}–${esc(nroDef(c,a.defs[a.defs.length-1].n).split('-').pop())}</span></td></tr>`).join('')}</table></div>`:''}
 ${A.some(a=>a.mt)?`<div class="asec">Actas MT – formato F2 por alimentador (editables)</div>
 <div class="atw"><table class="t at"><tr><th>N° Acta</th><th>Alimentador</th><th>Fecha</th><th>Hora inicio</th><th>Hora fin</th><th>SET</th><th>Departamento</th><th>Provincia</th><th>Def.</th></tr>
 ${A.filter(a=>a.mt).map(a=>`<tr data-k="${esc(a.key)}" data-alim="${esc(a.sed)}"><td class="an">${esc(nroActaMT(c,a.n))}<br><span class="mut">${a.reg?'Regular (muestra)':'Nuevas'}</span></td><td><b>${esc(a.sed)}</b></td><td><input data-f="fecha" value="${esc(a.fecha)}" style="width:92px"></td><td><input data-f="hi" value="${esc(a.hi)}" style="width:64px"></td><td><input data-f="hf" value="${esc(a.hf)}" style="width:64px"></td><td><input data-f="set" value="${esc(a.set)}" style="width:130px" placeholder="SET IQUITOS"></td><td><input data-f="dep" value="${esc(a.dep)}" style="width:100px"></td><td><input data-f="prov" value="${esc(a.prov)}" style="width:130px"></td><td>${a.defs.length}</td></tr>`).join('')}</table></div>`:''}
 <div class="hint">BT: la «Descripción de la deficiencia» es el texto oficial del P‑228 y el «Comentario» lo escrito en campo. MT: cada columna se llena según «⚙ Campos» del formulario MT.</div>
 <div class="btns"><button class="btn acc" id="acAll">⬇ Generar todo (Excel consolidado + Word Anexo 2 + Excel Anexo 3 actas + PDF Anexos 2 y 3)</button>
 <div class="btns h"><button class="btn" id="acPdf">📄 PDF Anexo 2 (fotos) + Anexo 3 (actas)</button><button class="btn" id="acXls">📊 Excel actas (${[A.some(a=>!a.mt)?'F5':'',A.some(a=>a.mt)?'F2 MT':''].filter(Boolean).join(' + ')})</button></div>
 <div class="btns h"><button class="btn sec" id="acSave">Guardar sin generar</button><button class="btn sec" id="acCancel">Cancelar</button></div></div>`;
 const leer=()=>{if($('#acPatMT'))Object.assign(c,{patMT:$('#acPatMT').value.trim(),nActaMT:+$('#acNM').value||1});Object.assign(c,{emp:$('#acEmp').value.trim()||'EOR',codA:$('#acCodA').value.trim(),codD:$('#acCodD').value.trim(),anio:$('#acAnio').value.trim(),nActa:+$('#acNA').value||1,nDef:+$('#acND').value||1,agente:$('#acAg').value.trim(),repN:$('#acRepN').value.trim(),repD:$('#acRepD').value.trim(),supN:$('#acSupN').value.trim(),supD:$('#acSupD').value.trim()});
  $$('#dlgActas tr[data-k]').forEach(tr=>{const o={};tr.querySelectorAll('[data-f]').forEach(i=>o[i.dataset.f]=i.value.trim());sup().actaOv[tr.dataset.k]=o;if(tr.dataset.alim&&o.set){const sp=sup();sp.setAlim=sp.setAlim||{};sp.setAlim[tr.dataset.alim]=o.set}});saveSups()};
 const ej=()=>{leer();$('#acEj').innerHTML=`Queda: <b>${esc(nroActa(c,c.nActa))}</b> · primera deficiencia <b>${esc(nroDef(c,c.nDef))}</b>`+(A.some(a=>a.mt)?` · acta MT <b>${esc(nroActaMT(c,c.nActaMT))}</b>`:'')};ej();
 ['#acEmp','#acCodA','#acCodD','#acAnio','#acNA','#acND','#acPatMT','#acNM'].forEach(s=>{if($(s))$(s).oninput=ej});
 $('#acNum').onclick=()=>{leer();abrirActas()};
 const need=()=>{leer();if(A.some(a=>!a.mt)&&!c.codA){toast('Complete el «Cód. supervisión» del acta');$('#acCodA').focus();return false}if(A.some(a=>a.mt)&&!c.patMT&&!c.codA){toast('Complete el formato del N° de Acta MT');$('#acPatMT').focus();return false}return true};
 $('#aX').onclick=$('#acCancel').onclick=()=>d.close();
 $('#acSave').onclick=()=>{leer();d.close();toast('Datos de actas guardados')};
 $('#acXls').onclick=()=>{if(need())guard(makeActasXlsx,'Generando actas en Excel…')};
 $('#acPdf').onclick=()=>{if(need())guard(()=>makePDF({actas:true}),'Generando PDF de actas y anexo…')};
 $('#acAll').onclick=()=>{if(need())generarTodo()};
 if(!d.open)d.showModal()}
async function generarTodo(){await guard(async()=>{const files=[];CAPTURE=files;try{await makeActasXlsx();await makeXlsx();await loadBytes();await makeDocx();await makePDF({actas:true})}finally{CAPTURE=null}
 const z=new JSZip();files.forEach(f=>z.file(f.name,f.blob));dl(await z.generateAsync({type:'blob',compression:'STORE'}),fname('Anexos_y_Actas_P228','zip'));toast('Listo: ZIP con actas, Excel, Word y PDF')},'Generando actas, Excel, Word y PDF…')}

/* ---------- Excel de actas: se llena la plantilla F5 original (sin modificar formato) ---------- */
const xesc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'');
function setCell(xml,ref,text,styleIfNew){const row=+ref.match(/\d+/)[0];const v=`<is><t xml:space="preserve">${xesc(text)}</t></is>`;
 const re=new RegExp(`<c r="${ref}"([^>]*?)(/>|>[\\s\\S]*?</c>)`);const m=xml.match(re);
 if(m){let at=m[1].replace(/\s*t="[^"]*"/,'');return xml.replace(re,`<c r="${ref}"${at} t="inlineStr">${v}</c>`)}
 const rre=new RegExp(`(<row r="${row}"[^>]*>)([\\s\\S]*?)(</row>)`);const rm=xml.match(rre);if(!rm)return xml;
 const col=ref.replace(/\d+/,''),cells=[...rm[2].matchAll(/<c r="([A-Z]+)\d+"[^>]*?(?:\/>|>[\s\S]*?<\/c>)/g)];let pos=0;
 for(const c of cells){if(c[1]<col||c[1].length<col.length)pos=c.index+c[0].length}
 const cell=`<c r="${ref}" s="${styleIfNew}" t="inlineStr">${v}</c>`;const body=rm[2].slice(0,pos)+cell+rm[2].slice(pos);return xml.replace(rre,rm[1]+body+rm[3])}
async function makeActasXlsx(){const c=actaCfg(),all=computeActas(),bt=all.filter(a=>!a.mt),mt=all.filter(a=>a.mt);
 if(bt.length)dl(await tplXlsx(window.F5_B64,bt,(set,a)=>fillF5(set,a,c),'$B$1:$J$34'),fname(`Anexo_${anxN(anexoActas())}_Actas_de_Fiscalizacion_F5`+(mt.length?'_BT':''),'xlsx'));
 if(mt.length)dl(await tplXlsx(window.F2_B64,mt,(set,a)=>fillF2(set,a,c),'$B$1:$L$45'),fname(`Anexo_${anxN(anexoActas())}_Actas_de_Fiscalizacion_F2_MT`,'xlsx'))}
function fillF5(set,a,c){set('B2','ACTA DE FISCALIZACIÓN N° '+nroActa(c,a.n));set('C4',c.agente);set('F4',a.fecha);set('I4',a.ubigeo);
  set('C5',a.sector);set('F5',a.hi);set('I5',a.dpd);set('C6',a.sed,'14');set('F6',a.hf);set('I6',a.loc);
  a.defs.forEach(({r,n},j)=>{const row=9+j;const v=[nroDef(c,n),r.tipo,r.cod,r.tip,OFI[r.tip]||r.desc,r.ubic,r.ref||'-','-',r.desc];['B','C','D','E','F','G','H','I','J'].forEach((col,ci)=>set(col+row,v[ci]))});
  set('B31','Nombre: '+(c.repN||''));set('E31','Nombre: '+(c.supN||''));set('B34','DNI: '+(c.repD||''));set('F34','DNI: '+(c.supD||''))}
async function tplXlsx(b64,A,fill,area){const z=await JSZip.loadAsync(b64,{base64:true});
 const base=await z.file('xl/worksheets/sheet1.xml').async('string'),draw=await z.file('xl/drawings/drawing1.xml').async('string'),bin=await z.file('xl/printerSettings/printerSettings1.bin').async('uint8array');
 let ct=await z.file('[Content_Types].xml').async('string'),wb=await z.file('xl/workbook.xml').async('string'),rels=await z.file('xl/_rels/workbook.xml.rels').async('string');
 z.remove('xl/worksheets/sheet1.xml');z.remove('xl/worksheets/_rels/sheet1.xml.rels');z.remove('xl/drawings/drawing1.xml');z.remove('xl/printerSettings/printerSettings1.bin');
 ct=ct.replace(/<Override PartName="\/xl\/worksheets\/sheet1\.xml"[^>]*\/>/,'').replace(/<Override PartName="\/xl\/drawings\/drawing1\.xml"[^>]*\/>/,'');
 rels=rels.replace(/<Relationship Id="rId1" Type="[^"]*\/worksheet" Target="worksheets\/sheet1\.xml"\/>/,'');
 const sheets=[],dn=[],names=[],relAdd=[],ctAdd=[];
 A.forEach((a,i)=>{const k=i+1,name=('Acta '+a.n).slice(0,31);names.push(name);let x=base;
  if(k>1)x=x.replace(' tabSelected="1"','');
  const set=(ref,t,st)=>{x=setCell(x,ref,t,st)};fill(set,a);
  z.file(`xl/worksheets/sheet${k}.xml`,x);z.file(`xl/drawings/drawing${k}.xml`,draw);z.file(`xl/printerSettings/printerSettings${k}.bin`,bin);
  z.file(`xl/worksheets/_rels/sheet${k}.xml.rels`,`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${k}.xml"/><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/printerSettings" Target="../printerSettings/printerSettings${k}.bin"/></Relationships>`);
  sheets.push(`<sheet name="${xesc(name)}" sheetId="${k}" r:id="rIdS${k}"/>`);dn.push(`<definedName name="_xlnm.Print_Area" localSheetId="${i}">'${xesc(name)}'!${area}</definedName>`);
  relAdd.push(`<Relationship Id="rIdS${k}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${k}.xml"/>`);
  ctAdd.push(`<Override PartName="/xl/worksheets/sheet${k}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/drawings/drawing${k}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`)});
 wb=wb.replace(/<sheets>[\s\S]*?<\/sheets>/,`<sheets>${sheets.join('')}</sheets>`).replace(/<definedNames>[\s\S]*?<\/definedNames>/,`<definedNames>${dn.join('')}</definedNames>`);
 rels=rels.replace('</Relationships>',relAdd.join('')+'</Relationships>');ct=ct.replace('</Types>',ctAdd.join('')+'</Types>');
 z.file('xl/workbook.xml',wb);z.file('xl/_rels/workbook.xml.rels',rels);z.file('[Content_Types].xml',ct);
 let app=await z.file('docProps/app.xml').async('string');const n=names.length;
 app=app.replace(/<HeadingPairs>[\s\S]*?<\/HeadingPairs>/,`<HeadingPairs><vt:vector size="4" baseType="variant"><vt:variant><vt:lpstr>Hojas de cálculo</vt:lpstr></vt:variant><vt:variant><vt:i4>${n}</vt:i4></vt:variant><vt:variant><vt:lpstr>Rangos con nombre</vt:lpstr></vt:variant><vt:variant><vt:i4>${n}</vt:i4></vt:variant></vt:vector></HeadingPairs>`)
   .replace(/<TitlesOfParts>[\s\S]*?<\/TitlesOfParts>/,`<TitlesOfParts><vt:vector size="${2*n}" baseType="lpstr">${names.map(x=>`<vt:lpstr>${xesc(x)}</vt:lpstr>`).join('')}${names.map(x=>`<vt:lpstr>'${xesc(x)}'!Área_de_impresión</vt:lpstr>`).join('')}</vt:vector></TitlesOfParts>`);
 z.file('docProps/app.xml',app);
 return await z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',compression:'DEFLATE'})}

/* ---------- PDF: actas (horizontal) + anexo (vertical) ---------- */
function drawActa(doc,a,c){const X0=10,W=277,U=[19.71,15.14,16.71,14.14,62.57,44.29,14.71,15,53.43],k=W/U.reduce((s,v)=>s+v,0),CW=U.map(u=>u*k),CX=[];let acc=X0;CW.forEach(w=>{CX.push(acc);acc+=w});
 const txt=(t,x,y,w,h,o={})=>{doc.setFont('helvetica',o.b?'bold':'normal');doc.setFontSize(o.fs||6.3);let L=doc.splitTextToSize(String(t??''),w-1.6);const lh=(o.fs||6.3)*0.40;const max=Math.max(1,Math.floor((h-0.6)/lh));if(L.length>max)L=L.slice(0,max);
  const y0=y+(h-L.length*lh)/2+lh*0.78;const al=o.al||'left';doc.text(L,al==='center'?x+w/2:al==='right'?x+w-0.8:x+0.8,y0,{align:al})};
 doc.setDrawColor(0);doc.setLineWidth(0.2);doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.text('ACTA DE FISCALIZACIÓN N° '+nroActa(c,a.n),X0+W/2,16,{align:'center'});
 // Datos del formato
 doc.rect(248,4,38,14);doc.setFontSize(6.5);doc.setFont('helvetica','normal');doc.text('Datos del Formato',267,7,{align:'center'});doc.line(258,7.5,276,7.5);doc.text(['Código:    F5-PO241-PE-01-G03','Revisión:  02','Fecha:      20-11-2024'],249.5,10.5);
 // cabecera
 const hy=[22,27,32],cab=[[['Agente Fiscalizado:',c.agente],['Fecha:',a.fecha],['Ubigeo:',a.ubigeo]],[['Sector Típico:',a.sector],['Hora de Inicio:',a.hi],['Departamento/Provincia/Distrito:',a.dpd]],[['SED:',a.sed],['Hora de Fin:',a.hf],['Localidad:',a.loc]]];
 cab.forEach((rw,i)=>rw.forEach(([l,v],j)=>{const xc=[CX[1],CX[5],CX[8]][j];doc.setFont('helvetica','bold');doc.setFontSize(7);doc.text(l,xc-1,hy[i]+3.5,{align:'right'});doc.setFont('helvetica','normal');doc.text(String(v||''),xc+1,hy[i]+3.5)}));
 // tabla
 const ty=38,th=11,rh=6.1;doc.setFillColor(220,230,241);doc.rect(X0,ty,W,th,'F');
 const H=['N° Deficiencia','Tipo de Punto Inspeccionado','Código del Punto Inspeccionado','Cód. Tipificación Deficiencia','Descripción de la Deficiencia','Ubicación','Referencia 1','Referencia 2','Comentario'];
 H.forEach((h,i)=>{doc.rect(CX[i],ty,CW[i],th);txt(h,CX[i],ty,CW[i],th,{b:true,al:'center',fs:5.8})});
 for(let j=0;j<MAXF;j++){const y=ty+th+j*rh,d=a.defs[j];CW.forEach((w,i)=>doc.rect(CX[i],y,w,rh));if(!d)continue;const r=d.r;
  const v=[nroDef(c,d.n),r.tipo,r.cod,r.tip,OFI[r.tip]||r.desc,r.ubic,r.ref||'-','-',r.desc];v.forEach((t,i)=>txt(t,CX[i],y,CW[i],rh,{al:[1,2,3,6,7].includes(i)?'center':'left',fs:6}))}
 // firmas
 const fy=ty+th+MAXF*rh+4,fh=205-fy;const w1=CW[0]+CW[1]+CW[2],x2=CX[3],w2=CW[3]+CW[4],x3=CX[5]+6;
 doc.rect(X0,fy,w1,fh);doc.rect(x2,fy,w2,fh);doc.setFont('helvetica','bold');doc.setFontSize(7);
 doc.text('Representante del Agente Fiscalizado',X0+w1/2,fy+3.5,{align:'center'});doc.text('Empresa Supervisora',x2+w2/2,fy+3.5,{align:'center'});doc.text('Notas del Agente Fiscalizado',x3,fy+3.5);doc.rect(x3,fy+5,95,fh-5);
 doc.setFont('helvetica','normal');doc.text('Nombre: '+(c.repN||''),X0+1,fy+8);doc.text('Nombre: '+(c.supN||''),x2+1,fy+8);
 doc.text('Firma',X0+w1/2,fy+fh-5,{align:'center'});doc.text('Firma',x2+w2/2,fy+fh-5,{align:'center'});doc.text('DNI: '+(c.repD||''),X0+w1/2,fy+fh-1.5,{align:'center'});doc.text('DNI: '+(c.supD||''),x2+w2/2,fy+fh-1.5,{align:'center'})}
async function drawAnexo(doc,plan,first){const IMGX=50.5,IMGW=61.3,IMGH=110.8,TX=112.6,LW=33.2,VW=41.7,RH=[7.5,7.5,7.5,14,12,7.5,17,9],LH=4.3;
 const cx=(t,y,fs,font='helvetica')=>{doc.setFont(font,'bold');doc.setFontSize(fs);doc.text(t,105,y,{align:'center'})};
 for(const it of plan){if(!first)doc.addPage('a4','portrait');first=false;
  if(it.t==='cover'){cx(sup().anexo,124,16);cx(sup().titulo,137,16)}
  else if(it.t==='section')cx(it.title,133,16);
  else if(it.t==='sed'){if(it.mt){cx('ALIMENTADOR',143,40,'times');cx(it.sed,181,it.sed.length>9?52:72,'times')}else{cx(it.tipo==='CE'?'COD SED':`DEFICIENCIAS ${it.tipo} SED`,143,40,'times');cx(it.sed,181,72,'times')}}
  else for(let k=0;k<it.recs.length;k++){const {r,n}=it.recs[k],y0=25+k*(IMGH+14);
   if(r.foto){if(S.cfg.fotoFit==='cover'){const im=await coverBytes(r,IMGW,IMGH);doc.addImage(im,'JPEG',IMGX,y0,IMGW,IMGH,undefined,'FAST')}else{const o=await fitBytes(r),b=fitBox(o.ar,IMGH,IMGX+IMGW-18);doc.addImage(o.u,'JPEG',IMGX+IMGW-b.w,y0+(IMGH-b.h)/2,b.w,b.h,undefined,'FAST')}}
   else{doc.setDrawColor(150);doc.rect(IMGX,y0,IMGW,IMGH);doc.setFont('helvetica','normal');doc.setFontSize(10);doc.text('Sin foto',IMGX+IMGW/2,y0+IMGH/2,{align:'center'})}
   const L=anexoRows(r,n,false);
   const hs=[...RH,IMGH-RH.reduce((a,b)=>a+b,0)];let y=y0;doc.setDrawColor(0);doc.setLineWidth(.2);
   L.forEach(([lab,val],i)=>{const h=hs[i];doc.rect(TX,y,LW,h);doc.rect(TX+LW,y,VW,h);
    doc.setFontSize(10);doc.setFont('helvetica','bold');const ll=doc.splitTextToSize(lab,LW-3);doc.text(ll,TX+LW/2,y+(h-ll.length*LH)/2+LH*.78,{align:'center'});
    doc.setFont('helvetica','normal');const vl=doc.splitTextToSize(String(val??''),VW-3);const left=i===8;
    doc.text(vl,left?TX+LW+1.5:TX+LW+VW/2,y+(h-vl.length*LH)/2+LH*.78,{align:left?'left':'center'});y+=h})}}}
/* Numeración de anexos: fotos = ANEXO N (por defecto 2) y actas = ANEXO N+1 (por defecto 3) */
function anexoActas(){const m=/(\d+)/.exec(sup().anexo||'ANEXO 2');return m?(sup().anexo||'ANEXO 2').replace(m[1],String(+m[1]+1)):'ANEXO 3'}
const anxN=s=>(/(\d+)/.exec(s)||[,''])[1];
async function makePDF(o={}){const {jsPDF}=window.jspdf,plan=buildExportPlan();const doc=new jsPDF({unit:'mm',format:'a4',compress:true});
 await drawAnexo(doc,plan,true);
 if(o.actas){const c=actaCfg(),A=computeActas();doc.addPage('a4','portrait');
  doc.setFont('helvetica','bold');doc.setFontSize(16);doc.text(anexoActas(),105,124,{align:'center'});doc.text('Actas de Fiscalización',105,137,{align:'center'});
  A.forEach(a=>{doc.addPage('a4','landscape');if(a.mt)drawActaMT(doc,a,c);else drawActa(doc,a,c)});
  dl(doc.output('blob'),fname(`Anexo_${anxN(sup().anexo)}_y_${anxN(anexoActas())}_Panel_fotografico_y_Actas`,'pdf'))}
 else dl(doc.output('blob'),fname(`Anexo_${anxN(sup().anexo)}_Panel_fotografico`,'pdf'))}

/* Foto recortada al tamaño exacto del recuadro (centrada), para que coincida con la tabla del anexo */
const COVER=new Map();
/* Foto completa y SIN bordes blancos: se reduce manteniendo su forma; el recuadro se adapta a la foto */
async function fitBytes(r){const key=r.id+'|fit';if(COVER.has(key))return COVER.get(key);
 const bmp=await decodeImg(r.foto);const sw=bmp.width||bmp.naturalWidth,sh=bmp.height||bmp.naturalHeight,k=Math.min(1,1100/Math.max(sw,sh)),W=Math.max(1,Math.round(sw*k)),H=Math.max(1,Math.round(sh*k));
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(bmp,0,0,W,H);if(bmp.close)try{bmp.close()}catch(e){}
 const blob=await new Promise(res=>cv.toBlob(res,'image/jpeg',.85));cv.width=cv.height=0;const o={u:new Uint8Array(await blob.arrayBuffer()),ar:W/H};COVER.set(key,o);if(COVER.size>400)COVER.delete(COVER.keys().next().value);return o}
/* Tamaño de la foto en el anexo: toda la altura del recuadro; si es ancha, todo el ancho disponible */
function fitBox(ar,H,maxW){let w=H*ar,h=H;if(w>maxW){w=maxW;h=w/ar}return{w,h}}
async function coverBytes(r,wmm,hmm){const fit=S.cfg.fotoFit==='cover'?'cover':'contain',key=r.id+'|'+wmm+'x'+hmm+'|'+fit;if(COVER.has(key))return COVER.get(key);
 const bmp=await decodeImg(r.foto);const sw=bmp.width||bmp.naturalWidth,sh=bmp.height||bmp.naturalHeight,ta=wmm/hmm;let cv;
 if(fit==='contain'){/* Foto COMPLETA, sin recortar: se ajusta dentro del recuadro y el espacio sobrante queda en blanco */
  const H=1000,W=Math.round(H*ta),k=Math.min(W/sw,H/sh),dw=Math.round(sw*k),dh=Math.round(sh*k),dx=Math.round((W-dw)/2),dy=Math.round((H-dh)/2);
  cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);g.imageSmoothingQuality='high';g.drawImage(bmp,dx,dy,dw,dh)}
 else{let cw=sw,ch=sh;if(sw/sh>ta){cw=sh*ta}else{ch=sw/ta} /* recorte anclado arriba-derecha */
  const W=Math.min(800,Math.round(cw)),H=Math.round(W/ta);
  const s=W/cw,iw=Math.max(W,Math.round(sw*s)),ih=Math.max(H,Math.round(sh*s));const t=document.createElement('canvas');t.width=iw;t.height=ih;const tg=t.getContext('2d');tg.imageSmoothingQuality='high';tg.drawImage(bmp,0,0,iw,ih);
  cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);g.drawImage(t,iw-W,0,W,H,0,0,W,H);t.width=t.height=0}
 if(bmp.close)try{bmp.close()}catch(e){}
 const blob=await new Promise(res=>cv.toBlob(res,'image/jpeg',.85));cv.width=cv.height=0;const u=new Uint8Array(await blob.arrayBuffer());COVER.set(key,u);if(COVER.size>400)COVER.delete(COVER.keys().next().value);return u}

/* Anexo en el MISMO orden y numeración que las actas: Foto N° = correlativo del N° de Deficiencia */
function buildExportPlan(){const A=computeActas();const items=[{t:'cover'}];
 if(A.some(a=>a.defs.some(d=>d.r.tipo==='CE')))items.push({t:'section',title:'Panel de deficiencias de Conexiones Eléctricas'});
 let prev='';A.forEach(a=>{const tipos=[...new Set(a.defs.map(d=>d.r.tipo))];const tipo=tipos.includes('CE')?'CE':tipos[0];
  const kk=(a.mt?'MT|':'')+a.sed+'|'+tipo;if(kk!==prev)items.push({t:'sed',tipo,sed:a.sed,mt:!!a.mt});prev=kk;
  for(let i=0;i<a.defs.length;i+=2)items.push({t:'page',recs:a.defs.slice(i,i+2).map(d=>({r:d.r,n:d.n}))})});
 return items}

/* ================= MT: supervisión por alimentador (acta F2-PO241-PE-01-G03) ================= */
const isMT=r=>!!r&&r.tipo==='MT'&&r.alim!=null;
/* Columnas del acta F2 (fila 7/8 de la plantilla) */
const F2COL={B:'B · Código de Deficiencia',C:'C · Distrito',D:'D · Tipo de Punto Inspeccionado',E:'E · Punto Inspeccionado',F:'F · Código de Tipificación',G:'G · Estado Original',H:'H · Descripción de la Deficiencia',I:'I · Referencia 1',J:'J · Referencia 2',K:'K · Estado de la deficiencia (*)',L:'L · Comentario'};
/* Campos del formulario MT: fx = siempre visible */
const MTF=[
 {k:'defCod',lab:'Código de deficiencia',col:'B',show:true},
 {k:'distrito',lab:'Distrito / localidad',col:'C',show:true},
 {k:'tpunto',lab:'Tipo de punto (EMT/TMT/SED)',col:'D',show:true},
 {k:'cod',lab:'Punto inspeccionado (código instalación)',col:'E',show:true},
 {k:'tip',lab:'Tipificación',col:'F',show:true,fx:true},
 {k:'estO',lab:'Estado original',col:'G',show:true},
 {k:'desc',lab:'Descripción de la deficiencia',col:'H',show:true,fx:true},
 {k:'ubic',lab:'Ubicación (dirección)',col:'I',show:true},
 {k:'ref',lab:'Referencia 1',col:'I',show:false},
 {k:'ref2',lab:'Referencia 2',col:'J',show:true},
 {k:'estV',lab:'Estado de la deficiencia (constatación)',col:'K',show:true,r:true},
 {k:'dvdh',lab:'Distancias DV / DH',col:'L',show:true,r:true},
 {k:'coment',lab:'Comentario',col:'L',show:true,r:true}];
/* Procedimiento MT: N = deficiencias nuevas encontradas · R = Regular P-228 (verificación de la muestra) */
const mtProc=()=>(sup()&&sup().mtProc)==='R'?'R':'N';
const isReg=r=>!!r&&!!r.mReg;
function mtDefault(mode){const o={pre:'',next:1,show:{},col:{}};MTF.forEach(f=>{o.show[f.k]=f.show;o.col[f.k]=f.col});if(mode==='R'){o.show.ubic=false;o.col.ubic='';o.show.ref=true;o.col.ref='I'}return o}
function mtCfg(mode){mode=mode||mtProc();const key=mode==='R'?'mtcR':'mtc',last=mode==='R'?'mtLastR':'mtLast';const sp=sup();if(!sp)return mtDefault(mode);if(!sp[key]){sp[key]=JSON.parse(JSON.stringify(S.cfg[last]||mtDefault(mode)))}
 const c=sp[key],d=mtDefault(mode);for(const k in d.show){if(c.show[k]==null)c.show[k]=d.show[k];if(c.col[k]==null)c.col[k]=d.col[k]}if(c.next==null)c.next=1;if(c.pre==null)c.pre='';return c}
/* En Regular solo se ingresan estado, DV/DH y comentario; lo demás viene de la muestra */
const mtShowIn=(mode,k)=>{const f=MTF.find(x=>x.k===k);if(!f||f.fx)return true;if(mode==='R'&&!f.r)return true;return mtCfg(mode).show[k]!==false};
const mtShow=k=>mtShowIn(mtProc(),k);
const tpOf=c=>{const s=(c&&c.comp)||'';return /^EMT/.test(s)?'EMT':/^SED/.test(s)?'SED':/^Tramo/.test(s)?'TMT':''};
const num2=v=>String(v||'').trim().replace(',','.');
const fx2=v=>{const t=num2(v);return /^-?\d+(\.\d+)?$/.test(t)?(+t).toFixed(2):t};
const dvdhTxt=r=>[num2(r.dv)?`DV=${fx2(r.dv)} m`:'',num2(r.dh)?`DH=${fx2(r.dh)} m`:''].filter(Boolean).join(', ');
const hasDV=r=>/\b(DV|DH)\s*[=:]/i.test(r.coment||'');
function mtVal(r,k){if(k==='dvdh')return hasDV(r)?'':dvdhTxt(r);if(k==='estO')return r.estO||'';const v=r[k];return v==null?'':String(v).trim()}
/* Fila del acta F2: columna → texto (si dos campos van a la misma columna se unen con « - ») */
function mtActaRow(r){const md=isReg(r)?'R':'N',c=mtCfg(md),o={};for(const f of MTF){const col=c.col[f.k];if(!col||!mtShowIn(md,f.k))continue;let v=mtVal(r,f.k);if(f.k==='ref'&&v==='-')v='';if(!v)continue;o[col]=o[col]?o[col]+' - '+v:v}return o}
const mtComent=r=>{const dv=hasDV(r)?'':dvdhTxt(r);return isReg(r)?[r.estV?'Estado constatado: '+r.estV:'',r.coment,dv].filter(Boolean).join('. '):[r.desc,r.coment,dv].filter(Boolean).join('. ')};
const mtCode=()=>{const c=mtCfg();return c.pre+pad3(c.next)};
function mtBump(code){if(mtProc()==='R')return;const c=mtCfg();code=String(code||'').trim();if(!code||!code.startsWith(c.pre))return;const m=/^\s*(\d+)\s*$/.exec(code.slice(c.pre.length));if(m&&+m[1]>=c.next){c.next=+m[1]+1;S.cfg.mtLast=JSON.parse(JSON.stringify(c));saveCfg()}}
/* Datos del panel fotográfico (PDF/Word): mismos recuadros, con Alimentador en lugar de SED */
function anexoRows(r,n,word){const b=word?'\n':' ';
 if(isMT(r))return[['Foto N°',pad3(n)],['Distrito',r.distrito||'-'],['Alimentador',r.alim||r.sed],['Tipo de'+b+'Punto',r.tpunto||'MT'],['Punto'+b+'Inspeccionado',r.cod||'-'],['Tipificación',r.tip],isReg(r)?['Referencia 1',r.ref||'-']:['Ubicación',r.ubic||'-'],['Cód.'+b+'Deficiencia',r.defCod||'-'],['Comentario',mtComent(r)]];
 return[['Foto N°',pad3(n)],['Distrito',r.distrito],['Cod. SED',r.sed],['Tipo'+b+'Instalación',r.tipo],['Código de la'+b+'Instalación',r.cod],['Código Deficiencia',r.tip],['Ubicación',r.ubic],['Referencia 1',r.ref||'-'],['Comentario',r.desc]]}

/* ---------- Formulario ---------- */
function setSegE(id,v){$$(id+' button').forEach(b=>b.classList.toggle('on',b.dataset.e===v));$(id).dataset.v=v}
['#segEstO','#segEstV'].forEach(id=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;setSegE(id,b.dataset.e);draftSoon()});
function applyMt(){const mt=curTipo()==='MT',R=mt&&mtProc()==='R';$('#mtBox1').hidden=!mt;$('#mtBox2').hidden=!mt;
 $$('#segProc button').forEach(b=>b.classList.toggle('on',b.dataset.p===mtProc()));$('#muPanel').hidden=!R;$('#tipCard').hidden=R;
 $$('[data-mf]').forEach(el=>{const k=el.dataset.mf,f=MTF.find(x=>x.k===k);el.hidden=mt&&(R?!(f&&f.r&&mtShow(k)):!mtShow(k))});
 const c=R?(S.muRow?S.cat.find(x=>x.cod===S.muRow.tip):null):(typeof curCat==='function'?curCat():null),tv=$('#fTip').value;
 $('#dvdhBox').hidden=!mt||!mtShow('dvdh')||(R?!S.muRow||(c&&!c.ds):!((c&&c.ds)||tv==='__otro'));
 if(R)muEnsure();if(typeof comSugRender==='function')comSugRender();
 if(mt)$('#dsBox').hidden=true;
 const el=$('#fSed');el.setAttribute('list',mt?'dlAlim':'dlSedAll');el.placeholder=mt?'L14243':'0902150E';$('#lSed').textContent=mt?'Alimentador':'Cod. SED';
 $('#lDesc').textContent=mt?'Descripción de la deficiencia':'Descripción de la deficiencia / Comentario';$('#fCod').placeholder=mt?'L1207371':($('#fCod').inputMode==='numeric'?'120014251':'');
 $('#bSaveSame').textContent=mt?'Guardar y registrar otra en este mismo punto':'Guardar y registrar otra en este mismo suministro'}
function mtReset(keepEdit){if(!keepEdit)muClear();setSegE('#segEstO','-');setSegE('#segEstV','PS');['#fRef2','#fDV','#fDH','#fComent'].forEach(s=>$(s).value='');$('#fComent').dataset.auto='1';S.comBase=null;$('#fTPunto').value='';$('#fTPunto').dataset.auto='1';
 if(!keepEdit){$('#fDefCod').value=mtShow('defCod')?mtCode():'';$('#fDefCod').dataset.auto='1'}}
function mtFill(r){if(r.tipo==='MT'&&r.alim!=null&&sup()){sup().mtProc=isReg(r)?'R':'N'}if(isReg(r)){S.muRow=r.mu||null;$('#fMuCod').value=r.defCod||'';muShow()}$('#fDefCod').value=r.defCod||'';$('#fTPunto').value=r.tpunto||'';$('#fTPunto').dataset.auto='0';setSegE('#segEstO',r.estO||'-');setSegE('#segEstV',r.estV||'PS');
 $('#fRef2').value=r.ref2||'';$('#fDV').value=r.dv||'';$('#fDH').value=r.dh||'';$('#fComent').value=r.coment||'';$('#fComent').dataset.auto=r.coment?'0':'1';S.comBase=null;setTimeout(comSugRender,0)}
function mtCollect(d){if(mtProc()==='R')return muCollect(d);const g=(k,s)=>mtShow(k)?$(s).value.trim():'',dv=!$('#dvdhBox').hidden;
 Object.assign(d,{alim:d.sed,defCod:g('defCod','#fDefCod').toUpperCase(),tpunto:g('tpunto','#fTPunto'),estO:mtShow('estO')?($('#segEstO').dataset.v||'-'):'',estV:mtShow('estV')?($('#segEstV').dataset.v||'PS'):'',ref2:g('ref2','#fRef2'),coment:g('coment','#fComent'),dv:dv?num2($('#fDV').value):'',dh:dv?num2($('#fDH').value):''});
 if(!mtShow('distrito'))d.distrito='';if(!mtShow('cod'))d.cod='';if(!mtShow('ubic'))d.ubic='';if(!mtShow('ref'))d.ref='';return d}
$('#fTPunto').onchange=()=>{$('#fTPunto').dataset.auto='0';draftSoon()};
['#fDefCod','#fRef2','#fDV','#fDH','#fComent'].forEach(s=>$(s).addEventListener('input',draftSoon));
$('#bTipOtros').onclick=()=>{S.tipOtros=!S.tipOtros;fillTip()};
/* Alimentadores */
function addAlim(a){const sp=sup();if(!sp||!a)return;sp.alims=sp.alims||[];if(!sp.alims.includes(a))sp.alims.push(a)}
function fillAlimList(){const sp=sup(),A=window.ALIMS||{};const own=(sp&&sp.alims)||[];$('#dlAlim').innerHTML=[...new Set([...own,...Object.keys(A)])].map(a=>`<option value="${esc(a)}">${esc(A[a]?A[a].join(' · '):'')}</option>`).join('')}
function alimHint(){const v=$('#fSed').value.trim().toUpperCase(),A=window.ALIMS||{};if(!v)return'';return A[v]?`Alimentador ${esc(v)} · ${esc(A[v][0])} · ${esc(A[v][1])}`:`<span class="mut">Alimentador ${esc(v)} (no figura en el listado de deficiencias; verifique el código)</span>`}

/* ---------- Mini‑configuración: qué campos se ven y a qué columna del acta van ---------- */
function mtDialog(){const md=mtProc(),c=mtCfg(md);
 const opt=k=>`<option value="">— No va al acta —</option>`+Object.entries(F2COL).map(([v,l])=>`<option value="${v}" ${c.col[k]===v?'selected':''}>${esc(l)}</option>`).join('');
 const d=dlg(`<h3>Campos MT · ${md==='R'?'Regular P‑228 (muestra)':'Deficiencias nuevas'}</h3>
 <div class="hint" style="margin:0 0 8px">Desmarque lo que no usa en campo: desaparece del formulario. Elija en qué columna del acta F2 se escribe cada dato (si dos van a la misma columna, se juntan con « - »).</div>
 ${md==='R'?'<div class="hint">En Regular los datos vienen de la muestra; solo puede ocultar estado, DV/DH y comentario, y elegir la columna del acta de cada dato.</div>':''}<div ${md==='R'?'hidden':''}><label style="margin-top:0">Código de deficiencia correlativo</label>
 <div class="row"><div><small class="mut">Prefijo</small><input id="mcPre" value="${esc(c.pre)}" placeholder="CP7-2026-" autocapitalize="characters"></div><div><small class="mut">Siguiente N°</small><input id="mcNext" value="${esc(c.next)}" inputmode="numeric"></div></div>
 <div class="hint" id="mcEj"></div></div>
 <div style="overflow-x:auto;margin-top:8px"><table class="t mtc"><tr><th>Ver</th><th>Campo</th><th>Columna del acta</th></tr>
 ${MTF.map(f=>`<tr><td style="text-align:center">${f.fx||(md==='R'&&!f.r)?'✔':`<input type="checkbox" data-sh="${f.k}" ${c.show[f.k]!==false?'checked':''}>`}</td><td>${esc(f.lab)}</td><td><select data-co="${f.k}">${opt(f.k)}</select></td></tr>`).join('')}</table></div>
 <div class="hint">El alimentador, la SET, la fecha y las horas van en la cabecera del acta.</div>
 <div class="btns h"><button class="btn sec" id="mcDef">Valores por defecto</button><button class="btn sec" id="mcX">Cancelar</button><button class="btn" id="mcOk">Guardar</button></div>`);
 const ej=()=>{$('#mcEj').innerHTML=`Próximo código: <b>${esc($('#mcPre').value.trim().toUpperCase()+pad3(+$('#mcNext').value||1))}</b>`};ej();$('#mcPre').oninput=$('#mcNext').oninput=ej;
 $('#mcX').onclick=()=>d.close();
 $('#mcDef').onclick=()=>{const df=mtDefault(md);df.pre=c.pre;df.next=c.next;sup()[md==='R'?'mtcR':'mtc']=df;d.close();mtDialog()};
 $('#mcOk').onclick=async()=>{c.pre=$('#mcPre').value.trim().toUpperCase();c.next=Math.max(1,+$('#mcNext').value||1);
  $$('#dlg [data-sh]').forEach(i=>c.show[i.dataset.sh]=i.checked);$$('#dlg [data-co]').forEach(s=>c.col[s.dataset.co]=s.value);
  S.cfg[md==='R'?'mtLastR':'mtLast']=JSON.parse(JSON.stringify(c));await saveCfg();await saveSups();d.close();applyMt();if(!S.editId&&mtShow('defCod')&&(!$('#fDefCod').value.trim()||$('#fDefCod').dataset.auto!=='0')){$('#fDefCod').value=mtCode();$('#fDefCod').dataset.auto='1'}toast('Campos MT guardados')}}
$('#bMtCfg').onclick=mtDialog;
$('#fDefCod').addEventListener('input',()=>$('#fDefCod').dataset.auto='0');

/* ---------- Acta F2 (PDF) ---------- */
const nroActaMT=(c,n)=>{const p=(c.patMT||'').trim();if(!p)return `IFMT-${c.emp}-${c.codA||'SUP'}-${c.anio}-${pad2(n)}`;return p.includes('{n}')?p.replace('{n}',pad2(n)):`${p}-${pad2(n)}`};
const nroActaA=(c,a)=>a.mt?nroActaMT(c,a.n):nroActa(c,a.n);
function drawActaMT(doc,a,c){const X0=10,W=277,U=[14.71,13.14,15.43,16.14,13.14,11.86,47.71,19.29,14,10.86,34.29],k=W/U.reduce((s,v)=>s+v,0),CW=U.map(u=>u*k),CX=[];let acc=X0;CW.forEach(w=>{CX.push(acc);acc+=w});
 const txt=(t,x,y,w,h,o={})=>{doc.setFont('helvetica',o.b?'bold':'normal');doc.setFontSize(o.fs||6.3);let L=doc.splitTextToSize(String(t??''),w-1.6);const lh=(o.fs||6.3)*0.40;const max=Math.max(1,Math.floor((h-0.6)/lh));if(L.length>max)L=L.slice(0,max);
  const y0=y+(h-L.length*lh)/2+lh*0.78;const al=o.al||'left';doc.text(L,al==='center'?x+w/2:al==='right'?x+w-0.8:x+0.8,y0,{align:al})};
 doc.setDrawColor(0);doc.setLineWidth(0.2);doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.text('ACTA DE FISCALIZACIÓN N° '+nroActaMT(c,a.n),X0+W/2,14,{align:'center'});
 doc.rect(248,3,38,14);doc.setFontSize(6.5);doc.setFont('helvetica','normal');doc.text('Datos del Formato',267,6,{align:'center'});doc.line(258,6.5,276,6.5);doc.text(['Código:    F2-PO241-PE-01-G03','Revisión:  02','Fecha:      20-11-2024'],249.5,9.5);
 const lv=(l,v,x,y)=>{doc.setFont('helvetica','bold');doc.setFontSize(7);doc.text(l,x,y);const w=doc.getTextWidth(l);doc.setFont('helvetica','normal');doc.text(String(v||''),x+w+1.5,y)};
 lv('Agente Fiscalizado:',c.agente,X0+1,24);lv('Alimentador:',a.sed,CX[5],24);lv('Departamento:',a.dep,CX[8],24);
 lv('SET:',a.set,CX[5],29);lv('Provincia:',a.prov,CX[8],29);
 lv('Hora de Inicio:',a.hi,CX[5],34);lv('Hora de Fin:',a.hf,CX[6]+22,34);lv('Fecha:',a.fecha,CX[8],34);
 const ty=38,h1=5,h2=8,th=h1+h2,rh=6.1;doc.setFillColor(220,230,241);doc.rect(X0,ty,W,th,'F');
 const H=['Código de Deficiencia','Distrito','Tipo de Punto Inspeccionado','Punto Inspeccionado','Código de Tipificación','Estado Original','Descripción de la Deficiencia','Referencia 1','Referencia 2'];
 H.forEach((h,i)=>{doc.rect(CX[i],ty,CW[i],th);txt(h,CX[i],ty,CW[i],th,{b:true,al:'center',fs:5.8})});
 doc.rect(CX[9],ty,CW[9]+CW[10],h1);txt('Constatación del Fiscalizador',CX[9],ty,CW[9]+CW[10],h1,{b:true,al:'center',fs:5.8});
 doc.rect(CX[9],ty+h1,CW[9],h2);txt('Estado de la deficiencia (*)',CX[9],ty+h1,CW[9],h2,{b:true,al:'center',fs:5.8});doc.rect(CX[10],ty+h1,CW[10],h2);txt('Comentario',CX[10],ty+h1,CW[10],h2,{b:true,al:'center',fs:5.8});
 const cols='BCDEFGHIJKL'.split('');
 for(let j=0;j<MAXF;j++){const y=ty+th+j*rh,d=a.defs[j];CW.forEach((w,i)=>doc.rect(CX[i],y,w,rh));if(!d)continue;const o=mtActaRow(d.r);
  cols.forEach((col,i)=>txt(o[col]||'',CX[i],y,CW[i],rh,{al:[0,2,3,4,5,9].includes(i)?'center':'left',fs:6}))}
 const ly=ty+th+MAXF*rh+3.5;doc.setFont('helvetica','normal');doc.setFontSize(6.5);doc.text('(*) PS: Por Subsanar,   SD: Subsanación Definitiva,   SP: Subsanación Preventiva,   NE: No Existe',X0,ly);
 const fy=ly+3,fh=205-fy,w1=CW.slice(0,5).reduce((s,v)=>s+v,0),x2=CX[5],w2=CW[5]+CW[6],x3=CX[7],w3=CW[7]+CW[8];
 doc.rect(X0,fy,w1,fh);doc.rect(x2,fy,w2,fh);doc.rect(x3,fy,w3,fh);doc.setFont('helvetica','bold');doc.setFontSize(7);
 doc.text('Representante del Agente Fiscalizado',X0+w1/2,fy+3.5,{align:'center'});doc.text('Empresa Supervisora',x2+w2/2,fy+3.5,{align:'center'});doc.text('Notas del Agente Fiscalizado',x3+w3/2,fy+3.5,{align:'center'});
 doc.setFont('helvetica','normal');doc.text('Nombre: '+(c.repN||''),X0+1,fy+8);doc.text('Nombre: '+(c.supN||''),x2+1,fy+8);
 doc.text('Firma',X0+w1/2,fy+fh-5,{align:'center'});doc.text('Firma',x2+w2/2,fy+fh-5,{align:'center'});doc.text('DNI: '+(c.repD||''),X0+1,fy+fh-1.5);doc.text('DNI: '+(c.supD||''),x2+1,fy+fh-1.5)}

/* ---------- Acta F2 (Excel): se llena la plantilla original sin cambiar su formato ---------- */
function fillF2(set,a,c){set('B2','ACTA DE FISCALIZACIÓN N° '+nroActaMT(c,a.n));set('B4','Agente Fiscalizado: '+(c.agente||''));set('H4',a.sed);set('K4',a.dep);set('H5',a.set);set('K5',a.prov);
 set('G6','Hora de Inicio: '+(a.hi||''));set('H6','Hora de Fin: '+(a.hf||''));set('K6',a.fecha);
 a.defs.forEach(({r},j)=>{const row=9+j,o=mtActaRow(r);'BCDEFGHIJKL'.split('').forEach(col=>{if(o[col])set(col+row,o[col])})});
 if(c.repN)set('C32',c.repN);if(c.supN)set('H32',c.supN);set('B35','DNI: '+(c.repD||''));set('G35','DNI: '+(c.supD||''))}

/* ================= MT Regular P-228: muestra de la concesionaria ================= */
const REG={LORETO:{t:'Loreto',bb:[-77.95,-8.75,-69.9,0.1]},AMAZONAS:{t:'Amazonas',bb:[-78.8,-7.1,-77.0,-2.9]},'SAN MARTIN':{t:'San Martín',bb:[-77.95,-8.9,-75.4,-5.3]},CAJAMARCA:{t:'Cajamarca',bb:[-79.6,-7.8,-77.6,-4.5]}};
const ECOL={PS:'#EF6C00',SD:'#2e7d32',SP:'#7B1FA2',NE:'#37474f'},PEND='#9e9e9e';
const nrm=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const estCod=s=>{const t=nrm(s);if(!t)return'';if(/^(ps|sd|sp|ne)$/.test(t))return t.toUpperCase();if(/por subs/.test(t))return'PS';if(/definitiva/.test(t))return'SD';if(/preventiva/.test(t))return'SP';if(/no exist/.test(t))return'NE';return String(s).trim()};
const curReg=()=>(sup()&&sup().region)||'LORETO';
const regT=k=>k==='TODAS'?'todas las regiones':(REG[k]||{}).t||k;
const regKey=s=>{const t=nrm(s).toUpperCase();return REG[t]?t:t};
/* Filas de la muestra de la región elegida arriba (o todas) */
const muRows=()=>{if(!S.mu)return[];const k=curReg();return k==='TODAS'?S.mu.rows:S.mu.rows.filter(r=>(r.reg||S.mu.region||'LORETO')===k)};
function utmRegion(E,N,reg){const b=(REG[reg]||REG.LORETO).bb;if(!(E>0&&N>0))return null;
 for(const z of [18,17,19]){const p=utmInv(z,E,N,true);if(p.lon>=b[0]&&p.lon<=b[2]&&p.lat>=b[1]&&p.lat<=b[3])return p}
 const p=utmInv(reg==='CAJAMARCA'?17:18,E,N,true);return p.lat<5&&p.lat>-20?p:null}

/* ---------- Carga / almacenamiento (por supervisión) ---------- */
let muLoading=null;
async function muEnsure(){const id=S.cfg.supId;if(S.muFor===id)return;if(muLoading)return muLoading;
 muLoading=(async()=>{try{S.mu=(await DB.get('mu_'+id))||null}catch(e){S.mu=null}S.muFor=id;muLoading=null;muIndex();muRender()})();return muLoading}
function muIndex(){S.muMap=new Map();(S.mu?S.mu.rows:[]).forEach(r=>S.muMap.set(String(r.cod).toUpperCase(),r))}
/* Estado verificado de cada código: registros Regular de todas las supervisiones del teléfono */
function muDone(){const m=new Map();S.all.forEach(r=>{if(isReg(r)&&r.defCod)m.set(String(r.defCod).toUpperCase(),r)});return m}
const cellTxt=v=>{if(v==null)return'';if(v instanceof Date)return fmtFecha(v);if(typeof v==='object'){if('result' in v)return cellTxt(v.result);if(v.richText)return v.richText.map(t=>t.text).join('');if('text' in v)return String(v.text);return''}return String(v).trim()};
async function muImport(file){toast('Leyendo la muestra… (puede tardar con archivos grandes)',60000);
 let H=[],HR=[],ROWS=null;
 try{const lr=await muReadRows(file);if(lr){HR=lr.H;H=lr.H.map(v=>nrm(v));ROWS=lr.rows}}catch(e){logErr('muestra-lean',e)}
 if(!ROWS){const wb=new ExcelJS.Workbook();await wb.xlsx.load(await file.arrayBuffer());
  for(const w of wb.worksheets){let hr=0;for(let i=1;i<=Math.min(15,w.rowCount);i++){const raw=(w.getRow(i).values||[]).map(cellTxt),vals=raw.map(nrm);if(vals.includes('codigo')&&(vals.includes('tipo de deficiencia')||vals.includes('codigo instalacion'))){hr=i;H=vals;HR=raw;break}}
   if(hr){ROWS=[];w.eachRow({includeEmpty:false},(row,i)=>{if(i>hr)ROWS.push((row.values||[]).map(cellTxt))});break}}}
 if(!ROWS)throw new Error('No se encontró la fila de títulos (se necesitan columnas «Código» y «Tipo de Deficiencia» o «Código Instalación»), como en el listado de deficiencias de la concesionaria.');
 const col=n=>H.indexOf(n),find=re=>{let k=-1;H.forEach((h,i)=>{if(re.test(h))k=i});return k};
 const C={cod:col('codigo'),ti:col('tipo de instalacion'),ci:col('codigo instalacion'),sum:col('suministro cercano'),eo:col('estado original'),er:find(/^estado (enero|febrero|marzo|abril|mayo|junio|julio|agosto|setiembre|septiembre|octubre|noviembre|diciembre) \d{4}$/),
  obs:col('observaciones'),r1:col('referencia 1'),r2:col('referencia 2'),e:col('utm este'),n:col('utm norte'),sed:col('codigo centro transformacion'),alim:col('codigo alimentador mt'),tip:col('tipo de deficiencia'),dtip:col('descripcion de tipificacion'),reg:col('region'),prov:col('provincia'),dist:col('distrito'),ubi:col('codigo ubigeo')};
 const erName=C.er>=0?HR[C.er]:'';
 const reg0=curReg()==='TODAS'?'LORETO':curReg(),all=[];
 for(const v of ROWS){const g=k=>C[k]>=0?cellTxt(v[C[k]]):'';const cod=g('cod');if(!cod)continue;
  const reg=C.reg>=0&&g('reg')?regKey(g('reg')):reg0;
  const E=parseFloat(g('e').replace(',','.')),N=parseFloat(g('n').replace(',','.'));const p=utmRegion(E,N,reg);
  all.push({cod,reg,ti:g('ti').replace(/^\d+\s*:\s*/,''),ci:g('ci'),sum:g('sum'),eo:estCod(g('eo')),er:estCod(g('er')),obs:g('obs'),r1:g('r1'),r2:g('r2'),e:E||null,n:N||null,lat:p?+p.lat.toFixed(7):null,lon:p?+p.lon.toFixed(7):null,
   sed:g('sed'),alim:g('alim').toUpperCase(),tip:g('tip').replace(/\.0$/,''),dtip:g('dtip'),prov:g('prov'),dist:g('dist'),ubi:g('ubi')})}
 ROWS=null;
 if(!all.length)throw new Error('El archivo no tiene filas con código de deficiencia.');
 const porReg={};all.forEach(r=>porReg[r.reg]=(porReg[r.reg]||0)+1);
 S.mu={nombre:file.name,at:Date.now(),region:reg0,estadoCol:cellTxt(erName),rows:all};S.muFor=S.cfg.supId;await DB.set('mu_'+S.cfg.supId,S.mu);muIndex();muRender();
 const sg=all.filter(r=>r.lat==null).length;dlgMsg('Muestra cargada',`${all.length} deficiencias: ${Object.entries(porReg).map(([k,n])=>`${regT(k)} ${n}`).join(' · ')}. ${all.length-sg} georreferenciadas${sg?`, ${sg} sin coordenadas UTM`:''}. Estado reportado: ${S.mu.estadoCol||'Estado Original'}.`)}

/* ---------- Panel Regular ---------- */
function muAlims(){const g=new Map();muRows().forEach(r=>{const k=r.alim||'';g.set(k,(g.get(k)||0)+1)});return [...g.entries()].sort((a,b)=>a[0].localeCompare(b[0]))}
function muRender(){if(!$('#muPanel'))return;setTimeout(()=>{try{muNearRender(true)}catch(e){}},0);$('#muReg').value=curReg();const done=muDone();
 if(!S.mu){$('#muStat').innerHTML='<span class="bad">Aún no hay muestra en esta supervisión.</span> Suba el Excel (formato del listado de deficiencias de la concesionaria).';$('#muAlim').innerHTML='<option value="">—</option>';$('#dlMu').innerHTML='';return}
 const R=muRows(),ok=R.filter(r=>done.has(String(r.cod).toUpperCase())).length;
 $('#muStat').innerHTML=`Muestra: <b>${esc(S.mu.nombre)}</b> · ${esc(regT(curReg()))}: ${R.length} deficiencias · <b>${ok}</b> verificadas · ${R.length-ok} pendientes`;
 const sel=$('#muAlim'),cur=(sup()&&sup().muAlim)||'';sel.innerHTML=`<option value="">Todos los alimentadores (${R.length})</option>`+muAlims().map(([a,n])=>{const k=R.filter(r=>(r.alim||'')===a&&done.has(String(r.cod).toUpperCase())).length;return `<option value="${esc(a||'__')}">${esc(a||'(sin alimentador)')} · ${k}/${n}</option>`}).join('');sel.value=[...sel.options].some(o=>o.value===cur)?cur:'';
 const fa=sel.value;$('#dlMu').innerHTML=R.filter(r=>!fa||(r.alim||'__')===fa).slice(0,1500).map(r=>{const d=done.get(String(r.cod).toUpperCase());return `<option value="${esc(r.cod)}">${esc((d?'✔ '+(d.estV||''):'pendiente')+' · '+r.tip+' · '+(r.ci||''))}</option>`}).join('')}
$('#segProc').onclick=e=>{const b=e.target.closest('button');if(!b||!sup())return;sup().mtProc=b.dataset.p;saveSups();if(!S.editId){mtReset(false)}applyMt();muRender()};
function setReg(v){if(!sup())return;sup().region=v;sup().muAlim='';saveSups();$('#muReg').value=v;if($('#mpMuReg'))$('#mpMuReg').value=v;muRender();if(MAP)muMapDraw(true)}
$('#muReg').onchange=()=>setReg($('#muReg').value);$('#mpMuReg').onchange=()=>setReg($('#mpMuReg').value);
$('#muAlim').onchange=()=>{const v=$('#muAlim').value;if(sup()){sup().muAlim=v;saveSups()}if(v&&v!=='__'){$('#fSed').value=v;$('#fSed').dispatchEvent(new Event('change'))}muRender()};
$('#bMuLoad').onclick=()=>$('#inMu').click();
$('#inMu').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(S.mu&&!(await ask('¿Reemplazar la muestra?',`Ya hay una muestra cargada (${S.mu.rows.length} deficiencias). Los registros ya verificados no se borran.`,'Reemplazar')))return;
 try{await muImport(f)}catch(err){console.error(err);dlgMsg('No se pudo leer la muestra',err.message||String(err))}};
$('#bMuMap').onclick=()=>{$('#mpMu').checked=true;go('mapa')};
let muT;$('#fMuCod').addEventListener('input',()=>{clearTimeout(muT);muT=setTimeout(muPick,250)});$('#fMuCod').addEventListener('change',()=>muPick());
function muPick(code){if(code!=null)$('#fMuCod').value=code;const v=$('#fMuCod').value.trim().toUpperCase();S.muRow=v&&S.muMap?S.muMap.get(v)||null:null;
 if(S.muRow&&S.muRow.alim){$('#fSed').value=S.muRow.alim;if(sup()){sup().alim=S.muRow.alim;addAlim(S.muRow.alim)}renderSedHint();refreshLists()}
 S.muPt=S.muRow&&S.muRow.lat!=null?{lat:S.muRow.lat,lon:S.muRow.lon,src:'coordenadas de la muestra'}:null;muShow();applyMt();if(!S.editId){S.comBase=null;comAuto(false)}draftSoon()}
function muShow(){const r=S.muRow,v=$('#fMuCod').value.trim();if(!v){$('#muBox').innerHTML='';return}
 if(!r){$('#muBox').innerHTML=`<div class="nf">El código ${esc(v)} no está en la muestra cargada.</div>`;return}
 const c=S.cat.find(x=>x.cod===r.tip),d=muDone().get(String(r.cod).toUpperCase()),st=e=>e?`<span class="st" style="background:${ECOL[e]||'#607d8b'}">${esc(e)}</span>`:'—';
 const rows=[['Tipificación',`<b>${esc(r.tip)}</b> · ${esc(r.dtip||(c?c.desc:''))}`],c?['Criterio',`${esc(c.crit)} <span class="mut">${esc(c.norma||'')}</span>`]:null,['Estado reportado',`${st(r.er||r.eo)} <span class="mut">${esc((S.mu&&S.mu.estadoCol)||'')}</span>${r.eo&&r.er&&r.eo!==r.er?` · original ${st(r.eo)}`:''}`],
  ['Instalación',`${esc(r.ti)} ${esc(r.ci)}`],['Alimentador / SED',`${esc(r.alim||'—')} / ${esc(r.sed||'—')}`],['Observaciones (concesionaria)',esc(r.obs||'—')],['Referencias',`${esc(r.r1||'—')} · ${esc(r.r2||'—')}`],
  ['Suministro cercano',esc(r.sum||'—')],['Ubicación',`${esc([r.dist,r.prov].filter(Boolean).join(', '))}${r.e?` · UTM ${Math.round(r.e)} ${Math.round(r.n)}`:''}`]].filter(Boolean);
 $('#muBox').innerHTML=`<div class="mubox">${d&&d.id!==S.editId?`<div class="warn" style="margin:0 0 6px"><b>⚠ Código ya registrado</b> (duplicado): ${st(d.estV)} · ${esc(supOf(d).supervisor||supOf(d).nombre||'')}${d.supId===S.cfg.supId?` · <a href="#" id="muEditDup">abrir el registro existente</a>`:''}</div>`:''}<table>${rows.map(([a,b])=>`<tr><td>${esc(a)}</td><td>${b}</td></tr>`).join('')}</table>${r.lat!=null?`<div style="margin-top:6px"><button type="button" class="btn sec sm" id="muGo">🗺 Ver en el mapa</button></div>`:''}</div>`;
 const ed=$('#muEditDup');if(ed)ed.onclick=ev=>{ev.preventDefault();editRec(d.id)};const g=$('#muGo');if(g)g.onclick=()=>{S.muFocus=r.cod;$('#mpMu').checked=true;go('mapa')}}
function muClear(){S.muRow=null;S.muPt=null;$('#fMuCod').value='';$('#muBox').innerHTML=''}
const muDesc=r=>[r.dtip,r.obs,r.sum?'Sum: '+r.sum:''].filter(Boolean).join(' - ');
function muCollect(d){const r=S.muRow,g=(k,s)=>mtShow(k)?$(s).value.trim():'',dv=!$('#dvdhBox').hidden;if(!r)return Object.assign(d,{alim:d.sed,mReg:true,defCod:'',tip:'',desc:''});
 return Object.assign(d,{alim:d.sed||r.alim,sed:d.sed||r.alim,mReg:true,mu:r,defCod:String(r.cod),distrito:r.dist,prov:r.prov,region:r.reg||(curReg()==='TODAS'?'LORETO':curReg()),cod:r.ci,tpunto:r.ti,tip:r.tip,desc:muDesc(r),ubic:'',ref:r.r1||'',ref2:r.r2||'',estO:r.er||r.eo||'',
  estV:mtShow('estV')?($('#segEstV').dataset.v||'PS'):'',coment:g('coment','#fComent'),dv:dv?num2($('#fDV').value):'',dh:dv?num2($('#fDH').value):''})}

/* ---------- Capa de la muestra en el Mapa Observaciones ---------- */
let muLayer=null;
/* Ficha del punto: incluye las otras deficiencias en el mismo sitio (los puntos encimados) */
function muPopup(r){const done=muDone(),dv=x=>done.get(String(x.cod).toUpperCase()),d=dv(r),e=d?(d.estV||'PS'):'',col=d?(ECOL[e]||'#607d8b'):PEND;
 const same=r.lat!=null?muRows().filter(x=>x!==r&&x.lat!=null&&distM(r.lat,r.lon,x.lat,x.lon)<4):[];
 return `<div class="pop"><b>${esc(r.cod)}</b> · ${esc(r.ti)} ${esc(r.ci)}<br><b>${esc(r.tip)}</b> ${esc(r.dtip||'')}<br><span style="color:#667">${esc(r.obs||'')}</span><br>Alim. ${esc(r.alim||'—')} · SED ${esc(r.sed||'—')}<br>Reportado: <b>${esc(r.er||r.eo||'—')}</b>${d?` · Verificado: <b style="color:${col}">${esc(e)}</b>`:' · <b>pendiente</b>'}<br><a href="#" data-mu="${esc(r.cod)}">${d?'Ver / editar verificación':'✔ Verificar esta deficiencia'}</a>`+
 (same.length?`<div style="margin-top:6px;border-top:1px solid #ddd;padding-top:4px"><b>En este mismo punto (${same.length}):</b>${same.slice(0,12).map(x=>{const y=dv(x);return `<br><a href="#" data-mu="${esc(x.cod)}">${esc(x.cod)}</a> · ${esc(x.tip)} · ${y?'✔ '+esc(y.estV||''):'<b>pendiente</b>'}`}).join('')}</div>`:'')+`</div>`}
async function muMapDraw(fit){await muEnsure();const card=$('#mpMuCard');if(!card)return;card.hidden=!S.mu;if(!MAP||typeof L==='undefined')return;
 if(!muLayer)muLayer=L.layerGroup().addTo(MAP);muLayer.clearLayers();S.muMk=new Map();
 if(sup()&&$('#mpPend').checked!==!!sup().mpPend)$('#mpPend').checked=!!sup().mpPend;
 if(!S.mu||!$('#mpMu').checked){$('#mpMuInfo').textContent='';mpProgRender([],{pend:0});return}
 const sel=$('#mpMuAlim'),cur=sel.value||(sup()&&sup().muAlim)||'';sel.innerHTML=`<option value="">Todos los alimentadores</option>`+muAlims().map(([a,n])=>`<option value="${esc(a||'__')}">${esc(a||'(sin alimentador)')} (${n})</option>`).join('');sel.value=[...sel.options].some(o=>o.value===cur)?cur:'';
 $('#mpMuReg').value=curReg();const done=muDone(),fa=sel.value,R=muRows().filter(r=>r.lat!=null&&(!fa||(r.alim||'__')===fa));const rend=L.canvas({padding:.3});const ll=[];let focus=null;const cnt={pend:0,PS:0,SD:0,SP:0,NE:0};const solo=$('#mpPend').checked;
 for(const r of R){const d=done.get(String(r.cod).toUpperCase()),e=d?(d.estV||'PS'):'',col=d?(ECOL[e]||'#607d8b'):PEND;cnt[d?e:'pend']=(cnt[d?e:'pend']||0)+1;
  if(solo&&d)continue;
  const m=(d?L.marker([r.lat,r.lon],{icon:haloIcon(col,r.ti==='SED'),zIndexOffset:500}):r.ti==='SED'?triMarker([r.lat,r.lon],{renderer:rend,radius:7,color:'#fff',weight:1.5,fillColor:col,fillOpacity:.95}):L.circleMarker([r.lat,r.lon],{renderer:rend,radius:6,color:'#fff',weight:1.5,fillColor:col,fillOpacity:.95})).addTo(muLayer);ll.push([r.lat,r.lon]);
  m.bindPopup(()=>muPopup(r));S.muMk.set(String(r.cod).toUpperCase(),m);
  if(S.muFocus&&String(r.cod)===String(S.muFocus))focus=m}
 const R0=muRows();$('#mapObs').classList.toggle('nohalo',done.size>150);$('#mpMuInfo').innerHTML=`${esc(regT(curReg()))}: ${R.length} puntos · pendientes <b>${cnt.pend}</b> · PS ${cnt.PS||0} · SD ${cnt.SD||0} · SP ${cnt.SP||0} · NE ${cnt.NE||0}`+(R0.some(r=>r.lat==null)?` · <span class="bad">${R0.filter(r=>r.lat==null).length} sin UTM</span>`:'');
 mpProgRender(R,cnt);if(!$('#mpNear').hidden)mpNearRender();
 if(focus){setFollow(false);MAP.setView(focus.getLatLng(),18);focus.openPopup();S.muFocus=null}else if(fit&&ll.length)MAP.fitBounds(ll,{padding:[30,30],maxZoom:17})}
$('#mpMu').onchange=()=>{drawPoints(false);muMapDraw(true)};$('#mpMuAlim').onchange=()=>{if(sup()){sup().muAlim=$('#mpMuAlim').value;saveSups()}muRender();muMapDraw(true)};
document.addEventListener('click',e=>{const a=e.target.closest('a[data-mu]');if(!a)return;e.preventDefault();const code=a.dataset.mu,d=muDone().get(String(code).toUpperCase());
 if(d&&d.supId===S.cfg.supId){editRec(d.id);return}
 if(MAP)MAP.closePopup();const sp=sup();S.preEdit=null;sp.mtProc='R';if(curTipo()!=='MT'){setTipo('MT')}S.editId=null;resetForm();sp.tipo='MT';setTipo('MT');applyMt();go('reg');muPick(code)});

/* Punto ya verificado: color del estado con aureola resplandeciente */
const haloIcon=(col,tri)=>L.divIcon({className:'',html:`<div class="halo" style="--c:${col}">${tri?`<svg class="hs" viewBox="0 0 20 20"><polygon points="10,1.5 19,18 1,18" fill="${col}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`:'<i></i>'}</div>`,iconSize:[22,22],iconAnchor:[11,11]});
/* Triángulo dibujado en canvas (rápido con miles de SED) */
let TriM=null;function triMarker(ll,o){if(!TriM)TriM=L.CircleMarker.extend({_updatePath(){const R=this._renderer;if(!R||!R._ctx||!R._drawing||this._empty())return;const p=this._point,r=this._radius,c=R._ctx;c.beginPath();c.moveTo(p.x,p.y-r*1.25);c.lineTo(p.x+r*1.15,p.y+r*0.85);c.lineTo(p.x-r*1.15,p.y+r*0.85);c.closePath();R._fillStroke(c,this)}});return new TriM(ll,o)}

/* ================= Comentarios uniformes (MT) según tipificación y estado constatado ================= */
/* Frases tomadas de las actas del informe de supervisión y de los registros de campo. La primera es la que se pone sola. */
const COMG={SD:['Cumple; deficiencia subsanada'],SP:['Subsanación preventiva implementada'],PS:['Persiste la deficiencia'],NE:['No existe deficiencia']};
const MANGA=['Se implementó mangas de silicona en el TMT','Conductor de MT cuenta con mangas aislantes'];
const COM={
 '1002':{SD:['EMT fue reemplazada','EMT deshabilitada'],PS:['EMT en mal estado de conservación']},
 '1008':{SD:['EMT verticalizada','EMT fue reemplazada','EMT fue reubicada'],PS:['EMT inclinada más de 5°']},
 '1012':{SD:['EMT reubicada','EMT se ubica dentro del límite de la vereda'],SP:['Se encontró muro contra impacto vehicular','Se implementó bloque contra impacto al costado de la EMT'],PS:['EMT ubicada en la calzada','EMT ubicada en la esquina, expuesta a impacto vehicular']},
 '1034':{SD:['Partes energizadas cumplen DMS respecto a edificación','EMT fue reubicada','EMT deshabilitada'],SP:['Se implementó cubierta aislante en partes energizadas'],PS:['Partes energizadas incumplen DMS respecto a edificación']},
 '1036':{SD:['Partes energizadas cumplen DMS respecto a líneas de comunicaciones','EMT fue reubicada'],SP:['Se implementó cubierta aislante en partes energizadas'],PS:['Partes energizadas incumplen DMS respecto a líneas de comunicaciones']},
 '1042':{SD:['Se implementó protección mecánica del cable de MT'],PS:['Protección mecánica del cable de MT rota o inexistente']},
 '1072':{SD:['La retenida se encuentra en buen estado','Retenida fue reubicada','EMT deshabilitada'],PS:['EMT con retenida destensada','Cable de retenida roto']},
 '1074':{SD:['Se instaló aislador a la retenida','Retenida con conexión a puesta a tierra'],PS:['EMT con retenida sin aislador','Retenida desconectada de puesta a tierra']},
 '1082':{SD:['EMT cuenta con sistema de puesta a tierra','EMT retirada','EMT deshabilitada'],PS:['EMT sin sistema de puesta a tierra']},
 '1086':{SD:['Resistencia de puesta a tierra dentro de lo normado'],PS:['Resistencia de puesta a tierra mayor a la normada']},
 '2002':{SD:['Poste de SED fue reemplazado','SED reubicada'],PS:['Poste de SED en mal estado de conservación']},
 '2004':{SD:['Poste de SED verticalizado','SED reubicada'],PS:['Poste de SED inclinado más de 5°']},
 '2008':{SD:['SED reubicada'],SP:['Se encontró muro contra impacto vehicular'],PS:['Estructura de SED ubicada en la calzada']},
 '2024':{SD:['SED cumple DMS respecto a edificación','SED fue reubicada'],SP:['Se implementó cubierta de fibra de vidrio en la SED'],PS:['SED incumple DMS respecto a edificación']},
 '2026':{SD:['SED cumple DMS respecto a líneas de comunicaciones','SED fue reubicada'],SP:['Se implementó cubierta de fibra de vidrio en la SED'],PS:['SED incumple DMS respecto a líneas de comunicaciones']},
 '2034':{SD:['Se implementó protección mecánica del cable de MT'],PS:['Protección mecánica del cable de MT rota o inexistente']},
 '2040':{SD:['Cruceta se encuentra en buen estado'],PS:['Cruceta / soporte en mal estado']},
 '2072':{SD:['La retenida se encuentra en buen estado','La retenida fue reubicada'],PS:['Retenida de SED destensada']},
 '2074':{SD:['Retenida de SED con conexión a puesta a tierra','Se instaló aislador a la retenida'],PS:['Retenida de SED desconectada de puesta a tierra']},
 '2082':{SD:['SED cuenta con sistema de puesta a tierra','Se implementó puesta a tierra en la SED','SED fue reubicada'],PS:['Sistema de puesta a tierra deteriorado','La SED no cuenta con puesta a tierra']},
 '2086':{SD:['Valores de puesta a tierra dentro de lo normado'],PS:['Falta mantenimiento a la puesta a tierra']},
 '2104':{SD:['Cajas portamedidor con conexión a puesta a tierra','SED fue reubicada'],PS:['Caja portamedidor sin conexión a puesta a tierra']},
 '2106':{SD:['Tablero y caja portamedidor en buen estado','Cajas portamedidor se encuentran con cerradura','Cajas de equipos de medición fueron reemplazadas'],PS:['Tablero sin tapa y en mal estado','Caja de equipo de medición sin cerradura']},
 '5010':{SD:['TMT cumple DMS respecto al nivel del terreno','TMT fue reubicado'],SP:MANGA,PS:['TMT incumple DMS respecto al nivel del terreno']},
 '5016':{SD:['TMT cumple DMS respecto a letrero / panel publicitario','TMT fue reubicado'],SP:MANGA,PS:['TMT incumple DMS respecto a letrero / panel publicitario']},
 '5018':{SD:['TMT cumple DMS respecto a cable de comunicaciones','TMT fue reubicado'],SP:MANGA,PS:['TMT incumple DMS respecto a cable de comunicaciones']},
 '5026':{SD:['TMT cumple DMS respecto a edificación','TMT fue reubicado','TMT reubicado a la berma central de la avenida'],SP:MANGA,PS:['TMT incumple DMS respecto a edificación']},
 '5030':{SD:['TMT cumple DMS respecto a estación de combustible','TMT fue reubicado'],SP:MANGA,PS:['TMT incumple DMS respecto a estación de combustible']},
 '5032':{SD:['TMT cumple DMS respecto a instalación de BT (pastoral / UAP)','TMT fue reubicado'],SP:['Conductor de MT cuenta con mangas aislantes respecto a pastoral','Se implementó mangas de silicona en el TMT'],PS:['TMT incumple DMS respecto a instalación de BT (pastoral / UAP)']},
 '5038':{SD:['TMT ya no pasa sobre edificación; cumple DMS','TMT fue reubicado'],SP:MANGA,PS:['TMT continúa sobre edificación']}};
function comSug(tip,e){const t=COM[tip]||{};const a=[...(t[e]||[]),...(COMG[e]||[])];if(e==='NE')a.unshift('No existe deficiencia');return [...new Set(a)]}
const DVRE=/\s*[;,]?\s*(DV|DH)\s*[=:]\s*[\d.,]+\s*m?(\s*[;,]?\s*(DV|DH)\s*[=:]\s*[\d.,]+\s*m?)?\s*$/i;
function curTipCom(){return mtProc()==='R'?(S.muRow?S.muRow.tip:''):($('#fTip').value==='__otro'?$('#fTipOtro').value.trim():$('#fTip').value)}
function comDV(){if($('#dvdhBox').hidden||$('#segEstV').dataset.v==='NE')return'';return dvdhTxt({dv:$('#fDV').value,dh:$('#fDH').value})}
/* Escribe el comentario: frase + DV/DH. Si el supervisor lo editó a mano, solo actualiza la parte DV/DH */
function comAuto(force){if(curTipo()!=='MT')return;const el=$('#fComent'),e=$('#segEstV').dataset.v||'PS',dv=comDV();
 if(force||el.dataset.auto!=='0'){const b=S.comBase||(mtProc()==='R'?comSug(curTipCom(),e)[0]||'':'');el.value=[b,dv].filter(Boolean).join('; ');el.dataset.auto='1'}
 else{const base=el.value.replace(DVRE,'').trim();el.value=[base,dv].filter(Boolean).join('; ')}comSugRender()}
function comSugRender(){const box=$('#comSug');if(!box)return;if(curTipo()!=='MT'||!mtShow('coment')){box.innerHTML='';return}const e=$('#segEstV').dataset.v||'PS';
 box.innerHTML=comSug(curTipCom(),e).map(s=>`<button type="button" data-c="${esc(s)}">${esc(s)}</button>`).join('')+(($('#fComent').dataset.auto==='0')?'<button type="button" data-c="" class="rg">↺ Volver a automático</button>':'')}
$('#comSug').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.comBase=b.dataset.c||null;comAuto(true);draftSoon()};
$('#fComent').addEventListener('input',()=>{$('#fComent').dataset.auto='0';comSugRender()});
['#fDV','#fDH'].forEach(s=>$(s).addEventListener('input',()=>comAuto(false)));
$('#segEstV').addEventListener('click',e=>{if(e.target.closest('button')){S.comBase=null;comAuto(false)}});

/* ================= Robustez: registro de errores, miniaturas, mapa estable, lector Excel liviano ================= */
const APPV='v51';
/* ---------- 1. Registro de errores (diagnóstico) ---------- */
S.errlog=[];(async()=>{try{S.errlog=(await DB.get('errlog'))||[]}catch(e){}})();
let errSaveT=null,lastErrToast=0;
function logErr(where,e){try{const m=(e&&(e.message||e.reason&&e.reason.message))||String(e);const st=String((e&&e.stack)||(e&&e.reason&&e.reason.stack)||'').split('\n').slice(0,4).join(' | ');
 S.errlog.push({t:Date.now(),v:APPV,w:where,m:m.slice(0,300),s:st.slice(0,600),view:S.view});if(S.errlog.length>80)S.errlog=S.errlog.slice(-80);
 clearTimeout(errSaveT);errSaveT=setTimeout(()=>DB.set('errlog',S.errlog).catch(()=>{}),800);
 if(Date.now()-lastErrToast>8000){lastErrToast=Date.now();try{toast('Se produjo un error y se recuperó la pantalla (quedó registrado en Datos → Diagnóstico)',4500)}catch(_){}}
 console.error('['+where+']',e)}catch(_){}}
window.addEventListener('error',ev=>{if(ev&&ev.message&&/ResizeObserver loop/.test(ev.message))return;logErr('error',ev.error||ev.message)});
window.addEventListener('unhandledrejection',ev=>logErr('promesa',ev.reason||ev));
/* Envuelve las funciones de pantalla: si una falla, las demás siguen funcionando */
function guardF(name,f){if(typeof f!=='function'||f.__g)return f;const g=function(...a){try{const r=f.apply(this,a);if(r&&typeof r.catch==='function')return r.catch(e=>{logErr(name,e)});return r}catch(e){logErr(name,e)}};g.__g=true;return g}
try{renderList=guardF('renderList',renderList)}catch(e){}
try{refreshLists=guardF('refreshLists',refreshLists)}catch(e){}
try{renderExp=guardF('renderExp',renderExp)}catch(e){}
try{renderDatos=guardF('renderDatos',renderDatos)}catch(e){}
try{muRender=guardF('muRender',muRender)}catch(e){}
try{muMapDraw=guardF('muMapDraw',muMapDraw)}catch(e){}
try{drawPoints=guardF('drawPoints',drawPoints)}catch(e){}
try{renderMap=guardF('renderMap',renderMap)}catch(e){}
try{renderSedHint=guardF('renderSedHint',renderSedHint)}catch(e){}
try{renderGPS=guardF('renderGPS',renderGPS)}catch(e){}
try{renderGeo=guardF('renderGeo',renderGeo)}catch(e){}
try{applyMt=guardF('applyMt',applyMt)}catch(e){}
try{comSugRender=guardF('comSugRender',comSugRender)}catch(e){}
try{muShow=guardF('muShow',muShow)}catch(e){}

/* ---------- 2. Miniaturas: la lista ya no decodifica las fotos completas ---------- */
async function makeThumb(blob,W=220){try{let bmp=null;
  if(self.createImageBitmap){try{bmp=await createImageBitmap(blob,{resizeWidth:W,resizeQuality:'medium'})}catch(e){bmp=null}}
  let w,h,src;if(bmp){w=bmp.width;h=bmp.height;src=bmp}else{const u=URL.createObjectURL(blob);try{src=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u})}finally{setTimeout(()=>URL.revokeObjectURL(u),0)}const k=W/src.naturalWidth;w=W;h=Math.round(src.naturalHeight*k)}
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(src,0,0,w,h);if(bmp&&bmp.close)bmp.close();
  const out=await new Promise(r=>cv.toBlob(r,'image/jpeg',.72));cv.width=cv.height=0;return out}catch(e){return null}}
let thumbBusy=false;
async function thumbBackfill(){if(thumbBusy)return;thumbBusy=true;try{for(const r of S.all){if(!r.foto||r.thumb)continue;const t=await makeThumb(r.foto);if(t){r.thumb=t;try{await DB.put(r)}catch(e){}const im=document.querySelector(`#lista img[data-id="${r.id}"]`);if(im&&!im.src)lazyImg(im)}await new Promise(z=>setTimeout(z,60))}}finally{thumbBusy=false}}
const imgIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){imgIO.unobserve(e.target);lazyImg(e.target)}}),{rootMargin:'300px'}):null;
function lazyImg(i){const r=S.all.find(x=>x.id==i.dataset.id);if(!r)return;const b=r.thumb;if(!b){i.closest('.item')&&i.classList.add('wait');thumbBackfill();return}
 const u=URL.createObjectURL(b);i.onload=i.onerror=()=>URL.revokeObjectURL(u);i.src=u;i.classList.remove('wait')}
function listImgs(){$$('#lista img[data-id]').forEach(i=>{if(imgIO)imgIO.observe(i);else lazyImg(i)})}

/* ---------- 3. Mapa estable dentro de su recuadro ---------- */
if('ResizeObserver' in window){let t;new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(()=>{try{if(MAP&&S.view==='mapa')MAP.invalidateSize({pan:false})}catch(e){}},150)}).observe($('#mapObs'))}
window.addEventListener('orientationchange',()=>setTimeout(()=>{try{MAP&&MAP.invalidateSize()}catch(e){}},400));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.view==='mapa')setTimeout(()=>{try{MAP&&MAP.invalidateSize()}catch(e){}},300)});

/* ---------- 4. Lector Excel liviano (no arma el libro completo en memoria) ---------- */
const xmlDec=s=>s.replace(/&(lt|gt|amp|quot|apos|#\d+|#x[0-9a-f]+);/gi,(m,c)=>c==='lt'?'<':c==='gt'?'>':c==='amp'?'&':c==='quot'?'"':c==='apos'?"'":c[1]==='x'||c[1]==='X'?String.fromCodePoint(parseInt(c.slice(2),16)):String.fromCodePoint(+c.slice(1)));
const colIdx=s=>{let n=0;for(const ch of s)n=n*26+ch.charCodeAt(0)-64;return n};
async function leanXlsxSheets(file){const z=await JSZip.loadAsync(await file.arrayBuffer());
 const ssx=z.file('xl/sharedStrings.xml');const SS=[];if(ssx){const t=await ssx.async('string');const re=/<si>([\s\S]*?)<\/si>/g;let m;while((m=re.exec(t))){let s='';const r2=/<t[^>]*>([\s\S]*?)<\/t>/g;let k;while((k=r2.exec(m[1])))s+=k[1];SS.push(xmlDec(s))}}
 const wb=await z.file('xl/workbook.xml').async('string'),rels=await z.file('xl/_rels/workbook.xml.rels').async('string');const RM={};rels.replace(/<Relationship\b[^>]*>/g,x=>{const id=/Id="([^"]+)"/.exec(x),tg=/Target="([^"]+)"/.exec(x);if(id&&tg)RM[id[1]]=tg[1];return x});
 const sheets=[];wb.replace(/<sheet\b[^>]*>/g,x=>{const n=/name="([^"]*)"/.exec(x),id=/r:id="([^"]+)"/.exec(x);if(id&&RM[id[1]]){let p=RM[id[1]].replace(/^\//,'');if(!p.startsWith('xl/'))p='xl/'+p;sheets.push({name:n?xmlDec(n[1]):'',path:p})}return x});
 return{z,SS,sheets}}
function* leanRows(xml,SS){const re=/<row\b[^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g;let m;
 while((m=re.exec(xml))){const out=[];if(m[1]){const cr=/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;let c;while((c=cr.exec(m[1]))){const at=c[1],ref=/\br="([A-Z]+)\d+"/.exec(at);if(!ref)continue;const i=colIdx(ref[1]),t=(/\bt="([^"]+)"/.exec(at)||[])[1],body=c[2]||'';let v='';
   if(t==='s'){const k=/<v>([\s\S]*?)<\/v>/.exec(body);v=k?SS[+k[1]]??'':''}else if(t==='inlineStr'){let s='';const r2=/<t[^>]*>([\s\S]*?)<\/t>/g;let k;while((k=r2.exec(body)))s+=k[1];v=xmlDec(s)}else{const k=/<v>([\s\S]*?)<\/v>/.exec(body);v=k?xmlDec(k[1]):''}
   out[i]=v}}yield out}}
/* Reemplaza la lectura de la muestra: mismo resultado, mucha menos memoria */
async function muReadRows(file){const{z,SS,sheets}=await leanXlsxSheets(file);
 for(const sh of sheets){const f=z.file(sh.path);if(!f)continue;const xml=await f.async('string');let H=null,n=0;const rows=[];
  for(const r of leanRows(xml,SS)){n++;if(!H){const vals=r.map(v=>nrm(v));if(vals.includes('codigo')&&(vals.includes('tipo de deficiencia')||vals.includes('codigo instalacion'))){H=r.map(v=>v==null?'':String(v));continue}if(n>15)break;continue}rows.push(r)}
  if(H)return{H,rows}}
 return null}

/* ---------- 5. Mantenimiento al iniciar ---------- */
setTimeout(()=>{try{thumbBackfill()}catch(e){}},4000);
function renderDiag(){const box=$('#diagBox');if(!box)return;const L=S.errlog||[];
 if(navigator.storage&&navigator.storage.estimate&&!renderDiag._est){renderDiag._est=1;navigator.storage.estimate().then(e=>{S.stEst=e;renderDiag._est=0;const el=$('#diagSt');if(el)el.textContent=` · almacenamiento ${(e.usage/1048576).toFixed(0)} MB de ${(e.quota/1048576).toFixed(0)} MB`}).catch(()=>{renderDiag._est=0})}
 box.innerHTML=`<div class="hint" style="margin:0 0 6px">Versión ${APPV}<span id="diagSt"></span>${S.persist===false?' · <span class="bad">almacenamiento no protegido: instale la app en la pantalla de inicio</span>':S.persist?' · almacenamiento protegido ✔':''} · ${S.all.length} registros · ${S.all.filter(r=>r.foto&&!r.thumb).length} miniaturas pendientes · errores registrados: <b>${L.length}</b></div>`+(L.length?`<div style="max-height:180px;overflow:auto;font-size:12px;background:#f6f7f9;border-radius:8px;padding:6px 8px">${L.slice(-15).reverse().map(e=>`<div style="margin-bottom:4px"><b>${esc(new Date(e.t).toLocaleString('es-PE'))}</b> · ${esc(e.w)} · ${esc(e.m)}</div>`).join('')}</div>`:'')+
 `<div class="btns h" style="margin-top:8px"><button class="btn sec sm" id="bDiagDl">⬇ Descargar diagnóstico</button><button class="btn sec sm" id="bDiagClr">Limpiar</button></div>`;
 $('#bDiagDl').onclick=()=>{const info={version:APPV,fecha:new Date().toISOString(),ua:navigator.userAgent,registros:S.all.length,supervisiones:S.sups.length,muestra:S.mu?S.mu.rows.length:0,errores:S.errlog};dl(new Blob([JSON.stringify(info,null,1)],{type:'application/json'}),'Diagnostico_app_'+stampName(Date.now())+'.json')};
 $('#bDiagClr').onclick=async()=>{S.errlog=[];await DB.set('errlog',[]);renderDiag()}}

/* ---------- 6. Aviso de versión ---------- */
(async()=>{try{const lv=await DB.get('lastV');if(lv!==APPV){await DB.set('lastV',APPV);if(lv)setTimeout(()=>toast('App actualizada a '+APPV,4000),1500)}}catch(e){}})();

/* ---------- 7. Almacenamiento persistente (que el teléfono no borre los datos por falta de espacio) ---------- */
(async()=>{try{if(navigator.storage&&navigator.storage.persisted){let p=await navigator.storage.persisted();if(!p&&navigator.storage.persist)p=await navigator.storage.persist();S.persist=p}}catch(e){}})();

/* ---------- 8. Migración: registros antiguos con Blob → bytes (más seguro en iPhone) ---------- */
setTimeout(async()=>{try{if(await DB.get('migBuf1'))return;for(const r of S.all){if(r.foto){try{await DB.put(r)}catch(e){logErr('migrar',e)}await new Promise(z=>setTimeout(z,30))}}await DB.set('migBuf1',1)}catch(e){}},6000);

/* ================= Pantalla fija tipo app + mapa a pantalla completa con avance y cercanas ================= */
/* Alturas reales de la barra superior y del menú inferior (el mapa ocupa exactamente el espacio entre ambos) */
function setBars(){const h=document.querySelector('header.top'),n=document.querySelector('.nav');const r=document.documentElement.style;
 if(h)r.setProperty('--hh',Math.round(h.getBoundingClientRect().height)+'px');if(n)r.setProperty('--nh',Math.round(n.getBoundingClientRect().height)+'px')}
setBars();window.addEventListener('resize',()=>{setBars();mapFix()});window.addEventListener('orientationchange',()=>setTimeout(()=>{setBars();mapFix()},350));
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{setBars();mapFix()});
/* iPhone: bloquea el zoom de pellizco de la página (el mapa sí hace zoom) */
['gesturestart','gesturechange'].forEach(ev=>document.addEventListener(ev,e=>{if(!e.target.closest||!e.target.closest('#mapObs'))e.preventDefault()},{passive:false}));
let mapFixT;function mapFix(){clearTimeout(mapFixT);mapFixT=setTimeout(()=>{try{if(MAP&&S.view==='mapa')MAP.invalidateSize({pan:false})}catch(e){}},120)}
/* Modo mapa: la página no se desplaza; solo se mueve el mapa */
const _go=go;go=function(v){document.body.classList.toggle('mapmode',v==='mapa');if(v!=='mapa'){$('#mpOpts').hidden=true;$('#mpNear').hidden=true}setBars();_go(v);if(v==='mapa')mapFix()};
$$('.nav button').forEach(b=>b.onclick=()=>go(b.dataset.v));
/* Hojas sobre el mapa */
function sheet(id,open){['mpOpts','mpNear'].forEach(k=>{$('#'+k).hidden=k===id?!open:true})}
$('#mpOptBtn').onclick=()=>sheet('mpOpts',$('#mpOpts').hidden);
$('#mpNearBtn').onclick=()=>{const op=$('#mpNear').hidden;sheet('mpNear',op);if(op)mpNearRender()};
document.addEventListener('click',e=>{const x=e.target.closest('.mx');if(x){$('#'+x.dataset.x).hidden=true}});
['#mpOpts','#mpNear','.mapbar'].forEach(s=>{const el=$(s);if(el&&typeof L!=='undefined'){L.DomEvent.disableClickPropagation(el);L.DomEvent.disableScrollPropagation(el)}});
/* Solo pendientes */
$('#mpPend').onchange=()=>{if(sup()){sup().mpPend=$('#mpPend').checked;saveSups()}muMapDraw(false)};

/* ---------- Distancias y deficiencias cercanas ---------- */
const distM=(a,b,c,d)=>{const k=Math.cos((a+c)/2*Math.PI/180);return Math.hypot((d-b)*111320*k,(c-a)*110574)};
function nearRows(lat,lon,n=15,maxM=600,onlyPend=false,fa){if(!S.mu||lat==null)return[];const done=muDone();const out=[];if(fa==null)fa=(sup()&&sup().muAlim)||'';
 for(const r of muRows()){if(fa&&(r.alim||'__')!==fa)continue;if(r.lat==null)continue;const dd=distM(lat,lon,r.lat,r.lon);if(dd>maxM)continue;const d=done.get(String(r.cod).toUpperCase());if(onlyPend&&d)continue;out.push({r,d:dd,v:d})}
 out.sort((a,b)=>a.d-b.d);return out.slice(0,n)}
const fmtD=m=>m<1?'aquí':m<1000?Math.round(m)+' m':(m/1000).toFixed(1)+' km';
function nearItem(o,ctx){const e=o.v?(o.v.estV||'PS'):'',col=o.v?(ECOL[e]||'#607d8b'):PEND;
 return `<div class="nr" data-cod="${esc(o.r.cod)}" data-ctx="${ctx}"><i style="background:${col}" class="${o.v?'ok':''}"></i><div class="nt"><b>${esc(o.r.cod)}</b> · ${esc(o.r.tip)} · ${esc(o.r.ti)} ${esc(o.r.ci)}<div class="ns">${o.v?'✔ '+esc(e):'pendiente'} · reportado ${esc(o.r.er||o.r.eo||'—')} · ${esc((o.r.obs||o.r.dtip||'').slice(0,70))}</div></div><span class="nd">${fmtD(o.d)}</span></div>`}
/* En el mapa */
function mpCenter(){if(S.gps&&S.gps.acc!=null&&S.gps.acc<150&&Date.now()-(S.gps.t||0)<120000)return{lat:S.gps.lat,lon:S.gps.lon,src:'su ubicación'};const c=MAP?MAP.getCenter():null;return c?{lat:c.lat,lon:c.lng,src:'el centro del mapa'}:null}
function mpNearRender(){const c=mpCenter(),box=$('#mpNearList');if(!c||!S.mu){box.innerHTML='<div class="hint">Sin muestra cargada.</div>';return}
 const fa=$('#mpMuAlim').value||'';const L1=nearRows(c.lat,c.lon,25,800,$('#mpPend').checked,fa);$('#mpNearSub').textContent=` · desde ${c.src}`+(fa?` · alimentador ${fa==='__'?'(sin alimentador)':fa}`:' · todos los alimentadores');
 box.innerHTML=L1.length?L1.map(o=>nearItem(o,'map')).join(''):'<div class="hint">No hay deficiencias de la muestra a menos de 800 m.</div>'}
/* En el formulario Regular: fila de cercanas a mi ubicación (o al punto elegido) */
let muNearT=0;
function muNearRender(force){const box=$('#muNear');if(!box)return;if(curTipo()!=='MT'||mtProc()!=='R'||!S.mu){box.innerHTML='';return}
 if(!force&&Date.now()-muNearT<6000)return;muNearT=Date.now();
 let c=null,src='';if(S.gps&&S.gps.acc!=null&&S.gps.acc<150&&Date.now()-(S.gps.t||0)<120000){c=S.gps;src='de su ubicación'}else if(S.muRow&&S.muRow.lat!=null){c=S.muRow;src='del punto elegido'}
 if(!c){box.innerHTML='<div class="hint">📍 Cercanas: active el GPS para ver las deficiencias de la muestra a su alrededor.</div>';return}
 const L1=nearRows(c.lat,c.lon,8,400,false);
 const fa0=(sup()&&sup().muAlim)||'';box.innerHTML=`<div class="nearhd">📍 Cercanas ${src}${fa0?` · alim. ${esc(fa0==='__'?'(sin alimentador)':fa0)}`:''} <span class="mut">(toque para cargar)</span></div>`+(L1.length?`<div class="nearlist">${L1.map(o=>nearItem(o,'form')).join('')}</div>`:'<div class="hint">No hay deficiencias de la muestra a menos de 400 m.</div>')}
document.addEventListener('click',e=>{const it=e.target.closest('.nr');if(!it)return;const code=it.dataset.cod;
 if(it.dataset.ctx==='form'){const d=muDone().get(String(code).toUpperCase());if(d&&d.supId===S.cfg.supId&&!S.editId){editRec(d.id);return}muPick(code);window.scrollTo({top:$('#muPanel').offsetTop-60,behavior:'smooth'});return}
 const r=S.muMap&&S.muMap.get(String(code).toUpperCase());if(!r||r.lat==null)return;$('#mpNear').hidden=true;setFollow(false);MAP.setView([r.lat,r.lon],19);const mk=S.muMk&&S.muMk.get(String(code).toUpperCase());setTimeout(()=>{if(mk)mk.openPopup();else L.popup().setLatLng([r.lat,r.lon]).setContent(muPopup(r)).openOn(MAP)},250)});
/* Avance sobre el mapa */
function mpProgRender(R,cnt){const has=!!(S.mu&&$('#mpMu').checked);$('#mpPendLbl').hidden=!has;$('#mpNearBtn').hidden=!has;
 if(!has){$('#mpProg').textContent=$('#mpInfo').textContent||'Mapa Observaciones';return}
 const tot=R.length,ok=tot-cnt.pend,pc=tot?Math.round(ok*100/tot):0,fa=$('#mpMuAlim').value;
 $('#mpProg').innerHTML=`<b>${esc(fa&&fa!=='__'?fa:regT(curReg()))}</b> · ${ok}/${tot} ✔ · faltan <b>${cnt.pend}</b><span class="pbar"><span style="width:${pc}%"></span></span>`}
setInterval(()=>{if(S.view==='reg')muNearRender(false)},8000);

/* ================= Inicio ================= */
function initUI(){syncStampBox();refreshLists();setTipo(curTipo());resetForm();go(S.view);renderGPS();startGPS()}
(async()=>{
 await DB.open();
 if(!DB.ok){const f=$('#fatal');f.hidden=false;f.textContent='⚠ ESTE NAVEGADOR NO ESTÁ GUARDANDO LOS DATOS (modo incógnito o archivo abierto desde un visor). No registre datos de campo aquí: abra la app en Chrome normal o instálela desde la web.'}
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 const cfg=await DB.get('cfg');if(cfg)Object.assign(S.cfg,cfg);
 S.sups=(await DB.get('sups'))||[];if(!Array.isArray(S.sups))S.sups=[];
 {const bk=await DB.get('sups_bk');if(Array.isArray(bk))for(const b of bk)if(b&&b.id&&!S.sups.some(x=>x.id===b.id))S.sups.push(b)}S.cat=(await DB.get('cat'))||JSON.parse(JSON.stringify(CAT0));
 // migrar catálogo v1 (tipos[]) si existiera
 if(S.cat.length&&S.cat[0].tipos)S.cat=JSON.parse(JSON.stringify(CAT0));
 S.all=await DB.all();S.ext=(await DB.get('extPts'))||[];
 // migrar registros de la versión anterior (sin supervisión)
 const huerf=S.all.filter(r=>!r.supId);if(huerf.length||!S.sups.length){const old=await DB.get('cfg');const o=newSup(old&&old.nombre?old.nombre:'Supervisión 1');if(huerf.length){const seds=await DB.get('seds');if(seds)o.seds=seds;for(const r of huerf){r.supId=o.id;await DB.put(r)}}S.cfg.supId=S.cfg.supId&&S.sups.some(x=>x.id===S.cfg.supId&&x!==o)?S.cfg.supId:o.id;await saveSups()}
 /* Autorreparación: registros cuya supervisión no está en la lista → se recrea la supervisión para no «perder» registros */
 {const ids=new Set(S.sups.map(x=>x.id));const orph=[...new Set(S.all.filter(r=>r.supId!=null&&!ids.has(r.supId)).map(r=>r.supId))];
  for(const id of orph){const n=S.all.filter(r=>r.supId===id);const o=newSup('Recuperada ('+n.length+' registros)');S.sups.pop();o.id=id;const r0=n.find(r=>r.mReg);if(r0){o.tipo='MT';o.mtProc='R';o.alim=r0.alim||r0.sed||''}
   S.sups.push(o);try{if(!(await DB.get('mu_'+id)))for(const k of ['mu_'+id]){}}catch(e){}}
  if(orph.length){await saveSups();setTimeout(()=>{try{toast('Se recuperaron '+orph.length+' supervisión(es) con sus registros',5000)}catch(e){}},2000)}}
 {const cnt=id=>S.all.filter(r=>r.supId===id).length;const cur=S.sups.find(x=>x.id===S.cfg.supId);if(!cur)S.cfg.supId=[...S.sups].sort((a,b)=>cnt(b.id)-cnt(a.id))[0].id}await saveCfg();
 initUI();await restoreDraft();
 await loadSumDB();await SEDS.load();if($('#fCod').value)lookupA4(true);renderSedHint();
})();
window.addEventListener('beforeunload',e=>{if(S.foto&&!S.editId){saveDraft()}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveDraft()});
window.APP={S,DB,buildPlan,makeXlsx,makePDF,makeDocx,loadBytes,initUI,ensureSed,saveSups,saveCfg,refreshLists,recs,sup,procFoto,utm,parseExif,backupZip};

