---
layout: post
title: 'Comandos do Gemini com barra /: lista completa passo a passo'
description: 'Todos os comandos com barra do Gemini CLI explicados em linguagem simples: /help, /compress, /memory, /model, /tools, /chat, @arquivo e !shell, com passo a passo e segurança.'
date: 2027-01-01
permalink: /comandos-gemini-barra-completo/
canonical_url: https://oficialandrericardo.github.io/comandos-gemini-barra-completo/
categoria: Inteligência artificial
badge: GUIA COMPLETO
minutos: 11
pergunta: 'Qual comando com barra você vai testar primeiro? Conta aí 👇'
image: /assets/og/comandos-gemini-barra-completo-v5-stories.jpg
relacionados:
- href: ../curso-gemini-completo-passo-a-passo/
  titulo: Curso de Gemini completo passo a passo
- href: ../comandos-secretos-claude-barra-completo/
  titulo: Comandos secretos do Claude com barra /
- href: ../comandos-gpt-chatgpt-codex-completo/
  titulo: Comandos do GPT e do Codex completo
---
<p><b>Resposta direta e honesta:</b> os comandos com barra <b>/</b> do Gemini moram no <b>Gemini CLI</b>, a versão para programar e trabalhar em projetos no terminal do computador. No Gemini comum do celular, o controle é por Gems, ferramentas e botões — isso está no <a href="../curso-gemini-completo-passo-a-passo/">curso de Gemini completo</a>. Aqui você aprende a barra de verdade, mais o <b>@</b> de arquivo e o <b>!</b> de comando do sistema.</p>
<figure style="margin:1.2em 0"><img src="{{ site.baseurl }}/assets/visuais/comandos-gemini-barra-completo-v5.svg" alt="Arte Comandos Gemini Completo: /help, /compress, /memory, /model e @arquivo explicados." width="1088" height="1920" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:16px"><figcaption style="text-align:center;color:#9fb3bd;font-size:.9em;margin-top:.4em">Resumo visual — a lista completa está no texto.</figcaption></figure>

<h2>Antes de tudo: os três símbolos</h2>
<ul>
<li><b>/</b> — comando de controle da sessão: modelo, memória, ferramentas.</li>
<li><b>@arquivo</b> — injeta um arquivo ou pasta do projeto na conversa, para o Gemini ler aquilo.</li>
<li><b>!comando</b> — roda um comando do sistema sem sair da conversa. Use só comando que você entende.</li>
<li>Digite só <b>/</b> para ver a lista real da sua versão. Nome e disponibilidade mudam com o tempo e com o plano; se um comando daqui não aparecer para você, não é erro seu.</li>
</ul>

<h2>Grupo 1 — Começar e se localizar</h2>
<ul>
<li><b>/help</b> (ou <b>/?</b>) — mostra a ajuda e a lista de comandos. O primeiro para decorar.</li>
<li><b>/about</b> — versão e informações da instalação.</li>
<li><b>/auth</b> — troca a forma de entrar na conta. Login é só na tela oficial, nunca senha em conversa.</li>
<li><b>/init</b> — cria o arquivo inicial de contexto do projeto (GEMINI.md), para o Gemini entender aquele trabalho.</li>
<li><b>/docs</b> — abre a documentação.</li>
<li><b>/bug</b> — relata problema. Confira o que será enviado antes de confirmar.</li>
<li><b>/quit</b> (ou <b>/exit</b>) — sai da sessão.</li>
</ul>

<h2>Grupo 2 — Controlar a conversa</h2>
<ul>
<li><b>/clear</b> — limpa a conversa e começa do zero. Use ao trocar de tarefa.</li>
<li><b>/compress</b> — resume a conversa longa e libera espaço de contexto para continuar.</li>
<li><b>/chat save nome</b> — salva a conversa com um nome; <b>/chat resume nome</b> volta nela; <b>/chat list</b> mostra as salvas.</li>
<li><b>/resume</b> — retoma sessão anterior, quando aparece.</li>
<li><b>/copy</b> — copia a última resposta.</li>
<li><b>/stats</b> — mostra uso da sessão: modelo, ferramentas e consumo.</li>
</ul>

<h2>Grupo 3 — Modelo, memória e ferramentas</h2>
<ul>
<li><b>/model</b> — vê e troca o modelo em uso. Forte para tarefa difícil, rápido para tarefa simples.</li>
<li><b>/memory show</b> — mostra o contexto guardado dos arquivos GEMINI.md.</li>
<li><b>/memory add texto</b> — guarda uma instrução ou fato do projeto na memória.</li>
<li><b>/memory refresh</b> — recarrega a memória depois de você editar o arquivo na mão.</li>
<li><b>/tools</b> — lista as ferramentas disponíveis; <b>/tools desc</b> mostra a descrição de cada uma.</li>
<li><b>/mcp</b> — lista servidores e ferramentas externas conectadas.</li>
<li><b>/extensions</b> — gerencia extensões instaladas.</li>
<li><b>/restore</b> — volta arquivos ao estado anterior a uma ação, usando os pontos de restauração.</li>
<li><b>/plan</b> — modo plano, quando aparece: pensa e mostra o passo a passo antes de executar.</li>
</ul>

<h2>Comandos seus: crie o seu próprio /atalho</h2>
<ol>
<li>Comando personalizado é um pedido repetido salvo em arquivo de texto simples (formato .toml) na pasta de comandos do Gemini, sua ou do projeto.</li>
<li>Você escreve as instruções uma vez e depois chama com <b>/nome-do-comando</b>, podendo passar texto depois.</li>
<li>Comece com 3 atalhos: resumir, revisar texto e montar plano da semana.</li>
</ol>

<h2>Passo a passo para dominar a barra em 7 dias</h2>
<ol>
<li><b>Dia 1:</b> digite <b>/</b>, leia a lista e use <b>/help</b> e <b>/about</b>.</li>
<li><b>Dia 2:</b> <b>/init</b> num projeto seu e confira o GEMINI.md criado.</li>
<li><b>Dia 3:</b> converse longo e use <b>/compress</b>; compare antes e depois.</li>
<li><b>Dia 4:</b> <b>/memory show</b>, <b>/memory add</b> uma regra sua e <b>/memory refresh</b>.</li>
<li><b>Dia 5:</b> troque com <b>/model</b> e sinta velocidade e qualidade.</li>
<li><b>Dia 6:</b> salve com <b>/chat save</b> e volte com <b>/chat resume</b>.</li>
<li><b>Dia 7:</b> crie seu primeiro comando personalizado e compare com os <a href="../comandos-secretos-claude-barra-completo/">comandos do Claude</a> e os <a href="../comandos-gpt-chatgpt-codex-completo/">comandos do GPT e do Codex</a>.</li>
</ol>

<h2>Cuidados que valem ouro</h2>
<ul>
<li>Comando com barra não é senha nem truque proibido: é recurso oficial documentado pelo Google. Desconfie de quem vende “comando secreto”.</li>
<li>Nunca cole senha, código de verificação, CPF, cartão ou chave Pix em conversa nenhuma.</li>
<li>Antes de aprovar ação ou rodar <b>!comando</b>, leia o que vai acontecer. Aprovação automática total é prejuízo esperando acontecer.</li>
<li>Confira resultado importante com fonte oficial. IA acelera, quem decide é você.</li>
</ul>
<p>Salve esta página, teste um comando por dia e volte aqui quando esquecer. Se travar em algum passo, chama no direct que a gente destrava junto — o passo a passo completo já está aqui, o direct é só ajuda extra.</p>
