---
layout: default
title: "Notícias quentes e passo a passo útil no celular"
description: "Passo a passo simples de celular, IA grátis e segurança, por Andre Ricardo. Leia sem cadastro."
canonical_url: https://oficialandrericardo.github.io/
image: https://oficialandrericardo.github.io/assets/og/home-v6-stories.jpg
---
<p class="saudacao" id="saudacao"></p>
<h1>Notícias quentes e passo a passo útil</h1>
<p class="para-voce" id="para-voce" hidden></p>
<section class="mini-secao" id="continuar" hidden aria-label="Continuar lendo"></section>
<section class="mini-secao" id="salvas" hidden aria-label="Matérias salvas"></section>
<section class="mini-secao" id="mais-lidas" hidden aria-label="Suas mais lidas neste aparelho"></section>
<section class="mini-secao aviso-nova" id="aviso-nova" aria-label="Aviso de matéria nova"></section>
<section id="lista-materias" aria-label="Matérias">
{% for post in site.posts %}{% if post.minutos %}{% assign minutos = post.minutos %}{% else %}{% assign palavras = post.content | strip_html | number_of_words %}{% assign minutos = palavras | divided_by: 180.0 | ceil %}{% endif %}{% if minutos < 1 %}{% assign minutos = 1 %}{% endif %}<article class="card" data-tema="{{ post.categoria | slugify }}" data-tema-nome="{{ post.categoria }}"><p class="selo">{{ post.categoria }} · {{ post.badge }} · ⏱ {{ minutos }} min de leitura</p><h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2><p>{{ post.description }}</p><p class="meta">Andre Ricardo · {{ post.date | date: "%d/%m/%Y" }}</p><p class="card-acoes"><button class="btn-discreto" type="button" data-salvar data-url="{{ post.url | relative_url }}" data-titulo="{{ post.title | escape }}">♡ Salvar</button><a class="ler" href="{{ post.url | relative_url }}">Ler e fazer →</a></p></article>{% endfor %}
</section>
