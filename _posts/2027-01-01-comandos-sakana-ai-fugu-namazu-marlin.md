---
layout: post
title: 'Comandos da Sakana AI: pedidos para Fugu, Namazu e Marlin e chamada de API real'
description: 'Comandos reais da Sakana AI sem invenção: pedidos prontos para pesquisa e texto em japonês, como funciona a chamada de API compatível, acesso por console oficial e o que não existe.'
date: 2027-01-01
permalink: /comandos-sakana-ai-fugu-namazu-marlin/
canonical_url: https://oficialandrericardo.github.io/comandos-sakana-ai-fugu-namazu-marlin/
categoria: Inteligência artificial
badge: COMANDOS REAIS
minutos: 10
pergunta: 'Você usaria uma IA japonesa no seu trabalho? Conta aí 👇'
image: /assets/og/comandos-sakana-ai-fugu-namazu-marlin-v5-stories.jpg
relacionados:
- href: ../curso-sakana-ai-completo-passo-a-passo/
  titulo: Curso de Sakana AI completo
- href: ../comandos-manus-ai-agente-prompts/
  titulo: Comandos do Manus AI
- href: ../comandos-mistral-le-chat-api-codestral/
  titulo: Comandos da Mistral
---
<p><b>Resposta direta:</b> a Sakana AI não tem comando secreto de barra para o público. O uso real é de dois tipos: pedido bem montado, quando você tem acesso a um produto dela, e chamada de API, para programador com chave aprovada no console oficial. Aqui está o caminho honesto, sem atalho inventado.</p>
<figure style="margin:1.2em 0"><img src="{{ site.baseurl }}/assets/visuais/comandos-sakana-ai-fugu-namazu-marlin-v5.svg" alt="Arte Comandos da Sakana AI: pedidos para Fugu, Namazu e Marlin e chamada de API real" width="1088" height="1920" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:16px"><figcaption style="text-align:center;color:#9fb3bd;font-size:.9em;margin-top:.4em">Resumo visual — o passo a passo completo está no texto.</figcaption></figure>

<h2>Parte 1 — Acesso antes do comando</h2>
<ol>
<li>Entre no site oficial <b>sakana.ai</b> e abra a página do Fugu, do Namazu ou do Marlin.</li>
<li>Siga o cadastro, contato comercial ou convite que a própria página indicar para o seu país e tipo de conta.</li>
<li>Sem acesso aprovado, nenhum comando funciona. Quem vende “login Sakana” no direct está vendendo problema.</li>
</ol>
<p>O mapa completo dos produtos está no <a href="../curso-sakana-ai-completo-passo-a-passo/">curso de Sakana AI completo</a>.</p>
<h2>Parte 2 — Pedidos prontos para pesquisa, no estilo Marlin</h2>
<p>Relatório bom nasce de pergunta fechada. Adapte e use no produto de pesquisa que você tiver acesso, ou em qualquer agente de pesquisa:</p>
<ol>
<li><i>“Pesquise o mercado de [setor] no Brasil e no Japão. Entregue relatório com tamanho, principais empresas, tendências de 2 anos, riscos e fontes com link e data.”</i></li>
<li><i>“Compare [empresa A] e [empresa B] em produto, preço público, público e fraqueza visível. Marque o que for fato e o que for interpretação sua.”</i></li>
<li><i>“Monte um resumo executivo de 1 página e slides de apoio sobre [tema], para apresentar em 10 minutos, sem inventar número.”</i></li>
</ol>
<h2>Parte 3 — Pedidos para texto em japonês, no estilo Namazu</h2>
<ol>
<li><i>“Reescreva este e-mail em japonês comercial formal, mantendo o sentido e sem adicionar promessa nova: [cole o texto]”</i></li>
<li><i>“Traduza este documento para japonês e liste os termos técnicos que você manteve, com a tradução escolhida.”</i></li>
<li><i>“Responda a este cliente em japonês educado, confirmando o prazo e pedindo só a informação que falta: [cole a mensagem]”</i></li>
</ol>
<h2>Parte 4 — API: a chamada real, para quem tem chave</h2>
<p>Com acesso aprovado, a Sakana expõe os modelos por API em formato compatível com o padrão que programadores já conhecem de outras APIs de conversa. O passo a passo seguro é este:</p>
<ol>
<li>Entre no console oficial indicado no seu acesso aprovado e gere sua chave de API.</li>
<li>Copie do console o endereço base da API e o nome exato do modelo liberado para você. Não copie nome de modelo de blog, porque produto e versão mudam.</li>
<li>Faça uma chamada de teste pequena, com um pedido curto, e confira resposta e consumo.</li>
<li>Ative limite de gasto na conta antes de qualquer uso em volume.</li>
<li>Guarde a chave como senha: fora de print, de código público e de direct.</li>
</ol>
<pre><code># Estrutura da chamada (preencha com os dados do SEU console oficial)
# POST  {endereço base da API}/chat/completions
# Authorization: Bearer SUA_CHAVE
# {
#   "model": "nome-exato-do-modelo-no-console",
#   "messages": [
#     {"role": "user", "content": "Explique Pix em 3 frases simples."}
#   ]
# }</code></pre>
<p>Repare: eu não inventei endereço nem nome de modelo para você copiar errado. O dado certo é o que aparece na sua conta aprovada. Compare com a chamada pública e documentada dos <a href="../comandos-mistral-le-chat-api-codestral/">comandos da Mistral</a> para entender o formato.</p>
<h2>O que não existe</h2>
<ul>
<li>Não existe Sakana grátis ilimitada por comando secreto.</li>
<li>Não existe chave de API “compartilhada” segura. Chave de outra pessoa pode ser cortada e o gasto cai na conta dela.</li>
<li>Se um tutorial mostrar nome de modelo que não está no seu console, ele está velho ou inventado.</li>
</ul>
<p>Para tarefa executada hoje, no Brasil, veja os <a href="../comandos-manus-ai-agente-prompts/">comandos do Manus AI</a>. Salve esta matéria para consultar. Se precisar de ajuda extra para entender o acesso, fale no direct — a explicação completa já está aqui, sem isca.</p>
<p>Fontes consultadas: site e páginas públicas oficiais da Sakana AI. Texto nosso, escrito para você. Produtos, acesso e modelos podem mudar; confira no site e no console oficiais.</p>
