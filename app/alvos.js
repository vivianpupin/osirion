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
    ["O Oráculo de Delfos", "Colunas brancas na encosta do monte, o som de uma fonte e uma sacerdotisa sentada sobre a fenda da terra, esperando a sua pergunta.", "Por mais de mil anos, reis e gente simples subiram até Delfos, na Grécia, para fazer uma pergunta à Pítia, a sacerdotisa de Apolo, que respondia em transe. Na entrada do templo estava escrito: conhece-te a ti mesmo. No sonho, leve a sua pergunta."],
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
    ["O Monte Meru, o eixo do mundo", "Uma montanha de ouro tão alta que atravessa o céu, com o Sol e a Lua girando em volta dela e os deuses morando no topo."],
    ["A Chapada dos Veadeiros", "Cristais no chão de pedra, cachoeiras ao longe e um céu de estrelas que parece perto."],
    ["Um mosteiro no alto do Tibete", "Paredes vermelhas, tambores graves, monges cantando e o vento das alturas."],
    ["O topo de um vulcão adormecido", "Pedra escura e morna, vapor saindo da terra e o horizonte inteiro à sua volta."],
    ["A sua gruta interior", "Uma gruta na montanha que é só sua, com uma luz acesa lá dentro esperando por você."]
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
    ["A aurora boreal", "Cortinas de luz verde e lilás dançando no céu do Ártico, em silêncio, sobre a neve."],
    ["A aurora nos confins gelados da Terra", "Na noite polar, onde ninguém mora, o céu inteiro acende em cortinas verdes e roxas sobre o gelo e o mar congelado.", "Nos extremos do Ártico, como Svalbard e a tundra da Sibéria, o sol não nasce por semanas no inverno. Ali as partículas que vêm do Sol encontram o ar perto do polo magnético e o céu se acende. Os povos sámi, do norte da Escandinávia, pedem silêncio e respeito diante dessas luzes."]
  ] },
  { id: "aguas", ilus: "ondas", nome: "As águas", alvos: [
    ["O fundo do mar", "Você respira debaixo d'água, a luz vai ficando azul e uma baleia canta ao seu lado."],
    ["O Rio Ganges ao amanhecer", "Lamparinas boiando, sinos dos templos e a água morna subindo pelas pernas."],
    ["Uma cachoeira na mata", "O barulho da queda, o vapor fresco no rosto e pedras cobertas de musgo."],
    ["Um lago de cristal", "Água tão clara que você vê o fundo, e o céu inteiro refletido nela."],
    ["O encontro das águas na Amazônia", "Um rio escuro e um rio barrento correndo lado a lado sem se misturar."],
    ["Uma lagoa de bioluminescência", "Cada movimento seu acende pontos de luz azul na água escura."],
    ["O mar de plâncton que acende no escuro", "Numa praia longe de qualquer luz, cada onda que quebra brilha azul, e o seu corpo deixa um rastro de estrelas na água.", "São seres minúsculos do plâncton que fazem luz quando a água se mexe. Nos lugares mais escuros da Terra, como a ilha de Vaadhoo, nas Maldivas, e a baía de Mosquito, em Porto Rico, o mar inteiro parece um céu estrelado."],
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
    ["Os guardiões da floresta", "Na mata fechada, presenças antigas que cuidam das árvores e dos bichos se mostram para você."],
    ["Os povos do mar profundo", "Uma cidade de luz no fundo do oceano, com torres de coral e seres que nadam devagar entre elas, olhando você com calma.", "Quase todos os povos do mar contam de gente que vive debaixo d'água: os tritões e as nereidas dos gregos, os Nommo dos dogons, as cidades de Atlântida e Lemúria. No sonho, dá para respirar lá embaixo e visitar."],
    ["Os povos das águas doces", "Um reino dentro de um lago escuro e parado, com casas de pedra sob a água e luzes acesas nas janelas.", "Rios, lagos e nascentes sempre tiveram os seus povos: as ondinas da tradição europeia, as iaras e os encantados dos rios da Amazônia, os espíritos das fontes dos celtas. Dizem que guardam a memória de tudo o que a água já tocou."],
    ["Os povos do ar", "Seres leves e transparentes voando em bando no alto do céu, no meio das nuvens, brilhando quando o sol bate neles.", "Na tradição dos alquimistas, os silfos são os seres do ar, rápidos e invisíveis. Na Índia, Garuda é o rei dos pássaros que carrega o deus Vishnu, e os povos nativos da América do Norte falam do Pássaro-Trovão, que traz a chuva batendo as asas."],
    ["A cidade de Ys, engolida pelo mar", "Os sinos de uma cidade de pedra tocando debaixo das ondas, e as ruas inteiras visíveis no fundo da água clara.", "Uma lenda da Bretanha, na França, conta que Ys era a cidade mais bela do mundo, protegida do mar por uma comporta, até ser engolida pelas ondas. Os pescadores dizem que em dias calmos ainda se ouvem os seus sinos."]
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
  ,
  // As forças sagradas: cada alvo tem o nome, a cena para levar à cama e uma breve apresentação para quem não conhece.
  { id: "india", ilus: "meditacao-figura", nome: "Os deuses da Índia", forca: true, alvos: [
    ["Shiva", "No alto do Kailash, Shiva medita imóvel, com a lua no cabelo e um rio descendo da cabeça dele.", "O que transforma: desfaz o velho para o novo nascer. É o grande meditador do monte Kailash e o dançarino que move o universo."],
    ["Ganesha", "Um elefante sábio sentado num trono de flores, com um doce na mão e um ratinho aos pés.", "O deus com cabeça de elefante, que tira os obstáculos e abre os começos. Na Índia, ele é chamado antes de tudo."],
    ["Durga", "Uma mulher luminosa sobre um tigre, cada mão segurando uma arma ou uma flor.", "A mãe guerreira, de muitos braços, montada num tigre. Vence o que é ruim e dá coragem e proteção."],
    ["Hanuman", "Um macaco enorme e dourado que salta sobre o oceano, com uma montanha na mão.", "O macaco de força imensa e coração devoto, que voa e atravessa o mar de um salto. Ensina a coragem e a lealdade."],
    ["Kali", "Uma deusa de pele escura dançando, com os cabelos soltos e o céu da noite atrás dela.", "A mãe escura, a força do tempo que tudo leva. Parece assustadora, mas corta o medo e o que prende você."],
    ["Krishna", "Um jovem de pele azul tocando flauta à beira de um rio, entre vacas e flores.", "O deus de pele azul que toca flauta: o amor, a alegria e a sabedoria. Foi ele quem ensinou o guerreiro Arjuna no Bhagavad Gita, um dos livros sagrados da Índia."],
    ["Lakshmi", "Uma mulher sentada numa flor de lótus aberta, com moedas de ouro caindo das mãos.", "A deusa da prosperidade, da beleza e da boa sorte, que traz abundância para a casa e para a vida."],
    ["Saraswati", "Uma mulher vestida de branco tocando um instrumento de cordas à beira de um rio, com um cisne ao lado.", "A deusa do conhecimento, da música, das artes e das palavras. Inspira quem estuda, escreve e cria."]
  ] },
  { id: "egito", ilus: "nut-estrelas", nome: "Os deuses do Egito", forca: true, alvos: [
    ["Osíris", "Um rei de pele verde, sentado num trono, com o cajado e o mangual cruzados no peito.", "O senhor do outro lado. Morreu, foi recomposto por Ísis e voltou à vida: por isso guarda o caminho entre a morte e o renascer. Dele vem o nome do Osirion."],
    ["Ísis", "Uma mulher de asas abertas, com um trono sobre a cabeça, à beira do Nilo.", "A grande mãe e maga, que juntou os pedaços de Osíris e o trouxe de volta. As asas dela protegem e curam."],
    ["Hórus", "Um falcão dourado voando alto sobre o deserto, e o olho dele brilhando.", "O filho de Ísis e Osíris, com cabeça de falcão. O olho dele, o Olho de Hórus, vê tudo e protege."],
    ["Anúbis", "Um homem com cabeça de chacal negro esperando à porta de um túmulo, com uma tocha.", "O guia das almas, com cabeça de chacal. Conduz quem atravessa para o outro lado e conhece todos os caminhos de lá."],
    ["Thoth", "Um escriba com cabeça de íbis escrevendo num rolo de papiro, à luz da lua.", "O deus da escrita, da sabedoria e da magia, com cabeça de íbis. Inventou os hieróglifos e guarda todos os saberes."],
    ["Hathor", "Uma mulher com um disco de sol entre chifres, dançando ao som de sistros.", "A deusa da alegria, da música e do amor, com chifres de vaca e o sol entre eles."],
    ["Rá", "Uma barca de ouro navegando no céu, com um sol de fogo no meio dela.", "O sol. Atravessa o céu de dia numa barca e, à noite, navega pelo mundo de baixo até renascer de manhã."],
    ["Sekhmet", "Uma mulher com cabeça de leoa, num templo de pedra quente ao meio-dia.", "A leoa do sol, feroz e curadora ao mesmo tempo: os médicos do Egito eram os seus sacerdotes."],
    ["Maat", "Uma mulher com uma pena de avestruz no cabelo, segurando uma balança dourada.", "A verdade e o equilíbrio do mundo. Na balança do outro lado, o coração é pesado contra a pena dela."]
  ] },
  // A Umbanda: religião brasileira, do começo do século 20, que junta raízes africanas, indígenas e espíritas.
  // Os orixás são as forças da natureza; as entidades são espíritos que trabalham em grupos chamados linhas.
  { id: "umbanda", ilus: "maos-chama", nome: "As forças da Umbanda", forca: true, alvos: [
    ["Oxalá", "Um velho vestido de branco, apoiado num cajado, numa luz muito calma.", "Orixá. O pai, a paz e a criação. A sua cor é o branco."],
    ["Iemanjá", "Uma mulher de azul e prata saindo das ondas à noite, com a lua no mar.", "Orixá. A mãe das águas do mar, rainha do oceano."],
    ["Oxum", "Uma mulher de amarelo-ouro numa cachoeira, olhando-se num espelho.", "Orixá. As águas doces, as cachoeiras, o amor e o ouro."],
    ["Iansã", "Uma mulher de vermelho no meio do vento, com raios no céu.", "Orixá. Os ventos, as tempestades e os raios. A força da coragem."],
    ["Xangô", "Um rei no alto de uma pedreira, com um machado de duas lâminas, e o trovão em volta.", "Orixá. A justiça, o trovão e as pedreiras."],
    ["Ogum", "Um guerreiro com espada de ferro abrindo uma trilha no meio da mata.", "Orixá. O guerreiro do ferro, que abre os caminhos."],
    ["Oxóssi", "Um caçador com arco e flecha, em silêncio, no coração da floresta.", "Orixá. O caçador das matas, da fartura e do conhecimento."],
    ["Nanã", "Uma senhora muito velha à beira de um lago de lama, sem pressa.", "Orixá. A avó, a lama e a sabedoria mais antiga."],
    ["Obaluaê", "Uma figura coberta de palha, que cura com o toque.", "Orixá. A doença e a cura, coberto de palha da cabeça aos pés."],
    ["Os caboclos", "Um indígena forte no meio da mata, com ervas na mão e o olhar firme.", "Uma linha de entidades: espíritos de indígenas, com a força da mata. Curam com ervas e dão firmeza."],
    ["Os pretos-velhos", "Um velho sentado num banquinho, com o cachimbo aceso, que te olha com paciência.", "Uma linha de entidades: espíritos de antigos escravizados, sábios e pacientes. Aconselham e benzem."],
    ["As crianças", "Crianças rindo e brincando num quintal cheio de doces e de luz.", "Uma linha de entidades, os erês: a alegria, a pureza e a brincadeira que cura."],
    ["Os ciganos", "Uma roda de ciganos em volta de uma fogueira, com música, dança e lenços coloridos.", "Uma linha de entidades: espíritos de povos ciganos, viajantes e livres. Trazem a alegria, a dança, a leitura da sorte e a força de quem não tem medo da estrada."],
    ["Os guardiões dos caminhos", "Uma encruzilhada à noite, e alguém de pé no meio dela, guardando a passagem.", "Uma linha de entidades: os exus, que guardam as encruzilhadas, protegem quem passa e abrem as passagens."]
  ] }
  ,
  // As maravilhas do universo.
  { id: "universo", ilus: "estrela-lilas", nome: "As maravilhas do universo", alvos: [
    ["Os Pilares da Criação", "Colunas enormes de gás e poeira na Nebulosa da Águia, onde estrelas estão nascendo agora."],
    ["Um buraco negro", "O disco de luz girando em volta do escuro, o espaço se curvando. Chegue perto e veja o tempo desacelerar."],
    ["A galáxia de Andrômeda", "A nossa vizinha, uma espiral de um trilhão de estrelas, vista de perto."],
    ["Júpiter", "O gigante de tempestades: as faixas coloridas, a Grande Mancha Vermelha e as auroras nos polos."],
    ["O Olympus Mons, em Marte", "O maior vulcão do sistema solar, três vezes mais alto que o Everest, no deserto vermelho de Marte."],
    ["Europa, a lua de gelo", "Uma lua de Júpiter coberta de gelo, com um oceano escondido embaixo. Atravesse o gelo e mergulhe."],
    ["A superfície do Sol", "O mar de fogo, as labaredas que sobem em arcos e a luz que não queima você no sonho."],
    ["A cauda de um cometa", "Voar junto de um cometa, dentro da sua cauda de gelo e luz, atravessando o sistema solar."],
    ["Uma supernova", "Uma estrela explodindo e espalhando pelo espaço os elementos que um dia vão formar planetas e corpos."],
    ["A Nebulosa da Hélice", "O olho no céu: uma estrela que morreu e deixou anéis de luz azul e vermelha em volta."]
  ] }
  ,
  // Os reinos com história: cada alvo tem o nome, a cena para levar à cama e a história ou a lenda do lugar.
  { id: "forca", ilus: "montanha-fita", nome: "Os lugares de força da Terra", alvos: [
    ["O Monte Kailash", "Uma montanha de neve em forma de pirâmide no Tibete, sozinha no céu azul, com bandeiras de oração balançando no vento.", "É a montanha mais sagrada da Ásia: para os hindus, a morada de Shiva; para os budistas, o centro do universo. Ninguém nunca subiu ao topo. Os peregrinos dão a volta nela a pé, 52 quilômetros, e dizem que uma volta apaga os erros de uma vida."],
    ["Arunachala", "Uma montanha vermelha no sul da Índia, com uma chama acesa no topo e cavernas de meditação nas encostas.", "Para os hindus, é o próprio Shiva, que apareceu ali como uma coluna de fogo sem começo nem fim. O sábio Ramana Maharshi viveu mais de 50 anos nela, ensinando uma só pergunta: quem sou eu?"],
    ["Os Himalaias", "A cordilheira mais alta do mundo vista do alto, picos brancos sem fim acima das nuvens, e um mosteiro pendurado na encosta.", "Himalaia quer dizer morada da neve. Há milênios iogues, monges e sábios sobem até lá para meditar em cavernas, e as tradições da Índia e do Tibete dizem que ali vivem mestres que guardam o conhecimento mais antigo."],
    ["O Lago Manasarovar", "Um lago azul e calmo aos pés do Monte Kailash, com a montanha refletida na água.", "É sagrado para hindus, budistas e jainistas. Dizem que foi criado primeiro na mente do deus Brahma, e que os deuses descem para se banhar nele antes do amanhecer."],
    ["A árvore de Bodh Gaya", "Uma figueira enorme com fitas coloridas nos galhos, monges sentados em silêncio à sua sombra.", "Foi debaixo de uma figueira neste lugar da Índia que Sidarta se sentou, prometeu não se levantar até entender e, numa noite de lua cheia, se tornou o Buda. A árvore de hoje nasceu de uma muda da original."],
    ["O Lago Titicaca e a Ilha do Sol", "O lago mais alto do mundo, azul-escuro entre as montanhas dos Andes, e uma ilha de pedra no meio.", "Os incas contavam que o deus criador Viracocha saiu destas águas e criou o Sol, a Lua e as estrelas. Da Ilha do Sol teriam saído os primeiros incas."],
    ["A câmara do rei na Grande Pirâmide", "Uma sala de granito escuro no coração da pirâmide, um sarcófago vazio e um silêncio que vibra.", "No centro da Grande Pirâmide de Gizé há uma câmara de granito onde a voz ecoa como num instrumento. Conta-se que quem passa a noite lá dentro sai transformado, e que Napoleão saiu dela pálido, sem querer contar o que viu."],
    ["O deserto do Saara", "Dunas douradas até onde a vista alcança, uma caravana de camelos na crista e, à noite, o céu mais estrelado do mundo.", "O Saara já foi verde, com lagos, rios e girafas: as pinturas nas rochas de Tassili mostram pessoas nadando onde hoje é areia. Os tuaregues, os homens azuis do deserto, se guiam pelas estrelas e dizem que o deserto ensina o silêncio."],
    ["O coração da Amazônia", "O meio da floresta amazônica ao amanhecer, a névoa subindo das árvores gigantes e o canto de mil bichos ao mesmo tempo.", "A maior floresta do mundo respira pelo planeta: a água que sobe das suas árvores vira rios voadores que levam chuva a todo o continente. Para os pajés, cada planta e cada bicho dela tem um espírito e um canto."],
    ["Machu Picchu à noite", "A cidade de pedra no alto da montanha sob a Via Láctea, sem ninguém, com o rio rugindo lá embaixo.", "Os incas a construíram no alto, entre o céu e a terra, alinhada com o sol dos solstícios. A pedra Intihuatana, no ponto mais alto, era chamada de lugar onde se amarra o sol."],
    ["A aurora austral sobre a Antártida", "O continente de gelo em silêncio total, e no céu cortinas de luz verde e rosa dançando sobre o branco.", "A Antártida é o lugar mais frio, seco e isolado da Terra, quase sem ninguém. Ali o campo magnético do planeta se abre e faz o céu acender em auroras. Muitas lendas dizem que o gelo guarda restos de uma civilização perdida."],
    ["Uluru", "Uma rocha vermelha imensa no meio do deserto da Austrália, mudando de cor com o sol.", "É o lugar mais sagrado dos Anangu, um povo aborígene. Para eles, cada marca na pedra conta uma história do Tempo do Sonho, quando os ancestrais criaram o mundo."],
    ["O Monte Shasta", "Uma montanha nevada e sozinha na Califórnia, com nuvens em forma de disco paradas sobre o pico.", "Para muitas tradições, é um dos centros de energia da Terra. Os povos nativos a tratavam como sagrada, e uma lenda diz que dentro dela existe Telos, uma cidade de sobreviventes da Lemúria."],
    ["Glastonbury e a ilha de Avalon", "Uma colina verde e alta na Inglaterra, com uma torre de pedra no topo, saindo da névoa.", "Para as lendas celtas, aqui era Avalon, a ilha das sacerdotisas, para onde o rei Artur foi levado para se curar. Dizem que várias linhas de energia da Terra se cruzam na colina."]
  ] },
  { id: "dentro", ilus: "estrela-terra", nome: "O mundo de dentro da Terra", alvos: [
    ["A caverna de Son Doong", "Uma caverna tão grande que tem floresta, rio e nuvens próprias lá dentro, e a luz entrando por um buraco no teto.", "Fica no Vietnã e é a maior caverna do mundo: caberia um quarteirão de prédios dentro dela. Só foi explorada em 2009."],
    ["A caverna dos cristais", "Cristais brancos gigantes, maiores que árvores, atravessando uma gruta quente e dourada.", "Fica em Naica, no México, a 300 metros de profundidade. Os cristais chegam a 12 metros e levaram centenas de milhares de anos para crescer."],
    ["A Caverna dos Tayos", "Uma entrada escura na mata do Equador, pássaros noturnos saindo dela e túneis de pedra lisa lá dentro.", "O povo Shuar desce nela há séculos. Uma lenda fala de uma biblioteca de placas de metal escondida nos túneis, e o astronauta Neil Armstrong participou de uma expedição até lá em 1976."],
    ["Telos, sob o Monte Shasta", "Uma cidade de luz dentro da montanha, com cristais no teto e um povo calmo e alto.", "Segundo a lenda, quando a Lemúria afundou, parte do seu povo se abrigou dentro do Monte Shasta e vive ali até hoje."],
    ["Xibalba, o mundo de baixo dos maias", "Uma escada de pedra descendo por um cenote de água verde até um reino de rios e salões escuros.", "No Popol Vuh, o livro sagrado dos maias, os gêmeos Hunahpú e Xbalanqué desceram a Xibalba, venceram os senhores de lá com astúcia e depois subiram ao céu como o Sol e a Lua."],
    ["Os cenotes de Yucatán", "Um poço redondo na pedra, com água azul transparente e raízes descendo do alto até a água.", "Os maias viam os cenotes como portas para o mundo de baixo e faziam oferendas neles. Por baixo da península, centenas de cenotes se ligam por rios subterrâneos."],
    ["Ukhu Pacha, o mundo de dentro dos incas", "As entranhas da montanha, onde dormem as sementes, a água que vai brotar e os antepassados.", "Os incas dividiam o mundo em três: o de cima, o do meio e o de dentro, Ukhu Pacha. De lá vêm as nascentes, a fertilidade e os ancestrais. As cavernas eram as portas."],
    ["As cavernas pintadas", "Uma gruta iluminada por tochas, e nas paredes cavalos, bisões e mãos pintados em vermelho e preto.", "Em Lascaux e em Chauvet, na França, há pinturas de mais de 17 mil anos. Muitos estudiosos acham que eram feitas por xamãs em transe, como portais para o mundo dos espíritos."],
    ["Mictlán, o mundo dos mortos dos astecas", "Um caminho de nove níveis descendo pela terra, guiado por um cão de pelo dourado.", "Para os astecas, a alma atravessava nove regiões durante quatro anos até chegar ao descanso, e um cão, o xoloitzcuintle, ajudava a cruzar o rio."],
    ["Akakor, a cidade escondida da Amazônia", "Passagens de pedra sob a floresta, levando a salões iluminados onde vive um povo antigo.", "Uma lenda amazônica fala de Akakor, uma cidade de um povo muito antigo que teria se refugiado em cidades subterrâneas quando os invasores chegaram."],
    ["A boca da caverna", "A entrada escura de uma caverna na encosta, o ar frio saindo dela e um caminho de pedra descendo.", "Para os xamãs de muitos povos, uma caverna, um buraco na terra ou a raiz de uma árvore é a porta do mundo de baixo. A viagem começa sempre assim: entrar e descer."],
    ["A caverna atrás da cachoeira", "Uma cortina de água caindo à sua frente e, atrás dela, uma caverna seca e iluminada.", "Em muitas lendas, a caverna atrás da queda d'água é a passagem para outro mundo. Na China, o Rei Macaco atravessou uma cachoeira e encontrou atrás dela o reino onde foi coroado."]
  ] },
  { id: "apogeu", ilus: "estrela-dourada", nome: "As civilizações no seu apogeu", alvos: [
    ["Tebas no auge do Egito", "O templo de Karnak inteiro pintado de cores vivas, sacerdotes com incenso e o Nilo cheio de barcos.", "Por volta de 1500 antes de Cristo, Tebas era a capital do Egito. Karnak, o maior templo da época, tinha colunas do tamanho de árvores, todas pintadas, e milhares de sacerdotes."],
    ["Tikal no auge dos maias", "Pirâmides brancas e vermelhas acima da floresta, o som de tambores e os sacerdotes olhando Vênus.", "No século 8, Tikal tinha dezenas de milhares de pessoas. Os maias calculavam o ano e os movimentos de Vênus com mais precisão que os europeus da época."],
    ["Cusco, o umbigo do mundo", "O Templo do Sol com paredes cobertas de ouro, brilhando no sol dos Andes.", "Cusco quer dizer umbigo, e era o centro do Império Inca. No Coricancha, o Templo do Sol, as paredes eram forradas de ouro e havia um jardim de plantas e animais feitos de ouro."],
    ["Teotihuacan no apogeu", "A Avenida dos Mortos cheia de gente, as pirâmides pintadas de vermelho e o mercado colorido.", "Por volta do ano 450, era uma das maiores cidades do mundo, com talvez 100 mil pessoas. Os astecas, que chegaram séculos depois, a chamaram de cidade onde os homens viram deuses."],
    ["Tenochtitlan sobre o lago", "Uma cidade branca flutuando num lago azul, com canais, jardins e canoas cheias de flores.", "A capital dos astecas foi erguida numa ilha, com jardins flutuantes chamados chinampas. Em 1500 era maior que qualquer cidade da Espanha."],
    ["A Amazônia pré-colombiana", "Aldeias enormes ligadas por estradas no meio da floresta, pomares, lagos e praças redondas.", "Antes de 1500, milhões de pessoas viviam na Amazônia, em cidades-jardim ligadas por estradas. Elas criaram a terra preta, um solo fértil que existe até hoje, e plantaram boa parte da floresta que conhecemos."],
    ["O Caminho de Peabiru", "Uma trilha estreita de terra batida atravessando matas e campos, do mar até as montanhas.", "Era uma rede de caminhos de cerca de 3 mil quilômetros, ligando o litoral do Brasil aos Andes. Os guaranis diziam que foi aberto por Sumé, um sábio de barba branca que veio pelo mar e ensinou a plantar."],
    ["Angkor no apogeu", "Templos de pedra com torres em flor de lótus, reservatórios de água imensos e elefantes nas ruas.", "No século 12, Angkor, no Camboja, era a maior cidade do mundo antes da era industrial, com um sistema de canais e lagos que sustentava quase um milhão de pessoas."],
    ["A Babilônia de Nabucodonosor", "A Porta de Ishtar de tijolos azuis com leões e dragões dourados, e os jardins subindo em terraços.", "Por volta de 600 antes de Cristo, a Babilônia era a maior cidade do mundo. Seus astrônomos anotavam o céu toda noite, e é deles a divisão da hora em 60 minutos."],
    ["A Alexandria de Hipátia", "A biblioteca, o farol enorme sobre o mar e uma mulher ensinando astronomia a um grupo de alunos.", "Hipátia foi matemática, astrônoma e filósofa em Alexandria, por volta do ano 400. Ensinava a homens e mulheres e é lembrada como uma das últimas guardiãs do saber da cidade."],
    ["Mohenjo-daro, no Vale do Indo", "Ruas retas de tijolo, casas com poços e banheiros, e um grande tanque de água para banhos sagrados.", "Há 4.500 anos, o povo do Vale do Indo construiu cidades planejadas com esgoto, coisa que a Europa só teria milhares de anos depois. Sua escrita até hoje ninguém conseguiu ler."],
    ["Cnossos, a Creta minoica", "Um palácio de colunas vermelhas, paredes pintadas de golfinhos e jovens saltando sobre touros.", "Os minoicos viveram em Creta há 3.500 anos. O palácio de Cnossos tinha tantos corredores que deu origem à lenda do labirinto do Minotauro."],
    ["Caral, a cidade mais antiga das Américas", "Pirâmides de pedra no deserto do Peru, praças redondas afundadas e flautas de osso tocando.", "Caral tem cerca de 5 mil anos. Os arqueólogos quase não encontraram armas ali: parece ter sido uma cidade de música, comércio e observação do céu."],
    ["O Grande Zimbábue", "Muralhas curvas de pedra encaixada sem nenhuma argamassa, numa colina da África.", "Entre os séculos 11 e 15, foi a capital de um reino rico em ouro no sul da África. As muralhas chegam a 11 metros e estão de pé até hoje, pedra sobre pedra."]
  ] },
  { id: "lendas", ilus: "rio-estrelas", nome: "As lendas das Américas", alvos: [
    ["Viracocha saindo do lago", "Das águas do Titicaca, ao amanhecer, sobe um homem de luz e o Sol nasce atrás dele.", "Para os incas, Viracocha é o criador. Ele saiu do Lago Titicaca, acendeu o Sol e a Lua e andou pelo mundo ensinando, até desaparecer caminhando sobre o mar."],
    ["Pachamama", "Uma mulher imensa deitada sob os Andes, as montanhas como o seu corpo, e as plantas nascendo da sua pele.", "Para os povos dos Andes, Pachamama é a Mãe Terra, viva e sensível. Até hoje, antes de comer ou de plantar, derramam um pouco de bebida no chão para ela."],
    ["Os homens de milho", "Deuses sentados numa montanha, moldando pessoas com massa de milho amarelo e branco.", "No Popol Vuh, o livro sagrado dos maias, os deuses tentaram fazer os humanos de barro e de madeira, e não deu certo. Só quando usaram o milho nasceram pessoas que sabiam agradecer."],
    ["A partida de Quetzalcóatl", "Um homem de barba, vestido de penas verdes, partindo pelo mar numa jangada feita de serpentes.", "Quetzalcóatl, a serpente emplumada, foi o deus que deu aos homens o milho, o calendário e as artes. A lenda diz que ele partiu pelo mar a leste prometendo voltar um dia."],
    ["A águia sobre o cacto", "Uma águia pousada num cacto numa ilha do lago, segurando uma serpente no bico.", "Os astecas andaram por muitos anos procurando esse sinal, que o deus Huitzilopochtli tinha prometido. Onde o encontraram, fundaram Tenochtitlan. A cena está até hoje na bandeira do México."],
    ["As linhas de Nazca", "Um beija-flor, um macaco e uma aranha gigantes desenhados no chão do deserto, vistos lá do alto.", "No deserto do Peru há centenas de figuras de até 300 metros que só se veem inteiras do céu. Foram feitas há 2 mil anos, e até hoje se discute para quem: para os deuses, para a água ou para quem voava em transe."],
    ["A serpente de luz de Kukulcán", "O fim de tarde do equinócio em Chichén Itzá: a sombra desce a escadaria da pirâmide como uma serpente de luz até a cabeça de pedra lá embaixo.", "Os maias construíram a pirâmide de Kukulcán, a serpente emplumada, para que duas vezes por ano, nos equinócios, a luz do sol desenhe uma serpente descendo do céu para a terra. Milhares de pessoas ainda se reúnem para ver."],
    ["A Terra sem Males", "Uma terra além do mar onde ninguém adoece nem morre, e o milho cresce sozinho.", "Os guaranis caminharam durante séculos em busca de Yvy Marã Ey, a Terra sem Males, um lugar onde se chega ainda vivo, guiado pelos sonhos e pelos cantos dos pajés."],
    ["Sumé, o sábio do caminho", "Um homem de barba branca caminhando pela trilha da mata, com os bichos abrindo passagem para ele.", "Os tupis e os guaranis contavam que Sumé veio pelo mar, ensinou a plantar a mandioca e a curar, e deixou pegadas nas pedras. Muitos dizem que o Caminho de Peabiru é a trilha dele."],
    ["O Kuarup", "Troncos pintados e enfeitados no meio da aldeia do Xingu, com fogueiras, cantos e danças a noite inteira.", "No Xingu, o criador Mavutsinim quis trazer os mortos de volta à vida: cortou troncos, pintou e cantou para eles. É daí que vem o Kuarup, a grande festa em que os povos do Xingu se despedem dos seus mortos."]
  ] },
  { id: "encantados", ilus: "estrela-verde", nome: "Os encantados da mata e das águas", alvos: [
    ["O Curupira", "Um menino de cabelo de fogo e pés virados para trás, assobiando no meio da mata.", "É o protetor das florestas no Brasil. Com os pés virados, deixa pegadas que confundem quem entra na mata para destruir. Quem respeita a floresta não tem nada a temer."],
    ["A Caipora", "Uma mulher pequena montada num porco-do-mato, com o corpo coberto de folhas.", "Guardiã dos bichos da mata. Protege os animais da caça sem respeito, e quem lhe deixa fumo e mel na entrada da floresta tem boa jornada."],
    ["A Iara, mãe-d'água", "Uma mulher de cabelos longos cantando numa pedra no meio do rio, à luz da lua.", "A mãe das águas dos rios, nas lendas indígenas e caboclas. Seu canto atrai quem está na margem para o fundo do rio, onde fica o seu reino."],
    ["O Boto encantado", "Um rapaz de roupa branca e chapéu dançando numa festa à beira do rio, à noite.", "Na Amazônia, o boto-cor-de-rosa vira homem nas noites de festa e volta para o rio antes do amanhecer. É um dos encantados mais conhecidos das águas."],
    ["O Boitatá", "Uma serpente de fogo azul correndo pelos campos à noite, sem queimar nada.", "É a cobra de fogo que protege os campos e as matas contra quem põe fogo nelas. Os tupis a chamavam de mboi tatá, coisa de fogo."],
    ["Os encantados dos rios", "Uma cidade no fundo de um rio da Amazônia, com luzes, música e gente que não envelhece.", "Na encantaria da Amazônia e do Maranhão, os encantados são seres que não morreram: se encantaram. Vivem no fundo dos rios e nas matas, e os pajés caboclos viajam até eles para pedir cura."],
    ["Mami Wata", "Uma mulher das águas de cabelos longos, com uma serpente nos ombros e um espelho na mão, saindo do mar.", "É o espírito das águas em muitos povos da África Ocidental e Central. Traz cura, beleza e prosperidade, e quem a encontra em sonho volta mudado."],
    ["Ananse, a aranha das histórias", "Uma aranha enorme e sábia tecendo uma teia que sobe até o céu.", "Para o povo Ashanti, de Gana, todas as histórias do mundo pertenciam ao deus do céu, até Ananse subir pela sua teia e trazê-las para os humanos. Ele é o dono das histórias."],
    ["Os Nommo dos dogons", "Seres das águas, meio peixe e meio gente, descendo de uma arca do céu numa nuvem de poeira.", "Os dogons, do Mali, contam que os Nommo vieram do céu, da região de Sirius, e ensinaram a fala, a agricultura e a ordem do mundo."],
    ["Mbaba Mwana Waresa", "Uma mulher no alto de uma cabana de arco-íris, derramando chuva sobre campos verdes.", "É a deusa zulu da chuva, da colheita e do arco-íris, na África do Sul. Dizem que ela vive numa casa feita de arco-íris e ensinou os zulus a fazer cerveja de sorgo para as festas."],
    ["A dança de transe dos San", "Uma fogueira no deserto do Kalahari, mulheres batendo palmas e cantando, e curandeiros dançando até sair do corpo.", "Os San, povo mais antigo do sul da África, dançam a noite inteira até os curandeiros entrarem em transe e viajarem ao mundo dos espíritos para curar. Eles pintavam essas viagens nas rochas há milhares de anos."]
  ] },
  { id: "templos", ilus: "estrela-dourada", nome: "Os templos e as iniciações", alvos: [
    ["O carvalho de Dodona", "Um carvalho enorme num vale da Grécia, com as folhas sussurrando ao vento e pombas pousadas nos galhos.", "Dodona é o oráculo mais antigo da Grécia, de Zeus. As sacerdotisas escutavam o vento nas folhas do carvalho sagrado e o voo das pombas, e dali tiravam as respostas. Leve uma pergunta e escute a árvore."],
    ["O oráculo de Amon no deserto", "Um templo de pedra num oásis do Saara, cercado de palmeiras, e um sacerdote que vem receber você na porta.", "No oásis de Siwa, no Egito, ficava o oráculo do deus Amon, tão respeitado que Alexandre, o Grande, atravessou o deserto para consultá-lo. Ninguém sabe o que ouviu: ele só disse que tinha recebido a resposta que o seu coração queria."],
    ["Os mistérios de Elêusis", "Uma procissão de tochas à noite, subindo para um salão escuro onde algo vai ser mostrado.", "Por quase dois mil anos, os gregos se iniciaram em Elêusis nos mistérios de Deméter e da sua filha Perséfone, que desce ao mundo dos mortos e volta. Quem passava dizia que perdia o medo da morte. O que se via lá dentro nunca foi contado."],
    ["O Osireion de Abidos", "Um templo de pedras gigantes afundado na terra, com água ao redor das colunas, no silêncio de Abidos.", "É o santuário escondido sob a terra que dá nome ao Osirion, em Abidos, no Egito, dedicado a Osíris, o deus que atravessa o mundo da noite e renasce. Abidos era o lugar mais sagrado do Egito: todo egípcio desejava ir até lá uma vez na vida."],
    ["O templo de Karnak", "Uma floresta de colunas de pedra gravadas, mais altas que árvores, com o sol entrando em faixas entre elas.", "Karnak, em Tebas, é o maior conjunto de templos já construído. Os faraós aumentaram o templo por quase dois mil anos. Só o salão das colunas tem 134 delas, e os sacerdotes guardavam lá os segredos de Amon."],
    ["O templo de Ísis em Philae", "Um templo numa ilha do Nilo, com as colunas refletidas na água e o som dos barcos chegando.", "Philae foi o último templo onde se celebrou a religião do antigo Egito, séculos depois de ela acabar em todo o resto do país. Era dedicado a Ísis, a deusa que juntou os pedaços de Osíris e o trouxe de volta à vida."],
    ["O Hipogeu de Malta", "Salas escavadas na rocha, debaixo da terra, pintadas de vermelho, e uma voz que ecoa por todas elas.", "Em Malta, há mais de cinco mil anos, escavaram um templo inteiro na pedra, três andares para baixo. Numa das salas, chamada de sala do oráculo, uma voz grave ressoa por todo o templo. Dizem que ali se dormia para receber sonhos."],
    ["Newgrange no solstício", "Uma câmara de pedra escura no fundo de um monte, e um raio de sol que entra devagar até acender o chão.", "Newgrange, na Irlanda, é mais antigo que as pirâmides. Uma vez por ano, no amanhecer do dia mais curto do inverno, o sol entra por uma abertura e ilumina a câmara do fundo por dezessete minutos."],
    ["Chavín de Huántar", "Galerias de pedra escuras e estreitas debaixo de um templo nos Andes, e uma pedra esculpida com um rosto de jaguar no centro.", "Há três mil anos, nos Andes do Peru, Chavín era um centro de iniciação. Quem entrava andava no escuro por corredores cheios de ecos e água correndo, até chegar diante do Lanzón, a pedra sagrada com o rosto do deus."],
    ["A subida de Borobudur", "Uma montanha de pedra em degraus na Indonésia, com estátuas de Buda dentro de sinos de pedra, ao nascer do sol sobre a névoa.", "Borobudur é uma mandala de pedra. O peregrino sobe dando voltas, passando por centenas de relevos que contam o caminho do desejo até a iluminação, e chega no topo, onde não há mais imagens: só o céu."],
    ["O Palácio de Potala", "Um palácio branco e vermelho no alto de uma montanha do Tibete, com mil janelas e monges cantando lá dentro.", "Em Lhasa, no Tibete, o Potala foi a morada dos Dalai Lamas. O nome vem de uma montanha sagrada da Índia, a morada de Avalokiteshvara, o ser da compaixão. Lá dentro ficam salas de meditação e milhares de textos sagrados."]
  ] },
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

// As explorações fundas: ficar no mesmo lugar por uma semana, duas, três ou uma lua (28 noites).
// Cada semana tem um lugar (um alvo do oráculo ou um lugar da própria exploração), um foco e o que fazer a cada noite.
// Voltar ao mesmo lugar toda noite grava o caminho na mente; cada volta fica mais fácil e vai mais fundo.
// s: as semanas. Cada uma: t (título), lugar (o nome do alvo), cena (a imagem para levar à cama, se o lugar não for um alvo),
// foco (o que fazer toda noite daquela semana) ou passos (um por noite, sete). escolha: "civ" ou "forcas" (a pessoa escolhe as semanas).
window.EXPLORACOES = [
  { id: "vida", nome: "Voltar a uma vida passada", sub: "quem você foi e o que ficou", ilus: "estrela-sol",
    aprender: "Quem você foi, em que época e lugar, e o que dessa vida continua com você hoje: um medo, um talento, um lugar que te chama.",
    metas: ["Descobrir a época e o lugar", "Saber o seu nome nessa vida", "Ver um momento importante dessa vida", "Entender o que ela ensina hoje"],
    s: [
      { t: "Chegar", lugar: "Uma vida passada", passos: ["Olhe para os seus pés. Que chão é esse, e o que você está calçando?", "Olhe para as suas mãos e para as suas roupas. São de que época?", "Olhe em volta: a paisagem, as construções, o clima.", "Procure outras pessoas. Como elas se vestem e falam?", "Encontre a casa onde você mora nessa vida.", "Entre na casa e veja quem está lá.", "Pergunte a alguém em que ano vocês estão. De manhã, anote."] },
      { t: "Conhecer", lugar: "Uma vida passada", passos: ["Descubra o seu nome: pergunte a alguém ou procure escrito.", "Vá ao trabalho da pessoa que você foi. O que as suas mãos sabem fazer?", "Encontre a sua família nessa vida.", "Procure alguém que você reconhece da vida de hoje.", "Veja o que essa pessoa que você foi ama.", "Veja o que ela teme.", "Pergunte a ela o que ela deseja."] },
      { t: "O que ficou", lugar: "Uma vida passada", passos: ["Procure um momento importante dessa vida: uma festa, uma despedida, uma escolha.", "Fique nesse momento e sinta tudo o que ela sentiu.", "Veja como essa vida termina, sem medo: você está só olhando.", "Pergunte o que dessa vida continua com você hoje.", "Receba um presente dessa vida: um objeto, uma palavra, um talento.", "Agradeça à pessoa que você foi.", "Despeça-se e volte. De manhã, anote, mesmo que pareça pouco."] }
    ] },
  { id: "civ", nome: "As civilizações antigas e místicas", sub: "você escolhe: dos maias a Atlântida", ilus: "estrela-fita", escolha: "civ",
    aprender: "Como povos de milhares de anos atrás ergueram pedras enormes, olhavam o céu e sonhavam. Você escolhe quais visitar, uma por semana, na ordem que quiser.",
    metas: ["Ver o lugar como era, vivo", "Encontrar alguém que viveu lá", "Aprender uma coisa que eles sabiam", "Voltar com um desenho, um número ou uma palavra"] },
  { id: "forcas", nome: "Receber a energia das forças sagradas", sub: "você escolhe: deuses da Índia, do Egito e as forças da Umbanda", ilus: "maos-chama", escolha: "forcas",
    aprender: "Encontrar uma força sagrada por semana, receber a energia dela e perguntar o que ela ensina. Você escolhe quais, entre os deuses da Índia, os deuses do Egito e as forças da Umbanda.",
    metas: ["Sentir a presença da força", "Receber a energia dela no corpo", "Ouvir o que ela tem para te ensinar"] },
  { id: "himalaia", nome: "Os mestres do Himalaia", sub: "meditar dentro do sonho", ilus: "montanha-fita",
    aprender: "A yoga dos sonhos tibetana: reconhecer o sonho enquanto ele acontece e meditar dentro dele. Os sadhus (os ascetas da Índia, que deixam tudo para meditar) ensinam o silêncio. E, no fim, Shambhala, o reino escondido onde, segundo os tibetanos, vivem os mestres que guardam o ensinamento.",
    metas: ["Meditar dentro do sonho", "Receber um ensinamento de um mestre", "Dar a volta no Kailash, a montanha sagrada", "Encontrar a passagem para Shambhala"],
    s: [
      { t: "A caverna", lugar: "Uma caverna nos Himalaias", foco: "A fogueira, o sadhu, o silêncio. Sente-se com ele e medite ali mesmo, dentro do sonho." },
      { t: "O sábio tibetano", lugar: "Um sábio tibetano da yoga dos sonhos", foco: "Peça que ele ensine a reconhecer o sonho enquanto ele acontece." },
      { t: "O Kailash", lugar: "O Monte Kailash", foco: "Dê a volta na montanha sagrada a pé, como os peregrinos, e olhe o topo onde ninguém pisou." },
      { t: "Shambhala", lugar: "Shambhala", foco: "Procure a fenda de luz nas montanhas e entre no reino escondido." }
    ] },
  { id: "templo", nome: "O templo de cura", sub: "um pedido, uma cura", ilus: "figura-deitada",
    aprender: "Em Epidauro, na Grécia, as pessoas dormiam no templo de Asclépio, o deus grego da cura, para receber a cura em sonho. Leve sempre o mesmo pedido: repetir a intenção é o que abre a porta do templo.",
    metas: ["Dormir no templo", "Receber a presença que cura", "Saber o que fazer depois de acordar para ajudar a cura"],
    s: [
      { t: "O pedido", lugar: "O templo de Asclépio em Epidauro", passos: ["Chegue ao templo à noite. Lave as mãos e o rosto na fonte da entrada.", "Deite-se na sala de pedra e diga em voz baixa o que você veio curar.", "Escute a água e as tochas. Espere.", "Repita o pedido, do mesmo jeito.", "Sinta o lugar do corpo ou da vida que precisa de cura.", "Espere: alguém vem até você.", "Quando a presença chegar, mostre onde dói."] },
      { t: "A cura", lugar: "O templo de Asclépio em Epidauro", passos: ["Receba o que ela der: um toque, uma palavra, um objeto, uma imagem.", "Deixe a cura agir. Não se levante ainda.", "Pergunte o que você pode fazer depois de acordar para ajudar a cura.", "Pergunte se há algo que você precisa soltar.", "Receba de novo, agora mais fundo.", "Agradeça.", "Saia devagar. De manhã, anote tudo, mesmo o que parecer sem sentido."] }
    ] },
  { id: "gruta", nome: "A sua gruta interior", sub: "um lugar só seu", ilus: "montanha-fita",
    aprender: "Uma gruta dentro de você, só sua, para onde você volta sempre que precisar descansar, pensar ou se curar. Cada canto dela guarda uma parte sua.",
    metas: ["Encontrar a entrada", "Arrumar a gruta com o que te faz bem", "Abrir o canto fechado", "Dar um nome a ela"],
    s: [
      { t: "A chegada", lugar: "A sua gruta interior", foco: "Da montanha até a entrada: guarde as marcas do caminho e, diante da entrada, peça para entrar." },
      { t: "O lugar", lugar: "A sua gruta interior", foco: "Entre, veja as paredes e a luz, e arrume a gruta com o que te faz bem: uma manta, um fogo, um objeto seu." },
      { t: "O que estava guardado", lugar: "A sua gruta interior", foco: "Abra o canto mais escuro e veja o que tem lá. Na última noite, dê um nome à gruta." }
    ] },
  { id: "corpo", nome: "Conversar com o seu corpo", sub: "ouvir o que ele pede", ilus: "figura-deitada",
    aprender: "O corpo sabe coisas que a cabeça não sabe. No sonho, dá para entrar nele como num lugar: o coração vira uma sala, a barriga um lago, as costas uma montanha. E perguntar.",
    metas: ["Entrar no próprio corpo como num lugar", "Abrir a sala do coração", "Perguntar a uma parte do corpo o que ela precisa", "Dar ao corpo o que ele pediu"],
    s: [
      { t: "A entrada", lugar: "O seu corpo por dentro", cena: "O seu corpo visto por dentro, como uma paisagem: rios, salas, montanhas, tudo vivo e respirando.", foco: "Entre no corpo pela respiração. Veja como ele é por dentro." },
      { t: "A sala do coração", lugar: "A sala do seu próprio coração", foco: "Atravesse o peito. Abra o que está fechado e deixe a luz entrar." },
      { t: "A conversa", lugar: "O seu corpo por dentro", cena: "O seu corpo visto por dentro, como uma paisagem: rios, salas, montanhas, tudo vivo e respirando.", foco: "Vá até onde dói ou pesa. Pergunte o que essa parte precisa e escute." },
      { t: "O cuidado", lugar: "O seu corpo por dentro", cena: "O seu corpo visto por dentro, como uma paisagem: rios, salas, montanhas, tudo vivo e respirando.", foco: "Dê ao corpo o que ele pediu, ali mesmo. De manhã, faça uma coisa por ele." }
    ] },
  { id: "floresta", nome: "A sua floresta interior", sub: "o mundo que é só seu", ilus: "estrela-verde",
    aprender: "Dentro de cada pessoa há uma floresta: partes cuidadas, partes escuras, clareiras, rios. Conhecer a sua é conhecer você por dentro.",
    metas: ["Entrar na sua floresta", "Encontrar a clareira do centro", "Cuidar de uma parte esquecida"],
    s: [
      { t: "A entrada", lugar: "A sua floresta interior", cena: "Uma floresta que só você conhece, com árvores antigas, uma luz própria e um caminho que começa aos seus pés.", foco: "Encontre a borda da sua floresta e entre. Como são as árvores, a luz, o chão?" },
      { t: "A clareira", lugar: "A sua floresta interior", cena: "Uma floresta que só você conhece, com árvores antigas, uma luz própria e um caminho que começa aos seus pés.", foco: "Procure o centro da floresta. Quem vive ali?" },
      { t: "O que foi esquecido", lugar: "A sua floresta interior", cena: "Uma floresta que só você conhece, com árvores antigas, uma luz própria e um caminho que começa aos seus pés.", foco: "Vá até a parte mais escura ou seca e cuide dela: água, luz, uma semente." }
    ] },
  { id: "animais", nome: "Os seus animais de poder", sub: "o que protege, ensina, cura e guia", ilus: "estrela-verde",
    aprender: "Nos xamanismos, cada pessoa tem animais aliados, que protegem, ensinam e curam. Eles vivem no mundo de baixo, e a descida é pela terra, pela raiz de uma árvore ou por uma caverna. Um animal por semana.",
    metas: ["Descer ao mundo de baixo", "Encontrar os quatro animais", "Aprender o que cada um sabe fazer"],
    s: [
      { t: "O que protege", lugar: "Um animal de poder", foco: "Desça pela raiz de uma árvore e espere o animal que aparece três vezes. Peça que ele fique ao seu lado." },
      { t: "O que ensina", lugar: "Um animal de poder", foco: "Siga o segundo animal e deixe ele mostrar o que sabe fazer." },
      { t: "O que cura", lugar: "Um animal de poder", foco: "Mostre onde dói e deixe o terceiro animal cuidar." },
      { t: "O que guia", lugar: "Um animal de poder", foco: "Peça ao quarto animal que te leve aonde você precisa ir." }
    ] },
  { id: "planta", nome: "A sua planta de cura", sub: "a planta que é sua", ilus: "estrela-verde",
    aprender: "No jardim das plantas medicinais, uma planta é sua: a que cura o que você precisa curar agora.",
    metas: ["Entrar no jardim", "Encontrar a sua planta", "Saber para que ela serve"],
    s: [
      { t: "O jardim", lugar: "Um jardim de plantas medicinais", foco: "Caminhe entre as plantas. Sinta o cheiro de cada uma." },
      { t: "A planta", lugar: "Um jardim de plantas medicinais", foco: "Pare diante da que te chama. Pergunte o nome dela e para que serve." }
    ] },
  { id: "cristal", nome: "O templo de cristal", sub: "deitar na luz e soltar o peso", ilus: "estrela-lilas",
    aprender: "Um templo feito de luz, onde o corpo é limpo e recarregado. Para quem anda cansada, pesada ou sem força.",
    metas: ["Entrar no templo", "Deitar na luz", "Sair mais leve"],
    s: [
      { t: "A luz", lugar: "Um templo de cristal", foco: "Entre no templo e deite-se no centro. Deixe a luz atravessar você." },
      { t: "A limpeza", lugar: "Um templo de cristal", foco: "Veja o que sai do corpo com a luz: cor, peso, forma. Deixe ir." }
    ] },
  { id: "medo", nome: "O seu medo", sub: "parar, olhar e perguntar", ilus: "olho",
    aprender: "No sonho, o que assusta pode ser encarado sem perigo. Em vez de fugir, parar, olhar e perguntar quem ele é.",
    metas: ["Parar diante do que assusta", "Perguntar o que ele quer", "Ver o medo mudar de forma"],
    s: [
      { t: "Parar", lugar: "O seu medo", cena: "Aquilo que te assusta nos sonhos, parado à sua frente, e você de pé, sem correr.", foco: "Quando o medo aparecer, não corra. Vire-se e olhe para ele." },
      { t: "A pergunta", lugar: "O seu medo", cena: "Aquilo que te assusta nos sonhos, parado à sua frente, e você de pé, sem correr.", foco: "Pergunte: quem é você? O que você quer de mim? Escute." }
    ] },
  { id: "pazes", nome: "Fazer as pazes", sub: "soltar uma mágoa", ilus: "figura-fio",
    aprender: "Reencontrar alguém com quem ficou uma mágoa, viva ou que já partiu, e fazer as pazes no sonho, onde é mais fácil dizer.",
    metas: ["Encontrar a pessoa", "Dizer o que ficou guardado", "Soltar a mágoa"],
    s: [
      { t: "O encontro", lugar: "Uma amizade perdida", foco: "Chame a pessoa e espere. Sente-se perto dela." },
      { t: "As pazes", lugar: "Uma amizade perdida", foco: "Diga o que ficou guardado e ouça o lado dela. Se puder, abrace." }
    ] },
  { id: "partiu", nome: "Encontrar quem partiu", sub: "quem partiu, os avós, os ancestrais", ilus: "figura-fio",
    aprender: "Reencontrar quem já morreu: uma pessoa querida, os avós, os ancestrais. Dizer o que ficou sem dizer e ouvir o que eles têm para você.",
    metas: ["Encontrar a pessoa e reconhecer o rosto", "Dizer o que ficou sem dizer", "Receber uma mensagem e anotar de manhã"],
    s: [
      { t: "Quem partiu", lugar: "Quem partiu", foco: "Chame a pessoa pelo nome e espere. Veja onde ela está." },
      { t: "Os avós", lugar: "Os seus avós", foco: "Sente-se com eles. Pergunte como foi a vida deles." },
      { t: "Os ancestrais", lugar: "Os seus ancestrais", foco: "Vá mais para trás, aos que vieram antes. O que eles te deixaram?" }
    ] },
  { id: "crianca", nome: "A criança que você foi", sub: "do que ela precisava", ilus: "figura-salto",
    aprender: "Voltar à casa da infância e encontrar você criança. Ver do que ela precisava e dar isso a ela agora.",
    metas: ["Encontrar a criança e brincar com ela", "Perguntar do que ela precisa", "Trazer a criança com você"],
    s: [
      { t: "A casa", lugar: "A criança que você foi", foco: "Volte à casa da infância, cômodo por cômodo, até encontrar a criança." },
      { t: "O abraço", lugar: "A criança que você foi", foco: "Pergunte o que ela quer, dê, e traga a criança pela mão." }
    ] },
  { id: "conselho", nome: "O conselho dos sábios", sub: "uma pergunta da sua vida", ilus: "figura-estrela",
    aprender: "Encontrar os seus guias e levar a eles uma pergunta real da sua vida. Um conselho de anciãos que te conhece.",
    metas: ["Encontrar o primeiro guia", "Sentar no conselho", "Receber uma resposta para a sua pergunta"],
    s: [
      { t: "Os seus guias", lugar: "Os seus guias", foco: "Chame, espere e guarde como o guia aparece." },
      { t: "O conselho", lugar: "O conselho dos sábios", foco: "Peça que te levem ao conselho. Quem está sentado ali?" },
      { t: "A pergunta", lugar: "O conselho dos sábios", foco: "Faça a sua pergunta e volte com a resposta." }
    ] },
  { id: "futuro", nome: "O seu eu do futuro", sub: "como você chegou lá", ilus: "figura-estrela",
    aprender: "Encontrar quem você vai ser daqui a muitos anos e perguntar como chegou lá.",
    metas: ["Encontrar o seu eu do futuro", "Ver onde ele vive", "Receber um conselho"],
    s: [
      { t: "O encontro", lugar: "O seu eu do futuro", foco: "Peça para encontrar você daqui a vinte anos. Como você está?" },
      { t: "O conselho", lugar: "O seu eu do futuro", foco: "Pergunte o que fazer agora para chegar até lá." }
    ] },
  { id: "xama", nome: "A xamã da floresta", sub: "as plantas e os cantos", ilus: "estrela-verde",
    aprender: "A Amazônia antes da colonização e a xamã que conhece as plantas e os cantos. Aprender como a floresta cura.",
    metas: ["Entrar na floresta de antes", "Encontrar a xamã", "Aprender um canto ou uma planta"],
    s: [
      { t: "A floresta", lugar: "A Amazônia antes da colonização", foco: "A floresta antes de tudo: os sons, as árvores enormes. Caminhe devagar." },
      { t: "A xamã", lugar: "Uma xamã da floresta", foco: "Siga a fumaça até ela e sente-se perto." },
      { t: "O ensinamento", lugar: "Uma xamã da floresta", foco: "Peça um canto ou uma planta, e para que serve." }
    ] },
  { id: "biblioteca", nome: "A Biblioteca de Alexandria", sub: "o livro da sua pergunta", ilus: "estrela-dourada",
    aprender: "A maior biblioteca do mundo antigo, que queimou. No sonho, os livros continuam lá. Leve uma pergunta e peça o livro que responde.",
    metas: ["Entrar na biblioteca", "Encontrar o bibliotecário", "Ler uma frase e trazer de volta"],
    s: [
      { t: "A entrada", lugar: "A Biblioteca de Alexandria", foco: "Suba a escadaria e entre. Sinta o cheiro dos rolos de papiro." },
      { t: "O bibliotecário", lugar: "A Biblioteca de Alexandria", foco: "Peça o livro da sua pergunta." },
      { t: "A leitura", lugar: "A Biblioteca de Alexandria", foco: "Abra e leia uma frase. De manhã, escreva." }
    ] },
  { id: "elementos", nome: "Os quatro elementos", sub: "terra, água, fogo e ar", ilus: "estrela-verde",
    aprender: "Os elementais são os seres da natureza de cada elemento, nas tradições antigas. Uma semana com cada um: terra, água, fogo e ar.",
    metas: ["Sentir cada elemento no corpo", "Encontrar um ser de cada elemento", "Saber qual elemento é mais seu"],
    s: [
      { t: "A terra", lugar: "Os elementais da terra", foco: "Entre na terra como raiz. Quem vive ali?" },
      { t: "A água", lugar: "Os elementais da água", foco: "Seja água: rio, chuva, mar." },
      { t: "O fogo", lugar: "Os elementais do fogo", foco: "Entre numa fogueira sem se queimar." },
      { t: "O ar", lugar: "Os elementais do ar e do vento", foco: "Seja vento e viaje nele." }
    ] },
  { id: "estrelas", nome: "Viajar às estrelas", sub: "da Lua ao começo de tudo", ilus: "estrela-lilas",
    aprender: "Sair da Terra e ir cada vez mais longe: as estrelas que tantos povos dizem ser a origem, a galáxia vista de fora e o começo de tudo.",
    metas: ["Ver a Terra de fora", "Chegar a uma estrela", "Ver a Via Láctea inteira", "Voltar ao primeiro instante"],
    s: [
      { t: "A Lua", lugar: "A Lua", foco: "Saia pela janela, suba e pise na Lua. Olhe a Terra." },
      { t: "Sirius e as Plêiades", lugar: "Sirius", foco: "Entre na luz da estrela mais brilhante e visite as sete irmãs." },
      { t: "Fora da galáxia", lugar: "A Via Láctea vista de fora", foco: "Lance-se para cima até ver a Via Láctea inteira." },
      { t: "O começo", lugar: "O nascimento do universo", foco: "Atravesse a nebulosa onde as estrelas nascem e volte ao primeiro instante." }
    ] },
  { id: "contato", nome: "O contato", sub: "os seres das estrelas", ilus: "estrela-cadente",
    aprender: "Encontrar os seres das estrelas. Muitas tradições falam deles, e no sonho dá para pedir o encontro: uma nave, uma luz, uma presença.",
    metas: ["Pedir o encontro", "Entrar na nave", "Perguntar quem são e o que sabem de você"],
    s: [
      { t: "O chamado", lugar: "Os seres das estrelas", foco: "Vá a um lugar aberto à noite, olhe o céu e chame." },
      { t: "A nave", lugar: "Uma vimana", foco: "Quando a luz chegar, entre. Como é lá dentro?" },
      { t: "A conversa", lugar: "Os seres das estrelas", foco: "Pergunte quem eles são e o que querem te mostrar." }
    ] },
  { id: "meteoros", nome: "A chuva de meteoros", sub: "só nas noites em que ela acontece", ilus: "estrela-cadente", meteoros: true,
    aprender: "Algumas vezes por ano, a Terra passa pela poeira de um cometa e o céu se enche de estrelas cadentes. Esta exploração só aparece nessas noites: subir e ver a chuva lá de cima, no meio dela.",
    metas: ["Subir acima das nuvens", "Ver a chuva de meteoros de perto", "Voar junto com uma estrela cadente"],
    s: [
      { t: "As noites da chuva", lugar: "A chuva de meteoros", cena: "O céu inteiro cheio de estrelas cadentes, e você lá em cima, acima das nuvens, no meio delas.", foco: "Suba acima das nuvens, fique no meio da chuva e voe junto com uma estrela." }
    ] },
  { id: "universo", nome: "Sair do corpo", sub: "o primeiro passo da viagem astral", ilus: "voo-asas",
    aprender: "Do voo sobre a sua cidade até olhar o próprio corpo dormindo na cama. É o primeiro passo da viagem astral.",
    metas: ["Voar de propósito", "Atravessar uma parede", "Ver o próprio corpo dormindo"],
    s: [
      { t: "O voo", lugar: "Voar sobre a sua cidade", foco: "Dê um pulo e suba. Voe sobre a sua cidade." },
      { t: "O corpo", lugar: "Ver o próprio corpo dormindo", foco: "Volte ao seu quarto, atravesse a parede e olhe para você dormindo." }
    ] },
  { id: "colonia", nome: "A terra antes da colonização", sub: "a Amazônia, o Peabiru e os antigos povos", ilus: "estrela-verde",
    aprender: "O Brasil e as Américas antes de 1500: as cidades-jardim da Amazônia, o Caminho de Peabiru, que ia do mar aos Andes, e os povos que viviam aqui, com os seus cantos, as suas aldeias e a sua cerâmica.",
    metas: ["Ver a floresta como era, cheia de gente", "Caminhar pelo Peabiru", "Chegar a uma aldeia e conhecer o povo", "Aprender um canto, uma planta ou um desenho"],
    s: [
      { t: "A Amazônia", lugar: "A Amazônia pré-colombiana", foco: "Chegue a uma das cidades-jardim da floresta. Ande pelas estradas e veja como viviam." },
      { t: "O Caminho de Peabiru", lugar: "O Caminho de Peabiru", foco: "Caminhe pela trilha da mata em direção às montanhas. Procure as pegadas de Sumé nas pedras." },
      { t: "Os tupi-guarani", lugar: "Uma aldeia tupi-guarani", cena: "Uma aldeia na Mata Atlântica, à beira do mar, com as ocas em roda e fumaça subindo.", foco: "Eles buscavam a Terra sem Males, um lugar sem doença e sem morte: pergunte onde fica." },
      { t: "Os marajoaras", lugar: "A ilha de Marajó antiga", cena: "Na ilha de Marajó, mãos pintando uma cerâmica com linhas e espirais, à beira do rio.", foco: "Veja as mãos que desenham a cerâmica e aprenda um desenho." }
    ] },
  { id: "inicio", nome: "O início da Terra", sub: "o fogo, os mares e os dinossauros", ilus: "estrela-terra",
    aprender: "Voltar ao tempo em que o planeta nasceu: a Terra de fogo, os primeiros mares e os animais que viveram aqui antes de nós.",
    metas: ["Ver a Terra nascer", "Tocar o primeiro mar", "Andar entre os dinossauros"],
    s: [
      { t: "O fogo", lugar: "O dia em que a Terra nasceu", foco: "A Terra ainda quente, vulcões por toda parte, o céu vermelho." },
      { t: "Os primeiros mares", lugar: "O dia em que a Terra nasceu", foco: "A chuva que durou séculos e encheu os oceanos. Entre na água." },
      { t: "Os dinossauros", lugar: "A era dos dinossauros", foco: "As florestas gigantes e os animais enormes. Chegue perto de um." }
    ] },
  { id: "antartida", nome: "A Antártida", sub: "o gelo e o que está debaixo dele", ilus: "estrela-lilas",
    aprender: "O continente de gelo no fim do mundo, quase sem ninguém. E o que pode estar guardado debaixo do gelo.",
    metas: ["Chegar ao gelo", "Ver a aurora do sul", "Descer para debaixo do gelo"],
    s: [
      { t: "O gelo", lugar: "A Antártida", foco: "O branco sem fim, o vento, os pinguins. Caminhe até o silêncio." },
      { t: "Debaixo do gelo", lugar: "A Antártida", foco: "Atravesse o gelo e desça. O que está guardado ali?" }
    ] },
  { id: "oceano", nome: "O fundo do oceano", sub: "as baleias e o ponto mais fundo", ilus: "ondas",
    aprender: "Respirar debaixo d'água e descer cada vez mais: as baleias, o escuro, os seres que brilham e o ponto mais fundo do planeta.",
    metas: ["Respirar debaixo d'água", "Nadar com as baleias", "Chegar ao fundo da Fossa das Marianas"],
    s: [
      { t: "O mergulho", lugar: "Nadar com as baleias", foco: "Entre no mar, respire e desça devagar. Espere o canto das baleias." },
      { t: "O escuro", lugar: "Mergulhar fundo no mar", foco: "Passe da luz e encontre os seres que brilham no fundo." },
      { t: "As Marianas", lugar: "A Fossa das Marianas", foco: "Desça até o ponto mais fundo da Terra, a 11 km. O que vive ali?" }
    ] },
  { id: "centro", nome: "Os mundos de dentro da Terra", sub: "as grandes cavernas e o que vive lá dentro", ilus: "estrela-terra",
    aprender: "Entrar na Terra pelas grandes cavernas e descer cada vez mais: a caverna que tem floresta e nuvens, os cristais gigantes, o mundo de baixo dos maias e, no fundo, as cidades de que tantas lendas falam, como Agartha e Telos.",
    metas: ["Entrar numa grande caverna", "Tocar os cristais gigantes", "Atravessar o mundo de baixo", "Encontrar quem vive dentro da Terra"],
    s: [
      { t: "A grande caverna", lugar: "A caverna de Son Doong", foco: "Entre pela boca da caverna e ande até a floresta que cresce lá dentro. Olhe a luz que desce do teto." },
      { t: "Os cristais", lugar: "A caverna dos cristais", foco: "Desça até os cristais gigantes. Toque neles e sinta o que vibra." },
      { t: "O mundo de baixo", lugar: "Xibalba, o mundo de baixo dos maias", foco: "Desça pelo cenote e atravesse os rios e salões escuros. Não tenha pressa." },
      { t: "As cidades de dentro", lugar: "As civilizações intraterrenas", foco: "Siga a luz que vem do fundo até uma cidade. Pergunte quem são e desde quando vivem ali." }
    ] },
  { id: "encantados", nome: "Os encantados da mata e das águas", sub: "os guardiões da floresta e dos rios", ilus: "estrela-verde",
    aprender: "As lendas da mata e dos rios do Brasil não são só histórias de criança: para os povos indígenas e caboclos, os encantados são seres de verdade, que protegem a natureza e curam. Ir até eles com respeito e pedir que mostrem o seu mundo.",
    metas: ["Receber do Curupira a licença para entrar na mata", "Ouvir o canto da Iara sem medo", "Chegar à cidade dos encantados no fundo do rio"],
    s: [
      { t: "A mata", lugar: "O Curupira", foco: "Entre na mata pedindo licença. Espere o assobio e siga o guardião." },
      { t: "O rio", lugar: "A Iara, mãe-d'água", foco: "Sente-se na pedra do rio à noite e escute o canto. Deixe a água te levar." },
      { t: "O fundo do rio", lugar: "Os encantados dos rios", foco: "Desça até a cidade do fundo do rio e peça um ensinamento ou uma cura." }
    ] },
  { id: "treinovoo", nome: "O treino do voo e do duplo", sub: "aprender a voar e a mover o corpo do sonho com o pensamento", ilus: "voo-figura",
    aprender: "Em todas as tradições que viajam de noite existe o mesmo ensino: quem sonha tem um segundo corpo, o duplo, e ele não anda com os músculos, anda com o pensamento. Os xamãs voam como pássaros, os iogues tibetanos treinam mudar o corpo do sonho, os toltecas chamam esse corpo de duplo. No sonho, você vai para onde a sua atenção vai e sobe do tamanho da sua certeza. Por isso o treino é de intenção: quanto menos você duvida, mais alto voa. Uma semana para cada passo.",
    metas: ["Sentir o duplo dentro do corpo", "Subir só com a intenção", "Voar olhando o horizonte", "Voar como um pássaro"],
    s: [
      { t: "Sentir o duplo", lugar: "O seu quarto, visto do teto", cena: "O seu quarto à noite, visto de cima, com o seu corpo dormindo na cama lá embaixo.", foco: "Deitado, sinta um segundo corpo dentro do seu, mais leve, do mesmo tamanho. No sonho, deixe esse corpo subir devagar até o teto e olhe o quarto lá de cima." },
      { t: "Subir", lugar: "O céu sobre a sua casa", cena: "O telhado da sua casa e, acima dele, o céu aberto da noite.", foco: "No sonho, não pule nem bata os braços: pense em subir e suba. Se cair, não brigue: feche os olhos do sonho, lembre que é você quem pensa, e suba de novo." },
      { t: "Voar", lugar: "Voar sobre o mar", cena: "O mar à noite, lá embaixo, com a lua desenhando um caminho de luz na água.", foco: "Olhe o horizonte, não o chão: o duplo vai para onde os olhos vão. Escolha um ponto longe e vá até ele. Quanto mais certeza, mais rápido." },
      { t: "O voo do xamã", lugar: "Voar como um pássaro", cena: "Asas abertas sobre uma floresta, o vento levando você por cima das árvores.", foco: "Antes de dormir, escolha um pássaro. No sonho, peça para ser ele: sinta as asas, o bico, a leveza. Voe com o corpo dele e veja o mundo com os olhos dele." }
    ] },
  { id: "oraculos", nome: "Os grandes oráculos", sub: "uma pergunta da sua vida, levada a três oráculos", ilus: "olho",
    aprender: "Os antigos atravessavam mares e desertos para fazer uma pergunta a um oráculo. Escolha uma pergunta verdadeira, uma só, e leve a mesma pergunta a três oráculos, uma semana em cada. De manhã, anote a resposta como ela veio: uma imagem, uma palavra, uma sensação.",
    metas: ["Escolher a sua pergunta", "Ouvir a resposta da Pítia em Delfos", "Escutar as folhas do carvalho de Dodona", "Receber a resposta de Amon no deserto"],
    s: [
      { t: "Delfos", lugar: "O Oráculo de Delfos", foco: "Suba a encosta, beba da fonte e faça a sua pergunta à Pítia. Receba a resposta como ela vier." },
      { t: "Dodona", lugar: "O carvalho de Dodona", foco: "Sente-se sob o carvalho, faça a mesma pergunta e escute o vento nas folhas." },
      { t: "O deserto", lugar: "O oráculo de Amon no deserto", foco: "Atravesse o deserto até o oásis e faça a pergunta pela última vez. Compare as três respostas de manhã." }
    ] },
  { id: "iniciacoes", nome: "Os templos de iniciação", sub: "descer no escuro e voltar com a luz", ilus: "estrela-dourada",
    aprender: "Nos templos de iniciação, a pessoa descia ao escuro, atravessava o medo e voltava transformada. Era o que os antigos faziam acordados e que o sonho permite fazer de novo: entrar, passar pela prova e trazer a luz de volta.",
    metas: ["Descer ao escuro sem medo", "Ver o que é mostrado", "Trazer um sinal da iniciação"],
    s: [
      { t: "A descida", lugar: "Chavín de Huántar", foco: "Entre nas galerias escuras e caminhe até a pedra sagrada. Não tenha pressa." },
      { t: "A revelação", lugar: "Os mistérios de Elêusis", foco: "Siga a procissão de tochas e entre no salão. Veja o que é mostrado." },
      { t: "O renascimento", lugar: "O Osireion de Abidos", foco: "Desça ao santuário de Osíris e saia de lá como quem renasce. Traga um sinal." }
    ] },
  { id: "vulcao", nome: "Dentro do vulcão", sub: "o fogo da Terra", ilus: "maos-chama",
    aprender: "Subir um vulcão adormecido e entrar nele, até o fogo da Terra, sem se queimar. No sonho, o fogo não queima: ensina.",
    metas: ["Chegar à boca do vulcão", "Entrar no fogo sem medo", "Sair com a força do fogo"],
    s: [
      { t: "A boca", lugar: "O topo de um vulcão adormecido", foco: "Suba a pedra escura e morna até a cratera. Olhe para dentro." },
      { t: "O fogo", lugar: "O topo de um vulcão adormecido", foco: "Desça até a lava e entre nela. Sinta o calor sem dor." }
    ] },
  { id: "everest", nome: "Subir o Everest", sub: "o mar de nuvens lá de cima", ilus: "montanha-fita",
    aprender: "A montanha mais alta do mundo, onde o ar é fino e o céu fica perto. Lá em cima, o mar de nuvens.",
    metas: ["Chegar ao acampamento", "Subir até o topo", "Ver o mar de nuvens lá de cima"],
    s: [
      { t: "A subida", lugar: "O alto do Everest", foco: "Do acampamento, entre as bandeiras de oração, suba passo a passo." },
      { t: "O topo", lugar: "O alto do Everest", foco: "Chegue ao cume e fique. Olhe o mundo inteiro." }
    ] }
];

// As civilizações para escolher (uma por semana). lugar: o alvo do oráculo, quando existe.
window.CIVILIZACOES = [
  ["O Egito", "Dormir num templo e sentir o Ba, a parte da alma que sai à noite como um pássaro com rosto humano.", "Tebas no auge do Egito"],
  ["Os maias", "Palenque e Chichén Itzá: o calendário do tempo e o céu que eles liam como um livro.", "Tikal no auge dos maias"],
  ["Os incas", "Machu Picchu e Cusco: o Sol como pai, a montanha como avó, o caminho de pedra pelos Andes.", "Cusco, o umbigo do mundo"],
  ["Os povos antigos do Peru", "Caral, a cidade mais antiga das Américas; as linhas de Nazca, que só se veem do alto; o templo de Chavín, debaixo da terra.", "Caral, a cidade mais antiga das Américas"],
  ["Tiwanaku e Puma Punku", "As pedras cortadas como máquina, perto do lago Titicaca: toque nelas e pergunte como foram feitas.", "Puma Punku"],
  ["Os astecas e Teotihuacan", "A cidade onde, diziam, os homens viravam deuses: suba a Pirâmide do Sol.", "Teotihuacan no apogeu"],
  ["Os olmecas", "As cabeças gigantes de pedra, o povo mais antigo do México: olhe nos olhos delas."],
  ["Os aborígenes da Austrália", "O Tempo do Sonho: para eles, o mundo foi sonhado antes de existir, e os caminhos dos ancestrais ainda cantam na terra."],
  ["Os dogons", "O povo do Mali que conhecia Sirius e a sua estrela companheira antes dos telescópios. Pergunte como sabiam."],
  ["Os sumérios", "A primeira escrita, as tábuas de argila e os zigurates: leia uma tábua."],
  ["A Babilônia", "Os jardins suspensos e os astrólogos que mediam o céu do alto das torres.", "A Babilônia de Nabucodonosor"],
  ["A Índia védica", "Os rishis, sábios que ouviram os textos sagrados em meditação; o Ganges ao amanhecer e o som do Om.", "A Índia dos rishis"],
  ["Os celtas e os druidas", "Os sacerdotes da floresta e das pedras: Stonehenge no solstício, o carvalho sagrado.", "Stonehenge no solstício"],
  ["Os minoicos de Creta", "O palácio de Cnossos, o labirinto e as sacerdotisas das serpentes.", "Cnossos, a Creta minoica"],
  ["A Grécia dos mistérios", "Delfos e Elêusis: os rituais secretos em que se aprendia a não temer a morte.", "O Oráculo de Delfos"],
  ["Angkor", "Os templos do Camboja engolidos pela floresta: entre no maior deles ao amanhecer.", "Angkor no apogeu"],
  ["Göbekli Tepe", "O templo mais antigo que se conhece, com 11 mil anos: os pilares com animais.", "Göbekli Tepe"],
  ["Rapa Nui", "Os moais olhando a ilha: quem os ergueu e por quê.", "Rapa Nui"],
  ["Atlântida", "A cidade do mar: pergunte o que sabiam e o que aconteceu.", "Atlântida"],
  ["Lemúria", "O continente perdido do Pacífico das tradições místicas: um povo que vivia em paz com a natureza."],
  ["Hiperbórea", "A terra do norte onde o sol nunca se punha, segundo os gregos."],
  ["A Amazônia pré-colombiana", "As cidades-jardim da floresta, ligadas por estradas, antes de 1500.", "A Amazônia pré-colombiana"],
  ["O Caminho de Peabiru", "A trilha dos guaranis do mar aos Andes.", "O Caminho de Peabiru"],
  ["O Grande Zimbábue", "O reino do ouro no sul da África e as suas muralhas de pedra.", "O Grande Zimbábue"],
  ["Mohenjo-daro", "As cidades planejadas do Vale do Indo, com uma escrita que ninguém lê.", "Mohenjo-daro, no Vale do Indo"]
];
