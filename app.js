// menu mobilne
(function(){
 var b=document.querySelector('.burger'),m=document.getElementById('menu');
 b.addEventListener('click',function(){var o=m.classList.toggle('otwarte');b.setAttribute('aria-expanded',o)});
 m.addEventListener('click',function(e){if(e.target.closest('a')){m.classList.remove('otwarte');b.setAttribute('aria-expanded','false')}});
})();
// galeria: przeciąganie myszą i strzałki
(function(){
 var t=document.querySelector('.tor');if(!t)return;
 var x0,s0,ruch=false;
 t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;ruch=true;x0=e.clientX;s0=t.scrollLeft;t.classList.add('ciag')});
 window.addEventListener('pointermove',function(e){if(!ruch)return;t.scrollLeft=s0-(e.clientX-x0)});
 window.addEventListener('pointerup',function(){if(!ruch)return;ruch=false;t.classList.remove('ciag')});
 document.querySelectorAll('.strzalki button').forEach(function(btn){btn.addEventListener('click',function(){var f=t.querySelector('figure');t.scrollBy({left:(f.offsetWidth+20)*+btn.dataset.kier,behavior:'smooth'})})});
})();
// formularz pokazowy
(function(){
 var f=document.getElementById('formularz');if(!f)return;
 f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.komunikat').style.display='block'});
})();
