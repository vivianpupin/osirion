## Publicação (Netlify) — regra fixa
- Cada publicação gasta créditos do plano da Netlify.
- NUNCA colocar `[publicar]` numa mensagem de commit sem a Vivian dizer "publica" naquele momento.
- Fluxo: fazer os ajustes, commitar e dar push SEM `[publicar]`, mostrar as mudanças por imagem/vídeo e, quando ela pedir, publicar tudo de uma vez num único commit com `[publicar]`.

## O app (Osirion · Sonho lúcido e viagem astral)
- O que é: um caminho de autoaprimoramento das faculdades do sonhar (lembrar, perceber, despertar, viajar). Tudo no app serve a isso.
- Técnicas antes de dormir (`NOITE` em `app/conteudo.js`): uma por semana (o ideal para ter resultado), em ordem das mais simples às mais avançadas. A pessoa escolhe com qual começar e pode trocar; depois de 7 dias o app sugere a próxima.
- Método: Arhat, do livro da Vivian. Duat = céu das noites.
- Nomes na tela: o mínimo de nomes próprios. Não usar "Abaton" (é "a prática da noite"). "Arhat" só aparece como o objetivo (tornar-se um Arhat), sempre com a explicação; no resto, o método é "o Osirion".
- Os estágios (`app/programa.js`): seis, um por ato. Cada um tem ensinamentos (cápsulas em sequência), a meditação do dia (prática do ato, com "feito"), a técnica da noite (a pessoa escolhe; uma por semana; cada técnica traz as suas afirmações, campo `afirm` em `NOITE`) e um marco. O estágio avança pela prática (ler, meditar 5 dias, 7 noites); os marcos (nevoeiro, lucidez, sonho lúcido, alvo, vibrações, viagem astral) são conquistas que não travam nada. A aba "Agora" mostra o estágio e o rito do dia; a aba "Caminho", a trilha dos estágios.
- `app/index.html`: telas e lógica (Agora, Diário, a lua "Dormir" no meio da barra, Caminho, Jornada; o Duat, céu das noites, abre pelo botão "Céu" no Diário). Jornada = nível, chama, missões, mapa, selos, álbum dos alvos e os atos. Modo noite (tela vermelha, sons, despertar) abre por "Vou dormir".
- Imagens: toda imagem nova em `app/img/` entra na lista de `app/imagens.js` (o app pré-carrega todas na abertura e o `app/sw.js` guarda no celular). Ao trocar uma imagem mantendo o mesmo nome, subir a versão do cache em `app/sw.js` (osirion-vN).
- `app/alvos.js`: o oráculo dos alvos (sorteio = sincronicidade, a pessoa não escolhe). Os lugares pessoais ficam fora do sorteio.
- `app/conteudo.js`: as práticas dos cinco atos, com o texto do livro Arhat.
- `app/capsulas.js`: as cápsulas diárias (livro, ciência do sono, tradições). Sem interpretação de sonhos.
- Os textos de ciência e tradições foram escritos para o app e não estão no livro impresso: a Vivian revisa antes de publicar.

## Microfone do diário — não mexer
- O "Toque e conte" (gravarVoz / gravarAparelho em `app/index.html`) está aprovado pela Vivian (versão publicada em feea05d): reconhecimento do próprio celular, contínuo, toques repetidos ignorados, e microfone do teclado quando o do app falha (como o tradutor da Caravana). Sem OpenAI.
- NÃO alterar esse código sem a Vivian pedir explicitamente.

## Filmes (Canva) — gastar pouco
- Cada filme gasta a cota de IA do Canva da Vivian (paga). Dois filmes de 30 s em alta qualidade esgotaram uma recarga de R$100.
- Sempre 480p e 15 s. 30 s só se a Vivian pedir para aquela técnica.
- Um filme de teste antes de qualquer lote. Antes de cada filme, dizer duração, qualidade e modelo.
- Nunca refazer um filme sem a Vivian pedir.
- Estilo: as duas referências (o Nilo do primeiro pássaro e a barca d'A travessia): pintura, contornos finos, silhuetas, luz dourada suave, silêncio. A cor muda conforme a tradição.
- Voz: só frases da Vivian (livro, práticas do app, afirmações das técnicas) e coerentes com a ação da técnica (o pássaro voa, não flutua).

## Textos do app — regra fixa
- Todo texto diz o que tem ali e para que serve, de forma concreta. Nada de frase vaga ("o que fazer hoje") nem detalhe sem utilidade ("a tela fica vermelha").
- Tom da Vivian (livro Travessia): claro, quente, explica o porquê. Sem cara de IA.
- Antes de mostrar qualquer tela para a Vivian, conferir formatos e textos por imagem. Ela não quer ficar corrigindo coisa pequena.
- Frases proibidas (cara de IA): "Vale entender por quê", "Repare", "Perceba que", "A noite seguinte também conta", "faz parte do caminho" e parecidas. Ir direto ao conteúdo, explicando o porquê de forma concreta.
- Palavras de tradição (guerreiro, espreita, turīya, siddhis...) sempre explicadas na primeira vez que aparecem.

## Exclusividade — regra fixa
- O Osirion e tudo o que a Vivian fala aqui (jeitos, técnicas, modos, textos, método) é autoral, exclusivo e só dela.
- Nunca levar nada disso para fora: nenhum texto, técnica ou trecho em pedidos a serviços externos, buscas, páginas públicas ou outros projetos, e nada compartilhado com outras pessoas.
- Artefatos de revisão ficam privados (só ela vê). Nunca mudar isso.
