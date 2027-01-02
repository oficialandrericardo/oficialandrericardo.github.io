---
layout: post
title: 'Comandos da Amazon: Alexa e Alexa+ por voz, Bedrock e Nova para programador'
description: 'Comandos reais da Amazon sem invenção: frases de voz da Alexa e da Alexa+ para casa, rotinas e listas, e comandos de terminal do Bedrock com modelos Nova para quem programa.'
date: 2027-01-01
permalink: /comandos-amazon-alexa-bedrock-nova/
canonical_url: https://oficialandrericardo.github.io/comandos-amazon-alexa-bedrock-nova/
categoria: Inteligência artificial
badge: COMANDOS REAIS
minutos: 10
pergunta: 'Qual comando de voz você mais usa em casa? Conta aí 👇'
image: /assets/og/comandos-amazon-alexa-bedrock-nova-v6-stories.jpg
relacionados:
- href: ../curso-amazon-alexa-plus-bedrock-nova-completo/
  titulo: Curso de Amazon Alexa+, Bedrock e Nova
- href: ../comandos-mistral-le-chat-api-codestral/
  titulo: Comandos da Mistral
- href: ../whatsapp-7-segredos-que-brasileiro-nao-usa/
  titulo: 7 segredos do WhatsApp
---
<p><b>Resposta direta:</b> comando da Amazon se divide em dois mundos. Em casa, você fala com a Alexa e a Alexa+. No trabalho de programador, você chama os modelos Nova pelo Amazon Bedrock, com comando de terminal da AWS. Aqui estão os dois, reais e separados.</p>
<figure style="margin:1.2em 0"><img src="{{ site.baseurl }}/assets/visuais/comandos-amazon-alexa-bedrock-nova-v6.svg" alt="Arte Comandos da Amazon: Alexa e Alexa+ por voz, Bedrock e Nova para programador" width="1088" height="1920" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:16px"><figcaption style="text-align:center;color:#9fb3bd;font-size:.9em;margin-top:.4em">Resumo visual — o passo a passo completo está no texto.</figcaption></figure>

<h2>Parte 1 — Comandos de voz da Alexa</h2>
<p>Diga a palavra de ativação e o pedido, em português simples:</p>
<ol>
<li><i>“Alexa, que horas são?”</i> e <i>“Alexa, como está o tempo hoje?”</i></li>
<li><i>“Alexa, coloca um timer de 10 minutos.”</i></li>
<li><i>“Alexa, me lembra de tomar o remédio às 20 horas.”</i></li>
<li><i>“Alexa, adiciona leite e café na lista de compras.”</i></li>
<li><i>“Alexa, acende a luz da sala.”</i> — funciona com aparelho compatível já configurado no aplicativo.</li>
<li><i>“Alexa, toca uma playlist para relaxar.”</i></li>
<li><i>“Alexa, o que você sabe fazer?”</i> — ela mesma mostra ideias.</li>
<li><i>“Alexa, para.”</i> — interrompe o que ela está fazendo.</li>
</ol>
<h2>Parte 2 — Com a Alexa+, peça em conversa</h2>
<p>Onde a Alexa+ já foi liberada, o pedido pode ser mais livre e em sequência, sem repetir tudo:</p>
<ol>
<li><i>“Alexa, monta uma rotina para eu acordar às 6h com luz suave e previsão do tempo.”</i></li>
<li><i>“Alexa, o que tem na minha agenda amanhã? E me lembra 1 hora antes.”</i></li>
<li><i>“Alexa, sugere um jantar rápido sem carne”</i> — e depois: <i>“coloca os ingredientes na lista de compras.”</i></li>
<li>Documento pelo aplicativo: envie o anexo no aplicativo Alexa e peça o resumo, os prazos e o que precisa virar compromisso.</li>
</ol>
<p>Se a Alexa+ ainda não chegou na sua conta, esses pedidos compostos podem falhar ou virar resposta simples. Não é comando secreto: é liberação gradual por conta e aparelho, como explico no <a href="../curso-amazon-alexa-plus-bedrock-nova-completo/">curso de Amazon Alexa+, Bedrock e Nova</a>.</p>
<h2>Parte 3 — Bedrock e Nova no terminal</h2>
<p>Para programador com conta AWS e acesso aos modelos liberado, a ferramenta oficial é a AWS CLI. Primeiro, veja os modelos disponíveis na sua conta e região:</p>
<pre><code>aws bedrock list-foundation-models --region us-east-1</code></pre>
<p>Depois, converse com um modelo Nova usando a API de conversa do Bedrock. Use exatamente um identificador de modelo que apareceu na sua lista:</p>
<pre><code>aws bedrock-runtime converse \
  --region us-east-1 \
  --model-id amazon.nova-lite-v1:0 \
  --messages '[{"role":"user","content":[{"text":"Explique Pix em 3 frases simples."}]}]'</code></pre>
<ol>
<li>Confira a região: modelo disponível numa região pode não existir em outra.</li>
<li>Ative o acesso ao modelo no console do Bedrock antes de chamar.</li>
<li>Acompanhe o custo na conta AWS. Uso de API é cobrado por consumo.</li>
<li>Nunca publique sua chave de acesso da AWS. Chave vazada vira conta invadida.</li>
</ol>
<h2>O que não existe</h2>
<ul>
<li>Não existe frase secreta que transforma Echo antigo em Alexa+ se o aparelho e a conta não forem compatíveis.</li>
<li>Não existe “Bedrock grátis para sempre” fora das condições oficiais da AWS. Confira preço na sua conta.</li>
<li>Quem pede Pix para “liberar a Alexa+” está aplicando golpe.</li>
</ul>
<p>Compare com os <a href="../comandos-mistral-le-chat-api-codestral/">comandos da Mistral</a> e proteja seu celular com os <a href="../whatsapp-7-segredos-que-brasileiro-nao-usa/">7 segredos do WhatsApp</a>. Salve esta matéria para consultar. Se precisar de ajuda extra para adaptar um comando à sua casa, fale no direct — a lista completa já está aqui, sem isca.</p>
<p>Fontes consultadas: ajuda e documentação públicas oficiais da Amazon e da AWS. Texto nosso, escrito para você. Disponibilidade e identificadores de modelo podem mudar; confira na sua conta.</p>
