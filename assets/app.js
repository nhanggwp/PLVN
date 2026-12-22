(function(){
const CH = {1:"Nhà nước & Pháp luật",2:"Pháp luật dân sự",3:"Pháp luật lao động",4:"Luật hình sự"};
const L = "ABCDEFGH";
const QS = window.QS.slice().sort((a,b)=>a.id-b.id);
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store = {
  get(){ try{ return JSON.parse(localStorage.getItem("pldc-hist")||"{}"); }catch(e){ return {}; } },
  set(h){ localStorage.setItem("pldc-hist", JSON.stringify(h)); }
};
let hist = store.get();               // id -> {pick:[..], ok:bool}
let list = [], idx = 0;

/* ---------- views ---------- */
function show(v){
  document.querySelectorAll(".view").forEach(e=>e.classList.add("hide"));
  $("#v-"+v).classList.remove("hide");
  document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on", b.dataset.view===v));
  if(location.hash.slice(1)!==v) history.replaceState(null,"","#"+v);
  window.scrollTo({top:0});
}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>show(b.dataset.view));

// wrap tables for horizontal scroll on mobile
function wrapTables(root){ root.querySelectorAll("table").forEach(t=>{ if(!t.parentElement.classList.contains("table-wrap")){ const w=document.createElement("div"); w.className="table-wrap"; t.replaceWith(w); w.appendChild(t);} }); }

/* ---------- notes ---------- */
const noteEl = $("#note");
let curCh = 1;
const pills = $("#notePills");
[1,2,3,4].forEach(c=>{
  const b = document.createElement("button");
  b.className="pill"; b.textContent = "Chương "+c+" · "+CH[c];
  b.onclick=()=>{ pills.querySelectorAll(".pill").forEach(p=>p.classList.remove("on")); b.classList.add("on");
    curCh=c; hideTb();
    noteEl.innerHTML = NOTES["c"+c] + `<p style="margin-top:24px"><button class="btn" onclick="PLDC.practice(${c})">Luyện ${QS.filter(q=>q.ch===c).length} câu chương ${c} →</button></p>`;
    wrapTables(noteEl); restoreHl(); };
  pills.appendChild(b);
});

/* ---------- highlights (localStorage) ---------- */
const HL_KEY="pldc-hl";
const hlAll=(()=>{ try{ return JSON.parse(localStorage.getItem(HL_KEY)||"{}"); }catch(e){ return {}; } })();
const hlSave=()=>{ try{ localStorage.setItem(HL_KEY, JSON.stringify(hlAll)); }catch(e){} };
const hlList=()=>hlAll["c"+curCh]||(hlAll["c"+curCh]=[]);
const COLORS=[["y","Vàng"],["g","Xanh lá"],["p","Hồng"],["b","Xanh dương"]];
const INLINE=/^(P|LI|TD|TH|B|I|EM|STRONG|SPAN|MARK|A|H3|H4|S|SMALL|CODE|KBD)$/;

function textNodes(){ const w=document.createTreeWalker(noteEl,NodeFilter.SHOW_TEXT), a=[]; let n; while((n=w.nextNode())) a.push(n); return a; }
function offsetOf(node,off){ const r=document.createRange(); r.setStart(noteEl,0); r.setEnd(node,off); return r.toString().length; }
function paint(h){
  let pos=0;
  for(const n of textNodes()){
    const len=n.data.length, a=pos, b=pos+len; pos=b;
    if(!len||b<=h.s||a>=h.e) continue;
    if(!n.data.trim() && !INLINE.test(n.parentNode.nodeName)) continue;
    let node=n; const from=Math.max(h.s,a)-a, to=Math.min(h.e,b)-a;
    if(to<len) node.splitText(to);
    if(from>0) node=node.splitText(from);
    const m=document.createElement("mark"); m.className="hl hl-"+h.c; m.dataset.id=h.id;
    node.replaceWith(m); m.appendChild(node);
  }
}
function unpaint(id){ noteEl.querySelectorAll(`mark.hl[data-id="${id}"]`).forEach(m=>m.replaceWith(...m.childNodes)); noteEl.normalize(); }
function restoreHl(){
  const txt=noteEl.textContent, list=hlList();
  for(let i=list.length-1;i>=0;i--){            // re-anchor if notes text shifted
    const h=list[i];
    if(txt.slice(h.s,h.e)!==h.t){
      let best=-1, d=Infinity, k=txt.indexOf(h.t);
      while(k>=0){ if(Math.abs(k-h.s)<d){d=Math.abs(k-h.s);best=k;} k=txt.indexOf(h.t,k+1); }
      if(best<0){ list.splice(i,1); continue; }
      h.s=best; h.e=best+h.t.length;
    }
  }
  list.forEach(paint); hlSave(); renderHlBar();
}

// floating toolbar
const tb=document.createElement("div"); tb.id="hlTb"; tb.className="hide";
tb.innerHTML=COLORS.map(([k,n])=>`<button class="sw hl-${k}" data-c="${k}" title="Tô ${n}" aria-label="Tô ${n}"></button>`).join("")+
  `<button class="del" title="Bỏ tô" aria-label="Bỏ tô">✕ Bỏ tô</button>`;
document.body.appendChild(tb);
let tbMode=null, tbId=null;
tb.addEventListener("mousedown",e=>e.preventDefault());          // giữ vùng chọn
function placeTb(rect){
  tb.classList.remove("hide");
  const w=tb.offsetWidth, x=Math.min(Math.max(8, rect.left+rect.width/2-w/2), innerWidth-w-8);
  tb.style.left=x+scrollX+"px"; tb.style.top=rect.bottom+scrollY+8+"px";
}
function hideTb(){ tb.classList.add("hide"); tbMode=tbId=null; }
function selRange(){
  const sel=getSelection();
  if(!sel.rangeCount||sel.isCollapsed||$("#v-notes").classList.contains("hide")) return null;
  const r=sel.getRangeAt(0); return noteEl.contains(r.commonAncestorContainer)?r:null;
}
let selT;
document.addEventListener("selectionchange",()=>{ clearTimeout(selT); selT=setTimeout(()=>{
  const r=selRange();
  if(r){ tbMode="new"; tbId=null; tb.querySelector(".del").classList.add("hide"); placeTb(r.getBoundingClientRect()); }
  else if(tbMode==="new") hideTb();
},120); });
noteEl.addEventListener("click",e=>{
  const m=e.target.closest("mark.hl");
  if(!m||!getSelection().isCollapsed) return;
  tbMode="edit"; tbId=m.dataset.id; tb.querySelector(".del").classList.remove("hide"); placeTb(m.getBoundingClientRect());
});
document.addEventListener("click",e=>{ if(tbMode==="edit"&&!tb.contains(e.target)&&!e.target.closest("mark.hl")) hideTb(); });
tb.addEventListener("click",e=>{
  const b=e.target.closest("button"); if(!b) return;
  const list=hlList();
  if(tbMode==="edit"){
    const h=list.find(x=>x.id===tbId); if(!h) return hideTb();
    if(b.classList.contains("del")){ list.splice(list.indexOf(h),1); unpaint(h.id); }
    else { h.c=b.dataset.c; noteEl.querySelectorAll(`mark.hl[data-id="${h.id}"]`).forEach(m=>m.className="hl hl-"+h.c); }
  } else if(tbMode==="new" && b.dataset.c){
    const r=selRange(); if(!r) return hideTb();
    const txt=noteEl.textContent;
    let s=offsetOf(r.startContainer,r.startOffset), en=offsetOf(r.endContainer,r.endOffset);
    while(s<en&&/\s/.test(txt[s])) s++; while(en>s&&/\s/.test(txt[en-1])) en--;
    if(en<=s) return hideTb();
    list.filter(h=>h.s<en&&h.e>s).forEach(h=>{ s=Math.min(s,h.s); en=Math.max(en,h.e); unpaint(h.id); list.splice(list.indexOf(h),1); });
    const h={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6), s, e:en, t:txt.slice(s,en), c:b.dataset.c};
    list.push(h); paint(h); getSelection().removeAllRanges();
  }
  hlSave(); renderHlBar(); hideTb();
});

