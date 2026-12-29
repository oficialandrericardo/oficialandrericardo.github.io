---
layout: default
title: Ferramentas úteis grátis
description: Checklist salvável, teste de força de senha no seu aparelho e datas para não esquecer. Sem cadastro.
permalink: /ferramentas/
---
# Ferramentas úteis grátis 🧰

Sem cadastro e sem pagar. O que você marca ou digita aqui fica só no seu aparelho.

## ✅ Checklist do celular seguro
Marque o que já fez. Fica salvo neste aparelho.

<div id="checklist">
<label style="display:block;padding:10px 0"><input type="checkbox" data-k="tela"> Trava de tela com senha forte ou biometria</label>
<label style="display:block;padding:10px 0"><input type="checkbox" data-k="whats"> Confirmação em duas etapas no WhatsApp</label>
<label style="display:block;padding:10px 0"><input type="checkbox" data-k="pix"> Limite do Pix e limite noturno conferidos</label>
<label style="display:block;padding:10px 0"><input type="checkbox" data-k="cpf"> CPF protegido no Banco Central</label>
<label style="display:block;padding:10px 0"><input type="checkbox" data-k="backup"> Backup das fotos ligado e conferido</label>
<label style="display:block;padding:10px 0"><input type="checkbox" data-k="atualiza"> Atualização automática do celular ligada</label>
</div>
<p id="check-resumo"></p>

## 🔑 Teste a força da sua senha
Digite uma senha de teste. Ela **não sai do seu aparelho** e não é salva. Nunca digite senha de banco em site nenhum, nem aqui: use uma parecida só para testar o tamanho.

<p><input id="senha" type="password" placeholder="Senha de teste" autocomplete="off" style="width:100%;min-height:48px;background:#000;color:#e6e8eb;border:1px solid #333;border-radius:12px;padding:12px;font:inherit"></p>
<div style="height:12px;background:#1f1f1f;border-radius:999px;overflow:hidden;margin:12px 0"><div id="senha-barra" style="height:100%;width:0;background:#ef4444;border-radius:999px;transition:width .25s,background .25s"></div></div>
<p id="senha-resumo">Digite para ver a força.</p>
<p><button type="button" id="senha-limpar">Apagar o que digitei</button></p>

## 📅 Datas para não esquecer
- **Janeiro:** IPVA e IPTU costumam vencer. Confira só no site oficial do seu estado ou prefeitura, nunca em link que chegou por mensagem.
- **Todo mês:** confira limite do Pix, fatura e extrato no app oficial do banco.
- **A cada 3 meses:** revise quem tem acesso às suas contas e troque senha repetida.
- **Sempre que trocar de celular:** ligue backup, confirmação em duas etapas e trava de tela antes de passar foto e conversa.

<script>
(function(){var boxes=document.querySelectorAll('#checklist input'),res=document.getElementById('check-resumo');
function atualiza(){var n=0;boxes.forEach(function(b){if(b.checked)n++});res.textContent=n+' de '+boxes.length+' feitos.'+(n===boxes.length?' Celular bem cuidado 👊':' Continue um por vez.')}
boxes.forEach(function(b){b.checked=localStorage.getItem('check-'+b.dataset.k)==='1';b.addEventListener('change',function(){localStorage.setItem('check-'+b.dataset.k,b.checked?'1':'0');atualiza()})});atualiza();
var s=document.getElementById('senha'),sr=document.getElementById('senha-resumo');
s.addEventListener('input',function(){var v=s.value,p=0;if(v.length>=8)p++;if(v.length>=12)p++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))p++;if(/\d/.test(v))p++;if(/[^A-Za-z0-9]/.test(v))p++;
var barra=document.getElementById('senha-barra');barra.style.width=(!v?0:p<=2?33:p<=3?66:100)+'%';barra.style.background=p<=2?'#ef4444':p<=3?'#facc15':'#22c55e';sr.textContent=!v?'Digite para ver a força.':(p<=2?'🔴 Fraca: aumente o tamanho e misture letra, número e símbolo.':p<=3?'🟡 Média: maior fica melhor, 12 caracteres ou mais.':'🟢 Forte no formato. Não repita essa senha em outro lugar.')});
document.getElementById('senha-limpar').addEventListener('click',function(){s.value='';document.getElementById('senha-barra').style.width='0';sr.textContent='Apagado deste aparelho.';s.focus()});})();
</script>
