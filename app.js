
const state = { lessons: [], view: "all", level: "all", query: "" };
const $ = (s) => document.querySelector(s);
const categoryNames = { mechanical:"機械設計",drive:"駆動系",electrical:"電気・モーター",control:"制御",sensors:"センサー",system:"システム" };
const levelNames = { deep:"深掘り",overview:"概要理解",basic:"基礎" };
const completedKey = "amr-hub-completed", savedKey = "amr-hub-saved";
const getSet = key => new Set(JSON.parse(localStorage.getItem(key) || "[]"));
const storeSet = (key,set) => localStorage.setItem(key,JSON.stringify([...set]));
async function init(){
 try{
  const response=await fetch("./data/lessons.json"); if(!response.ok) throw new Error("load failed");
  state.lessons=await response.json(); $("#total-count").textContent=state.lessons.length; render(); updateStats();
 }catch(e){$("#cards").innerHTML='<div class="empty-result">学習データを読み込めません。ページを再読み込みしてください。</div>';}
}
function updateStats(){const done=getSet(completedKey).size;$("#done-count").textContent=done;$("#progress-rate").textContent=Math.round(done/Math.max(state.lessons.length,1)*100)+"%";}
function visibleLessons(){return state.lessons.filter(item=>{
 const v=state.view, matchesView=v==="all"||(v==="saved"?getSet(savedKey).has(item.id):v==="completed"?getSet(completedKey).has(item.id):item.category===v);
 const matchesLevel=state.level==="all"||item.depth===state.level;
 const hay=[item.title,item.summary,...(item.tags||[])].join(" ").toLowerCase();
 return matchesView&&matchesLevel&&hay.includes(state.query.toLowerCase());
});}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
 const list=visibleLessons();
 $("#cards").innerHTML=list.length?list.map(item=>'<article class="lesson-card" data-id="'+item.id+'"><div class="card-top"><span class="tag">'+(categoryNames[item.category]||item.category)+'</span><span class="level">'+(levelNames[item.depth]||"基礎")+' · 約'+item.minutes+'分</span></div><h3>'+escapeHtml(item.title)+'</h3><p>'+escapeHtml(item.summary)+'</p><div class="card-bottom"><b>'+(getSet(completedKey).has(item.id)?"✓ 学習済み":"学習する →")+'</b><span>'+item.sections.length+' セクション</span></div></article>').join(""):'<div class="empty-result">該当する学習トピックがありません。</div>';
 document.querySelectorAll(".lesson-card").forEach(card=>card.addEventListener("click",()=>showDetail(card.dataset.id)));
 const titles={all:"学習トピック",saved:"あとで読む",completed:"学習済み",...categoryNames};$("#section-title").textContent=titles[state.view]||"学習トピック";
}
function showDetail(id){
 const item=state.lessons.find(x=>x.id===id);if(!item)return;
 const done=getSet(completedKey),saved=getSet(savedKey);
 $("#detail").innerHTML='<div class="detail-head"><div class="detail-kicker">'+(categoryNames[item.category]||item.category)+' / '+(levelNames[item.depth]||"基礎")+'</div><h2>'+escapeHtml(item.title)+'</h2><div class="detail-summary">'+escapeHtml(item.summary)+'</div><div class="detail-actions"><button class="small-btn '+(done.has(id)?"done":"")+'" id="toggle-done">'+(done.has(id)?"✓ 学習済み":"□ 学習済みにする")+'</button><button class="small-btn" id="toggle-save">'+(saved.has(id)?"★ 保存済み":"☆ あとで読む")+'</button></div></div>'+
 item.sections.map(s=>'<section class="detail-section"><h3>'+escapeHtml(s.heading)+'</h3><p>'+escapeHtml(s.body)+'</p></section>').join("")+
 '<section class="detail-section"><h3>設計時のチェックポイント</h3><ul class="design-list">'+item.design_points.map(x=>'<li>'+escapeHtml(x)+'</li>').join("")+'</ul></section>'+
 '<section class="detail-section"><h3>関連する知識</h3><div class="related-list">'+item.related.map(rid=>{const r=state.lessons.find(x=>x.id===rid);return r?'<button class="related-link" data-related="'+rid+'">↗ '+escapeHtml(r.title)+'</button>':"";}).join("")+'</div></section>'+
 '<section class="detail-section"><h3>参考Webサイト</h3>'+(item.resources||[]).map(r=>'<a class="resource-link" href="'+r.url+'" target="_blank" rel="noopener noreferrer">↗ '+escapeHtml(r.label)+'</a>').join("")+'</section>';
 $("#toggle-done").addEventListener("click",()=>{const s=getSet(completedKey);s.has(id)?s.delete(id):s.add(id);storeSet(completedKey,s);showDetail(id);render();updateStats();});
 $("#toggle-save").addEventListener("click",()=>{const s=getSet(savedKey);s.has(id)?s.delete(id):s.add(id);storeSet(savedKey,s);showDetail(id);});
 document.querySelectorAll("[data-related]").forEach(b=>b.addEventListener("click",()=>showDetail(b.dataset.related)));
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));b.classList.add("active");state.view=b.dataset.view;render();}));
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");state.level=b.dataset.level;render();}));
$("#search").addEventListener("input",e=>{state.query=e.target.value.trim();render();});
init();