// tô sẵn ý quan trọng (b.key trong notes.js) – bật/tắt, không đụng tới highlight của người dùng
function keyOn(){ try{ return localStorage.getItem("pldc-key")!=="0"; }catch(e){ return true; } }
function applyKey(){ noteEl.classList.toggle("nokey", !keyOn()); }
// thanh tóm tắt + danh sách đoạn đã tô
const hlBar=document.createElement("div"); hlBar.className="hlbar"; noteEl.before(hlBar);
function renderHlBar(){
  const list=hlList().slice().sort((a,b)=>a.s-b.s);
  const nk=noteEl.querySelectorAll("b.key").length;
  hlBar.innerHTML=`<span>🖍 Bôi đen chữ trong ghi chú để tô sáng · lưu trên trình duyệt này</span>`+
    (nk?`<label class="keytog"><input type="checkbox" id="keyTog" ${keyOn()?"checked":""}> <i class="dot keydot"></i>Tô sẵn ${nk} ý quan trọng</label>`:"")+
    (list.length?`<details><summary>${list.length} đoạn đã tô ở chương ${curCh}</summary><ol>${list.map(h=>
      `<li><a href="#" data-id="${h.id}"><i class="dot hl-${h.c}"></i>${esc(h.t.length>110?h.t.slice(0,110)+"…":h.t)}</a></li>`).join("")}</ol>
      <button class="btn ghost sm" id="hlClear">Xóa hết tô ở chương ${curCh}</button></details>`:"");
  const kt=hlBar.querySelector("#keyTog"); if(kt) kt.onchange=()=>{ try{localStorage.setItem("pldc-key",kt.checked?"1":"0");}catch(e){} applyKey(); };
  applyKey();
  hlBar.querySelectorAll("a[data-id]").forEach(a=>a.onclick=e=>{ e.preventDefault();
    const m=noteEl.querySelector(`mark.hl[data-id="${a.dataset.id}"]`); if(!m) return;
    scrollTo({top:m.getBoundingClientRect().top+scrollY-120,behavior:"smooth"});
    noteEl.querySelectorAll(`mark.hl[data-id="${a.dataset.id}"]`).forEach(x=>{x.classList.remove("flash");void x.offsetWidth;x.classList.add("flash");}); });
  const c=hlBar.querySelector("#hlClear");
  if(c) c.onclick=()=>askTwice(c,`Bấm lần nữa để xóa ${list.length} đoạn tô`,()=>{ hlList().forEach(h=>unpaint(h.id)); hlAll["c"+curCh]=[]; hlSave(); renderHlBar(); });
}
pills.firstChild.click();

