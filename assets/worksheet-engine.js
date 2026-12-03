/* Mathable shared worksheet engine. One captured set for both PDF exports. */
window.MathableWorksheet = (()=>{
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const item=(q,a,s='')=>({q,a,s});
function extra(slug,i){let n=rand(2,99), k=rand(2,12), a=rand(20,75), b=rand(20,75);switch(slug){
case 'advanced-decimals-7':return item(`Convert ${n}.${k} metres to centimetres.`,(Number(`${n}.${k}`)*100).toFixed(0)+' cm','Multiply metres by 100.');
case 'algebra-play-8':return item(`Expand ${k}(x + ${n}).`,`${k}x + ${k*n}`,'Multiply both terms by the outside factor.');
case 'common-ground-7':{let x=k*n,y=k*(n+1);return item(`Find the HCF of ${x} and ${y}.`,k,`Consecutive integers ${n} and ${n+1} have HCF 1; both are multiplied by ${k}.`);}
case 'finding-unknown-7':return item(`Solve ${k}x + ${a} = ${k*n+a}.`,n,`Subtract ${a}, then divide by ${k}.`);
case 'letter-numbers-7':return item(`Write an expression for ${k} times a number x, increased by ${n}.`,`${k}x + ${n}`,'Multiply x first, then add.');
case 'lines-angles-6':return item(`Two angles form a straight angle. One is ${n}°. Find the other.`,`${180-n}°`,'Subtract from 180°.' );
case 'number-play-7':return item(`Find the next two terms: ${n}, ${n+k}, ${n+2*k}, ${n+3*k}.`,`${n+4*k}, ${n+5*k}`,`Add ${k} each time.`);
case 'number-play-8':return item(`Find the remainder when ${n*k+1} is divided by ${k}.`,1,`${n*k+1} = ${n} × ${k} + 1.`);
case 'playing-constructions-6':return item(`A compass is opened to ${n} mm to draw a circle. What is its diameter?`,`${2*n} mm`,'The diameter is twice the radius.');
case 'symmetry-6':return item(`A point is ${n} mm from a mirror line. How far is its reflected point from the line?`,`${n} mm`,'The perpendicular distances to the mirror line are equal.');
case 'square-cube-8':return item(`Find the square of ${n}.`,n*n,`${n} × ${n}.`);
case 'quadrilaterals-8':return i%2?item(`A parallelogram has angle A = ${a}°. Find adjacent angle B.`,`${180-a}°`,`Adjacent angles sum to 180°.`):item(`Three angles of a quadrilateral are ${a+40}°, ${b+40}° and 90°. Find the fourth.`,`${190-a-b}°`,`Subtract the three angles from 360°.`);
case 'parallel-lines-7':case 'three-lines-7':return i%2?item(`Two straight lines intersect. One angle is ${a}°. Find its vertically opposite angle.`,`${a}°`,`Vertically opposite angles are equal.`):item(`Two adjacent angles form a straight line. One is ${a}°. Find the other.`,`${180-a}°`,`Subtract from 180°.`);
case 'geometric-twins-7':return item(`Two congruent triangles have corresponding sides of ${n} cm and x cm. Find x.`,`${n} cm`,`Corresponding sides of congruent triangles are equal.`);
case 'geometric-themes-8':return item(`A prism has a ${n+1}-sided polygon as its base. Find its number of vertices, edges and faces.`,`${2*(n+1)}, ${3*(n+1)}, ${n+3}`,`Two bases give 2n vertices; 3n edges; n side faces plus 2 bases.`);
case 'constructions-tilings-7':return item(`A rectangular floor has ${n} rows of ${k} identical square tiles, without gaps. How many tiles?`,n*k,`${n} × ${k} = ${n*k}.`);
case 'pythagoras-theorem-8':return item(`A right triangle has perpendicular sides ${3*n} cm and ${4*n} cm. Find the hypotenuse.`,`${5*n} cm`,`√(${3*n}² + ${4*n}²) = ${5*n}.`);
case 'number-play-6':return item(`Round ${n*1000+k*10} to the nearest thousand.`,n*1000,'The hundreds digit is less than 5, so round down.');
case 'patterns-math-6':return i%2?item(`Find the next two terms: ${n}, ${n+k}, ${n+2*k}, ${n+3*k}.`,`${n+4*k}, ${n+5*k}`,`Add ${k} each time.`):item(`Find the ${n}th square number.`,n*n,`${n} × ${n}.`);
case 'data-handling-6':return item(`A survey records ${n} votes for cricket, ${k} for football and ${b} for hockey. Find the total.`,n+k+b,`Add the three frequencies.`);
case 'connecting-dots-7':return item(`Find the mean of ${n}, ${n+k}, ${n+2*k}.`,n+k,`Sum = ${3*(n+k)}; divide by 3.`);
case 'proportional-reasoning-8-1':return item(`${k} notebooks cost ₹${k*n}. Find the cost of ${k+3} notebooks at the same rate.`,`₹${(k+3)*n}`,`One costs ₹${n}; multiply by ${k+3}.`);
case 'proportional-reasoning-8-2':return item(`On a map with scale 1:100,000, what actual distance does ${n} cm represent?`,`${n} km`,`100,000 cm = 1 km.`);
case 'fractions-disguise-8':return item(`Find ${k*5}% of ${n*20}.`,k*n,`Multiply by ${k*5}/100.`);
case 'prime-time-6':{let x=n+1, z=x, f=[];for(let d=2;d<=z;d++)while(z%d===0){f.push(d);z/=d;}return i%2?item(`Write ${x} as a product of prime factors.`,f.join(' × '),`Divide repeatedly by prime factors.`):item(`Is ${x} prime or composite? Give a reason.`,f.length===1?'Prime':'Composite',f.length===1?`Only 1 and ${x} divide it.`:`${x} = ${f.join(' × ')}.`);}
case 'story-numbers-8':return item(`Convert ${n} from base ten to base ${k>8?8:k}.`,n.toString(Math.min(k,8)),`Repeatedly divide by the new base and read remainders in reverse order.`);
case 'large-numbers-vii':return item(`A store packs ${n*1000} items into cartons of ${k*10}. How many full cartons and leftover items?`,`${Math.floor(n*1000/(k*10))} cartons, ${n*1000%(k*10)} left`,`Divide and find the remainder.`);
}return null;}
function build(slug,source,count){const out=[],seen=new Set();function add(x){if(!x)return;const q=Array.isArray(x)?x[0]:x.q;const a=Array.isArray(x)?x[1]:(x.a??x.answer);if(q==null||a==null)return;const clean=String(q).replace(/Type yes or no\.?/gi,'Write yes or no.');if(seen.has(clean))return;seen.add(clean);out.push({q:clean,a:String(a),s:String(x.s??x.steps??x.r??x.h??''),diagram:x.diagram||''});}for(let i=0;i<Math.min(count,8);i++)add(source(i));for(let i=0;i<3000&&out.length<count;i++){const ex=extra(slug,i);add(ex&&i%2===0?ex:source(i));}return out;}
// Shared print layout. The exported node itself is always in normal document flow.
const PRINT_CSS=`
@page { size:A4; margin: 12mm 12mm 18mm; }
html,body { margin:0; padding:0; background:#fff; color:#272b6a; font:14px/1.45 Arial,sans-serif; }
.worksheet-document { display:block; position:static; width:100%; box-sizing:border-box; background:#fff; color:#272b6a; font:14px/1.45 Arial,sans-serif; text-align:left; }
.worksheet-document * { box-sizing:border-box; }
.worksheet-document h1 { color:#272b6a; font: bold 22px/1.25 Arial,sans-serif; margin:8px 0; }
.worksheet-document .ws-heading { border-bottom:3px solid #4bc2c4; padding:0 0 12px; margin:0 0 16px; break-inside:avoid; page-break-inside:avoid; }
.worksheet-document .ws-logo { display:block; width:auto; max-width:185px; height:48px; object-fit:contain; }
.worksheet-document .ws-list { padding:0 0 0 25px; margin:0; }
.worksheet-document .ws-question { display:list-item; position:static; margin:0 0 14px; padding:4px 0 2px; break-inside:avoid; page-break-inside:avoid; overflow-wrap:anywhere; }
.worksheet-document .ws-answer-space { height:37px; border-bottom:1px solid #a5a7b5; }
.worksheet-document .ws-answer { margin-top:5px; }
.worksheet-document svg,.worksheet-document img { max-width:100%; }
.worksheet-document table { border-collapse:collapse; max-width:100%; }
.worksheet-document td,.worksheet-document th { border:1px solid #a5a7b5; padding:4px 8px; }
.worksheet-document .ws-footer { border-top:1px solid #4bc2c4; padding:7px 0 0; margin:16px 0 0; font-size:10px; break-inside:avoid; }
.ws-print-toolbar { padding:12px; border-bottom:1px solid #ccc; background:#f3f7f7; font:14px Arial,sans-serif; }
.ws-print-toolbar button { padding:10px 16px; border:0; border-radius:6px; background:#272b6a; color:white; font-weight:bold; cursor:pointer; margin-right:10px; }
@media screen { body.ws-print-page .worksheet-document { max-width:186mm; margin:24px auto; padding:0 12px; } }
@media print { .ws-print-toolbar { display:none!important; } body.ws-print-page .worksheet-document { max-width:none; margin:0; padding:0; } .worksheet-document .ws-footer { position:fixed; left:0; right:0; bottom:-10mm; margin:0; padding:4px 0 0; background:white; } * { print-color-adjust:exact; -webkit-print-color-adjust:exact; } }
`;
function createDocument(doc,title,set,answers,logo,footer=true){
 const stage=doc.createElement('div');stage.className='worksheet-document';
 // Inline layout survives html2pdf's internal clone; no absolute or fixed positioning.
 stage.style.cssText='display:block;position:static;width:100%;height:auto;overflow:visible;box-sizing:border-box;background:#fff;color:#272b6a;font:14px/1.45 Arial,sans-serif;text-align:left;';
 const heading=doc.createElement('div');heading.className='ws-heading';
 const img=doc.createElement('img');img.className='ws-logo';img.src=logo;img.alt='Abhyast logo';heading.append(img);
 const h=doc.createElement('h1');h.textContent=title+' — '+(answers?'Answer Key':'Worksheet');heading.append(h);
 const info=doc.createElement('div');info.textContent='Mathable Smart Lab • Set '+set.id;heading.append(info);
 if(!answers){const name=doc.createElement('div');name.textContent='Name: __________________________  Date: ______________';heading.append(name);}
 stage.append(heading);const ol=doc.createElement('ol');ol.className='ws-list';stage.append(ol);
 for(const row of set.rows){const li=doc.createElement('li');li.className='ws-question';li.style.cssText='position:static;break-inside:avoid;page-break-inside:avoid';li.innerHTML=`<div>${row.q}</div>${row.diagram||''}${answers?`<div class="ws-answer"><b>Answer:</b> ${row.a}</div>${row.s?`<div><b>Reason:</b> ${row.s}</div>`:''}`:'<div class="ws-answer-space"></div>'}`;ol.append(li);}
 if(footer){const foot=doc.createElement('div');foot.className='ws-footer';foot.textContent='Abhyast Private Limited | Mathable | Set '+set.id;stage.append(foot);}
 return stage;
}
function waitFor(promise,ms,message){let timeout;return Promise.race([promise,new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error(message)),ms);})]).finally(()=>clearTimeout(timeout));}
async function ready(doc,stage,view){
 if(/\\\(|\\\[|\$\$/.test(stage.textContent)){
   // Use locally bundled MathJax SVG, independent of the old chapter CDN scripts.
   if(!view.MathJax?.typesetPromise){
     view.MathJax={svg:{fontCache:'local'},startup:{typeset:false}};
     await waitFor(new Promise((resolve,reject)=>{const script=doc.createElement('script');script.src=new URL('../assets/mathjax/tex-svg.js',location.href).href;script.onload=resolve;script.onerror=()=>reject(Error('Math typesetting unavailable'));doc.head.append(script);}),15000,'Math typesetting timed out');
   }
   if(view.MathJax?.startup?.promise)await waitFor(view.MathJax.startup.promise,15000,'Math typesetting timed out');
   if(view.MathJax?.typesetPromise)await waitFor(view.MathJax.typesetPromise([stage]),15000,'Math typesetting timed out');
 }
 await waitFor(Promise.all([...stage.querySelectorAll('img')].map(async img=>{if(img.decode)await img.decode();if(!img.naturalWidth)throw Error('Worksheet image failed to load');})),15000,'Worksheet image timed out');
 if(doc.fonts)await waitFor(doc.fonts.ready,10000,'Fonts timed out');
}
function assertCanvas(canvas){
 if(!canvas||canvas.width<10||canvas.height<10)throw Error('PDF capture has no usable dimensions');
 const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)throw Error('PDF capture not readable');
 // Inspect a reduced copy, so a completely white or transparent capture is rejected.
 const sample=document.createElement('canvas');sample.width=180;sample.height=Math.max(1,Math.min(1800,Math.round(canvas.height*180/canvas.width)));const c=sample.getContext('2d',{willReadFrequently:true});c.fillStyle='#fff';c.fillRect(0,0,sample.width,sample.height);c.drawImage(canvas,0,0,sample.width,sample.height);const data=c.getImageData(0,0,sample.width,sample.height).data;
 let ink=0;for(let i=0;i<data.length;i+=4)if(Math.min(data[i],data[i+1],data[i+2])<225&&data[i+3]>0)ink++;
 if(ink<Math.max(25,sample.width*sample.height*.001))throw Error('PDF capture contains no visible content');
}
function init({slug,title,source,inputId}){
 const input=document.getElementById(inputId);if(!input)return;
 const buttons=[...document.querySelectorAll('button')].filter(b=>/^\s*(generatePDF|generateWorksheetPdf|createWorksheet)\(/.test(b.getAttribute('onclick')||''));if(!buttons.length)return;
 let set=null,busy=false;const logo=new URL('../assets/Logo.png',location.href).href;
 const host=document.createElement('div');host.style.cssText='margin:12px 0';
 const button=(label,cls)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;return b;};
 const newBtn=button('Generate New Worksheet','action-btn green-btn'),sheet=button('Download Worksheet PDF','action-btn'),key=button('Download Answer Key PDF','action-btn secondary-btn');
 const printSheet=button('Print / Save Worksheet as PDF','action-btn'),printKey=button('Print / Save Answer Key as PDF','action-btn secondary-btn');
 const status=document.createElement('p');status.setAttribute('role','status');status.style.cssText='font-size:0.95rem;line-height:1.5';
 const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Preview current questions';const list=document.createElement('ol');details.append(summary,list);
 const fallback=document.createElement('div');fallback.style.cssText='margin:12px 0;padding:10px;border:1px solid #4bc2c4;border-radius:8px';const hint=document.createElement('p');hint.textContent='If direct PDF download is unavailable, use these print options and select Save as PDF in your browser.';hint.style.margin='0 0 8px';fallback.append(hint,printSheet,printKey);
 host.append(newBtn,sheet,key,status,details,fallback);buttons[0].before(host);buttons.forEach(b=>{b.hidden=true;b.style.setProperty('display','none','important');});const old=document.getElementById('worksheetStatus');if(old)old.hidden=true;
 status.textContent='Generate a set, then save both files before generating another.';
 const max=Number(input.max)||50,min=Number(input.min)||5,storage='mathable-worksheet-v2:'+slug;
 function showSet(){list.replaceChildren();for(const row of set.rows){const li=document.createElement('li');li.innerHTML=row.q+row.diagram;list.append(li);}status.textContent=`Set ${set.id}: ${set.rows.length} distinct questions.`;}
 try{const saved=JSON.parse(sessionStorage.getItem(storage)||'null');if(saved&&Array.isArray(saved.rows)&&saved.rows.length&&typeof saved.id==='string'){set=saved;input.value=String(saved.requested||saved.rows.length);showSet();}}catch(e){}
 function generate(){if(busy)return false;const n=Number(input.value);if(!Number.isInteger(n)||n<min||n>max){status.textContent=`Enter a whole number from ${min} to ${max}.`;return false;}try{const rows=build(slug,source,n);if(!rows.length)throw Error('No usable questions');set={rows,requested:n,id:Date.now().toString(36)+'-'+rand(1000,9999)};showSet();if(rows.length<n)status.textContent+=' Fewer questions supplied rather than repeating.';try{sessionStorage.setItem(storage,JSON.stringify(set));}catch(e){}return true;}catch(e){console.error(e);status.textContent='Unable to generate questions. Please reload and retry.';return false;}}
 newBtn.onclick=generate;input.addEventListener('change',()=>{if(set)status.textContent=`Set ${set.id}: ${set.rows.length} questions. Generate a new worksheet to apply the changed quantity.`;});
 const controls=[newBtn,sheet,key,printSheet,printKey,input];
 function filename(answers){return `${slug}-${set.id}-${answers?'answer-key':'worksheet'}`;}
 async function printView(answers){
   if(busy||(!set&&!generate()))return;
   // Open synchronously from a click; do not wait for image loading before opening.
   const win=window.open('','_blank');if(!win){status.textContent='Allow pop-ups for Mathable and click Print / Save as PDF again.';return;}
   try{const doc=win.document;doc.open();doc.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title></title></head><body class="ws-print-page"></body></html>');doc.close();doc.title=filename(answers);const style=doc.createElement('style');style.textContent=PRINT_CSS;doc.head.append(style);
     const toolbar=doc.createElement('div');toolbar.className='ws-print-toolbar';const save=doc.createElement('button');save.textContent='Print / Save as PDF';save.disabled=true;const note=doc.createElement('span');note.textContent='Preparing worksheet…';toolbar.append(save,note);doc.body.append(toolbar);
     const stage=createDocument(doc,title,set,answers,logo,true);doc.body.append(stage);await ready(doc,stage,win);if(!stage.getBoundingClientRect().height)throw Error('Empty print document');save.disabled=false;note.textContent='Choose Save as PDF or a printer. Turn off browser headers and footers for a clean copy.';save.onclick=()=>win.print();status.textContent=`Print-ready ${answers?'answer key':'worksheet'} for set ${set.id} opened in a new tab.`;
   }catch(e){console.error(e);try{const note=win.document.querySelector('.ws-print-toolbar span');if(note)note.textContent='Could not prepare this worksheet. Close this tab and try again.';}catch(_){}status.textContent='Could not prepare the print view. Please retry.';}
 }
 async function download(answers){
   if(busy||(!set&&!generate()))return;
   if(typeof html2pdf!=='function'){status.textContent='Direct PDF library unavailable. Use Print / Save as PDF below; your current set is unchanged.';return;}
   busy=true;controls.forEach(b=>b.disabled=true);
   // The host is separate from the captured element. Crucially, the captured element is static.
   const wrapper=document.createElement('div');wrapper.style.cssText='position:fixed;inset:0;z-index:2147483647;overflow:auto;background:#fff;padding:20px;';wrapper.setAttribute('aria-label','Preparing PDF');
   const css=document.createElement('style');css.textContent=PRINT_CSS.split('@media screen')[0].replace(/html,body\s*\{[^}]*\}/,'');wrapper.append(css);
   const stage=createDocument(document,title,set,answers,logo,false);stage.style.width='703px';stage.style.margin='0 auto';wrapper.append(stage);document.body.append(wrapper);
   try{
     await ready(document,stage,window);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
     if(stage.getBoundingClientRect().height<50||stage.querySelectorAll('.ws-question').length!==set.rows.length)throw Error('Incomplete worksheet layout');
     // Capture first, then explicitly inspect the raster before allowing any file download.
     const worker=html2pdf().set({margin:[12,12,15,12],filename:filename(answers)+'.pdf',pagebreak:{mode:['css','legacy'],avoid:['.ws-question']},html2canvas:{scale:2,useCORS:true,backgroundColor:'#ffffff',logging:false,scrollX:0,scrollY:0},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'}}).from(stage).toCanvas();
     const canvas=await waitFor(worker.get('canvas'),60000,'PDF capture timed out');assertCanvas(canvas);
     const pdfWorker=worker.toPdf();const pdf=await waitFor(pdfWorker.get('pdf'),60000,'PDF creation timed out');const pages=pdf.internal.getNumberOfPages();
     if(!pages)throw Error('PDF contains no pages');
     // jsPDF versions used by html2pdf expose embedded image resources here.
     const collections=pdf.internal.collections||{};const images=Object.entries(collections).filter(([k])=>/image/i.test(k));if(images.length&&!images.some(([,v])=>v&&Object.keys(v).length))throw Error('PDF contains no rendered images');
     const blob=pdf.output('blob');if(!blob||blob.size<5000)throw Error('PDF content unexpectedly small');
     for(let i=1;i<=pages;i++){pdf.setPage(i);pdf.setFontSize(9);pdf.setTextColor(39,43,106);pdf.text(`Abhyast Private Limited | Mathable | ${set.id} | ${i}/${pages}`,12,289);}
     await pdfWorker.save();status.textContent=`Downloaded ${answers?'answer key':'worksheet'} for set ${set.id}.`;
   }catch(e){console.error('Mathable PDF capture:',e);status.textContent='Direct PDF capture failed. No blank file was downloaded. Use Print / Save as PDF below for this same question set.';}
   finally{wrapper.remove();document.querySelectorAll('.html2pdf__overlay').forEach(el=>el.remove());busy=false;controls.forEach(b=>b.disabled=false);}
 }
 sheet.onclick=()=>download(false);key.onclick=()=>download(true);printSheet.onclick=()=>printView(false);printKey.onclick=()=>printView(true);
}
return {init,build};})();
