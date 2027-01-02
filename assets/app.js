const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const btn=$('#foto-menu-btn'),painel=$('#foto-menu-panel');
const fechaPainel=()=>{painel.hidden=true;btn.setAttribute('aria-expanded','false')};
btn.addEventListener('click',e=>{e.stopPropagation();const a=painel.hidden;painel.hidden=!a;btn.setAttribute('aria-expanded',String(a))});
document.addEventListener('click',e=>{if(!painel.hidden&&!painel.contains(e.target))fechaPainel()});
const folha=$('#folha'),copiar=$('#sh-copiar');
function abreFolha(){const u=encodeURIComponent(location.href),t=encodeURIComponent(document.title.replace(/ \| oficialandrericardo$/,''));
$('#sh-wa').href='https://wa.me/?text='+t+'%20'+u;$('#sh-x').href='https://twitter.com/intent/tweet?text='+t+'&url='+u;
$('#sh-fb').href='https://www.facebook.com/sharer/sharer.php?u='+u;$('#sh-tg').href='https://t.me/share/url?url='+u+'&text='+t;
copiar.textContent='Copiar link';folha.hidden=false;$('#sh-cancelar').focus()}
const fechaFolha=()=>{folha.hidden=true};
$$('[data-compartilhar]').forEach(b=>b.addEventListener('click',()=>{fechaPainel();abreFolha()}));
$('#sh-cancelar').addEventListener('click',fechaFolha);
folha.addEventListener('click',e=>{if(e.target===folha)fechaFolha()});
copiar.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.title.replace(/ \| oficialandrericardo$/,'')+' @oficialandrericardo '+location.href);copiar.textContent='Link copiado ✓'}catch(e){copiar.textContent='Copie o endereço da barra do navegador'}});
$('#sh-ig').addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:document.title,url:location.href})}catch(e){}}
else{try{await navigator.clipboard.writeText(location.href)}catch(e){}alert('Link copiado. Cole nos Stories do Instagram.')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){fechaPainel();if(!folha.hidden)fechaFolha()}});
const subir=$('#subir');addEventListener('scroll',()=>{subir.hidden=scrollY<600},{passive:true});
subir.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
const h=new Date().getHours(),saud=h<5?'Boa madrugada':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
let n=1;try{if(!sessionStorage.getItem('visita')){n=(+localStorage.getItem('visitas')||0)+1;localStorage.setItem('visitas',n);sessionStorage.setItem('visita','1')}else n=+localStorage.getItem('visitas')||1}catch(e){}
const el=$('#saudacao');if(el)el.textContent=saud+' 👋 · Visita nº '+n.toLocaleString('pt-BR');
/* Comentario: pre-filtro local, nada publicado sozinho; envio pela conta da pessoa no Instagram */
const cx=$('#comentario');
if(cx){const aviso=$('#comentario-aviso'),chave='rascunho:'+location.pathname;
try{cx.value=localStorage.getItem(chave)||''}catch(e){}
cx.addEventListener('input',()=>{try{localStorage.setItem(chave,cx.value)}catch(e){}});
const regras=[[/https?:\/\/|www\.|\b[\w.+-]+@[\w-]+\.[\w.]+\b/i,'Tire link e e-mail: comente só com texto, sem colar endereço.'],
[/(\+?55[\s-]?)?(\(?\d{2}\)?[\s-]?)?9?\d{4}[\s-]?\d{4}\b|\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/,'Tire telefone e CPF: nunca cole dado pessoal em comentário.'],
[/\b(senha|pin|c[oó]digo de verifica|token|chave pix|cart[aã]o|cvv)\b/i,'Nunca cole senha, código, chave Pix ou cartão. Se alguém pediu, é golpe.'],
[/\b(fdp|porra|caralho|merda|idiota|imbecil|ot[aá]rio|burro|lixo|vagabund\w*|morre|matar|amea[çc]a)\b/i,'Vamos manter o respeito: reescreva sem ofensa.'],
[/(.)\1{7,}|(#\w+\s*){5,}|(@\w+\s*){4,}/,'Parece spam: escreva uma frase normal, sem repetição.']];
$('#comentario-enviar').addEventListener('click',async()=>{const v=cx.value.trim();
if(v.length<2){aviso.textContent='Escreva sua resposta primeiro 😄';return}
if(v===v.toUpperCase()&&v.length>25){aviso.textContent='Sem caixa alta gritada: escreva normal que eu leio igual.';return}
for(const[re,msg]of regras){if(re.test(v)){aviso.textContent=msg;return}}
aviso.textContent='';
const texto=($('#pergunta-comentar').textContent.trim()+'\n'+v+'\n'+location.href);
try{await navigator.clipboard.writeText(texto);aviso.textContent='Copiado ✓ Cole no Instagram que abriu.'}catch(e){aviso.textContent='Copie seu texto e cole no Instagram.'}
window.open('https://www.instagram.com/oficialandrericardo','_blank','noopener')})}
/* Mini curso: progresso so neste aparelho */
const aulas=$$('[data-aula]');
if(aulas.length){let feitas=[];try{feitas=JSON.parse(localStorage.getItem('mini-curso')||'[]')}catch(e){}
const marca=()=>{aulas.forEach(a=>{a.checked=feitas.includes(a.dataset.aula)});
const p=$('#progresso-curso');if(p)p.textContent='Seu progresso: '+feitas.length+' de '+aulas.length+' aulas'};
aulas.forEach(a=>a.addEventListener('change',()=>{feitas=a.checked?[...new Set([...feitas,a.dataset.aula])]:feitas.filter(x=>x!==a.dataset.aula);
try{localStorage.setItem('mini-curso',JSON.stringify(feitas))}catch(e){}marca()}));marca()}
/* Service worker leve: network-first, nao segura versao velha */
if('serviceWorker' in navigator){const s=document.currentScript;if(s&&s.dataset.sw)navigator.serviceWorker.register(s.dataset.sw).catch(()=>{})}

/* Personalizacao local: aprende so neste aparelho (localStorage), nada sai daqui.
   Le materia -> tema ganha ponto. Home -> tema preferido sobe, novidades a um toque. */
(function(){
  var CHAVE='gostos-temas', MODO='ordem-home';
  function ler(){try{return JSON.parse(localStorage.getItem(CHAVE)||'{}')}catch(e){return{}}}
  function salvar(g){try{localStorage.setItem(CHAVE,JSON.stringify(g))}catch(e){}}
  var artigo=document.querySelector('article[data-tema]');
  if(artigo&&artigo.dataset.tema){
    var g=ler(),t=artigo.dataset.tema;
    g[t]=g[t]||{n:0,nome:artigo.dataset.temaNome||t};
    g[t].n=Math.min(50,(g[t].n||0)+1); g[t].nome=artigo.dataset.temaNome||g[t].nome; g[t].ultima=Date.now();
    salvar(g); return;
  }
  var lista=document.getElementById('lista-materias'),aviso=document.getElementById('para-voce');
  if(!lista||!aviso)return;
  var cards=[].slice.call(lista.querySelectorAll('.card[data-tema]'));
  if(!cards.length)return;
  var gostos=ler(),temas=Object.keys(gostos).filter(function(t){return gostos[t]&&gostos[t].n>0});
  if(!temas.length)return;
  var original=cards.slice();
  var modo='para-voce'; try{modo=localStorage.getItem(MODO)||'para-voce'}catch(e){}
  function pontos(c){var x=gostos[c.dataset.tema];return x?x.n:0}
  function aplicar(){
    var ordem=original.slice();
    cards.forEach(function(c){var s=c.querySelector('.gosto');if(s)s.remove()});
    if(modo==='para-voce'){
      ordem.sort(function(a,b){return pontos(b)-pontos(a)||original.indexOf(a)-original.indexOf(b)});
      ordem.forEach(function(c){if(pontos(c)>0){var s=document.createElement('span');s.className='gosto';s.textContent='Do seu gosto';var selo=c.querySelector('.selo');if(selo)selo.appendChild(s)}});
    }
    ordem.forEach(function(c){lista.appendChild(c)});
    var top=temas.slice().sort(function(a,b){return gostos[b].n-gostos[a].n}).slice(0,3)
      .map(function(t){return gostos[t].nome||t}).join(', ');
    aviso.innerHTML='';
    var txt=document.createElement('span');
    txt.innerHTML=modo==='para-voce'
      ? '✨ <strong>Para você:</strong> '+top+' sobe primeiro, pelo que você lê aqui. Só neste aparelho, sem conta.'
      : '🆕 <strong>Novidades primeiro.</strong> Seus temas ('+top+') continuam guardados só neste aparelho.';
    var btn=document.createElement('button');btn.type='button';
    btn.textContent=modo==='para-voce'?'Ver novidades primeiro':'Ver do meu gosto primeiro';
    btn.addEventListener('click',function(){modo=modo==='para-voce'?'novidades':'para-voce';
      try{localStorage.setItem(MODO,modo)}catch(e){} aplicar();
      lista.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
    aviso.appendChild(txt);aviso.appendChild(document.createElement('br'));aviso.appendChild(btn);
    aviso.hidden=false;
  }
  aplicar();
})();

/* Ideias 02/01: continuar lendo, salvar, suas mais lidas, aviso de nova.
   Tudo so neste aparelho (localStorage). Botoes discretos. */
(function(){
  function lerJSON(chave,padrao){try{var v=JSON.parse(localStorage.getItem(chave)||'null');return v==null?padrao:v}catch(e){return padrao}}
  function gravar(chave,valor){try{localStorage.setItem(chave,JSON.stringify(valor))}catch(e){}}
  function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

  /* Salvar pra depois */
  function salvas(){return lerJSON('materias-salvas',[])}
  function pintarSalvar(){
    var urls=salvas().map(function(x){return x.url});
    document.querySelectorAll('[data-salvar]').forEach(function(b){
      var salvo=urls.indexOf(b.dataset.url)>-1;
      b.classList.toggle('salvo',salvo);
      b.setAttribute('aria-pressed',String(salvo));
      b.textContent=salvo?'♥ Salvo':'♡ Salvar'+(b.closest('article[data-tema]')&&!b.closest('.card')?' pra depois':'');
    });
  }
  document.querySelectorAll('[data-salvar]').forEach(function(b){
    b.addEventListener('click',function(){
      var lista=salvas(),i=lista.findIndex(function(x){return x.url===b.dataset.url});
      if(i>-1)lista.splice(i,1);else lista.unshift({url:b.dataset.url,titulo:b.dataset.titulo,quando:Date.now()});
      gravar('materias-salvas',lista.slice(0,50));pintarSalvar();pintarSalvas();
    });
  });
  function pintarSalvas(){
    var caixa=document.getElementById('salvas');if(!caixa)return;
    var lista=salvas();
    if(!lista.length){caixa.hidden=true;caixa.innerHTML='';return}
    caixa.innerHTML='<h2>♥ Salvas pra depois</h2><ul class="lista-mini">'+
      lista.slice(0,5).map(function(x){return '<li><a href="'+esc(x.url)+'">'+esc(x.titulo)+'</a></li>'}).join('')+'</ul>'+
      '<p class="meta">Guardadas só neste aparelho.</p>';
    caixa.hidden=false;
  }
  pintarSalvar();pintarSalvas();

  var artigo=document.querySelector('article[data-tema]');
  if(artigo){
    var titulo=(document.querySelector('article h1')||{}).textContent||document.title;
    titulo=titulo.trim();
    /* Suas mais lidas neste aparelho (contagem local real, sem inventar) */
    var leituras=lerJSON('leituras-aparelho',{});
    var atual=leituras[location.pathname]||{n:0,titulo:titulo};
    if(!sessionStorage.getItem('leu:'+location.pathname)){
      atual.n=(atual.n||0)+1;atual.titulo=titulo;atual.ultima=Date.now();
      leituras[location.pathname]=atual;gravar('leituras-aparelho',leituras);
      try{sessionStorage.setItem('leu:'+location.pathname,'1')}catch(e){}
    }
    /* Continuar lendo: guarda posicao e oferece voltar */
    var progresso=lerJSON('progresso-leitura',{});
    var salvo=progresso[location.pathname];
    if(salvo&&salvo.pct>8&&salvo.pct<92&&scrollY<200){
      var aviso=document.createElement('p');aviso.className='acoes-materia';
      var btn=document.createElement('button');btn.type='button';btn.className='btn-discreto';
      btn.textContent='↩ Continuar de onde parou ('+Math.round(salvo.pct)+'%)';
      btn.addEventListener('click',function(){
        var alvo=(document.documentElement.scrollHeight-innerHeight)*salvo.pct/100;
        scrollTo({top:alvo,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
        aviso.remove();
      });
      aviso.appendChild(btn);
      var h1=document.querySelector('article h1');
      if(h1&&h1.parentNode)h1.parentNode.insertBefore(aviso,h1.nextSibling);
    }
    var barra=document.createElement('div');barra.className='progresso-leitura';barra.setAttribute('aria-hidden','true');
    document.body.appendChild(barra);
    var ultimo=0;
    function aoRolar(){
      var total=document.documentElement.scrollHeight-innerHeight;
      var pct=total>0?Math.min(100,Math.max(0,scrollY/total*100)):0;
      barra.style.width=pct+'%';
      var agora=Date.now();
      if(agora-ultimo<800)return;ultimo=agora;
      var p=lerJSON('progresso-leitura',{});
      if(pct>3&&pct<97)p[location.pathname]={pct:pct,titulo:titulo,quando:agora};
      else delete p[location.pathname];
      gravar('progresso-leitura',p);
    }
    addEventListener('scroll',aoRolar,{passive:true});aoRolar();
    addEventListener('pagehide',function(){ultimo=0;aoRolar()});
    return;
  }

  /* Home: continuar lendo */
  var caixaContinuar=document.getElementById('continuar');
  if(caixaContinuar){
    var prog=lerJSON('progresso-leitura',{});
    var itens=Object.keys(prog).map(function(url){return{url:url,pct:prog[url].pct,titulo:prog[url].titulo,quando:prog[url].quando||0}})
      .filter(function(x){return x.pct>8&&x.pct<92}).sort(function(a,b){return b.quando-a.quando}).slice(0,3);
    if(itens.length){
      caixaContinuar.innerHTML='<h2>↩ Continuar lendo</h2><ul class="lista-mini">'+
        itens.map(function(x){return '<li><a href="'+esc(x.url)+'">'+esc(x.titulo)+' <span class="meta">· '+Math.round(x.pct)+'%</span></a></li>'}).join('')+'</ul>';
      caixaContinuar.hidden=false;
    }
  }
  /* Home: suas mais lidas neste aparelho */
  var caixaLidas=document.getElementById('mais-lidas');
  if(caixaLidas){
    var leit=lerJSON('leituras-aparelho',{});
    var top=Object.keys(leit).map(function(url){return{url:url,n:leit[url].n||0,titulo:leit[url].titulo}})
      .filter(function(x){return x.n>0}).sort(function(a,b){return b.n-a.n}).slice(0,5);
    if(top.length){
      caixaLidas.innerHTML='<h2>🔥 Suas mais lidas neste aparelho</h2><ul class="lista-mini">'+
        top.map(function(x){return '<li><a href="'+esc(x.url)+'">'+esc(x.titulo)+'</a></li>'}).join('')+'</ul>'+
        '<p class="meta">Contagem só do seu aparelho, sem inventar número de todo mundo.</p>';
      caixaLidas.hidden=false;
    }
  }
  /* Aviso de materia nova: opt-in, sem conta e sem servidor.
     Sem servidor de push nao da pra avisar com o site fechado; o aviso
     aparece ao abrir o site e, se a pessoa permitir, como notificacao. */
  var caixaAviso=document.getElementById('aviso-nova');
  if(caixaAviso){
    var base=location.pathname.indexOf('/andrericardo/')===0?'/andrericardo':'';
    function pintarAviso(texto){
      var ligado=false;try{ligado=localStorage.getItem('aviso-nova')==='1'}catch(e){}
      caixaAviso.innerHTML='<h2>🔔 Matéria nova</h2><p>'+esc(texto||(ligado?
        'Aviso ligado neste aparelho. Ao abrir o site, eu te mostro se saiu matéria nova.':
        'Quer saber quando sair matéria nova? Sem cadastro e sem spam.'))+'</p>'+
        '<button class="btn-discreto" type="button" id="aviso-nova-btn">'+(ligado?'Desligar aviso':'Ligar aviso neste aparelho')+'</button> '+
        '<a class="btn-discreto" href="'+base+'/rss.xml">RSS</a> '+
        '<a class="btn-discreto" href="https://www.instagram.com/oficialandrericardo/" rel="noopener">Instagram</a>';
      document.getElementById('aviso-nova-btn').addEventListener('click',function(){
        var ligadoAgora=false;try{ligadoAgora=localStorage.getItem('aviso-nova')==='1'}catch(e){}
        if(ligadoAgora){try{localStorage.removeItem('aviso-nova')}catch(e){}pintarAviso();return}
        try{localStorage.setItem('aviso-nova','1')}catch(e){}
        if('Notification' in window&&Notification.permission==='default')Notification.requestPermission().catch(function(){});
        conferirNova(true);pintarAviso();
      });
    }
    function conferirNova(primeira){
      fetch(base+'/busca.json').then(function(r){return r.json()}).then(function(d){
        if(!d||!d.length)return;
        var nova=d[0],vista=null;
        try{vista=localStorage.getItem('ultima-materia-vista')}catch(e){}
        try{localStorage.setItem('ultima-materia-vista',nova.url)}catch(e){}
        if(vista&&vista!==nova.url&&!primeira){
          pintarAviso('Saiu matéria nova: '+nova.titulo);
          if('Notification' in window&&Notification.permission==='granted'&&'serviceWorker' in navigator){
            navigator.serviceWorker.ready.then(function(reg){
              reg.showNotification('Matéria nova 👊🗿',{body:nova.titulo,icon:base+'/assets/avatar.jpg',data:{url:nova.url}});
            }).catch(function(){});
          }
        }
      }).catch(function(){});
    }
    pintarAviso();
    var ligado=false;try{ligado=localStorage.getItem('aviso-nova')==='1'}catch(e){}
    if(ligado)conferirNova(false);
  }
})();

/* Card inteiro clicável (02/01): título, descrição, imagem e Ler e fazer abrem a matéria.
   Botões discretos dentro do card (salvar etc.) não abrem. */
document.addEventListener('click',function(e){
  var card=e.target.closest?e.target.closest('.card'):null;
  if(!card)return;
  if(e.target.closest('button,input,select,textarea,label,[data-salvar]'))return;
  if(e.target.closest('a'))return;
  var sel=window.getSelection&&window.getSelection();
  if(sel&&String(sel).trim())return;
  var link=card.querySelector('a.ler')||card.querySelector('h2 a');
  if(link&&link.href)location.href=link.href;
});
