---
layout: default
title: Buscar no site
description: Busque matéria por palavra, tipo Pix, WhatsApp, golpe ou IA.
permalink: /busca/
---
# Buscar no site 🔎

Digite uma palavra e ache a matéria na hora. Exemplos: **Pix**, **WhatsApp**, **golpe**, **IA**, **foto**.

<p class="busca-caixa"><input id="q" type="search" placeholder="O que você procura?" autocomplete="off" list="sugestoes-busca" aria-label="Buscar matéria"><datalist id="sugestoes-busca"></datalist></p>
<p class="chips" id="chips-busca" aria-label="Buscas rápidas"></p>
<div id="sugestoes" aria-live="polite"></div>
<div id="resultados"><p>Carregando matérias…</p></div>
<script>
(function(){var q=document.getElementById('q'),box=document.getElementById('resultados'),sug=document.getElementById('sugestoes'),dl=document.getElementById('sugestoes-busca'),chips=document.getElementById('chips-busca'),dados=[];
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function mostra(lista){box.innerHTML=lista.length?lista.map(function(p){return '<article class="card"><p class="selo">'+esc(p.categoria||'')+(p.minutos?' · ⏱ '+esc(p.minutos)+' min de leitura':'')+'</p><h2><a href="'+esc(p.url)+'">'+esc(p.titulo)+'</a></h2><p>'+esc(p.resumo||'')+'</p><p><a class="ler" href="'+esc(p.url)+'">Ler e fazer →</a></p></article>'}).join(''):'<p>Nada achado com essa palavra. Tente outra, tipo Pix ou WhatsApp.</p>'}
function filtra(){var t=norm(q.value.trim());var achados=t?dados.filter(function(p){return norm(p.titulo+' '+(p.resumo||'')+' '+(p.categoria||'')).indexOf(t)>-1}):dados;mostra(achados);
if(t&&achados.length){sug.innerHTML='<p class="sug-titulo">Você quis dizer:</p>'+achados.slice(0,6).map(function(p){return '<a class="chip" href="'+esc(p.url)+'">'+esc(p.titulo)+'</a>'}).join('')}else sug.innerHTML=''}
['Pix','WhatsApp','IA','golpe','foto','bateria','nuvens','emprego'].forEach(function(palavra){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=palavra;b.addEventListener('click',function(){q.value=palavra;filtra();q.focus()});chips.appendChild(b)});
fetch('{{ "/busca.json" | relative_url }}').then(function(r){return r.json()}).then(function(d){dados=d;dl.innerHTML=d.map(function(p){return '<option value="'+esc(p.titulo)+'">'}).join('');filtra()}).catch(function(){box.innerHTML='<p>Não carregou agora. Volte para a página inicial e escolha uma matéria.</p>'});
q.addEventListener('input',filtra);})();
</script>
