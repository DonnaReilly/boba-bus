
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 if(document.getElementById('mn-grid'))xfilter({chips:'[data-f]',items:'.mn',count:'#mn-count',one:'drink',many:'drinks'});
 var box=document.getElementById('b-svg');
 if(box){
  var TEAS={"milk": ["Classic milk tea", "#C68B59", 4.2], "taro": ["Taro milk", "#B79CFF", 4.6], "matcha": ["Matcha latte", "#8BC46B", 4.8], "mango": ["Mango fruit tea", "#FFB833", 4.5], "berry": ["Strawberry tea", "#FF6F91", 4.5], "brown": ["Brown sugar milk", "#A9714B", 4.9]},TOPS={"pearls": ["Tapioca pearls", 0.6, "#2B1B1B"], "crystal": ["Crystal boba", 0.6, "#F4E3C1"], "jelly": ["Lychee jelly", 0.7, "#FFF4F0"], "pudding": ["Egg pudding", 0.8, "#FFE08A"], "foam": ["Cheese foam", 0.9, "#FFFBEA"], "popping": ["Popping mango", 0.8, "#FFA51F"]};
  var ICE=['No ice','Less ice','Regular ice','Extra ice'],SW=['0%','25%','50%','75%','100%'];
  function g(n){return document.querySelector('[name='+n+']:checked').value}
  function draw(){var t=g('tea'),size=g('size'),tops=[].slice.call(document.querySelectorAll('[name=top]:checked')).map(function(x){return x.value});
   var tea=TEAS[t][1],cols=tops.filter(function(x){return x!=='foam'}).map(function(x){return TOPS[x][2]}),pearls='';
   var ice=+document.getElementById('ice').value;
   for(var i=0;i<(cols.length?10:0);i++){var x=225+(i%5)*36,y=400-Math.floor(i/5)*30;pearls+='<circle cx="'+x+'" cy="'+y+'" r="14" fill="'+cols[i%cols.length]+'" stroke="#2B1B3D" stroke-width="2"/>'}
   var cubes='';for(var j=0;j<ice*2;j++){cubes+='<rect x="'+(240+j*28)+'" y="'+(215+(j%2)*14)+'" width="26" height="26" rx="6" fill="#fff" opacity=".55" transform="rotate('+(j*17)+' '+(253+j*28)+' 228)"/>'}
   var foam=tops.indexOf('foam')>-1?'<path d="M196 150 H404 L398 200 H202Z" fill="#FFFBEA"/>':'';
   var sc=size==='l'?'transform="translate(300 300) scale(1.07) translate(-300 -300)"':'';
   box.innerHTML='<svg viewBox="0 0 600 500" role="img" aria-label="Preview of your '+TEAS[t][0].toLowerCase()+' bubble tea"><rect width="600" height="500" rx="44" fill="#FFF1B8"/><circle cx="90" cy="90" r="42" fill="#FF6FB5"/><circle cx="520" cy="420" r="40" fill="#9BD67A"/><g '+sc+'><g transform="rotate(14 330 80)"><rect x="312" y="-20" width="34" height="220" rx="16" fill="#FF6FB5" stroke="#2B1B3D" stroke-width="6"/></g><path d="M180 130 H420 L385 450 Q383 470 362 470 H238 Q217 470 215 450Z" fill="#fff" fill-opacity=".55" stroke="#2B1B3D" stroke-width="7" stroke-linejoin="round"/><path d="M192 190 H408 L380 446 Q379 458 366 458 H234 Q221 458 220 446Z" fill="'+tea+'"/>'+cubes+foam+pearls+'<ellipse cx="300" cy="130" rx="120" ry="22" fill="#fff" fill-opacity=".8" stroke="#2B1B3D" stroke-width="7"/></g></svg>';
   var p=TEAS[t][2]+(size==='l'?.7:0),h='<li><span>'+TEAS[t][0]+' · '+(size==='l'?'Large':'Medium')+'</span><b>€'+(TEAS[t][2]+(size==='l'?.7:0)).toFixed(2)+'</b></li>';
   tops.forEach(function(k){p+=TOPS[k][1];h+='<li><span>'+TOPS[k][0]+'</span><b>+€'+TOPS[k][1].toFixed(2)+'</b></li>'});
   h+='<li><span>Sweetness</span><b>'+SW[+document.getElementById('sweet').value/25]+'</b></li><li><span>Ice</span><b>'+ICE[ice]+'</b></li>';
   document.getElementById('b-lines').innerHTML=h;document.getElementById('b-total').textContent='€'+p.toFixed(2)}
  document.querySelectorAll('[name=top]').forEach(function(c){c.addEventListener('change',function(){var n=document.querySelectorAll('[name=top]:checked').length;if(n>3){c.checked=false;xtoast('Up to 3 toppings per cup 🧋')}
    document.getElementById('top-note').textContent=document.querySelectorAll('[name=top]:checked').length+' of 3 toppings chosen';draw()})});
  document.querySelectorAll('[name=tea],[name=size]').forEach(function(i){i.addEventListener('change',draw)});
  document.getElementById('sweet').addEventListener('input',function(){document.getElementById('sweet-v').textContent=SW[+this.value/25];this.setAttribute('aria-valuetext',SW[+this.value/25]);draw()});
  document.getElementById('ice').addEventListener('input',function(){document.getElementById('ice-v').textContent=ICE[+this.value];draw()});
  draw()}
 var rt=document.getElementById('route-today');
 if(rt){var days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],today=days[new Date().getDay()],found=null;
  document.querySelectorAll('.xtable tbody tr').forEach(function(r){if(r.cells[0].textContent===today){r.classList.add('now');found=r}});
  rt.textContent=found?'📍 Today we’re at '+found.cells[1].textContent+', '+found.cells[2].textContent+'.':'😴 The van is resting today. See you Wednesday!'}
})();