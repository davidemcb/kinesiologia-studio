/* Pagina di un singolo corso: pre-iscrizione su WhatsApp, condivisione, torna indietro */
(function(){
  var TEL='393481514382';
  var MESI=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
  var c=document.body.dataset, oggi=new Date(); oggi.setHours(0,0,0,0);
  var nome=c.nome, url=c.url, tel=c.tel||TEL;
  var saluto=c.referente?'Ciao '+c.referente.split(' ')[0]:'Ciao Davide';
  function passato(fin){ return new Date(fin+'T23:59:59')<oggi; }
  function quando(anno){
    var a=new Date(c.inizio+'T00:00:00'), b=new Date(c.fine+'T00:00:00');
    var s=(a.getTime()===b.getTime())?a.getDate()+' '+MESI[a.getMonth()]:a.getDate()+'–'+b.getDate()+' '+MESI[b.getMonth()];
    return anno?s+' '+b.getFullYear():s;
  }
  function wa(testo){ return 'https://wa.me/'+tel+'?text='+encodeURIComponent(testo); }
  var svolto=passato(c.fine);

  /* Pulsanti WhatsApp con il corso già scritto */
  document.querySelectorAll('a.pre').forEach(function(a){
    a.target='_blank'; a.rel='noopener';
    if(svolto){ a.textContent='Chiedi la prossima data'; a.href=wa(saluto+', mi interessa il corso "'+nome+'": quando sarà la prossima data? Il mio nome è '); }
    else a.href=wa(saluto+', vorrei pre-iscrivermi al corso "'+nome+'" del '+quando()+'. Il mio nome è ');
  });
  document.querySelectorAll('a.info').forEach(function(a){
    a.target='_blank'; a.rel='noopener';
    a.href=wa(saluto+', vorrei informazioni e il prezzo del corso "'+nome+'"'+(svolto?'':' del '+quando())+'. Il mio nome è ');
  });
  if(svolto){
    var dati=document.querySelector('.scheda-hero .dati');
    if(dati){ var s=document.createElement('span'); s.className='svolto'; s.textContent='Già svolto'; dati.insertBefore(s,dati.firstChild); }
  }
  document.querySelectorAll('.prog-date a[data-fine]').forEach(function(a){ if(passato(a.dataset.fine)) a.parentNode.classList.add('passato'); });

  /* Condividi questa scheda */
  var ICO={
    wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/></svg>',
    fb:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4a22 22 0 0 0-2.5-.1c-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8z"/></svg>',
    link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>'
  };
  var titolo=nome+' · '+quando(true);
  var testo='Corso "'+nome+'", '+quando(true)+', Modena. Formazione professionale Metodo Davide Scuderi: programma e pre-iscrizione qui:';
  var box=document.getElementById('condividi');
  if(box){
    box.innerHTML='<a href="https://wa.me/?text='+encodeURIComponent(testo+' '+url)+'" target="_blank" rel="noopener">'+ICO.wa+'WhatsApp</a>'+
      '<a href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url)+'" target="_blank" rel="noopener">'+ICO.fb+'Facebook</a>'+
      '<button type="button" class="copia">'+ICO.link+'Copia link</button>';
    var b=box.querySelector('.copia');
    var fatto=function(){ b.classList.add('ok'); b.innerHTML=ICO.link+'Copiato!'; setTimeout(function(){ b.classList.remove('ok'); b.innerHTML=ICO.link+'Copia link'; },2000); };
    var vecchia=function(){
      var a=document.createElement('textarea'); a.value=url; a.setAttribute('readonly',''); a.style.cssText='position:fixed;opacity:0';
      document.body.appendChild(a); a.select(); try{ if(document.execCommand('copy')) fatto(); }catch(e){} document.body.removeChild(a);
    };
    b.addEventListener('click',function(){
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(fatto,vecchia); else vecchia();
    });
  }
  document.querySelectorAll('.condividi-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      if(navigator.share){ navigator.share({title:titolo,text:testo,url:url}).catch(function(){}); }
      else if(box){ box.scrollIntoView({behavior:'smooth',block:'center'}); }
    });
  });

  /* "Tutti i corsi": se arrivi dall'elenco torni esattamente dove eri */
  var elenco=url.replace(/corsi\/[^/]+\/$/,'');
  document.querySelectorAll('a.indietro').forEach(function(a){
    a.addEventListener('click',function(e){
      var r=document.referrer.split('#')[0].split('?')[0];
      if(r===elenco&&history.length>1){ e.preventDefault(); history.back(); }
    });
  });
})();