/* ---------- quiz ---------- */
const fCh=$("#fCh"), fTopic=$("#fTopic");
fCh.innerHTML = '<option value="0">Tất cả chương ('+QS.length+')</option>' +
  [1,2,3,4].map(c=>`<option value="${c}">Chương ${c} · ${CH[c]} (${QS.filter(q=>q.ch===c).length})</option>`).join("");
function fillTopics(){
  const c=+fCh.value, ts=[...new Set(QS.filter(q=>!c||q.ch===c).map(q=>q.t))];
  fTopic.innerHTML='<option value="">Mọi chủ đề</option>'+ts.map(t=>`<option>${esc(t)}</option>`).join("");
}
fCh.onchange=()=>{fillTopics();build();}; fTopic.onchange=build;
$("#fShuffle").onchange=build; $("#fWrong").onchange=build;
$("#start").onclick=()=>{build(); idx=list.findIndex(q=>!hist[q.id]); if(idx<0) idx=0; render();};
$("#reset").onclick=e=>askTwice(e.currentTarget,"Bấm lần nữa để xóa lịch sử",()=>{ hist={}; store.set(hist); build(); });
/* hỏi xác nhận ngay trên nút (không dùng confirm() vì một số trình duyệt nhúng tự bấm Hủy) */
function askTwice(btn,msg,yes){
  if(btn.dataset.armed){ clearTimeout(btn._t); btn.textContent=btn.dataset.label; delete btn.dataset.armed; btn.classList.remove("danger"); yes(); return; }
  btn.dataset.label=btn.textContent; btn.dataset.armed=1; btn.textContent=msg; btn.classList.add("danger");
  btn._t=setTimeout(()=>{ if(btn.dataset.armed){ btn.textContent=btn.dataset.label; delete btn.dataset.armed; btn.classList.remove("danger"); } },4000);
}

function build(){
  const c=+fCh.value, t=fTopic.value, onlyWrong=$("#fWrong").checked;
  list = QS.filter(q=>(!c||q.ch===c)&&(!t||q.t===t)&&(!onlyWrong||(hist[q.id]&&!hist[q.id].ok)));
  if($("#fShuffle").checked) for(let i=list.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[list[i],list[j]]=[list[j],list[i]];}
  idx=0; render();
}
const answers = q => Array.isArray(q.a)?q.a:[q.a];

