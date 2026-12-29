const buttons=[...document.querySelectorAll('[data-filter]')];
buttons.forEach(b=>b.addEventListener('click',()=>{
  buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));
  let n=0;
  document.querySelectorAll('tr.op').forEach(r=>{r.hidden=b.dataset.filter!=='all'&&!r.dataset.tags.split(' ').includes(b.dataset.filter);r.nextElementSibling.hidden=r.hidden;if(!r.hidden)n++;});
  document.getElementById('count').textContent=n+' sites affichés';
}));
const calc=document.getElementById('calc');
if(calc){
  const f=(x,d)=>x.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const run=()=>{
    const o=[...calc.querySelectorAll('input')].map(i=>i.value.trim()).filter(Boolean).map(v=>Number(v.replace(',','.')));
    const out=calc.querySelector('output');
    if(o.length<2||o.some(v=>!(v>1))){out.textContent='Saisissez au moins deux cotes supérieures à 1.';return;}
    const s=o.reduce((a,v)=>a+1/v,0);
    if(s<1){out.textContent='Ces cotes ne couvrent pas toutes les issues, ou l’une d’elles est mal saisie.';return;}
    out.textContent='Taux de retour théorique : '+f(100/s,1)+' %. Sur 100 € misés, la part théoriquement conservée par l’opérateur est de '+f(100-100/s,2)+' €.';
  };
  calc.addEventListener('input',run);run();
}
document.querySelectorAll('button.name').forEach(b=>b.addEventListener('click',()=>{
  const open=b.getAttribute('aria-expanded')!=='true';
  b.setAttribute('aria-expanded',open);
  document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open',open);
}));

// Le bandeau est fixe : réserver sa hauteur réelle pour ne pas masquer le pied de page
const warn=document.querySelector('.warn');
new ResizeObserver(()=>{document.body.style.paddingBottom=document.documentElement.style.scrollPaddingBottom=warn.offsetHeight+'px';}).observe(warn);
