// O sorteio do alvo da noite: como o oráculo dos planetas da Caravana, cada leitura é uma combinação.
// O altar mostra os reinos (sem nomes). O sorteio para num reino e dentro dele tira um alvo,
// um caminho de chegada, um detalhe para os sentidos, duas tarefas lúcidas e uma pergunta para o diário.
// Os alvos do livro Arhat estão entre eles (Everest, Egito antigo, Lua, Sadhus, Sirius, fundo do mar, cura).
window.REINOS = [
  { id: "antigos", ilus: "estrela-sol", nome: "Os mundos antigos", alvos: [
    ["O Egito antigo", "Pirâmides de cobre ao pôr do sol, areia morna sob os pés e cheiro de incenso e de rio."],
    ["O Serapeum de Saqqara", "Corredores de pedra sob a terra, iluminados por tochas, e grandes câmaras de granito em silêncio."],
    ["Puma Punku", "Blocos de pedra cortados com perfeição no alto dos Andes, sob um céu muito azul e frio."],
    ["A Biblioteca de Alexandria", "Rolos de papiro até o teto, sábios conversando baixo e a luz do mar entrando pelas janelas."],
    ["Machu Picchu ao amanhecer", "Terraços verdes na neblina, lhamas no silêncio e o sol nascendo entre as montanhas."],
    ["Um templo de Delfos", "Colunas brancas na encosta, o som de uma fonte e uma sacerdotisa que espera a sua pergunta."],
    ["A Índia dos rishis", "Uma floresta antiga à beira do Ganges, fogueiras de oferenda e cantos em sânscrito."],
    ["Viver no tempo dos faraós", "Tebas em festa, barcas no Nilo levando estátuas dos deuses e o templo de Karnak pintado de cores vivas."],
    ["Göbekli Tepe", "Pilares de pedra em círculo, gravados com raposas, javalis e aves, erguidos há mais de 11 mil anos."],
    ["Stonehenge no solstício", "O círculo de pedras na planície e o sol nascendo exatamente no eixo que os antigos marcaram."],
    ["Rapa Nui", "Os moais de pedra de costas para o mar, olhando a ilha, e o vento do Pacífico em toda parte."],
    ["Uma vida passada", "Uma porta antiga que se abre para outra época, e do outro lado você é outra pessoa."]
  ] },
  { id: "montanhas", ilus: "montanha-fita", nome: "As montanhas", alvos: [
    ["O alto do Everest", "Ar fino e gelado, um mar de nuvens abaixo e bandeiras de oração cantando no vento."],
    ["Uma caverna nos Himalaias", "Uma fogueira pequena, um sadhu meditando imóvel e o frio da pedra nas costas."],
    ["O Monte Kailash", "Uma montanha sagrada coberta de neve, perfeita, refletida num lago azul."],
    ["A Chapada dos Veadeiros", "Cristais no chão de pedra, cachoeiras ao longe e um céu de estrelas que parece perto."],
    ["Um mosteiro no alto do Tibete", "Paredes vermelhas, tambores graves, monges cantando e o vento das alturas."],
    ["O topo de um vulcão adormecido", "Pedra escura e morna, vapor saindo da terra e o horizonte inteiro à sua volta."],
    ["A sua caverna", "Uma caverna na montanha que é só sua, com uma luz acesa lá dentro esperando por você."]
  ] },
  { id: "ceu", ilus: "lua", nome: "O céu e as estrelas", alvos: [
    ["A Lua", "Passos leves sobre a poeira cinza e a Terra azul flutuando inteira no céu negro."],
    ["Sirius", "Uma estrela azulada que cresce até ocupar tudo, e você entra na luz dela."],
    ["As Plêiades", "Sete irmãs de luz próximas umas das outras, como uma família no céu."],
    ["O cinturão de Órion", "Três estrelas em linha, a alma de Osíris no céu, e um caminho de luz entre elas."],
    ["O corpo de Nut", "O céu estrelado curvado sobre a Terra como uma deusa, e você caminha pela pele dela."],
    ["Saturno e seus anéis", "Faixas de gelo e poeira brilhando à sua volta, e um silêncio enorme."],
    ["A Via Láctea vista de fora", "Um redemoinho de bilhões de estrelas, e você flutua acima dele."],
    ["O Rio dos Espíritos", "A faixa branca da Via Láctea corre como um rio de luz, e você mergulha nela e deixa a correnteza te levar."],
    ["Me lançar espaço afora", "A Terra fica pequena atrás de você, depois some, e só resta o escuro cheio de estrelas."],
    ["Sair da galáxia", "Você atravessa a borda da Via Láctea e, lá fora, vê outras galáxias flutuando no vazio."],
    ["A Nebulosa de Órion", "Nuvens de gás coloridas onde estrelas novas estão nascendo, logo abaixo do cinturão."],
    ["O nascimento do universo", "O instante em que tudo começou, há cerca de 13,8 bilhões de anos: luz, calor e espaço se abrindo."],
    ["A aurora boreal", "Cortinas de luz verde e lilás dançando no céu do Ártico, em silêncio, sobre a neve."]
  ] },
  { id: "aguas", ilus: "ondas", nome: "As águas", alvos: [
    ["O fundo do mar", "Você respira debaixo d'água, a luz vai ficando azul e uma baleia canta ao seu lado."],
    ["O Rio Ganges ao amanhecer", "Lamparinas boiando, sinos dos templos e a água morna subindo pelas pernas."],
    ["Uma cachoeira na mata", "O barulho da queda, o vapor fresco no rosto e pedras cobertas de musgo."],
    ["Um lago de cristal", "Água tão clara que você vê o fundo, e o céu inteiro refletido nela."],
    ["O encontro das águas na Amazônia", "Um rio escuro e um rio barrento correndo lado a lado sem se misturar."],
    ["Uma lagoa de bioluminescência", "Cada movimento seu acende pontos de luz azul na água escura."],
    ["Navegar no meio do oceano", "Nenhuma terra à vista, o barco subindo e descendo nas ondas e o céu inteiro à sua volta."],
    ["Mergulhar fundo no mar", "A luz some aos poucos, a água fica fria e calma, e você desce sem medo até o fundo."],
    ["A Fossa das Marianas", "O lugar mais fundo do oceano, a quase 11 quilômetros, onde vivem seres que fazem a própria luz."]
  ] },
  { id: "cura", ilus: "maos-chama", nome: "Os templos de cura", alvos: [
    ["O templo de Asclépio em Epidauro", "Uma sala de pedra branca à noite, tochas, o som de água e uma presença que vem curar."],
    ["Um templo de cristal", "Paredes que brilham em cores e uma luz que atravessa você e limpa tudo."],
    ["Uma oca de cura na floresta", "Fumaça de ervas, um canto antigo e mãos que tocam onde dói."],
    ["Um jardim de plantas medicinais", "Folhas grandes, cheiros fortes e uma guardiã que indica a planta certa para você."],
    ["As fontes termais da montanha", "Água quente saindo da pedra, vapor no frio e o corpo inteiro relaxando."],
    ["A sala do seu próprio coração", "Um quarto quente e iluminado dentro do peito, onde você pode cuidar do que precisa."]
  ] },
  { id: "mestres", ilus: "meditacao-figura", nome: "Os mestres", alvos: [
    ["Os sadhus do Himalaia", "Homens de cabelos longos e cinzas no corpo, meditando em silêncio na montanha."],
    ["Uma xamã da floresta", "Uma mulher pintada de urucum que canta ao lado do fogo e sabe o caminho dos sonhos."],
    ["Um sábio tibetano da yoga dos sonhos", "Um lama sorridente que ensina a reconhecer o sonho dentro do sonho."],
    ["Uma sacerdotisa de Ísis", "Vestes brancas, um templo à beira do Nilo e um segredo guardado para você."],
    ["O seu eu do futuro", "Você mesmo, anos à frente, sereno, com algo importante para dizer."],
    ["Um velho contador de histórias", "Ao redor da fogueira, ele conta a história que você precisava ouvir."]
  ] },
  { id: "reencontros", ilus: "morro-figuras", nome: "Os reencontros", alvos: [
    ["Quem partiu", "A porta de uma casa conhecida, um cheiro que você reconhece e alguém querido sorrindo ao te ver."],
    ["Os seus avós", "Uma cozinha antiga, café no fogo e mãos que você conhece há muito tempo."],
    ["A criança que você foi", "O lugar onde você brincava, e você mesmo pequeno esperando por você."],
    ["Um animal amado", "Ele corre ao seu encontro, inteiro e feliz, num campo aberto."],
    ["Os seus ancestrais", "Uma roda de pessoas antigas que te reconhecem como parte delas."],
    ["Uma amizade perdida", "Um encontro sem mágoa, só com o que vale a pena dizer."]
  ] },
  { id: "guias", ilus: "estrela-dourada", nome: "Os guias", alvos: [
    ["Os seus guias", "Uma clareira à noite e uma luz que se aproxima entre as árvores e ganha forma."],
    ["Um animal de poder", "Uma onça, um gavião ou uma serpente que aparece e quer te mostrar um caminho."],
    ["A guardiã do portal", "Uma figura de pé diante de um portal de luz, que pergunta o que você busca."],
    ["Os seres das estrelas", "Presenças de luz que falam sem palavras e te mostram de onde viemos."],
    ["Um anjo da guarda", "Asas enormes, um calor no peito e a sensação de estar protegido."],
    ["O conselho dos sábios", "Uma sala redonda com pessoas sentadas em roda esperando a sua pergunta."],
    ["Os seus conselheiros de jornada", "Uma mesa de pedra sob as estrelas, e os seres que acompanham a sua travessia sentados à sua espera."]
  ] },
  { id: "voo", ilus: "voo-figura", nome: "O voo e o corpo", alvos: [
    ["Voar sobre a sua cidade", "As ruas de cima, as luzes da noite e o vento passando pelo corpo."],
    ["Voar com os pássaros", "Um bando que te aceita entre eles, subindo nas correntes de ar quente."],
    ["Atravessar paredes", "A parede fica macia como água e você passa para o outro lado."],
    ["Ver o próprio corpo dormindo", "Você flutua perto do teto e olha para o seu corpo, tranquilo na cama."],
    ["Mudar de forma", "Você vira um pássaro, um peixe ou um feixe de luz, só com a intenção."],
    ["Dançar no ar", "Você gira, sobe e desce sem peso, com a música que o sonho tocar."]
  ] }
];
// Os reinos que vieram depois dos nove primeiros: entram no altar e no sorteio, mas guardam índices próprios (11 em diante)
// para não misturar com a Lua Cheia (9) e os lugares pessoais (10) já guardados no álbum de quem usa o app.
window.REINOS_NOVOS = [
  { id: "elementais", ilus: "estrela-verde", nome: "Os elementais", alvos: [
    ["Os devas da natureza", "Luzes que cuidam de uma floresta inteira, e uma delas se aproxima para conversar com você."],
    ["Os elementais da terra", "Dentro de uma montanha, seres pequenos e antigos guardam cristais e veios de ouro."],
    ["Os elementais da água", "Na correnteza de um rio claro, seres de água riem entre as pedras e te chamam para entrar."],
    ["Os elementais do fogo", "Uma fogueira alta onde seres de luz dançam e mostram o calor que transforma."],
    ["Os elementais do ar e do vento", "No alto de um penhasco, seres leves como pensamento passam com o vento e te levantam."],
    ["Os seres das águas profundas", "No escuro do oceano, luzes vivas e presenças muito antigas que guardam o fundo do mar."],
    ["O reino das plantas", "Você fica do tamanho de uma semente e vê a seiva subindo, as raízes conversando e as folhas bebendo a luz."],
    ["Os guardiões da floresta", "Na mata fechada, presenças antigas que cuidam das árvores e dos bichos se mostram para você."]
  ] },
  { id: "epicos", ilus: "voo-asas", nome: "Os seres épicos", alvos: [
    ["Nadar com as baleias", "O canto grave atravessa o seu corpo enquanto você nada ao lado de uma baleia enorme."],
    ["Encontrar os dragões", "Um dragão antigo pousa na encosta, olha para você e espera a sua pergunta."],
    ["Voar com a fênix", "Asas de fogo que não queimam, subindo com você acima das nuvens."],
    ["A serpente emplumada", "Uma serpente coberta de penas verdes, que leva você entre o céu e a terra."],
    ["O cavalo alado", "Um cavalo branco com asas, à sua espera para atravessar o céu."],
    ["Airāvata, o elefante branco", "O elefante das nuvens, montaria de Indra, que leva você acima da chuva."]
  ] },
  { id: "eras", ilus: "espiral-figura", nome: "As eras", alvos: [
    ["Um portal para outro tempo", "Uma passagem de luz se abre no ar. Do outro lado, uma época que você escolhe só com a intenção."],
    ["A era dos dinossauros", "Uma floresta de samambaias gigantes, há mais de 66 milhões de anos, e o chão tremendo com os passos."],
    ["Machu Picchu antes da colonização", "A cidade inca viva: terraços plantados, gente nas praças e o sacerdote saudando o sol."],
    ["A Amazônia antes da colonização", "Aldeias grandes à beira dos rios, roças na terra preta e a floresta inteira cantando."],
    ["A Índia dos santos", "Ao pé do monte Arunachala, onde Ramana Maharshi viveu, peregrinos em silêncio e o cheiro de cânfora."],
    ["O dia em que a Terra nasceu", "Um planeta jovem e quente, mares se formando e a Lua muito perto, enorme no céu."]
  ] },
  { id: "ocultos", ilus: "estrela-terra", nome: "Os mundos ocultos", alvos: [
    ["O centro da Terra", "Você desce por dentro da rocha, cada vez mais quente, até um lugar de luz no coração do planeta."],
    ["As civilizações intraterrenas", "Muitas tradições falam de povos que vivem dentro da Terra, como Agartha. Você entra pelas cavernas e vai encontrá-los."],
    ["Atlântida", "A ilha que Platão descreveu: anéis de terra e de água, templos de metal brilhante e um mar azul em volta."],
    ["Shambhala", "O reino escondido das tradições tibetanas, cercado de montanhas nevadas, onde se guarda o ensinamento do Kalachakra."],
    ["Eldorado", "A lagoa de Guatavita, na Colômbia, onde o novo chefe muísca, coberto de pó de ouro, entrava na água ao amanhecer."],
    ["A Antártida", "Uma imensidão branca, o gelo estalando, o sol que não se põe e montanhas escondidas sob quilômetros de gelo."],
    ["As bases ocultas", "Os relatos falam de bases não humanas sob o gelo da Antártida e na face oculta da Lua. Vá ver com os seus olhos."],
    ["Uma vimana", "Nos textos antigos da Índia, a vimana é um carro voador dos deuses: no Ramayana, a vimana Pushpaka leva Rama pelos céus. Suba nela."]
  ] }
];
// Como chegar: o caminho de entrada no sonho.
window.CHEGADAS = [
  "Você atravessa o nevoeiro da sua cor e, do outro lado, o lugar já está à sua espera.",
  "Uma porta aparece na parede do quarto. Você abre e entra.",
  "Você sobe pelo teto, passa pelas nuvens e desce lá.",
  "Uma escada de pedra desce na escuridão. No último degrau, você chega.",
  "Você mergulha num lago escuro e sai do outro lado, já lá.",
  "Um fio de luz sai do seu umbigo e você segue por ele até o lugar.",
  "O chão do quarto vira areia, depois caminho, e o caminho leva até lá.",
  "Um pássaro grande pousa ao seu lado e te leva nas costas.",
  "Você caminha pelo outro cômodo da casa e a porta dos fundos dá direto lá.",
  "Você rola para fora do corpo, como ensina Monroe, e já está lá.",
  "Uma espiral de luz gira na sua frente e te puxa para dentro.",
  "Você fecha os olhos dentro do sonho e, ao abrir, está lá."
];
// Um detalhe para os sentidos, para deixar a imagem viva.
window.SENTIDOS = [
  "Sinta o cheiro do ar.", "Sinta a temperatura na pele.", "Escute o som mais distante que existir.", "Toque o chão com as mãos e sinta a textura.",
  "Olhe a cor da luz.", "Sinta o peso do seu corpo, ou a falta dele.", "Prove o gosto do ar.", "Olhe para cima e veja o que há no céu.",
  "Sinta o vento ou a água no rosto.", "Veja o que está bem perto, no detalhe pequeno."
];
// Tarefas para quando estiver lá, lúcido.
window.TAREFAS = [
  "Olhe para as suas mãos e conte os dedos.", "Pergunte: o que eu preciso saber agora?", "Peça para alguém te guiar pelo lugar.",
  "Peça um presente e tente trazê-lo de volta.", "Voe acima do lugar e veja tudo de cima.", "Se o sonho ficar instável, diga: “Clareza, agora!”",
  "Toque algo e sinta com todos os detalhes.", "Pergunte o seu nome de criador.", "Gire o corpo se a imagem começar a sumir.",
  "Sente-se e medite ali por um instante.", "Procure um espelho e olhe para o seu reflexo.", "Agradeça ao lugar antes de voltar.",
  "Peça para ver o seu nevoeiro de novo.", "Pergunte a um ser do lugar quem ele é.", "Lembre-se: o seu corpo dorme em segurança."
];
// A pergunta para o diário, na manhã seguinte.
window.PERGUNTAS = [
  "Qual foi o primeiro detalhe que você lembrou ao acordar?", "Como você chegou lá?", "Quem estava com você?", "Que cor tinha a luz?",
  "O que você sentiu no corpo?", "Você trouxe alguma palavra, imagem ou presente?", "Em que momento percebeu que era sonho?", "O que ficou para você hoje?"
];
// O reino da lua cheia: só aparece no altar nas noites perto da lua cheia.
window.REINO_LUA = { id: "luacheia", ilus: "fita-estrela-lilas", nome: "A Lua Cheia", especial: true, alvos: [
  ["O templo da Lua Cheia", "Um templo branco aberto para o céu, iluminado só pela lua, e uma água parada refletindo tudo."],
  ["Dançar sob a lua", "Um campo prateado, tambores ao longe e o corpo leve, girando na luz."],
  ["O lago de prata", "A lua inteira refletida num lago, e você caminha sobre o reflexo."],
  ["Subir pelo raio de lua", "Um feixe de luz prateada desce até a sua janela, e você sobe por ele."],
  ["A roda das sacerdotisas", "Mulheres de branco em roda, cantando para a lua, abrem um lugar para você."]
] };

