const $=s=>document.querySelector(s);
const gallery={value:['ValuMetric','Company research and financial validation warnings'],study:['Charter Prep','Practice dashboard with mock scores and a sample quiz'],career:['AlphaScout','Finance role filters and application tracker']};
const dialog=$('dialog');
const views={"value": [["screen-eic", "Company research"], ["audit", "Research workbench"], ["screen-statements", "Statements and ratios"], ["screen-assumptions", "Scenarios"], ["screen-preview", "Model preview"], ["screen-export", "Export and history"], ["screen-decision", "Decision review"]], "study": [["practice", "Practice dashboard"], ["formulas", "Formula library"], ["mistakes", "Mistakes and flashcards"]], "career": [["roles", "Job search"], ["tracker", "Application tracker"], ["search", "Opportunities in light mode"]]};
let active='value',frame=0;
function select(id,expand=false,index=0){
  active=id;
  const count=views[id].length;
  frame=(index+count)%count;
  const [key,caption]=views[id][frame];
  const name=gallery[id][0];
  $('#appname').textContent=name;
  $('#icon').src='assets/'+id+'.png?v=rc7';
  $('#shot').src='assets/'+key+'.png?v=rc7';
  $('#shot').alt=name+' — '+caption;
  document.querySelectorAll('.frames span').forEach(el=>el.textContent=(frame+1)+' / '+count+' · '+caption);
  document.querySelectorAll('.picker button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));
  if(expand||dialog.open){
    $('dialog img').src=$('#shot').src;
    $('dialog img').alt=$('#shot').alt;
    if(!dialog.open)dialog.showModal();
  }
}
const step=delta=>select(active,false,frame+delta);
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(Number(b.dataset.step)));
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)};
document.querySelectorAll('.picker button').forEach(b=>b.onclick=()=>select(b.dataset.id));
$('#zoom').onclick=()=>select(active,true,frame);
document.querySelectorAll('.preview').forEach(b=>b.onclick=()=>select(b.closest('article').id,true));
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText('sumi0219@ptyes');$('#status').textContent='UPI ID copied.'}
  catch{$('#status').textContent='UPI ID — sumi0219@ptyes'}
};