function render(){
  const box=$("#qbox");
  updateMeta();
  if(!list.length){ box.innerHTML='<div class="result"><p>Không có câu nào phù hợp bộ lọc. 🎉</p></div>'; $("#jumpBox").classList.add("hide"); return; }
  if(idx>=list.length){ return renderResult(); }
  const q=list[idx], h=hist[q.id], ans=answers(q);
  let html=`<div class="qhead"><span class="tag ch">Chương ${q.ch}</span><span class="tag">${esc(q.t)}</span><span class="tag">Câu ${q.id}</span></div>
    <div class="qtext">${esc(q.q)}</div><div class="opts">`;
  q.o.forEach((o,i)=>{
    let cls="";
    if(h){ if(ans.includes(i)) cls="right"; else if(h.pick.includes(i)) cls="wrong"; }
    html+=`<button class="opt ${cls}" data-i="${i}" ${h?"disabled":""}><span class="k">${L[i]}</span><span>${esc(o)}</span></button>`;
  });
  html+="</div>";
  if(h){
    html+=`<div class="explain"><div class="verdict ${h.ok?"ok":"bad"}">${h.ok?"✅ Chính xác!":"❌ Chưa đúng — đáp án: "+ans.map(i=>L[i]).join(", ")}</div>${esc(q.e)}</div>`;
    if(q.w) html+=`<div class="warn">⚠️ ${esc(q.w)}</div>`;
  }
  html+=`<div class="nav-q"><button class="btn ghost" id="prev" ${idx?"":"disabled"}>← Câu trước</button>
    <button class="btn" id="next">${idx===list.length-1?"Xem kết quả":"Câu tiếp →"}</button></div>`;
  box.innerHTML=html;
  box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>pick(+b.dataset.i));
  $("#prev").onclick=()=>{idx--;render();};
  $("#next").onclick=()=>{idx++;render();box.scrollIntoView({behavior:"smooth",block:"start"});};
  renderJump();
}
function pick(i){
  const q=list[idx]; if(hist[q.id]) return;
  hist[q.id]={pick:[i], ok:answers(q).includes(i)};
  store.set(hist); render();
}
function updateMeta(){
  const done=list.filter(q=>hist[q.id]), ok=done.filter(q=>hist[q.id].ok).length;
  $("#prog").style.width=(list.length?done.length/list.length*100:0)+"%";
  $("#pos").textContent=list.length?`Câu ${Math.min(idx+1,list.length)} / ${list.length} · đã làm ${done.length}`:"";
  $("#score").innerHTML=`Đúng <b>${ok}</b> · Sai <s>${done.length-ok}</s>`;
}
function renderJump(){
  $("#jumpBox").classList.remove("hide");
  $("#jump").innerHTML=list.map((q,i)=>{const h=hist[q.id];return `<button data-i="${i}" class="${i===idx?"cur":""} ${h?(h.ok?"ok":"bad"):""}">${q.id}</button>`;}).join("");
  $("#jump").querySelectorAll("button").forEach(b=>b.onclick=()=>{idx=+b.dataset.i;render();$("#qbox").scrollIntoView({behavior:"smooth"});});
}
function renderResult(){
  const done=list.filter(q=>hist[q.id]), ok=done.filter(q=>hist[q.id].ok).length;
  const pct=done.length?Math.round(ok/done.length*100):0;
  const byT={};
  done.forEach(q=>{const k=q.t;byT[k]=byT[k]||[0,0];byT[k][1]++;if(hist[q.id].ok)byT[k][0]++;});
  const weak=Object.entries(byT).filter(([,v])=>v[0]<v[1]).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]);
  $("#qbox").innerHTML=`<div class="result"><div class="big">${pct}%</div>
    <p>Đúng <b>${ok}</b>/${done.length} câu đã làm (bộ lọc có ${list.length} câu).</p>
    ${weak.length?'<h3>Chủ đề cần ôn lại</h3><div class="bars" style="text-align:left">'+weak.map(([k,v])=>
      `<div class="row"><span>${esc(k)}</span><div class="track"><i style="width:${v[0]/v[1]*100}%"></i></div><b>${v[0]}/${v[1]}</b></div>`).join("")+'</div>':""}
    <div class="nav-q" style="justify-content:center"><button class="btn ghost" id="back">← Xem lại</button>
    <button class="btn" id="retryWrong">Làm lại câu sai</button></div></div>`;
  $("#back").onclick=()=>{idx=0;render();};
  $("#retryWrong").onclick=()=>{
    list.forEach(q=>{ if(hist[q.id]&&!hist[q.id].ok) delete hist[q.id]; }); store.set(hist);
    $("#fWrong").checked=false; list=list.filter(q=>!hist[q.id]); idx=0; render();
  };
}
document.addEventListener("keydown",e=>{
  if($("#v-quiz").classList.contains("hide")||e.target.tagName==="SELECT"||e.target.tagName==="INPUT") return;
  const k=e.key.toUpperCase();
  if("ABCD".includes(k)&&k.length===1){ const b=document.querySelector(`.opt[data-i="${"ABCD".indexOf(k)}"]`); if(b&&!b.disabled) b.click(); }
  else if(e.key==="ArrowRight"&&idx<list.length){idx++;render();}
  else if(e.key==="ArrowLeft"&&idx>0){idx--;render();}
});

window.PLDC={practice(c){ fCh.value=c; fillTopics(); show("quiz"); build(); }};
fillTopics(); build();
show(location.hash.slice(1)==="notes"?"notes":"quiz");
})();