// As explorações de uma semana: sete noites seguidas com o mesmo alvo, um passo por noite.
// Voltar ao mesmo lugar toda noite grava o caminho na mente; cada volta fica mais fácil e vai mais fundo.
// r = o reino (índice em REINOS), alvo = o nome do lugar nesse reino.
window.EXPLORACOES = [
  { id: "caverna", r: 1, alvo: "A sua caverna", nome: "A sua caverna",
    sub: "Encontrar um lugar no mundo de lá que é só seu.",
    intro: "Sete noites buscando a sua caverna: um lugar no mundo de lá que é só seu, para onde você pode voltar sempre que precisar descansar ou pensar. Repetir o mesmo alvo toda noite grava o caminho na mente, e cada volta fica mais fácil.",
    passos: [
      "Chegue à montanha. Não procure a caverna ainda: sinta o chão, o vento e de onde vem a luz.",
      "Suba a trilha e guarde o que encontrar pelo caminho: pedras, plantas, animais. São as marcas para voltar.",
      "Encontre a entrada. Ela pode ser pequena ou escondida. Pare diante dela e peça para entrar.",
      "Entre. Veja as paredes, o chão e o que ilumina o lugar. Toque em alguma coisa com as mãos.",
      "Arrume a caverna com o que te faz bem: uma manta, um fogo, um objeto seu.",
      "Fique em silêncio lá dentro e escute. Pode chegar alguém, um animal ou um som.",
      "Dê um nome à caverna. Com nome, ela fica sua, e você volta quando quiser."
    ] },
  { id: "vida", r: 0, alvo: "Uma vida passada", nome: "Uma vida passada",
    sub: "Visitar uma vida que você já viveu.",
    intro: "Sete noites para visitar uma vida que você já viveu. Nas primeiras noites podem vir só imagens soltas; com a repetição, elas se juntam numa época, num lugar e numa pessoa.",
    passos: [
      "Olhe para os seus pés. Que chão é esse, e o que você está calçando?",
      "Olhe para as suas mãos e para as suas roupas. São de que época?",
      "Encontre a casa onde você mora nessa vida. Entre e veja quem está lá.",
      "Descubra o seu nome: pergunte a alguém ou procure escrito em algum lugar.",
      "Vá ao trabalho da pessoa que você foi. O que as suas mãos sabem fazer?",
      "Procure um momento importante dessa vida: uma festa, uma despedida, uma escolha.",
      "Pergunte o que dessa vida continua com você hoje. De manhã, anote, mesmo que pareça pouco."
    ] },
  { id: "templo", r: 4, alvo: "O templo de Asclépio em Epidauro", nome: "O templo de cura",
    sub: "Dormir no templo de Asclépio e pedir uma cura.",
    intro: "Sete noites dormindo no templo de Asclépio, o deus grego da cura. Em Epidauro, as pessoas dormiam no templo para receber a cura em sonho. Leve sempre o mesmo pedido: repetir a intenção é o que abre a porta do templo.",
    passos: [
      "Chegue ao templo à noite. Lave as mãos e o rosto na fonte da entrada.",
      "Deite-se na sala de pedra, no lugar que for seu, e diga em voz baixa o que você veio curar.",
      "Escute a água e as tochas. Espere: alguém vem até você.",
      "Quando a presença chegar, mostre onde dói, no corpo ou na vida.",
      "Receba o que ela der: um toque, uma palavra, um objeto, uma imagem.",
      "Pergunte o que você pode fazer acordado para ajudar a cura.",
      "Agradeça e saia devagar. De manhã, anote tudo, mesmo o que parecer sem sentido."
    ] }
];
