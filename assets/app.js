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

/* ---------- analysis + stats ---------- */
$("#analysis").innerHTML = NOTES.analysis;
(function stats(){
  const topics = {};
  QS.forEach(q=>{ const k = "C"+q.ch+" · "+q.t; topics[k]=(topics[k]||0)+1; });
  const rows = Object.entries(topics).sort((a,b)=>b[1]-a[1]).slice(0,14);
  const max = rows[0][1];
  $("#stats").innerHTML = '<div class="bars">'+rows.map(([k,v])=>
    `<div class="row"><span>${esc(k)}</span><div class="track"><i style="width:${v/max*100}%"></i></div><b>${v} câu</b></div>`).join("")+'</div>';
})();
// wrap tables for horizontal scroll on mobile
function wrapTables(root){ root.querySelectorAll("table").forEach(t=>{ if(!t.parentElement.classList.contains("table-wrap")){ const w=document.createElement("div"); w.className="table-wrap"; t.replaceWith(w); w.appendChild(t);} }); }
wrapTables($("#analysis"));

/* ---------- notes ---------- */
const pills = $("#notePills");
[1,2,3,4].forEach(c=>{
  const b = document.createElement("button");
  b.className="pill"; b.textContent = "Chương "+c+" · "+CH[c];
  b.onclick=()=>{ pills.querySelectorAll(".pill").forEach(p=>p.classList.remove("on")); b.classList.add("on");
    $("#note").innerHTML = NOTES["c"+c] + `<p style="margin-top:24px"><button class="btn" onclick="PLDC.practice(${c})">Luyện ${QS.filter(q=>q.ch===c).length} câu chương ${c} →</button></p>`;
    wrapTables($("#note")); };
  pills.appendChild(b);
});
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
$("#reset").onclick=()=>{ if(confirm("Xóa toàn bộ lịch sử làm bài?")){ hist={}; store.set(hist); build(); } };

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
show(["analysis","notes","quiz"].includes(location.hash.slice(1))?location.hash.slice(1):"analysis");
})();
