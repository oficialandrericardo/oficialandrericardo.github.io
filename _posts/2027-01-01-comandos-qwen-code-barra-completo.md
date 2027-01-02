---
layout: post
title: 'Comandos do Qwen Code com barra /: lista completa passo a passo'
description: 'Todos os comandos com barra / do Qwen Code explicados em linguagem simples: /help, /clear, /compress, /model, /plan, /context, /resume, /rewind, /agents, /mcp e os atalhos @arquivo e !comando.'
date: 2027-01-01
permalink: /comandos-qwen-code-barra-completo/
canonical_url: https://oficialandrericardo.github.io/comandos-qwen-code-barra-completo/
categoria: Inteligência artificial
badge: GUIA COMPLETO
minutos: 12
pergunta: 'Qual comando com barra você vai testar primeiro? Conta aí 👇'
image: /assets/og/comandos-qwen-code-barra-completo-v6-stories.jpg
relacionados:
- href: ../curso-qwen-completo-passo-a-passo/
  titulo: Curso de Qwen completo passo a passo
- href: ../comandos-muse-meta-ai-barra-completo/
  titulo: Comandos do Muse (Meta AI) com barra /
- href: ../comandos-secretos-claude-barra-completo/
  titulo: Comandos secretos do Claude com barra /
---
<p><b>Resposta direta:</b> os comandos com barra <b>/</b> são os atalhos do <b>Qwen Code</b>, a versão do Qwen para programar no computador, feita pela equipe Qwen da Alibaba. Você digita <b>/</b> no começo da mensagem e controla sessão, modelo, contexto e ferramentas sem sair da conversa. Além da barra, existem dois atalhos irmãos: <b>@arquivo</b> para trazer um arquivo para a conversa e <b>!comando</b> para rodar comando do sistema. Aqui está a lista real, explicada em linguagem simples.</p>
<figure style="margin:1.2em 0"><img src="{{ site.baseurl }}/assets/visuais/comandos-qwen-code-barra-completo-v6.svg" alt="Arte Comandos Secretos do Qwen: /help, /clear, /compress, /model, /plan, /context, /resume, /rewind, /agents e /mcp explicados." width="1088" height="1920" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:16px"><figcaption style="text-align:center;color:#9fb3bd;font-size:.9em;margin-top:.4em">Resumo visual — a lista completa está no texto.</figcaption></figure>

<h2>Antes de tudo: onde a barra funciona</h2>
<ol>
<li><b>Qwen Code</b> (terminal do computador): é aqui que os comandos com barra moram.</li>
<li><b>Qwen no navegador e no celular</b> (chat.qwen.ai): conversa por texto e botões. Se você está começando, faça primeiro o <a href="../curso-qwen-completo-passo-a-passo/">curso de Qwen completo passo a passo</a>.</li>
<li>Para ver o que existe na sua instalação, digite <b>/help</b>. A lista real da sua sessão manda.</li>
<li>Alguns comandos só aparecem quando o recurso está ligado na configuração. Se não aparecer, não é erro seu.</li>
</ol>

<h2>Grupo 1 — Sessão e projeto</h2>
<ul>
<li><b>/help</b> — ajuda e lista de comandos. Decore este primeiro.</li>
<li><b>/init</b> — analisa a pasta do projeto e cria o arquivo inicial de contexto.</li>
<li><b>/clear</b> (também /reset e /new) — limpa a conversa e libera contexto. Use ao trocar de tarefa.</li>
<li><b>/compress</b> (também /summarize) — troca o histórico longo por um resumo e economiza espaço.</li>
<li><b>/summary</b> — gera resumo do projeto a partir da conversa, sem apagar o histórico.</li>
<li><b>/resume</b> (também /continue) — retoma uma sessão anterior.</li>
<li><b>/rename</b> — dá nome para a sessão, para achar depois sem sofrimento.</li>
<li><b>/branch</b> — cria um ramo da conversa para tentar outro caminho.</li>
<li><b>/rewind</b> (também /rollback) — volta a conversa para um ponto anterior.</li>
<li><b>/restore</b> — volta os arquivos do projeto ao estado anterior a uma ação.</li>
<li><b>/export</b> — salva o histórico da sessão em arquivo.</li>
<li><b>/delete</b> — apaga uma sessão anterior.</li>
<li><b>/recap</b> — resumo de uma linha do que aconteceu na sessão.</li>
<li><b>/quit</b> (também /exit) — sai do Qwen Code.</li>
</ul>

<h2>Grupo 2 — Contexto, tela e revisão</h2>
<ul>
<li><b>/context</b> — mostra o que está ocupando a memória da conversa. Cheia demais? Hora de /compress ou /clear.</li>
<li><b>/diff</b> — mostra o que mudou nos arquivos antes de você aceitar. Confira sempre.</li>
<li><b>/theme</b> — troca o tema visual.</li>
<li><b>/language</b> — idioma da interface e das respostas. Tem português do Brasil: <i>/language ui pt-BR</i>.</li>
<li><b>/editor</b> — escolhe o editor de texto ligado à sessão.</li>
<li><b>/directory</b> e <b>/cd</b> — gerenciam as pastas de trabalho da sessão.</li>
<li><b>/copy</b> — copia a resposta para você colar onde quiser.</li>
<li><b>/voice</b> — liga e desliga a entrada por voz, onde disponível.</li>
<li><b>/docs</b> — abre a documentação completa no navegador.</li>
<li><b>/doctor</b> — diagnóstico da instalação quando algo quebra.</li>
</ul>

