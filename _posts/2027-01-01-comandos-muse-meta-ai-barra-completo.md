---
layout: post
title: 'Comandos do Muse (Meta AI) com barra /: lista completa e real passo a passo'
description: 'Os comandos com barra / que realmente existem no Muse da Meta: os 8 do aplicativo (/status, /compact, /clear, /stop e mais) e a lista do Muse Code (/help, /goal, /loop, /plan, /resume), sem inventar atalho.'
date: 2027-01-01
permalink: /comandos-muse-meta-ai-barra-completo/
canonical_url: https://oficialandrericardo.github.io/comandos-muse-meta-ai-barra-completo/
categoria: Inteligência artificial
badge: GUIA COMPLETO
minutos: 11
pergunta: 'Qual comando com barra você vai testar primeiro? Conta aí 👇'
image: /assets/og/comandos-muse-meta-ai-barra-completo-v5-stories.jpg
relacionados:
- href: ../curso-muse-meta-ai-completo-passo-a-passo/
  titulo: Curso de Muse (Meta AI) completo passo a passo
- href: ../comandos-qwen-code-barra-completo/
  titulo: Comandos do Qwen Code com barra / — lista completa
- href: ../comandos-secretos-claude-barra-completo/
  titulo: Comandos secretos do Claude com barra /
---
<p><b>Resposta direta:</b> sim, o <b>Muse da Meta</b> tem comandos com barra <b>/</b> de verdade. No aplicativo, ao digitar <b>/</b> na caixa de mensagem aparece a lista de comandos da sua sessão. E na versão para programar, o <b>Muse Code</b>, a barra é o painel de controle completo: sessões, contexto, metas, tarefas em segundo plano e muito mais. Aqui está a lista real, separada por onde cada comando funciona — sem inventar atalho que não existe.</p>
<figure style="margin:1.2em 0"><img src="{{ site.baseurl }}/assets/visuais/comandos-muse-meta-ai-barra-completo-v5.svg" alt="Arte Comandos Secretos do Muse: /help, /status, /compact, /clear, /goal, /loop, /plan e /resume explicados." width="1088" height="1920" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:16px"><figcaption style="text-align:center;color:#9fb3bd;font-size:.9em;margin-top:.4em">Resumo visual — a lista completa está no texto.</figcaption></figure>

<h2>Antes de tudo: onde a barra funciona</h2>
<ol>
<li><b>Aplicativo Muse</b> (celular e computador): digite <b>/</b> e a lista aparece. Os comandos servem para controlar a sessão e o uso.</li>
<li><b>Muse Code</b> (terminal, para programar): digite <b>/</b> para abrir a paleta de comandos e continue digitando para filtrar. O <b>/help</b> mostra o conjunto completo do seu ambiente.</li>
<li>Se você ainda está começando no Muse, faça primeiro o <a href="../curso-muse-meta-ai-completo-passo-a-passo/">curso de Muse completo passo a passo</a>.</li>
<li>A lista pode variar por versão, plano e aparelho. Se um comando não aparecer para você, use a lista real que a sua barra mostra.</li>
</ol>

<h2>Parte 1 — Os comandos do aplicativo Muse</h2>
<ul>
<li><b>/status</b> — mostra o estado da sessão.</li>
<li><b>/usage</b> — mostra ou esconde o uso (digite <i>/usage on</i> ou <i>/usage off</i>). É o comando de quem não quer surpresa com limite.</li>
<li><b>/compact</b> — comprime o contexto da conversa longa, resumindo o que já foi falado para liberar espaço.</li>
<li><b>/clear</b> — começa contexto novo a partir da próxima mensagem. Use ao trocar de tarefa.</li>
<li><b>/subagents</b> — lista os agentes ajudantes trabalhando para você.</li>
<li><b>/stop</b> — para a resposta ou o trabalho em andamento.</li>
<li><b>/latest</b> — volta para a visão mais recente da conversa.</li>
<li><b>/activity</b> — abre o painel de atividades, para ver o que o agente fez e está fazendo.</li>
</ul>
<p>Regra prática: conversa longa, <b>/compact</b>. Assunto novo, <b>/clear</b>. Quer saber o que ele está fazendo, <b>/activity</b>. Quer parar, <b>/stop</b>.</p>

