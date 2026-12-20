const $=s=>document.querySelector(s);
const gallery={value:['ValuMetric','Company research and financial validation warnings'],study:['Charter Prep','Practice dashboard with mock scores and a sample quiz'],career:['AlphaScout','Finance role filters and application tracker']};
const dialog=$('dialog');
function select(id,expand=false){
  const [name,alt]=gallery[id];
  $('#appname').textContent=name;
  $('#icon').src=id+'.png';
  $('#shot').src=id+'-screen.png';
  $('#shot').alt=name+' — '+alt;
  document.querySelectorAll('.picker button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));
  if(expand){
    $('dialog img').src=$('#shot').src;
    $('dialog img').alt=$('#shot').alt;
    dialog.showModal();
  }
}
document.querySelectorAll('.picker button').forEach(b=>b.onclick=()=>select(b.dataset.id));
$('#zoom').onclick=()=>select($('.picker [aria-pressed=true]').dataset.id,true);
document.querySelectorAll('.preview').forEach(b=>b.onclick=()=>select(b.closest('article').id,true));
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText('sumi0219@ptyes');$('#status').textContent='UPI ID copied.'}
  catch{$('#status').textContent='UPI ID — sumi0219@ptyes'}
};
