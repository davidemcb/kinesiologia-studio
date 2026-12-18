/* Pagina "Formazione": calendario, prossimo corso, condivisione di una data, torna su */
(function(){
  var MESI=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
  var oggi=new Date(); oggi.setHours(0,0,0,0);
  var ICO_COND='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>';
  var ICO_OK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function passato(fin){ return new Date(fin+'T23:59:59')<oggi; }
  function quando(ini,fin){
    var a=new Date(ini+'T00:00:00'), b=new Date(fin+'T00:00:00');
    if(a.getTime()===b.getTime()) return a.getDate()+' '+MESI[a.getMonth()]+' '+a.getFullYear();
    return a.getDate()+'–'+b.getDate()+' '+MESI[b.getMonth()]+' '+b.getFullYear();
  }
  function copia(testo,fatto){
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(testo).then(fatto,function(){ copiaVecchia(testo,fatto); }); }
    else copiaVecchia(testo,fatto);
  }
  function copiaVecchia(testo,fatto){
    var a=document.createElement('textarea'); a.value=testo; a.setAttribute('readonly',''); a.style.cssText='position:fixed;opacity:0';
    document.body.appendChild(a); a.select();
    try{ if(document.execCommand('copy')) fatto(); }catch(e){}
    document.body.removeChild(a);
  }

  /* Calendario: corsi già svolti in fondo e in grigio, pulsante per condividere ogni data */
  var lista=document.getElementById('lista-date');
  var voci=lista?Array.prototype.slice.call(lista.children):[];
  var prossimo=null, svolti=[];
  voci.forEach(function(li){
    var d=li.dataset, a=li.querySelector('a');
    if(passato(d.fine)){
      li.classList.add('passato'); svolti.push(li);
      var s=document.createElement('span'); s.className='stato'; s.textContent=' · già svolto';
      var liv=li.querySelector('.liv-el'); if(liv) liv.appendChild(s);
    } else if(!prossimo){ prossimo=li; }
    var b=document.createElement('button'); b.type='button'; b.className='cond-mini'; b.innerHTML=ICO_COND;
    b.setAttribute('aria-label','Condividi il corso '+d.nome+' del '+quando(d.inizio,d.fine));
    b.title='Condividi questo corso';
    b.addEventListener('click',function(){
      var titolo=d.nome+' · '+quando(d.inizio,d.fine);
      var testo='Corso "'+d.nome+'", '+quando(d.inizio,d.fine)+', Modena. Formazione professionale Metodo Davide Scuderi.';
      if(navigator.share){ navigator.share({title:titolo,text:testo,url:d.url}).catch(function(){}); }
      else copia(d.url,function(){ b.classList.add('ok'); b.innerHTML=ICO_OK; b.title='Link copiato'; setTimeout(function(){ b.classList.remove('ok'); b.innerHTML=ICO_COND; b.title='Condividi questo corso'; },2000); });
    });
    li.appendChild(b);
  });
  svolti.forEach(function(li){ lista.appendChild(li); });
  if(svolti.length){ var nota=document.getElementById('nota-passati'); if(nota) nota.hidden=false; }

  /* Schede dei corsi: le date già svolte restano visibili ma in grigio */
  document.querySelectorAll('.prog-date a[data-fine]').forEach(function(a){ if(passato(a.dataset.fine)) a.parentNode.classList.add('passato'); });
  document.querySelectorAll('a.video-link').forEach(function(a){ a.href=a.getAttribute('href')+'#testimonianze'; });

  /* Riquadro "prossimo corso" */
  var box=document.getElementById('prossimo-corso');
  if(box&&prossimo){
    var p=prossimo.dataset, link=prossimo.querySelector('a');
    box.querySelector('[data-campo="titolo"]').textContent=prossimo.querySelector('.nome').textContent;
    box.querySelector('[data-campo="data"]').textContent=quando(p.inizio,p.fine);
    box.querySelector('[data-campo="meta"]').textContent=prossimo.querySelector('.liv-el').textContent+' · Modena';
    box.querySelector('[data-campo="link"]').href=link.getAttribute('href');
  } else if(box){ box.hidden=true; }

  /* Torna su */
  var su=document.getElementById('su');
  if(su){
    var vedi=function(){ su.classList.toggle('visibile',window.scrollY>700); };
    window.addEventListener('scroll',vedi,{passive:true}); vedi();
    su.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  }
})();
