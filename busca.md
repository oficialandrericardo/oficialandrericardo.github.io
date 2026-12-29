---
layout: default
title: Buscar no site
description: Busque matéria por palavra, tipo Pix, WhatsApp, golpe ou IA.
permalink: /busca/
---
# Buscar no site 🔎

Digite uma palavra e ache a matéria na hora. Exemplos: **Pix**, **WhatsApp**, **golpe**, **IA**, **foto**.

<p><input id="q" type="search" placeholder="O que você procura?" autocomplete="off" style="width:100%;min-height:48px;background:#000;color:#e6e8eb;border:1px solid #333;border-radius:12px;padding:12px;font:inherit"></p>
<div id="resultados"><p>Carregando matérias…</p></div>
<script>
(function(){var q=document.getElementById('q'),box=document.getElementById('resultados'),dados=[];
function mostra(lista){box.innerHTML=lista.length?lista.map(function(p){return '<article class="card"><h2><a href="'+p.url+'">'+p.titulo+'</a></h2><p>'+(p.resumo||'')+'</p><p><a href="'+p.url+'">Ler e fazer →</a></p></article>'}).join(''):'<p>Nada achado com essa palavra. Tente outra, tipo Pix ou WhatsApp.</p>'}
fetch('{{ "/busca.json" | relative_url }}').then(function(r){return r.json()}).then(function(d){dados=d;mostra(d)}).catch(function(){box.innerHTML='<p>Não carregou agora. Volte para a página inicial e escolha uma matéria.</p>'});
q.addEventListener('input',function(){var t=q.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');mostra(dados.filter(function(p){return (p.titulo+' '+(p.resumo||'')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').indexOf(t)>-1}))});})();
</script>