<h2>Grupo 3 — Modelo, esforço e plano</h2>
<ul>
<li><b>/model</b> — troca o modelo da sessão: rápido para tarefa simples, capaz para tarefa difícil.</li>
<li><b>/effort</b> — ajusta quanto ele pensa antes de responder.</li>
<li><b>/plan</b> — modo planejamento: ele analisa e planeja antes de executar. Use antes de mudança grande.</li>
<li><b>/goal</b> — define a meta e ele continua trabalhando até atingir. <i>/goal pause</i> pausa, <i>/goal clear</i> apaga.</li>
<li><b>/loop</b> — repete uma tarefa em intervalo definido, como <i>/loop 5m</i>. Use com limite claro.</li>
<li><b>/approval-mode</b> — controla o que ele pode fazer sem pedir aprovação. Aqui mora a segurança: nunca libere tudo no automático sem entender.</li>
<li><b>/permissions</b> — regras de permissão das ferramentas.</li>
<li><b>/auth</b> — conecta e troca o provedor/modelo da conta. Login é só na tela oficial.</li>
<li><b>/stats</b> — estatísticas de uso da sessão.</li>
</ul>

<h2>Grupo 4 — Agentes, ferramentas e extensões</h2>
<ul>
<li><b>/agents</b> — gerencia agentes ajudantes para tarefas específicas.</li>
<li><b>/tasks</b> — lista tarefas rodando em segundo plano.</li>
<li><b>/tools</b> — lista as ferramentas disponíveis na sessão.</li>
<li><b>/skills</b> — habilidades disponíveis; habilidade instalada também vira comando com barra.</li>
<li><b>/mcp</b> — conexões com ferramentas externas pelo protocolo MCP. Conecte só serviço que você conhece e confia.</li>
<li><b>/extensions</b> — gerencia extensões. Só instale de fonte confiável: extensão roda com as mesmas permissões do Qwen Code.</li>
<li><b>/hooks</b> — ações automáticas em momentos do trabalho. Só ligue o que você entende.</li>
<li><b>/memory</b> e <b>/remember</b> — memória do projeto: o que ele deve lembrar do seu jeito de trabalhar.</li>
<li><b>/review</b> — revisão do código procurando erro e melhoria.</li>
<li><b>/simplify</b> — pede versão mais simples do que foi feito.</li>
<li><b>/commit</b> — cria o registro das mudanças no Git com mensagem rascunhada. Confira antes de confirmar.</li>
<li><b>/btw</b> — pergunta lateral rápida, sem interromper a conversa principal.</li>
</ul>
<p>Compare com as outras barras: <a href="../comandos-muse-meta-ai-barra-completo/">comandos do Muse</a> e <a href="../comandos-secretos-claude-barra-completo/">comandos secretos do Claude</a>.</p>

<h2>Os atalhos irmãos: @ e !</h2>
<ul>
<li><b>@arquivo</b> — traz o conteúdo de um arquivo ou pasta para dentro da conversa. Exemplo: <i>@relatorio.txt resuma os pontos principais</i>.</li>
<li><b>!comando</b> — roda comando do sistema direto da conversa, como <i>!git status</i>. Confira o comando antes de rodar: quem assina é você.</li>
</ul>

<h2>Passo a passo para dominar a barra em 7 dias</h2>
<ol>
<li><b>Dia 1:</b> digite <b>/help</b> e leia a lista da sua sessão.</li>
<li><b>Dia 2:</b> trabalhe e feche com <b>/context</b>.</li>
<li><b>Dia 3:</b> use <b>/compress</b> numa conversa longa.</li>
<li><b>Dia 4:</b> planeje com <b>/plan</b> antes de executar.</li>
<li><b>Dia 5:</b> troque com <b>/model</b> e <b>/effort</b> e sinta a diferença.</li>
<li><b>Dia 6:</b> nomeie com <b>/rename</b> e volte com <b>/resume</b>.</li>
<li><b>Dia 7:</b> revise <b>/permissions</b> e <b>/approval-mode</b> com calma.</li>
</ol>

<h2>Cuidados que valem ouro</h2>
<ul>
<li>Comando com barra é recurso oficial documentado, não truque proibido. Desconfie de quem vende “comando desbloqueado”.</li>
<li>Nunca cole senha, código de verificação, CPF, cartão ou chave Pix em conversa nenhuma.</li>
<li>Modo que aprova tudo sozinho só em ambiente de teste. No trabalho real, aprovação é sua.</li>
<li>Extensão e MCP só de fonte confiável: eles acessam seus arquivos e sua conta.</li>
<li>Se um comando não existir na sua instalação, use o <b>/help</b> da sua sessão, não lista de vídeo de terceiro.</li>
</ul>
<p>Salve esta página, teste um comando por dia e volte aqui quando esquecer. Se travar em algum passo, chama no direct que a gente destrava junto — a lista completa já está aqui, o direct é só ajuda extra.</p>
