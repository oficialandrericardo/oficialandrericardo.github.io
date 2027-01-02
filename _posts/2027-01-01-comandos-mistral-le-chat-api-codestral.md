---
layout: post
title: 'Comandos da Mistral: prompts do Le Chat, API e Codestral para copiar'
description: 'Comandos reais da Mistral sem invenção: prompts prontos para o Le Chat, chamada de API com curl, lista de modelos e código com Codestral, em linguagem simples para você copiar e adaptar.'
date: 2027-01-01
permalink: /comandos-mistral-le-chat-api-codestral/
canonical_url: https://oficialandrericardo.github.io/comandos-mistral-le-chat-api-codestral/
categoria: Inteligência artificial
badge: COMANDOS REAIS
minutos: 10
pergunta: 'Qual comando você vai testar primeiro na Mistral? Conta aí 👇'
image: /assets/og/comandos-mistral-le-chat-api-codestral-v5-stories.jpg
relacionados:
- href: ../curso-mistral-completo-passo-a-passo/
  titulo: Curso de Mistral completo
- href: ../comandos-secretos-claude-barra-completo/
  titulo: Comandos secretos do Claude
- href: ../curso-claude-completo-passo-a-passo/
  titulo: Curso de Claude completo
---
<p><b>Resposta direta:</b> a Mistral não vive de comando secreto com barra. O que funciona de verdade são prompts bem montados no Le Chat e, para quem programa, chamadas reais à API oficial. Aqui você copia, adapta e usa — sem atalho inventado.</p>
<figure style="margin:1.2em 0"><img src="{{ site.baseurl }}/assets/visuais/comandos-mistral-le-chat-api-codestral-v5.svg" alt="Arte Comandos da Mistral: prompts do Le Chat, API e Codestral para copiar" width="1088" height="1920" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:16px"><figcaption style="text-align:center;color:#9fb3bd;font-size:.9em;margin-top:.4em">Resumo visual — o passo a passo completo está no texto.</figcaption></figure>

<h2>Parte 1 — Prompts prontos para o Le Chat</h2>
<p>Abra <b>chat.mistral.ai</b>, cole um comando por vez e troque o que está entre colchetes:</p>
<ol>
<li><b>Explicar simples:</b> <i>“Explique [tema] como para uma criança, depois como para um adulto, com um exemplo da vida brasileira e um exercício no fim.”</i></li>
<li><b>Resumir:</b> <i>“Resuma o texto abaixo em 5 tópicos, com prazos e valores exatos, sem inventar nada: [cole o texto]”</i></li>
<li><b>Pesquisar com fonte:</b> <i>“Pesquise [tema] e responda com fontes, link e data de cada afirmação. Se não tiver certeza, diga que não sabe.”</i></li>
<li><b>Currículo:</b> <i>“Reescreva meu currículo destacando resultados com números, sem inventar experiência: [cole suas experiências]”</i></li>
<li><b>Tabela:</b> <i>“Monte uma tabela comparando [opção A] e [opção B] em preço, vantagem, risco e para quem serve.”</i></li>
<li><b>Código:</b> <i>“Você é um programador paciente. Crie [o que você quer] e explique o código em linguagem simples. Se faltar informação, pergunte antes.”</i></li>
<li><b>Corrigir erro:</b> <i>“Este código deu este erro: [cole o erro]. Explique a causa em 2 frases e mostre a correção.”</i></li>
<li><b>Revisar texto:</b> <i>“Revise este texto sem mudar o sentido, em português simples e direto: [cole o texto]”</i></li>
</ol>
<p>A fórmula completa por trás desses pedidos está no <a href="../curso-mistral-completo-passo-a-passo/">curso de Mistral completo</a>.</p>
<h2>Parte 2 — API: o comando real com curl</h2>
<p>Para programador, a chamada oficial de conversa é um POST para o endereço da API da Mistral. Troque <b>SUA_CHAVE</b> pela sua chave secreta e escolha um modelo que exista na sua conta:</p>
<pre><code>curl https://api.mistral.ai/v1/chat/completions \
  -H "Authorization: Bearer SUA_CHAVE" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "mistral-small-latest",
    "messages": [
      {"role": "user", "content": "Explique Pix em 3 frases simples."}
    ]
  }'</code></pre>
<ol>
<li>Crie a conta na plataforma oficial da Mistral e gere a chave na área de chaves de API.</li>
<li>Guarde a chave como senha: fora de print, fora de código público, fora do direct.</li>
<li>Teste com um pedido pequeno e confira a resposta e o consumo na sua conta.</li>
</ol>
<h2>Parte 3 — Ver os modelos da sua conta</h2>
<p>Nome de modelo muda com o tempo. Em vez de copiar lista de blog, pergunte à própria API:</p>
<pre><code>curl https://api.mistral.ai/v1/models \
  -H "Authorization: Bearer SUA_CHAVE"</code></pre>
<p>Use na chamada exatamente um nome que aparecer nessa lista. Modelos da família Large servem para tarefa pesada, Small para o dia a dia rápido e barato, e Codestral para código — confira sempre o que sua conta libera e o preço vigente na plataforma antes de usar em volume.</p>
<h2>Parte 4 — Python, o caminho curto</h2>
<pre><code>pip install mistralai</code></pre>
<p>Depois da instalação, siga o exemplo atual da documentação oficial da Mistral para a versão que você instalou, porque o jeito de importar a biblioteca já mudou entre versões. Copiar exemplo antigo de blog é o erro número um de quem começa.</p>
<h2>O que não existe</h2>
<ul>
<li>Não existe comando secreto que libera plano pago de graça. Quem promete isso quer sua conta ou seu dinheiro.</li>
<li>Não cole sua chave de API em site que promete “testar para você”.</li>
<li>Se um tutorial mostrar nome de modelo que não aparece na sua lista, ele está velho ou inventado.</li>
</ul>
<p>Compare com os <a href="../comandos-secretos-claude-barra-completo/">comandos do Claude</a> e veja qual estilo combina com você. Salve esta matéria para consultar quando travar. Se precisar de ajuda extra para adaptar um comando ao seu caso, fale no direct — a lista completa já está aqui, sem isca.</p>
<p>Fontes consultadas: documentação pública oficial da Mistral. Texto nosso, escrito para você. Modelos, limites e preços podem mudar; confira na sua conta.</p>