<h2>Parte 2 — Muse Code: sessões e conversa</h2>
<ul>
<li><b>/help</b> — lista completa de comandos do seu ambiente. Decore este primeiro.</li>
<li><b>/keymap</b> — atalhos de teclado.</li>
<li><b>/new</b> — sessão nova mantendo o histórico visível do terminal.</li>
<li><b>/clear</b> — sessão nova limpando também a tela.</li>
<li><b>/name</b> — mostra ou troca o nome da sessão.</li>
<li><b>/resume</b> — retoma uma sessão anterior (<i>/resume --last</i> volta na mais recente).</li>
<li><b>/fork</b> — cria um ramo da sessão a partir do ponto atual, sem mexer na original.</li>
<li><b>/rewind</b> — volta para uma mensagem anterior e recomeça dali.</li>
<li><b>/side</b> (ou <b>/btw</b>) — conversa lateral rápida, sem sujar a conversa principal. Exemplo: <i>/btw o que significa esta sigla?</i></li>
<li><b>/compact</b> — resume o contexto e libera espaço.</li>
<li><b>/recap</b> — resumo curto do que aconteceu desde o último resumo.</li>
<li><b>/copy</b> — copia a última resposta.</li>
<li><b>/export</b> — salva a conversa em arquivo de texto ou o registro completo da sessão.</li>
</ul>

<h2>Parte 3 — Muse Code: meta, rotina e tarefas</h2>
<ul>
<li><b>/goal</b> — define a meta da sessão e o agente continua trabalhando até atingir. <i>/goal pause</i> pausa, <i>/goal resume</i> retoma, <i>/goal clear</i> apaga.</li>
<li><b>/loop</b> — repete uma tarefa em intervalo definido. Exemplo: <i>/loop 10m</i> roda a cada 10 minutos. Use com limite claro.</li>
<li><b>/tasks</b> — abre o painel de tarefas em segundo plano.</li>
<li><b>/subagents</b> — vê os agentes ajudantes em execução e os já concluídos.</li>
<li><b>/stop</b> — para o trabalho em segundo plano aplicável.</li>
<li><b>/workflows</b> — acompanha fluxos de vários agentes trabalhando juntos.</li>
<li><b>/plan</b> — modo planejamento: ele escreve o plano e espera sua aprovação antes de executar. Use antes de mudança grande.</li>
<li><b>/effort</b> — ajusta quanto ele pensa antes de responder.</li>
<li><b>/voice</b> — mostra o estado da entrada por voz (<i>/voice status</i>).</li>
<li><b>/settings</b> — configurações da sessão.</li>
<li><b>/login</b> e <b>/upgrade</b> — entrar na conta e caminho para mudar de plano. Login é só na tela oficial, nunca senha na conversa.</li>
</ul>
<p>Compare com outras barras: veja os <a href="../comandos-qwen-code-barra-completo/">comandos do Qwen Code</a> e os <a href="../comandos-secretos-claude-barra-completo/">comandos secretos do Claude</a>.</p>

<h2>Atalhos de teclado que salvam (Muse Code)</h2>
<ul>
<li><b>Enter</b> durante o trabalho: injeta uma instrução no meio da tarefa.</li>
<li><b>Alt+Enter</b>: deixa a mensagem na fila para a próxima etapa.</li>
<li><b>Esc</b>: interrompe a etapa atual.</li>
<li><b>Alt+V</b>: liga e desliga a entrada por voz, onde disponível.</li>
</ul>

<h2>Passo a passo para dominar a barra em 7 dias</h2>
<ol>
<li><b>Dia 1:</b> digite <b>/</b>, leia a lista e use <b>/status</b>.</li>
<li><b>Dia 2:</b> trabalhe numa conversa longa e use <b>/compact</b>.</li>
<li><b>Dia 3:</b> troque de assunto com <b>/clear</b>.</li>
<li><b>Dia 4:</b> acompanhe o trabalho com <b>/activity</b> e pare com <b>/stop</b>.</li>
<li><b>Dia 5:</b> confira seu uso com <b>/usage</b>.</li>
<li><b>Dia 6:</b> no Muse Code, planeje com <b>/plan</b> antes de executar.</li>
<li><b>Dia 7:</b> defina uma <b>/goal</b> clara e acompanhe até o fim.</li>
</ol>

<h2>Cuidados que valem ouro</h2>
<ul>
<li>Comando com barra não é senha nem truque proibido: é recurso oficial. Desconfie de quem vende “comando secreto desbloqueado”.</li>
<li>Nunca cole senha, código de verificação, CPF, cartão ou chave Pix em conversa nenhuma.</li>
<li>Antes de aprovar ação do agente, leia o que ele vai fazer.</li>
<li>Se um comando desta lista não existir na sua conta, digite <b>/</b> e use a lista real da sua sessão, não a de vídeo de terceiro.</li>
</ul>
<p>Salve esta página, teste um comando por dia e volte aqui quando esquecer. Se travar em algum passo, chama no direct que a gente destrava junto — a lista completa já está aqui, o direct é só ajuda extra.</p>
