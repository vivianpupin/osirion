// Conteúdo do livro Arhat, de Vivian Pupin, organizado para o app.
// Blocos de texto: { p } parágrafo · { afirm, fonte } afirmação em destaque · { passos } lista numerada
// { lista } lista simples · { sub } subtítulo · { cita, autor } citação · { pergunta } pergunta para a pessoa
// Os ensinamentos do livro estão nas cápsulas diárias (capsulas.js).
window.ARHAT = (function () {
  const OUTRO_COMODO = [
    { p: "Volte para a cama e deite-se confortavelmente." },
    { p: "Feche os olhos e visualize-se caminhando em outro cômodo da sua casa, como a sala, por exemplo. Observe os objetos ao seu redor, o tapete, o cheiro do ambiente, a cor das paredes, as plantas penduradas no teto. Sinta a textura da madeira da mesa de centro, olhe atentamente todos os detalhes." },
    { p: "Essa prática treina nossa atenção para abandonar o foco no corpo físico e perceber outros planos." },
    { p: "Você pode voltar para o mesmo cômodo todas as noites para se aprofundar ainda mais. Com repetição e dedicação, você poderá expandir significativamente sua habilidade de mudar o foco de atenção e explorar diferentes estados de consciência e percepção." }
  ];

  const RESP_DOURADA = {
    k: "resp", ilus: "estrela-dourada", traco: "olho-galaxia", ico: "sol", nome: "Respiração Dourada", det: "7 respirações pelo terceiro olho",
    resp: { n: 7, inspire: "Inspire: um filamento dourado desce do sol central, penetra o terceiro olho, ilumina os olhos, o topo da cabeça e a nuca.", expire: "Expire: a energia faz o caminho de volta e libera as impurezas que bloqueiam os centros espirituais.", fim: "Todo o corpo se ilumina. Estimule a vibração das raízes extrafísicas: elas são a porta de entrada para algo totalmente novo." },
    texto: [
      { p: "Há dois grandes sóis centrais que sustentam a vida deste universo." },
      { p: "Ao inspirar profundamente, um filamento dourado desce desse centro de energia, penetra o terceiro olho (a região entre as sobrancelhas), preenche e ilumina os olhos, o topo da cabeça e a nuca." },
      { p: "Ao expirar, a energia segue o caminho de volta, liberando as impurezas que bloqueiam nossos centros espirituais." },
      { p: "Exteriorizamos a energia pelo terceiro olho, ativando as raízes do chakra frontal e promovendo a limpeza e o equilíbrio de nossa energia vital." },
      { sub: "7 respirações" },
      { p: "Após certa prática é comum sentir todo o corpo se iluminando e uma ligeira vibração das raízes extrafísicas. Estimule essas vibrações, elas são a porta de entrada para algo totalmente novo na sua existência!" }
    ]
  };

  const TESTE = { k: "teste", ilus: "olho", ico: "mao", nome: "Teste de realidade", det: "“Será que estou sonhando?” 7 a 10 vezes" };
  // Textos escritos para o app (a Vivian revisa): a atenção inteira (olhos, mente e coração) e as três forças.
  const ATENCAO = {
    k: "atencao", hora: "uma vez ao dia", ilus: "olho", traco: "mente-coracao", ico: "luz", nome: "Olhos, mente e coração", det: "A atenção inteira num ponto só",
    texto: [
      { p: "Os olhos, a mente e o coração, juntos, formam a atenção inteira. Quando os três olham para o mesmo ponto, a consciência fica firme, e é essa firmeza que você leva para dentro do sonho." },
      { p: "Sente-se confortável e feche os olhos. Leve o olhar para dentro, para o ponto entre as sobrancelhas, sem forçar." },
      { p: "Sinta a mente se acalmar ali, como uma espiral que vai se fechando até um ponto de luz." },
      { p: "Agora traga um leve sorriso para o coração e sinta o calor dele." },
      { p: "Ligue o coração ao ponto entre as sobrancelhas, como um fio de luz que sobe. Olhos, mente e coração no mesmo lugar." },
      { p: "Fique assim por alguns minutos. Quando um pensamento puxar, volte ao ponto." }
    ]
  };
  const DIALOGO = {
    k: "dialogo", hora: "numa caminhada do dia", ilus: "montanha-fita", ico: "luz", nome: "Parar o diálogo interno", det: "Caminhar em silêncio, sem nomear",
    texto: [
      { p: "Dom Juan dizia que o mundo se mantém como o conhecemos porque falamos dele o tempo todo, por dentro. Quando essa conversa para, a percepção se abre, e é nesse silêncio que se aprende a sonhar." },
      { p: "Saia para caminhar devagar, de preferência num lugar com árvores ou céu aberto." },
      { p: "Deixe os olhos levemente desfocados, olhando um pouco acima da linha do horizonte, sem fixar em nada." },
      { p: "Não dê nome ao que vê: só perceba as formas, as cores, os sons, o vento na pele." },
      { p: "Quando um pensamento começar a falar, não brigue com ele: volte à sensação dos pés tocando o chão." },
      { p: "Comece com dez minutos. Com o tempo, os intervalos de silêncio ficam maiores." }
    ]
  };
  const VER = {
    k: "ver", hora: "ao ar livre, uma vez ao dia", ilus: "fita-estrela-dourada", ico: "luz", nome: "Ver, não só olhar", det: "O olhar que abrange tudo em volta",
    texto: [
      { p: "Olhar é fixar uma coisa e dar nome a ela. Ver é perceber tudo de uma vez, sem escolher. Nos livros de Castaneda, ver é a percepção do guerreiro: direta, sem o filtro das palavras." },
      { p: "Sente-se num lugar tranquilo, com a coluna ereta, e escolha um ponto à sua frente." },
      { p: "Mantenha o olhar parado nesse ponto e, sem mexer os olhos, comece a perceber o que está nas bordas da visão: em cima, embaixo, dos lados." },
      { p: "Abra a percepção até abranger tudo ao mesmo tempo, como se os olhos ficassem largos." },
      { p: "Sinta também os sons e a temperatura do ar, tudo junto, sem dar nome." },
      { p: "Fique assim alguns minutos. No sonho, esse mesmo olhar ajuda a perceber que o cenário não é comum." }
    ]
  };
  const FORCAS = {
    k: "forcas", hora: "ao acordar", ilus: "estrela-terra", traco: "tres-forcas", ico: "espiral", nome: "As três forças", det: "Do alto, da frente e da Terra",
    texto: [
      { p: "Três forças sustentam a vida: a do universo, que vem do alto; a cósmica, que chega pela frente, no ar que respiramos; e a da Terra, que sobe do chão." },
      { p: "Sente-se numa cadeira, com a coluna ereta e os pés inteiros no chão. Mãos sobre os joelhos. Feche os olhos e respire devagar." },
      { sub: "Do alto" },
      { p: "Sinta a força do universo descendo em espiral até o topo da cabeça e entrando pela coroa." },
      { sub: "Pela frente" },
      { p: "A cada inspiração, a força cósmica entra pelo rosto, entre as sobrancelhas, e enche a cabeça de luz." },
      { sub: "De baixo" },
      { p: "A força da Terra sobe em espiral pela planta dos pés, pelas pernas, até abaixo do umbigo." },
      { p: "As três se encontram abaixo do umbigo. Dali, deixe a energia subir pelas costas até o alto da cabeça e descer pela frente do corpo, de volta ao umbigo. Faça esse círculo algumas vezes." },
      { p: "Para terminar, junte a energia abaixo do umbigo e descanse as mãos ali por alguns instantes." }
    ]
  };

  const ATOS = [
    {
      id: 0, cor: "#a9b2f0", ilus: "morro-figuras", nome: "O Início", sub: "Atravessar o véu do sono", gratis: true, capa: "noite",
      frase: "A Terra Prometida é o mundo dos sonhos.",
      momentos: [
        { quando: "Ao acordar", hora: "no dia seguinte", praticas: [
          { k: "diario", ilus: "lua", ico: "pena", nome: "Diário dos 5 minutos", det: "Sem levantar e sem abrir os olhos", texto: [
            { p: "Ao escrevermos nossos sonhos imediatamente após acordar, mostramos ao cérebro a importância de recordar as experiências do plano extrafísico, incentivando-o a não mais ocultar essa valiosa informação." },
            { sub: "Os primeiros 5 minutos após o despertar são cruciais!" },
            { p: "Não levante e nem abra os olhos. Mantenha o estado de “Corpo relaxado, mente desperta”." },
            { pergunta: "Onde eu estava? O que eu estava sentindo?" },
            { p: "Se ao acordar você ainda tiver uma imagem na mente, preste atenção nela enquanto rememora suas experiências noturnas. Force sua mente a trazer à tona qualquer informação e anote tudo: até pequenas lembranças incoerentes podem desvendar verdadeiras histórias que poderiam ser perdidas para sempre! É importante anotar imediatamente após acordar qualquer experiência que você se lembre. Não deixe para depois, pois poderá perder grandes descobertas!" },
            { p: "Se não houver qualquer lembrança, continue praticando com convicção!" },
            { p: "É nativo do ser humano a vida dual, matéria e espírito. Todos, sem exceção de nenhum, passam por atividades noturnas de desdobramento. Todos possuem um cérebro com memória ativa. Se você tem dificuldades para se recordar de seus sonhos é porque não teve estímulos para isso, portanto, apenas continue treinando!" },
            { p: "Dê importância à dimensão espiritual e receberá os doces frutos da eternidade!" }
          ] } ] },
        { quando: "Dia", hora: "uma vez ao dia, sentado", praticas: [
          { k: "raizes", ilus: "fitas", traco: "raizes", ilusFim: "maos-chama", ico: "raiz", nome: "Raízes de Cura", det: "Sentir as raízes ativas e conectadas", texto: [
            { p: "Temos raízes, linhas invisíveis, tentáculos tremeluzentes pouco opacos que saem de nossas mãos, cabeça, garganta, coração, umbigo e centros sexuais." },
            { p: "Esses filamentos sutis, parte importante de nosso corpo invisível, são usados por curandeiros para penetrar em outros corpos, curar e manipular energia." },
            { p: "Quando as raízes estão ativas, sente-se uma leve vibração ou sensação de amortecimento na região: é um sinal de que aquele centro de energia está em funcionamento!" },
            { p: "O meio em que vivemos nos doa energia todo o tempo e preenche buracos e vazios do nosso corpo. Nós absorvemos continuamente a energia luminosa da natureza e do meio." },
            { p: "Saber recarregar-se intencionalmente de energia vital faz com que não precisemos absorver a energia do meio e de pessoas ao nosso redor! É comum tentarmos preencher esse esgotamento com compulsões físicas e mentais, ou apegos emocionais." },
            { sub: "Ative suas raízes agora!" },
            { p: "Aproxime suas mãos, sinta suas raízes dançando entre si como línguas de fogo que se entrelaçam! Brinque e dance com elas, ative o seu poder sutil." }
          ] } ] },
        { quando: "Noite", hora: "ao deitar", praticas: [
          { k: "noite", ilus: "meditacao-fita", traco: "tensoes", ico: "lua", nome: "Corpo relaxado, mente desperta", det: "Encontre o seu nevoeiro", audio: true, texto: [
            { p: "Ao deitar-se, inicie limpando sua mente e respire profundamente para relaxar todo o corpo. Foque sua atenção na respiração e na planta dos pés. Permita que os pensamentos fluam livremente, sem se prender a eles. Se uma ideia intrusiva surgir, simplesmente comande sua consciência:" },
            { afirm: "Vá além disso… Vá além disso…" },
            { p: "Continue com essa concentração e observe enquanto seu corpo se entrega ao sono gradualmente. Esse estado é conhecido como “Corpo relaxado, mente desperta”, no qual você atravessa o véu do sono conscientemente, mantendo sua consciência ativa e presente durante o processo de adormecimento." },
            { p: "Apenas observe e mantenha-se quieto: ao retirar a atenção dos sentidos físicos, os sentidos espirituais são ativados." },
            { p: "Estamos tão acostumados a nos lançar na inconsciência do sono que é preciso treino para cruzar a ponte entre os mundos!" },
            { p: "Durante o trajeto, é comum sentirmos vibrações inesperadas em nosso corpo, ouvirmos zumbidos, vozes (até chamando nosso nome!), e sentir movimentos involuntários! Todos esses sintomas denunciam que você está prestes a passar para o outro lado, pois já está percebendo os sinais da nova realidade! Nessa hora, o que se move é seu corpo espiritual; o que você ouve vem de seus ouvidos extrafísicos! Tudo a partir daí é uma descoberta!" },
            { p: "À medida que seu corpo se desliga, imagens começam a se formar em sua tela mental: são as Imagens Hipnagógicas, uma mistura de criações da sua mente. Conforme essas imagens surgem, estimule-as concentrando-se nelas para que se tornem mais vívidas e detalhadas." },
            { p: "Nesse estágio, em um mar de cores e formas, esteja atento para reconhecer quando uma esfera de luz começar a surgir e ocupar todo o seu campo visual. Esse é o seu limiar, o sinal de que está prestes a atravessar para o outro lado, como um nevoeiro luminoso que indica a entrada para uma nova realidade." },
            { p: "Concentre toda a sua atenção no nevoeiro e continue respirando profundamente até adormecer." },
            { pergunta: "Qual é a cor do seu nevoeiro?" }
          ] } ] }
      ]
    },
    {
      id: 1, cor: "#9d93c9", ilus: "figura-descendo", nome: "Primeiro Ato", sub: "Captar energia cósmica e desobstruir os centros de energia", gratis: true, capa: "noite",
      frase: "Eu sou consciência além deste corpo.",
      intro: "Para sutilizar nossa vibração vamos reativar as raízes receptoras do corpo! Essa prática não apenas ativa nossa memória, mas também nos aproxima gradualmente de nossos conselheiros espirituais.",
      momentos: [
        { quando: "Ao acordar", hora: "primeiros 5 min", praticas: [
          { k: "diario", ico: "pena", nome: "Diário dos 5 minutos", det: "Onde eu estava? O que eu sentia?", irDiario: true } ] },
        { quando: "Dia", hora: "ao amanhecer e no pôr do sol", praticas: [ RESP_DOURADA, TESTE ] },
        { quando: "Noite", hora: "ao deitar", praticas: [
          { k: "noite", ilus: "fita-estrela", ico: "lua", nome: "Preparando o ambiente", det: "A chuva no quarto e a afirmação", audio: true, texto: [
            { afirm: "Eu sou consciência além deste corpo.\nPor isso, posso perceber o que existe além do mundo dos sentidos.\nAbro-me para expandir, explorar e compreender as forças sutis que me atravessam,\ne para usá-las com sabedoria, para o meu bem e o de quem eu amo.\nChamo para perto de mim os guias e conselheiros de jornada\ncuja luz e sabedoria me conduzem com amor.\nQue nada menor do que a minha verdade me alcance nesta noite.\nEu sou consciência além deste corpo.", fonte: "Afirmação" },
            { passos: [
              "Imagine uma chuva caindo em seu quarto, limpando toda a atmosfera ao seu redor.",
              "Leia a afirmação acima e deite-se na posição supino (barriga para cima).",
              "Concentre-se na cor do seu nevoeiro e deixe-se envolver por ele.",
              "Repita mentalmente “Eu sou consciência além deste corpo” enquanto se entrega às marés do sono.",
              "Lembre-se de anotar todas as experiências que recordar."
            ] },
            { p: "A folha em branco a ser preenchida se torna uma janela pela qual se enxergam as infinitas possibilidades do seu Ser." }
          ] } ] }
      ]
    },
    {
      id: 2, cor: "#9dc1dc", ilus: "figura-cruz", nome: "Segundo Ato", sub: "Cair no sono consciente", capa: "fios",
      frase: "Ao cair no sono estou consciente.",
      momentos: [
        { quando: "04:00", hora: "despertar no meio da noite", praticas: [
          { k: "madrugada", ilus: "fita-estrela-lilas", ico: "espiral", nome: "Nirvana Shatakam", det: "Testa no joelho e o outro cômodo", audio: true, texto: [
            { p: "Sente-se na postura de lótus, com as pernas cruzadas, e curve o corpo para a frente, colocando a testa sobre o joelho esquerdo." },
            { p: "Respire profundamente e visualize a raiz do seu terceiro olho brilhando intensamente, enquanto a energia da Terra circula por todo o seu corpo, nutrindo-o e fortalecendo-o." },
            { p: "Repita algumas vezes e sente-se naturalmente." },
            { afirm: "Eu sou desprovido de dualidade\nMinha forma é sem forma\nEu existo em todos os lugares\nImpregnando todos os sentidos\nEu não sou nem apegado, nem livre, nem cativo,\nEu sou a fôrma da consciência\nEu sou o Espírito Livre.", fonte: "Nirvana Shatakam" }
          ].concat(OUTRO_COMODO) } ] },
        { quando: "Dia", hora: "ao longo do dia", praticas: [
          Object.assign({}, RESP_DOURADA, { det: "7 vezes" }), TESTE ] },
        { quando: "Noite", hora: "ao deitar", praticas: [
          { k: "noite", ilus: "figura-fio", ico: "lua", nome: "Estou consciente", det: "Afirmação em voz alta e o nevoeiro", audio: true, texto: [
            { p: "Deitado, afirme em voz alta e em seguida mentalmente:" },
            { afirm: "Ao cair no sono estou consciente." },
            { p: "Encontre o nevoeiro de passagem para o outro lado e estimule para que essa visão se mantenha em sua tela mental." },
            { p: "Quando estiver pegando no sono, não se deixe perder a consciência, e sim, acentue o impacto emocional das afirmações!" },
            { afirm: "Estou consciente." },
            { p: "A intensidade deste comando mostra seu forte comprometimento pessoal, gerando resultados poderosos." },
            { p: "Repita até adormecer." }
          ] } ] }
      ]
    },
    {
      id: 3, cor: "#e69a84", ilus: "montanha-fita", nome: "Terceiro Ato", sub: "A chama da vela e o Dragão", capa: "fios",
      frase: "Eu tenho clareza do plano astral.",
      momentos: [
        { quando: "04:00", hora: "despertar no meio da noite", praticas: [
          { k: "madrugada", ilus: "maos-chama", ico: "vela", nome: "Chama da vela", det: "Estou leve e posso flutuar até o teto", audio: true, texto: [
            { passos: [
              "Acenda uma vela e posicione-se confortavelmente.",
              "Concentre sua atenção na chama da vela, olhando-a fixamente.",
              "Ao inspirar, visualize a energia da chama penetrando seu terceiro olho, ativando suas raízes e envolvendo toda a sua coroa, descendo, então, por todo o seu corpo.",
              "Mantenha os olhos abertos, fixos na vela, enquanto traz toda a sua presença ao Agora."
            ] },
            { afirm: "Todo o meu Ser simplesmente está\nno mesmo instante em que se queima a chama desta vela.", fonte: "Afirmação" },
            { p: "Volte para a cama e deite-se normalmente, mentalizando que está caminhando em outro cômodo da casa com o seu corpo sutil." },
            { p: "Afirme:" },
            { afirm: "Estou leve e posso flutuar até o teto." }
          ] } ] },
        { quando: "Dia", hora: "ao longo do dia", praticas: [
          { k: "dragao", ilus: "figura-espiral", traco: "espiral-coroa", ico: "sol", nome: "Respiração do Dragão", det: "O Estado Vibracional",
            resp: { n: 7, segura: true, inspire: "Inspire: a energia do centro da Terra sobe pela coluna, pelo umbigo, coração e garganta, ilumina a pineal, o terceiro olho e a coroa, e sai em direção ao Sol central.", segurar: "Não respire ainda. Sinta o esvaziamento e a liberdade.", expire: "Expire: a energia desce pelo terceiro olho, olhos, coroa e pineal, pela coluna, ativando cada centro, até voltar à Terra.", fim: "Estado vibracional: todos os centros ativos, o corpo astral mais solto." },
            texto: [
              { p: "Ao inspirar, visualize a energia do centro da Terra subindo pela sua coluna vertebral, passando pelo Chakra Umbilical, pelo Chakra Cardíaco e pelo Chakra Laríngeo, iluminando os cristais da glândula Pineal na nuca, o Terceiro Olho e a coroa da cabeça, e saindo para fora do seu corpo em direção ao Sol central." },
              { p: "Não respire ainda. Segure por alguns instantes e sinta a sensação de esvaziamento e liberdade da respiração." },
              { p: "Ao expirar, permita que a energia desça, fazendo o caminho de volta pelo Terceiro Olho, pelos olhos, coroa, glândula Pineal, descendo então pela coluna vertebral e ativando todos os centros de energia ao longo do caminho, até retornar à Terra." },
              { p: "Essa prática é conhecida por criar o Estado Vibracional, ativando todos os centros energéticos do corpo e favorecendo a soltura do corpo astral, o que pode contribuir para experiências mais profundas durante a meditação ou práticas de viagem astral." }
            ] },
          TESTE ] },
        { quando: "Noite", hora: "ao deitar", praticas: [
          { k: "noite", ilus: "figura-salto", ico: "lua", nome: "O outro cômodo", det: "Caminhar com o corpo fluídico", audio: true, texto: [
            { p: "Deitado, afirme em voz alta e em seguida mentalmente:" },
            { afirm: "Eu tenho clareza do plano astral." },
            { p: "Visualize-se caminhando em outro cômodo da sua casa, manipulando objetos e interagindo com o ambiente ao seu redor." },
            { p: "Sinta cada passo que você dá, o toque dos seus pés no chão e o respirar tranquilo e fresco da noite." },
            { p: "Observe os detalhes desse novo ambiente, absorvendo cada aspecto visual e sensorial." },
            { p: "Concentre sua mente inteiramente nesse local e não pense jamais em seu corpo físico." },
            { p: "Permita-se ser transportado para o seu corpo fluídico através da intenção e mantenha essa concentração firmemente até cair no sono." }
          ] } ] }
      ]
    },
    {
      id: 4, cor: "#f3d58b", ilus: "fita-estrela-dourada", nome: "Quarto Ato", sub: "A luz azul e o banho da pineal", capa: "noite",
      frase: "Sou um ser multidimensional.",
      momentos: [
        { quando: "04:00", hora: "despertar no meio da noite", praticas: [
          { k: "madrugada", ilus: "figura-mergulho", ico: "luz", nome: "Que a paz possa inundar minha alma", det: "O círculo de luz azul", audio: true, texto: [
            { afirm: "Que a paz possa inundar minha alma\nDe dentro, da semente, a claridade se espalhe para as periferias do meu corpo\nQue o silêncio possa acalmar a respiração e a tornar profunda\nComo um túnel a ser seguido rumo à Verdade.\nQue eu ouça meu nome de criador\nQue de uma vez por todas possa entender\nQue aquilo que se apresentar a mim é todo e parte de mim\nQue eu esteja pronto e nada me passe pelas mãos\nQue nesta jornada os dragões não possam me alcançar\nE que as prisões não possam jamais me enclausurar\nQue eu me inunde da certeza de que eu sou a resposta.\nQue eu sinta o vibrante som do éter como lembrete do caminho de volta\nE me preencha com a chave que dele ressoa em meu ser.", fonte: "Afirmação" },
            { p: "Ao voltar para a cama, deite-se em posição supina." },
            { p: "Visualize uma luz azul brilhante sobre o seu chakra coronário. Essa luz desce suavemente pela sua testa, ativando seus olhos e o terceiro olho, iluminando a glândula pineal e descendo pela garganta, coração, estômago, umbigo, órgãos sexuais e espalhando-se por suas pernas e pés." },
            { p: "Conforme a luz alcança seus pés, ela inicia o caminho de volta, subindo novamente pelo seu corpo e repetindo o processo." },
            { p: "Visualize esse círculo de luz até adormecer, procurando prestar atenção ao que aparecer no nevoeiro." }
          ] } ] },
        { quando: "Dia", hora: "ao acordar e no pôr do sol", praticas: [
          { k: "maos", ilus: "estrela-sol", ico: "sol", nome: "Mãos para o céu", det: "Captar a energia solar", texto: [
            { p: "Com as mãos esticadas na direção do céu, concentre-se em ativar as raízes das suas mãos e capte a energia solar com a intenção de preencher todos os seus corpos, tanto o físico quanto os extrafísicos." },
            { p: "Ao inspirar e expirar lentamente, permita-se sentir a sensação de ativação conforme a energia solar flui para dentro de você." },
            { p: "Visualize essa energia fluindo através de cada célula do seu corpo, nutrindo-o e fortalecendo-o em todos os níveis: físico, mental, emocional e espiritual. Essa prática pode trazer uma sensação de revitalização e conexão com a energia vital ao seu redor." }
          ] },
          TESTE,
          { k: "banho", ilus: "rio", ico: "agua", nome: "Durante o banho", det: "A água entra pela nuca", texto: [
            { passos: [
              "Posicione-se de costas para o chuveiro, permitindo que a água caia suavemente na região da nuca.",
              "Visualize que a água entra pela nuca e sai pelo seu terceiro olho.",
              "Concentre-se na ideia de que essa água está realizando uma limpeza profunda e desobstrução da sua glândula pineal, removendo qualquer bloqueio ou impureza que possa estar presente."
            ] },
            { p: "Essa prática combina a ação física do banho com a visualização e a intenção de limpeza energética, promovendo uma sensação de renovação e clareza mental." }
          ] } ] },
        { quando: "Noite", hora: "ao deitar", praticas: [
          { k: "noite", ilus: "figura-dourada", ico: "lua", nome: "Luz dourada", det: "Sou um ser multidimensional", audio: true, texto: [
            { p: "Deite-se na posição supina e respire lentamente, permitindo que o frescor da noite penetre suavemente seus pulmões. Conforme você inspira, visualize uma luz dourada irradiando de dentro de você, preenchendo todo o seu corpo através do ar que entra." },
            { p: "Sinta essa luz dourada nutrindo cada célula, trazendo uma sensação de calor e energia revitalizante. Deixe-se envolver por essa luz, permitindo que ela promova um estado de relaxamento profundo e renovação interior." },
            { p: "Repita mentalmente até dormir:" },
            { afirm: "Sou um ser multidimensional." }
          ] } ] }
      ]
    },
    {
      id: 5, cor: "#8cc6c7", ilus: "estrela-cadente", nome: "Quinto Ato", sub: "Sair do corpo", capa: "fios",
      frase: "Agora eu me separo facilmente do meu corpo e estou consciente.",
      momentos: [
        { quando: "04:00", hora: "despertar no meio da noite", praticas: [
          { k: "madrugada", ilus: "figura-voo", traco: "corpo-de-luz", ico: "espiral", nome: "Hermes Trismegisto", det: "Espiral da coroa e os comandos", audio: true, texto: [
            { afirm: "Sai para fora do corpo,\nAtravessa o tempo,\nTorna-te eternidade;\nReconhece-te por imortal,\nCapaz de tudo conceber\nE tudo fazer;\nSê mais alto do que toda altura,\nMais profundo do que toda profundeza;\nSê ao mesmo tempo\nTodas as partes do mundo;\nReúne num abraço todos os ciclos,\nTodas as medidas e todas\nAs extensões e, então,\nPoderás compreender a verdadeira eternidade: Deus", fonte: "Hermes Trismegisto" },
            { p: "Sente-se em um local confortável e concentre-se no seu chakra coronário, no topo da cabeça. Enquanto expira e inspira suavemente, visualize a energia nesse chakra movimentando-se em espiral, começando a partir do topo da sua cabeça." },
            { p: "A energia da sua coroa segue essa espiral ascendente, subindo em direção ao infinito e se perdendo na vastidão do universo. Conforme você continua a respirar de forma consciente, sinta essa energia expandindo-se e conectando-se com as energias mais elevadas." },
            { sub: "Repita esse movimento em espiral sete vezes." },
            { p: "Essa prática pode promover uma sensação de elevação espiritual e conexão com planos superiores de consciência." },
            { p: "Volte para a cama e deite-se confortavelmente em posição supina. Permita-se relaxar profundamente e visualize todo o seu corpo sendo preenchido por uma luz intensa que vem de dentro para fora." },
            { p: "Concentre-se em afastar-se do seu corpo físico enquanto mantém essa visualização e sensação de luminosidade. Não pense mais no seu corpo físico e evite mover-se." },
            { p: "Com convicção e firmeza, dê o comando mental para se desligar do corpo físico e explorar outras dimensões ou planos de existência. Mantenha uma atitude positiva e experimente vários comandos:" },
            { lista: ["“Agora vou até a porta”", "“Agora flutuo até o teto”", "“Agora estou no meu corpo sutil”", "“Agora eu me separo facilmente do meu corpo e estou consciente”"] },
            { p: "Anote os resultados." }
          ] } ] },
        { quando: "Dia", hora: "ao acordar e no pôr do sol", praticas: [
          { k: "pilar", ilus: "figura-estrela", traco: "corpo-eletrico", ico: "luz", nome: "Pilar de luz", det: "Azul claro e pulsante, várias vezes ao dia", texto: [
            { p: "Em pé ao ar livre, visualize um pilar de luz descendo dos céus e penetrando todos os seus corpos, preenchendo-os com uma luz pulsante de cor azul clara. Sinta essa luz fluindo e expandindo-se por todo o seu ser." },
            { p: "Respire profundamente e aguarde a ativação dos seus chakras (sensações de formigamento) enquanto permanece conectado com essa luz pulsante. Permita que a energia circule livremente, ativando e equilibrando cada um dos seus centros energéticos ao longo do corpo. Essa prática pode trazer uma sensação de clareza, harmonia e vitalidade para o seu ser." },
            { p: "(Pode ser feita várias vezes ao dia.)" }
          ] },
          TESTE ] },
        { quando: "Noite", hora: "ao deitar", praticas: [
          { k: "noite", ilus: "figura-deitada", ico: "lua", nome: "O som do Om", det: "Até o zumbido do plano astral", audio: true, texto: [
            { passos: [
              "Deite-se com o corpo totalmente relaxado e respire profundamente.",
              "Comece a entoar mentalmente o mantra “Om” em um ritmo confortável para você.",
              "Concentre-se em sutilizar sua percepção, permitindo que o som do mantra se propague e envolva todo o seu ser.",
              "Afunde-se no som, mergulhando profundamente na frequência sonora do “Om”.",
              "À medida que você continua entoando o mantra, permita-se entrar cada vez mais na vibração do som até que você comece a perceber o zumbido característico da vibração do plano astral.",
              "Esqueça completamente o seu corpo físico e concentre-se firmemente em permanecer dentro do som do “Om”, mantendo-se conectado com essa frequência vibracional mais elevada."
            ] },
            { p: "Os Maias tinham práticas espirituais que envolviam o uso de sons e vibrações para acessar estados de consciência expandida e realizar viagens astrais. O cantar das cigarras era um dos elementos naturais que eles consideravam propícios para essa finalidade. Ao se concentrarem no som das cigarras e mergulharem profundamente na vibração desse som, transcendiam a realidade física e exploravam outros planos de existência." },
            { cita: "A alma deve alargar-se sobre abismos cosmogônicos enquanto o corpo executa seus deveres diários!", autor: "Sri Yukteswar" }
          ] } ] }
      ]
    }
  ];

  const ALVOS = [
    { curto: "O Everest", texto: "Quero ir para o Everest, aonde a vista só alcança neve!" },
    { curto: "Me curar", texto: "Quero me curar." },
    { curto: "O Egito antigo", texto: "Quero conhecer o antigo Egito, andar pelas pirâmides na época em que o império era vivo! Descobrir seus segredos! Meus pés caminham pelas areias amareladas do deserto, ao fundo vejo o sol baixo, a civilização em seu auge!" },
    { curto: "A Lua", texto: "Ir para a Lua, caminhar em seu solo, explorar o que tem em sua superfície! Qual é a vista da Lua? Algum ser vive lá? Como é o espaço? Como sinto meu corpo? É frio?" },
    { curto: "Os Sadhus dos Himalaias", texto: "Conhecer os Sadhus que meditam nos Himalaias, trazer um ensinamento deles." },
    { curto: "Sirius", texto: "Viajar pra Sirius, conhecer outra galáxia!" },
    { curto: "O fundo do mar", texto: "Quero nadar com os grandes animais do fundo do mar. Baleias e criaturas marinhas desconhecidas que só vivem lá, bem no fundo negro do oceano!" }
  ];

  // Viagens guiadas: práticas da noite que valem em qualquer ato (escritas para o app, a Vivian revisa).
  const VIAGENS = [
    {
      k: "rio", ilus: "estrela-cadente", traco: "espiral-galaxia", ico: "agua", nome: "O Rio dos Espíritos", det: "Lançar-se na Via Láctea", audio: true,
      texto: [
        { p: "Muitos povos viram na Via Láctea um rio. Os incas a chamavam de Mayu, o rio do céu. Os tupis, de Tapi’i rapé, o caminho da anta. Para os lakota, é o caminho por onde os espíritos viajam. Os egípcios viam nela o corpo estrelado de Nut, e um Nilo no céu." },
        { sub: "Antes de começar" }, { p: "Deite de barriga para cima, num quarto escuro. Esta viagem é para a beira do sono: você vai adormecer dentro dela." },
        { passos: [
          "Respire devagar: inspire contando até quatro, expire contando até seis. Faça isso dez vezes.",
          "A cada expiração, o corpo afunda na cama e você fica mais leve.",
          "Imagine o teto se abrindo. Acima de você, o céu da noite, e atravessando o céu inteiro, a faixa branca da Via Láctea.",
          "Suba devagar até a margem desse rio de estrelas. Sinta a luz fria no rosto e escute o som dele, como água correndo longe.",
          "Agora lance-se. Mergulhe no rio e deixe a correnteza te levar.",
          "Diga por dentro: “Leve-me aonde eu preciso ir.” Não escolha o destino. O rio sabe.",
          "Observe onde a correnteza te deixa. Fique nessa imagem e deixe o sono vir ali."
        ] },
        { afirm: "Eu me entrego ao Rio dos Espíritos e desperto do outro lado." },
        { p: "Amanhã cedo, antes de abrir os olhos, pergunte: onde o rio me deixou?" }
      ]
    },
    {
      k: "sair", ilus: "salto-figura", ico: "espiral", nome: "Sentir o corpo sair", det: "Respirar, relaxar e se soltar", audio: true,
      texto: [
        { p: "Esta prática reúne o que os grandes viajantes ensinam, como William Buhlman e Robert Monroe: o corpo dorme, a consciência fica, e a intenção firme leva para fora." },
        { sub: "Respirar e relaxar" }, { passos: [
          "Deite de barriga para cima. Inspire em quatro tempos, expire em seis. Dez vezes.",
          "Solte o corpo dos pés à cabeça: pés, pernas, quadril, barriga, peito, ombros, braços, pescoço, rosto. Ele fica pesado, como areia molhada.",
          "Não se mexa mais. Se coçar, deixe passar."
        ] },
        { sub: "Tirar a atenção do corpo" }, { passos: [
          "Sinta o corpo inteiro como um bloco pesado, lá embaixo.",
          "Agora leve a atenção um pouco acima do peito, como se você estivesse alguns centímetros acima da pele.",
          "Perceba o espaço ao redor: acima da cabeça, dos lados, atrás. Perceba mais o espaço do que o corpo."
        ] },
        { afirm: "Agora eu estou fora do corpo." },
        { sub: "Se as vibrações vierem" }, { passos: [
          "Formigamento, zumbido, ondas elétricas, sensação de cair ou de crescer: é a ponte. Não tenha medo e não ajude. Só observe e deixe crescer.",
          "Quando as ondas estiverem fortes, diga por dentro: “Agora!”",
          "Saia de um só jeito, sem pensar muito: role para o lado, levante como névoa ou flutue até o teto.",
          "Fora do corpo, afaste-se do quarto. Se a visão estiver turva, peça: “Clareza, agora!”"
        ] },
        { p: "Se não sair, tudo bem. Adormeça repetindo a afirmação. Muitas vezes a saída vem mais tarde, de madrugada." }
      ]
    }
  ];

  // Uma técnica antes de dormir para cada noite, das mais simples às mais avançadas (avança com os dias da jornada). Escritas para o app, a Vivian revisa.
  const NOITE = [
    { nome: "A frase que abre a porta", somSug: "tacas", afirm: ["Esta noite eu percebo que estou sonhando.", "Quando algo estranho acontecer, eu desperto."], de: "Stephen LaBerge", ilus: "estrela-cadente",
      texto: "Esta técnica vem de Stephen LaBerge, pesquisador do sono na Universidade Stanford, nos anos 1980. Ele a chamou de MILD, a indução do sonho lúcido pela memória.\n\nEla usa a mesma memória que faz você lembrar de passar no mercado na volta do trabalho. Você combina consigo mesmo uma tarefa para o futuro: perceber que está sonhando. A mente leva para a noite a última intenção firme do dia, e no sonho essa lembrança pode acender.\n\nO obstáculo comum é repetir a frase no automático, pensando em outra coisa. A frase só funciona quando você quer de verdade o que diz. Os resultados costumam aparecer depois de algumas noites seguidas.",
      passos: ["Deite, feche os olhos e respire devagar algumas vezes, até o corpo soltar.","Lembre um sonho recente. Se não lembrar de nenhum, invente uma cena de sonho simples.","Procure nessa cena algo estranho, que só acontece em sonho: um lugar que muda, uma pessoa que já morreu, um objeto fora do lugar.","Agora veja a si mesmo dentro dessa cena, notando o detalhe estranho e percebendo: “Isto é um sonho.”","Repita devagar, com vontade: “Na próxima vez que eu estiver sonhando, vou perceber que estou sonhando.”","Adormeça segurando essa intenção, sem pensar em mais nada. Se perceber que se distraiu, volte para a frase.","Se acordar no meio da noite, lembre o sonho que acabou de ter e faça os passos de novo: é a hora em que a técnica mais funciona."] },
    { nome: "Procure as suas mãos", somSug: "mata", afirm: ["Quando eu vir as minhas mãos, eu desperto.", "Consciência, agora!"], de: "Dom Juan, nos livros de Castaneda", ilus: "maos-chama",
      texto: "Nos livros de Carlos Castaneda, Dom Juan dá ao aprendiz uma primeira tarefa para o sonho: encontrar as próprias mãos. O exercício aparece em Viagem a Ixtlan, de 1972.\n\nNo sonho, as coisas passam e a atenção vai atrás delas, sem parar em nada. As mãos são um ponto fixo, que você conhece muito bem. Quando você se lembra de procurar as mãos e olha para elas, a atenção para, e nesse instante você percebe que está sonhando.\n\nNo começo, as mãos podem aparecer estranhas, com dedos a mais ou mudando de forma. Isso é normal. Olhe por pouco tempo e depois olhe para outra coisa, para a cena não se desfazer.",
      passos: ["Antes de deitar, olhe as suas mãos por um minuto, com calma: as linhas, as unhas, o formato dos dedos.","Diga por dentro, com firmeza: “Hoje eu vou ver as minhas mãos no sonho.”","Deite, feche os olhos e imagine as mãos na sua frente, do jeito que acabou de vê-las.","Continue com a imagem das mãos até adormecer. Se a mente fugir, traga as mãos de volta.","No sonho, se encontrar as mãos, olhe para elas por um instante e depois para a cena em volta. Volte às mãos sempre que a cena começar a sumir.","Se acordar sem ter lembrado das mãos, anote o sonho e repita o pedido antes de voltar a dormir. Algumas pessoas levam semanas até a primeira vez."] },
    { nome: "O sankalpa", somSug: "sono", afirm: ["Eu sou consciência além deste corpo.", "Ao cair no sono, eu permaneço consciente.", "Eu sou mais do que o meu corpo físico."], de: "Yoga Nidra", ilus: "figura-deitada",
      texto: "Sankalpa é uma palavra do sânscrito que quer dizer resolução, intenção firme. É uma parte central da Yoga Nidra, a prática do sono yóguico.\n\nNa beira do sono, a mente fica mais aberta e menos crítica. Uma frase curta, plantada nesse momento, entra mais fundo do que durante o dia, como uma semente na terra molhada. Por isso a tradição pede que a frase seja curta, no presente e sempre a mesma.\n\nTrocar de frase toda noite enfraquece a prática. Escolha uma e fique com ela por semanas. O efeito vem com a repetição.",
      passos: ["Antes de deitar, escolha uma frase curta, no presente, como se já fosse verdade. Por exemplo: “Eu desperto dentro dos meus sonhos.”","Deite, feche os olhos e respire devagar até sentir o corpo pesado.","Repita a frase três vezes, por dentro, com calma e convicção. Sinta o que ela diz enquanto repete.","Depois solte a frase e deixe o sono chegar.","Use a mesma frase noite após noite, sem trocar.","Se acordar de madrugada, repita a frase mais três vezes antes de voltar a dormir."] },
    { nome: "Recapitular o dia", somSug: "tacas", afirm: ["Esta noite eu me lembro de tudo."], de: "Dom Juan, nos livros de Castaneda", ilus: "figura-fio",
      texto: "Nos livros de Castaneda, Dom Juan dá grande importância à recapitulação: relembrar a própria vida, cena por cena.\n\nIr do fim do dia para o começo obriga a mente a trabalhar com atenção, porque ela não está acostumada a esse caminho. Esse treino de lembrar com precisão é o mesmo que você usa para guardar os sonhos ao acordar. E as cenas revistas sem julgamento deixam de pesar, o que também ajuda a dormir.\n\nÉ comum adormecer no meio do caminho, antes de chegar à manhã. Isso faz parte. Com a prática, você vai mais longe.",
      passos: ["Deitado, de olhos fechados, lembre a última coisa que fez antes de deitar.","Volte para a cena anterior, e para a anterior a ela, como quem rebobina um filme.","Em cada cena, veja onde você estava, com quem e o que sentiu. Não julgue: só olhe.","Se uma cena pesar, respire fundo, solte o ar devagar e siga para a cena anterior.","Continue até chegar ao momento em que acordou de manhã.","Se pegar no sono no meio, tudo bem. Na noite seguinte, tente ir um pouco mais longe."] },
    { nome: "A caixa das preocupações", somSug: "chuvabin", afirm: ["Só o que é da luz me alcança nesta noite."], de: "Robert Monroe", ilus: "figura-cruz",
      texto: "Robert Monroe, pesquisador americano da experiência fora do corpo, ensinava este exercício como preparação nos programas do Instituto Monroe.\n\nOs pensamentos do dia prendem a consciência ao corpo. Quando você deita pensando nas contas ou numa conversa difícil, a mente fica girando nesses assuntos e não se solta. A caixa dá à mente um lugar seguro para deixar tudo isso. Tudo continua lá: você só guarda por uma noite.\n\nAlgumas preocupações voltam depois de guardadas. Quando isso acontecer, coloque de novo na caixa, sem irritação.",
      passos: ["Deitado, de olhos fechados, imagine uma caixa forte ao lado da cama, com uma tampa pesada.","Pense na primeira preocupação do dia. Dê a ela uma forma, um papel ou uma pedra, e coloque dentro da caixa.","Faça o mesmo com cada preocupação, uma a uma, até não lembrar de mais nenhuma.","Feche a tampa e escute o som dela fechando. Diga por dentro: “Amanhã eu pego de volta.”","Respire fundo e sinta o corpo mais leve.","Se uma preocupação voltar à mente, guarde de novo na caixa e feche a tampa. Repita quantas vezes for preciso."] },
    { nome: "So Ham", somSug: "tacas", afirm: ["O meu corpo dorme; eu permaneço desperto."], de: "tradição do yoga", ilus: "espiral-figura",
      texto: "So Ham é um mantra da tradição do yoga. Quer dizer “eu sou Aquilo”: eu sou parte do todo. A tradição o chama de ajapa japa, o mantra que se repete sozinho, porque o som da respiração já lembra essas duas sílabas.\n\nVocê não precisa falar nada. Só escuta “So” quando o ar entra e “Ham” quando o ar sai. A mente fica presa a um fio simples e calmo, e o pensamento solto diminui. O corpo adormece e a atenção fica junto ao fio.\n\nA mente vai fugir muitas vezes. Cada vez que você nota e volta, a prática se fortalece.",
      passos: ["Deite de barriga para cima, feche os olhos e deixe a respiração no ritmo natural.","Ao inspirar, ouça por dentro o som “So”.","Ao expirar, ouça por dentro o som “Ham”.","Não controle o ar. Deixe que ele venha e vá sozinho, e acompanhe com o som.","Se perceber que se perdeu num pensamento, volte no próximo “So”, sem se cobrar.","Continue até adormecer. Se acordar de madrugada, retome o mantra para voltar a dormir com a atenção acesa."] },
    { nome: "O som do AUM", somSug: "tempo", afirm: ["Eu sou luz, e a luz não dorme."], de: "Mandukya Upanishad", ilus: "estrela-sol",
      texto: "A Mandukya Upanishad é a mais curta das Upanishads, os textos antigos da Índia, com apenas doze versos. Ela ensina que o AUM tem três partes, e cada uma corresponde a um estado: o A é a vigília, o U é o sonho, o M é o sono profundo.\n\nO silêncio que vem depois do M é o quarto estado, chamado turiya: a consciência que fica acordada através dos três. Entoar o AUM antes de dormir é um jeito de lembrar essa consciência que atravessa a noite inteira.\n\nO som deve ser lento e confortável. O mais importante da prática é o silêncio depois do som.",
      passos: ["Sente-se na cama ou deite de barriga para cima, com as costas retas.","Inspire fundo e entoe o AUM bem devagar, num só fôlego.","Sinta o A vibrar no peito, o U na garganta e o M na cabeça, com os lábios fechados.","Faça três vezes, sem pressa.","Depois fique em silêncio, ouvindo o vazio que vem em seguida. Fique nele até o sono chegar.","Se a mente voltar a pensar, entoe mais um AUM por dentro, sem voz, e volte ao silêncio."] },
    { nome: "Pedir um sonho", somSug: "mar", afirm: ["Eu sou um espírito que atravessa os mundos."], de: "os templos de incubação", ilus: "morro-figuras",
      texto: "Por milhares de anos, no Egito, na Grécia e em outros lugares, quem buscava uma resposta ia dormir num templo e pedia um sonho. Essa prática se chama incubação.\n\nUma pergunta clara, feita antes de dormir, orienta a mente durante a noite. Os sonhos costumam trazer o que ocupou você antes de deitar. Quando você escolhe esse assunto com cuidado, aumenta a chance de sonhar com ele e de lembrar.\n\nA resposta nem sempre vem na primeira noite, e às vezes vem de um jeito inesperado. Repita o mesmo pedido por alguns dias.",
      passos: ["Antes de deitar, escreva uma pergunta curta e clara no diário.","Leia a pergunta em voz baixa, uma vez, devagar.","Deite e peça: “Que a resposta venha em sonho, e que eu esteja desperto para recebê-la.”","Adormeça pensando na pergunta, sem tentar responder.","Ao acordar, antes de se mexer, lembre o que sonhou e anote ao lado da pergunta.","Se não lembrar de nada, anote isso também e faça o mesmo pedido na noite seguinte."] },
    { nome: "A luz em Vishuddha", somSug: "tacas", afirm: ["Eu sou um ser multidimensional."], de: "yoga dos sonhos tibetana", ilus: "fita-estrela-lilas",
      texto: "Esta prática vem da yoga dos sonhos tibetana, ensinada no Ocidente por Tenzin Wangyal Rinpoche no livro The Tibetan Yogas of Dream and Sleep, de 1998. Nessa tradição, a garganta é o centro do sonho. É o mesmo lugar que, na Índia, se chama Vishuddha, o chakra da garganta.\n\nA atenção pousada num ponto do corpo, com uma imagem simples, mantém a mente acesa enquanto o corpo adormece. A luz serve de âncora: a consciência fica nela e atravessa com ela para o sono.\n\nNo começo, a imagem some rápido ou fica fraca. Basta trazer de volta com suavidade. Forçar a imagem desperta o corpo.",
      passos: ["Deite de lado ou de barriga para cima e respire devagar.","Leve a atenção à garganta, ao chakra Vishuddha.","Imagine ali uma pequena luz vermelha, quente e calma.","Não force a imagem. Deixe que ela fique ali, do tamanho que vier.","Quando a mente fugir, volte para a luz na garganta, com calma.","Deixe o corpo adormecer com a atenção na luz. Se acordar à noite, volte à luz antes de dormir de novo."] },
    { nome: "Contar até o sonho", somSug: "sono", afirm: ["Clareza, agora!"], de: "Stephen LaBerge", ilus: "fita-estrela",
      texto: "Stephen LaBerge descreve esta técnica no livro Exploring the World of Lucid Dreaming, de 1990, como um caminho para entrar no sonho direto da vigília.\n\nContar devagar dá à mente uma tarefa leve, que mantém a atenção acordada enquanto o corpo adormece. A frase “estou sonhando” lembra você do que procura. Num certo número, as imagens do sonho começam a surgir, e você está ali para perceber.\n\nO obstáculo mais comum é perder a conta e dormir. Funciona melhor depois de algumas horas de sono, quando a mente acorda mais fácil.",
      passos: ["Deitado, relaxe o corpo e respire devagar.","Comece a contar em silêncio: “um, estou sonhando; dois, estou sonhando”, e assim por diante.","Conte devagar, um número a cada respiração.","Se perder a conta, recomece do último número que lembrar, sem se cobrar.","Quando as imagens aparecerem, pare de contar e só observe. Deixe que elas formem uma cena.","Se adormecer contando, tente de novo ao acordar de madrugada, depois de 4 a 6 horas de sono."] },
    { nome: "Observar as imagens", somSug: "limiar", afirm: ["Eu atravesso o limiar e volto lembrando de tudo."], de: "técnica do sonho lúcido induzido desperto", ilus: "fitas",
      texto: "Esta é a base da técnica conhecida como WILD, o sonho lúcido iniciado desperto. Ela usa as imagens que surgem naturalmente quando a pessoa adormece, chamadas imagens hipnagógicas.\n\nTodo mundo passa por essas imagens ao dormir, mas quase sempre sem perceber. Quem observa com calma, sem se agarrar a elas, acompanha a passagem da vigília para o sonho. As imagens soltas vão ficando mais nítidas e se juntam numa cena, e você entra nela consciente.\n\nO corpo pode coçar ou pedir para mudar de posição. Se puder, espere um pouco: costuma passar. O desafio maior é se manter atento sem acordar.",
      passos: ["Deite de barriga para cima, numa posição confortável, e fique imóvel.","Respire devagar e deixe o corpo pesado.","Observe o escuro atrás dos olhos fechados, sem esperar nada.","Quando surgirem cores, luzes, rostos ou paisagens, só olhe. Não tente segurar nem mudar.","Deixe que as imagens fiquem mais nítidas até virar uma cena. Entre nela com calma.","Se adormecer sem perceber, tente outra vez depois de 4 a 6 horas de sono, quando a técnica funciona melhor."] },
    { nome: "O alvo de três objetos", somSug: "foco12", afirm: ["Agora eu estou fora do corpo.", "Eu viajo em segurança e volto inteiro ao meu corpo."], de: "William Buhlman", ilus: "fita-estrela-dourada",
      texto: "William Buhlman, pesquisador americano da experiência fora do corpo, autor de Adventures Beyond the Body (1996), ensina que a intenção clara é o que mais leva a consciência para fora.\n\nUm lugar conhecido, cheio de detalhes, vira um alvo concreto para a mente. Quanto mais real for a sensação de estar lá, mais fácil fica para a consciência seguir até ele quando o corpo adormece.\n\nA maior dificuldade é a mente fugir da cena. Por isso a técnica usa objetos para tocar: o tato prende a atenção melhor do que só ver.",
      passos: ["Durante o dia, escolha um cômodo da casa, diferente do seu quarto, e três objetos dele.","Toque cada objeto com atenção: a textura, a temperatura, o peso.","À noite, deitado, sinta-se naquele cômodo, tocando o primeiro objeto, depois o segundo, depois o terceiro.","Passe de um objeto para outro, várias vezes, sentindo cada um com detalhe.","Diga por dentro: “Agora eu estou lá.” e adormeça nessa cena.","Se acordar, anote o que lembrou e confira, durante o dia, os detalhes do cômodo."] },
    // Textos escritos para o app, com base nos livros de Castaneda e na tradição da Yoga Nidra (a Vivian revisa)
    { nome: "A recapitulação com a respiração", somSug: "chuva", afirm: ["Eu recolho a minha energia de volta.", "Eu solto o que não é meu."], de: "Dom Juan, nos livros de Castaneda", ilus: "figura-espiral",
      texto: "Dom Juan ensinava que cada cena vivida deixa presa uma parte da nossa energia. Relembrar a cena com a respiração devolve essa energia, e é com ela que se sonha.\n\nNa prática, você revive uma cena com todos os detalhes e usa a respiração para puxar de volta o que deixou ali e soltar o que recebeu dos outros. Com o tempo, as lembranças que pesavam ficam neutras, e a mente fica mais livre e mais calma para sonhar.\n\nAs cenas antigas podem trazer emoção. Vá devagar, uma cena por noite, e comece pelas mais leves.",
      passos: ["Deitado, escolha uma cena do dia, ou uma antiga, que ainda mexa com você. Comece pelas mais leves.","Reviva a cena com detalhes: o lugar, as pessoas, o que você sentiu.","Vire a cabeça devagar para um lado, inspirando: puxe de volta a energia que deixou ali.","Vire para o outro lado, expirando: solte o que recebeu dos outros naquela cena.","Repita até a cena ficar leve.","Depois, deixe a cabeça no centro e adormeça em silêncio. Se a emoção ficar forte demais, pare, respire e volte à cena em outra noite."] },
    { nome: "Os portões do sonhar", somSug: "vazio", afirm: ["Eu firmo a minha atenção dentro do sonho.", "Eu passo de um sonho para outro, desperto."], de: "Dom Juan, nos livros de Castaneda", ilus: "figura-cruz",
      texto: "Em A arte de sonhar, de 1993, Castaneda descreve o sonhar como uma passagem por portões. O primeiro é perceber que se está sonhando e firmar a atenção ali dentro. O segundo é passar de um sonho para outro sem acordar.\n\nNo sonho, a atenção costuma se espalhar e a cena se desfaz. Olhar para um objeto e voltar a ele, várias vezes, segura a atenção e estabiliza o sonho. Quando a atenção já é firme, fica possível mudar de sonho sem acordar.\n\nNão tenha pressa de passar ao segundo portão. Muitas pessoas ficam semanas ou meses no primeiro.",
      passos: ["Ao deitar, decida com calma: “Esta noite eu vou encontrar o primeiro portão.”","No sonho, ao perceber que está sonhando, olhe para as suas mãos ou para um objeto.","Olhe rápido para algo em volta e volte às mãos, várias vezes. Assim a atenção fica firme e o sonho não se desfaz.","Quando a cena começar a mudar ou sumir, volte a olhar para as mãos.","Quando já firmar a atenção com facilidade, tente o segundo portão: ao sentir o sonho acabando, pense num outro lugar e deixe-se levar até ele, sem acordar.","Se acordar, fique imóvel, de olhos fechados, e tente voltar para a cena do sonho. Depois anote o que aconteceu."] },
    { nome: "Yoga Nidra completa", somSug: "sono", afirm: ["Eu desperto dentro dos meus sonhos."], de: "Yoga Nidra", ilus: "figura-deitada",
      texto: "Yoga Nidra quer dizer sono yóguico: o corpo dorme e a consciência fica. A prática tem raízes antigas e foi organizada na forma de hoje por Swami Satyananda Saraswati, na Índia, nos anos 1960.\n\nCada etapa leva você um pouco mais fundo. A rotação pelo corpo solta os músculos, a contagem acalma a mente, as sensações opostas e as imagens levam a atenção para dentro. No fim, você chega à fronteira entre a vigília e o sono, ainda observando.\n\nÉ normal dormir no meio nas primeiras vezes. Com a prática, você chega mais longe acordado. A prática completa leva de 20 a 40 minutos.",
      passos: ["Deite de barriga para cima, braços ao lado do corpo, palmas para cima. Diga a si mesmo: “Eu não vou dormir, vou ficar consciente.”","O sankalpa: repita três vezes a sua frase de intenção, curta e no presente.","A rotação: leve a atenção, sem mexer, por cada parte do corpo. Comece pelo polegar direito, depois o indicador, o médio, o anelar, o mínimo, a palma, o pulso, e siga até percorrer o lado direito inteiro. Depois faça o lado esquerdo.","A respiração: conte de 27 até 1, uma respiração por número. Se perder a conta, recomece do 27.","As sensações opostas: sinta o corpo pesado como pedra, depois leve como uma pena. Sinta frio, depois calor.","As imagens: veja, uma após a outra, um céu estrelado, um rio, uma vela acesa, o mar à noite.","Repita o sankalpa três vezes e deixe o sono vir, ainda observando. Se dormiu antes do fim, recomece na noite seguinte do mesmo jeito."] },
    // Mais LaBerge e Buhlman (textos escritos para o app; a Vivian revisa)
    { nome: "Acordar e voltar a dormir", somSug: "foco10", afirm: ["Ao voltar a dormir, eu percebo que estou sonhando.", "Esta madrugada eu desperto dentro do sonho."], de: "Stephen LaBerge", ilus: "lua",
      texto: "Esta técnica foi estudada por Stephen LaBerge. Ela parte de um fato do sono: os sonhos mais longos e vivos vêm na segunda metade da noite, quando as fases de sono REM ficam maiores.\n\nAcordar no meio da noite e ficar um pouco desperto deixa a mente mais alerta. Ao voltar a dormir, você entra quase direto nesses sonhos longos, com a atenção mais acesa. Somar esse despertar à frase que abre a porta é a combinação que mais dá resultado nos estudos do sono.\n\nO cuidado é não ficar acordado tempo demais, a ponto de perder o sono. E não use essa técnica todas as noites, para não cansar o corpo.",
      passos: ["Programe o despertador para umas 5 horas depois de deitar.","Ao acordar, levante-se, acenda uma luz fraca e fique acordado de 20 a 30 minutos. Leia sobre sonho lúcido ou relembre o último sonho. Evite o celular.","Volte para a cama e deite numa posição confortável.","Use a frase que abre a porta: lembre o sonho e veja a si mesmo percebendo que é sonho.","Adormeça com a intenção: “Na próxima vez que eu estiver sonhando, vou perceber que estou sonhando.”","Se não conseguir dormir de novo, diminua o tempo acordado na próxima vez, para 10 ou 15 minutos."] },
    { nome: "Girar no sonho", somSug: "orbita", afirm: ["Quando o sonho se desfizer, eu giro e continuo.", "Eu permaneço dentro do sonho."], de: "Stephen LaBerge", ilus: "espiral-figura",
      texto: "Stephen LaBerge, em Stanford, buscou formas de prolongar o sonho lúcido. Girar o corpo do sonho, como um pião, é uma das que ele ensina.\n\nNo sonho lúcido, a cena às vezes começa a se desfazer: as cores somem, tudo fica fraco, o corpo físico começa a puxar. A sensação forte do giro ocupa os sentidos do sonho e afasta a atenção do corpo físico. Assim o sonho continua, ou muda para um novo, e você segue lúcido.\n\nÀs vezes, ao parar de girar, você está na sua cama. Olhe bem: pode ser um falso despertar, um sonho em que você acorda.",
      passos: ["Ao deitar, ensaie mentalmente: “No sonho, quando a cena começar a sumir, eu giro.”","Veja a si mesmo num sonho que fica fraco, abrindo os braços e girando.","No sonho, se perceber que ele está ficando fraco, abra os braços e gire o corpo com vontade, sentindo o movimento.","Enquanto gira, diga: “Quando eu parar, ainda estarei sonhando.”","Ao parar, olhe em volta: se o cenário mudou, continue lúcido no novo sonho. Esfregar as mãos também ajuda a firmar.","Se acordar na cama, faça um teste antes de levantar: tape o nariz e tente respirar. Se o ar passar, você ainda está sonhando."] },
    { nome: "Agora eu estou fora do corpo", somSug: "zumbido", afirm: ["Agora eu estou fora do corpo.", "Eu sou consciência, livre do corpo."], de: "William Buhlman", ilus: "salto-figura",
      texto: "Para William Buhlman, a afirmação dita na beira do sono, com o sentimento de quem já está fora, é o que mais aproxima a consciência da saída.\n\nA mente obedece ao que você afirma com convicção quando o corpo adormece. Nesse momento, a frase deixa de ser só pensamento e vira uma ordem para a consciência. O sentimento conta mais do que as palavras: quanto mais você se sente fora, mais perto chega.\n\nNo início de noite, o sono costuma vencer. A técnica funciona melhor de madrugada, quando você acorda e o corpo ainda está muito relaxado.",
      passos: ["Deite e relaxe o corpo inteiro, respirando devagar.","Quando sentir que está quase dormindo, comece a afirmar, mentalmente e com força: “Agora eu estou fora do corpo.”","Não apenas repita: sinta como se já estivesse fora, leve, flutuando no quarto.","Continue afirmando, com calma e firmeza, até adormecer.","Se acordar de madrugada, fique imóvel, de olhos fechados, e recomece a afirmação. É quando ela funciona melhor.","Se nada acontecer, anote como foi e repita na noite seguinte, sem cobrança."] },
    { nome: "O alvo emocional", somSug: "foco21", afirm: ["Eu quero estar lá, agora.", "O que eu amo me chama para fora."], de: "William Buhlman", ilus: "figura-voo",
      texto: "Buhlman ensina que a emoção é o que move a consciência para fora do corpo. Um alvo que você deseja de verdade, um lugar ou uma pessoa querida, puxa mais do que qualquer técnica fria.\n\nA vontade de estar com alguém ou num lugar amado dá direção e força à intenção. A mente vai na direção do que sente. Por isso, nesta técnica, o sentimento importa mais do que a precisão da imagem.\n\nA saudade pode trazer tristeza em vez de vontade. Se isso acontecer, escolha um alvo mais leve, que traga alegria.",
      passos: ["Escolha um alvo que mexa com você: um lugar que ama ou alguém de quem sente saudade.","Ao deitar, lembre desse alvo com todos os detalhes: as cores, os sons, o cheiro, o rosto.","Deixe crescer a vontade de estar lá, até sentir no peito.","Afirme com emoção: “Eu quero estar com (o alvo), agora.”","Adormeça sentindo essa vontade, como quem já está a caminho.","Ao acordar, anote qualquer sonho com o alvo, mesmo curto. Se não houve nada, repita com o mesmo alvo por alguns dias."] },
    { nome: "Os sons e as vibrações", somSug: "vibracoes", afirm: ["Eu deixo as vibrações crescerem.", "Eu fico quieto e saio."], de: "William Buhlman", ilus: "figura-estrela",
      texto: "William Buhlman, assim como Robert Monroe antes dele, descreve sons e vibrações que podem surgir na beira do sono: zumbidos, chiados, sons de vento, uma vibração que percorre o corpo.\n\nMuitos acordam assustados nessa hora, mas é justamente o sinal de que a saída está perto. O corpo já dorme e a consciência continua desperta. Ficar calmo e deixar a sensação crescer é o que permite seguir adiante.\n\nO medo é o obstáculo mais comum. Saiba desde já que as vibrações não fazem mal e passam sozinhas se você se mexer.",
      passos: ["Ao deitar, decida antes: “Se vierem sons ou vibrações, eu fico quieto.”","Relaxe o corpo e deixe o sono chegar devagar, com um pouco de atenção acesa.","Quando os sons ou as vibrações vierem, não abra os olhos e não mexa o corpo físico.","Deixe as vibrações crescerem, como uma onda que sobe. Respire devagar e diga: “Mais forte.”","Quando estiverem intensas, imagine que rola para o lado ou que flutua até o teto, sem usar os músculos.","Se sentir medo, mexa um dedo devagar: as vibrações param e você acorda. Na próxima vez, tente ficar um pouco mais."] },
    // Robert Monroe (textos escritos para o app; a Vivian revisa)
    { nome: "Corpo dormindo, mente acordada", somSug: "foco10", som: "binaural", afirm: ["O meu corpo dorme e eu fico acordado.", "Eu sou mais do que o meu corpo físico."], de: "Robert Monroe", ilus: "figura-deitada",
      texto: "Robert Monroe chamou de Foco 10 o estado em que o corpo adormece e a mente continua alerta. É a base de todas as saídas: sem ele, a consciência dorme junto com o corpo.\n\nO corpo precisa de imobilidade para adormecer. A mente precisa de um ponto leve de atenção para não adormecer junto. Quando os dois se equilibram, você chega a um limiar em que sente o corpo pesado e dormente, mas sabe onde está.\n\nO desafio é a mente cochilar. Treine com paciência: é uma habilidade que cresce com a prática.",
      passos: ["Deite de barriga para cima e relaxe parte por parte, dos pés até a cabeça.","Mantenha um ponto de atenção leve, por exemplo a respiração ou um ponto escuro à frente dos olhos fechados.","Deixe o corpo ficar pesado e dormente, até não sentir mais onde estão as mãos. Não se mexa.","Se a mente começar a cochilar, aprofunde a atenção sem abrir os olhos.","Fique nesse limiar o máximo que puder.","Se adormecer, tente de novo ao acordar de madrugada, quando o corpo já descansou e a mente fica acordada com mais facilidade."] },
    { nome: "A ressonância", somSug: "pulsar", afirm: ["Eu entro na vibração do som.", "O som solta o meu corpo."], de: "Robert Monroe", ilus: "ondas",
      texto: "Antes de praticar, Robert Monroe usava um canto grave e longo para fazer o corpo vibrar por dentro. Nos programas do Instituto Monroe, esse exercício se chama sintonia ressonante.\n\nA vibração do som prepara o corpo para a vibração da saída. O canto também alonga a expiração, e a expiração longa acalma o corpo e a mente.\n\nNo começo, o zumbido interno depois do som é fraco ou não aparece. Com a prática, ele fica mais claro.",
      passos: ["Deitado, inspire fundo pelo nariz.","Solte o ar num som grave e longo, com a boca quase fechada, como um “ommm” baixinho.","Sinta onde o corpo vibra: o peito, a garganta, a cabeça.","Imagine essa vibração se espalhando pelo corpo inteiro, até os pés e as mãos.","Faça de cinco a dez vezes.","Depois fique em silêncio, ouvindo o zumbido que continua por dentro, até adormecer. Se não ouvir nada, apenas descanse no silêncio."] },
    { nome: "Rolar para fora", somSug: "desprendimento", afirm: ["Eu rolo para fora do corpo.", "Agora eu estou fora do corpo."], de: "Robert Monroe", ilus: "mergulho-figura",
      texto: "No livro Journeys Out of the Body, de 1971, Robert Monroe descreve o jeito mais simples de sair: rolar de lado, como quem vira na cama, mas sem mexer nenhum músculo.\n\nQuando o corpo já dorme e as vibrações chegam, a consciência pode se mover de um jeito próprio. O movimento de rolar é familiar, porque você o faz todas as noites. Por isso, sentir o giro com toda a atenção ajuda a consciência a deslizar para fora.\n\nO erro mais comum é mexer o corpo físico sem querer. Quando isso acontecer, relaxe e espere a sensação voltar.",
      passos: ["Chegue ao estado de corpo dormindo e mente acordada.","Quando sentir vibrações ou o corpo muito pesado, não se mexa.","Imagine e sinta, com toda a atenção, que está virando de lado na cama, devagar.","Continue o giro até sentir que deslizou para fora, como uma folha que escorrega de dentro de um livro.","Ao sentir-se fora, afaste-se devagar da cama.","Se o corpo físico se mexer, relaxe e tente de novo quando a sensação voltar."] },
    { nome: "Elevar-se", somSug: "elevar", afirm: ["Eu sou leve e subo.", "Eu flutuo até o teto."], de: "Robert Monroe", ilus: "figura-voo",
      texto: "A outra saída que Monroe descreve é a elevação: em vez de rolar, sentir-se leve como um balão e subir devagar, até flutuar acima do corpo.\n\nA sensação de leveza afasta a atenção do peso do corpo físico. Quanto mais leve você se sente, mais fácil fica para a consciência subir.\n\nAo chegar ao alto, muitas pessoas olham logo para o próprio corpo, se assustam e voltam. Por isso o último passo pede que você olhe para longe.",
      passos: ["Com o corpo dormindo e a mente acordada, imóvel, pense em como seria flutuar.","Sinta o corpo ficando leve, cada vez mais leve, como se perdesse o peso.","Imagine que sobe devagar, alguns centímetros, depois mais, até o teto.","Quando se sentir acima, não olhe logo para o corpo: olhe para o teto, para a janela, e se afaste.","Se o corpo puxar de volta, pense de novo na leveza e suba outra vez.","Se acordar, fique imóvel e de olhos fechados por um minuto. Às vezes a leveza volta e você pode tentar de novo."] },
    { nome: "A mão que atravessa", somSug: "limiar", afirm: ["A minha mão sutil se solta.", "Eu sinto o meu corpo de luz."], de: "Robert Monroe", ilus: "maos-chama",
      texto: "Robert Monroe começou a perceber o corpo sutil pelas mãos: sentia a mão atravessar o lençol, o chão. Esse pequeno desprendimento é o primeiro sinal de que a separação é possível.\n\nSair só com a mão é mais fácil do que sair com o corpo inteiro. A mão é uma parte pequena, e a mente aceita melhor esse primeiro passo. Depois de sentir a mão livre, o resto do corpo sutil vem com mais facilidade.\n\nA sensação pode ser sutil: um formigamento, um peso que muda, a impressão de tocar algo. Preste atenção aos detalhes.",
      passos: ["Com o corpo dormindo e a mente acordada, nas vibrações ou com o corpo muito pesado, concentre-se numa das mãos.","Sem mexer a mão física, sinta a mão sutil se erguendo dela, ou descendo e atravessando o colchão.","Deixe os dedos explorarem: o que eles tocam? Frio, tecido, chão?","Se a mão sair, tente estender o braço inteiro.","Depois, tente rolar ou se elevar com o corpo todo.","Se a mão física se mexer, relaxe e volte a sentir a mão sutil quando o corpo pesar de novo."] },
    // As tradições do sonho (Egito, Grécia, povos indígenas do Brasil, aborígenes, sufis): só o que as fontes documentam
    {"nome": "Escrever o pedido do sonho", somSug: "vialactea", "afirm": ["Que a resposta venha em sonho."], "de": "os papiros greco-egípcios e o sacerdote Hor, em Saqqara", "ilus": "olho", "texto": "Nos papiros mágicos greco-egípcios (séculos IV e V), quem queria um sonho escrevia o pedido antes de dormir, diante de uma lâmpada, e ia deitar sem falar com mais ninguém.\n\nEm Saqqara, no século II a.C., o sacerdote Hor pedia sonhos a Thoth, a Ísis e a Imhotep, às vezes em nome de outras pessoas.\n\nEscrever obriga você a escolher o que quer, com poucas palavras. O silêncio depois do pedido mantém a mente com ele até o sono chegar, sem novas conversas no meio.", "passos": ["Com uma luz suave acesa, escreva numa linha só o que você quer ver ou entender no sonho.","Leia o pedido em voz baixa, uma vez.","Apague a luz e não fale mais com ninguém até adormecer, como o papiro pedia.","Deitado, volte ao pedido sempre que a mente fugir para outros assuntos.","Ao acordar, escreva o que sonhou ao lado do pedido.","Se não lembrar de nenhum sonho, anote a primeira imagem ou sensação da manhã e repita o pedido na noite seguinte."]},
    {"nome": "A mão guardada por Bes", somSug: "tacas", "afirm": ["Bes guarda o meu sono."], "de": "o pedido de sonho a Bes, num papiro greco-egípcio", "ilus": "maos-chama", "texto": "Bes, o pequeno deus que protegia a casa e quem dorme, era entalhado nos apoios de cabeça egípcios; no de Tutankhamon, o rosto dele aparece dos dois lados.\n\nNum papiro greco-egípcio de pedido de sonho, a pessoa desenhava Bes na mão esquerda, envolvia a mão num pano escuro e ia dormir em silêncio.\n\nO gesto marca a passagem do dia para a noite. O corpo guarda o sinal na mão, e a mente lembra que o sono é protegido e que você tem uma intenção para ele.", "passos": ["Com o dedo, sem tinta, trace um pequeno sinal de Bes na palma da mão esquerda.","Envolva a mão num lenço escuro, ou apenas feche a mão.","Peça proteção para o sono e diga a sua intenção para a noite.","Deite e durma sem conversar com mais ninguém.","Se acordar com medo ou inquieto, feche de novo a mão esquerda, lembre do sinal e volte a dormir.","De manhã, abra a mão devagar e anote o que lembrar do sonho."]},
    {"nome": "Os quatro cantos do quarto", somSug: "vialactea", "afirm": ["Os quatro cantos guardam o meu sono."], "de": "um feitiço do Reino Novo e o papiro Chester Beatty III", "ilus": "estrela-sol", "texto": "Contra os pesadelos, um feitiço do Reino Novo (o óstraco Gardiner 363) mandava pôr quatro serpentes de barro com fogo na boca, uma em cada canto do quarto onde se dorme.\n\nO papiro dos sonhos Chester Beatty III ensinava a quem acordava de um sonho ruim a recitar uma fórmula e esfregar o rosto para afastar o sonho.\n\nMarcar os quatro cantos dá à mente a sensação de um espaço fechado e guardado. Quem dorme se sentindo seguro relaxa mais e costuma ter um sono mais tranquilo.", "passos": ["Antes de deitar, olhe para cada canto do quarto e imagine ali uma pequena chama guardiã.","Diga uma frase curta de proteção para a noite.","Deite e sinta o quarto inteiro guardado pelas quatro chamas.","Se acordar de um pesadelo, passe as mãos no rosto ou lave-o e diga: “Afasto este sonho.”","Olhe de novo para os quatro cantos e veja as chamas acesas.","Volte a dormir com uma intenção nova."]},
    {"nome": "Entrar puro", somSug: "mar", "afirm": ["Eu entro puro na noite."], "de": "os santuários de Asclépio, na Grécia antiga", "ilus": "rio", "texto": "Quem ia dormir no santuário de Asclépio, o deus grego da cura, se purificava antes.\n\nSegundo Porfírio, na entrada do templo de Epidauro havia um epigrama: puro deve ser quem entra no templo perfumado, e pureza é pensar coisas santas.\n\nO banho e a roupa limpa marcam o fim do dia no corpo. O pensamento bom faz o mesmo na mente. Quem deita com raiva ou com pressa leva isso para o sono.", "passos": ["Tome um banho, ou lave o rosto e as mãos, com a intenção de deixar o dia para trás.","Vista uma roupa limpa e simples.","Sente-se na cama por um minuto e solte a raiva e a pressa, respirando devagar.","Escolha um pensamento bom: gratidão ou uma intenção clara para a noite.","Deite já em silêncio, com esse pensamento.","Se acordar agitado de madrugada, lave o rosto de novo e retome o pensamento bom antes de voltar a dormir."]},
    {"nome": "A oferenda à Memória", somSug: "chuva", "afirm": ["Ao acordar, eu me lembro."], "de": "uma lei sagrada do Pireu, século IV a.C.", "ilus": "estrela-dourada", "texto": "Antes de dormir no templo de Asclépio, no Pireu, uma lei sagrada mandava oferecer bolos a vários deuses, e bolos e favos de mel a Mnemósine, a Memória.\n\nEstudiosos de hoje pensam que era para guardar a lembrança do sonho; as fontes antigas não dizem o motivo.\n\nUm pequeno gesto antes de dormir dá peso à intenção de lembrar. Quem decide com clareza que quer lembrar do sonho costuma lembrar mais.", "passos": ["Antes de deitar, diga em voz baixa o seu pedido: uma pergunta ou uma intenção, curta e clara.","Faça um pequeno gesto à Memória: uma gota de mel, ou só uma frase de agradecimento.","Repita a intenção de lembrar do sonho ao acordar.","Deixe o diário ao lado da cama.","Ao acordar, fique imóvel e de olhos fechados por um instante, buscando o sonho, antes de anotar.","Se nada vier, anote como acordou e repita a oferenda na noite seguinte."]},
    {"nome": "O diário de Aristides", somSug: "mar", "afirm": ["Eu anoto o que a noite me mostra."], "de": "Élio Aristides, no santuário de Asclépio em Pérgamo (século II)", "ilus": "estrela-lilas", "texto": "Élio Aristides viveu cerca de dois anos no santuário de Asclépio em Pérgamo, no século II. Segundo ele, o próprio deus mandou em sonho que anotasse os sonhos; depois escreveu os Discursos Sagrados.\n\nAs pedras de Epidauro também guardavam, para cada pessoa, quem era, o que pediu, o que sonhou e o que aconteceu.\n\nO sonho some da memória em poucos minutos depois de acordar. Anotar logo, antes de levantar, guarda o que seria perdido. Com o tempo, a própria mente passa a lembrar mais, porque sabe que o sonho vai ser registrado.", "passos": ["Deixe o caderno ou o diário do Osirion ao lado da cama.","Ao acordar, não se mexa. Fique de olhos fechados e busque o sonho.","Antes de levantar, anote tudo, até os fragmentos.","Use o jeito das pedras de Epidauro: quem eu sou hoje, o que pedi, o que vi e o que mudou ao acordar.","Com o tempo, releia e repare no que se repete.","Se não lembrar de nada, anote como acordou e o que sentiu. Essa anotação também treina a memória."]},
    {"nome": "Contar o sonho ao amanhecer", somSug: "mata", "afirm": ["O meu sonho ganha vida quando é contado."], "de": "inspirado nos Guarani e nos Yanomami", "ilus": "fitas", "texto": "Na aldeia Ocoy, no Paraná, os Ava-Guarani conversam sobre os sonhos da noite logo cedo, antes do sol, enquanto preparam o fogo e o chimarrão. Entre os Mbya, os sonhos são contados e pensados junto, com os mais velhos.\n\nA antropóloga Hanna Limulja ouviu dos Yanomami que o sonho só existe porque é partilhado. Este gesto foi inspirado no que eles contam e não reproduz um rito deles.\n\nContar o sonho em voz alta logo cedo ajuda a guardá-lo. A palavra dá forma ao que ainda está solto na memória.", "passos": ["Ao acordar, antes de pegar o celular, lembre a cena principal do sonho.","Fique alguns instantes com ela, de olhos fechados, até lembrar mais detalhes.","Conte em voz alta para alguém da casa, ou grave no diário como se contasse para alguém.","Se alguém ouviu, pergunte o que essa pessoa notou, e só escute.","Se não lembrar de nada, conte isso também, e a sensação com que acordou."]},
    {"nome": "Sonhar mais longe que você mesmo", somSug: "mata", "afirm": ["Esta noite eu sonho além de mim."], "de": "inspirado em Davi Kopenawa, xamã yanomami, em A queda do céu", "ilus": "estrela-verde", "texto": "Em A queda do céu, com Bruce Albert, Davi Kopenawa conta que os Yanomami se esforçam para ver as coisas em sonho quando querem conhecê-las, e que os brancos dormem muito, mas sonham só com eles mesmos.\n\nEsta técnica é só uma intenção de atenção ao mundo vivo e não reproduz a viagem dos xamãs.\n\nOs sonhos costumam girar em torno das nossas próprias preocupações. Lembrar um lugar vivo antes de dormir abre espaço para outras presenças entrarem no sonho.", "passos": ["Antes de dormir, lembre de um lugar vivo de verdade: uma árvore, um rio, uma mata.","Veja esse lugar com detalhes: a cor, o som, o cheiro.","Deseje com simplicidade conhecê-lo melhor, sem pedir nada para você.","Adormeça com esse lugar na mente.","De manhã, anote se apareceu algo além de você mesmo: lugares, bichos, outras pessoas.","Se o sonho foi só sobre você, anote também e volte ao mesmo lugar vivo na noite seguinte."]},
    {"nome": "O sonho que pede um gesto", somSug: "chuva", "afirm": ["O que eu sonho, eu cuido acordado."], "de": "inspirado em famílias guarani de Ywy Pyhaú (SP)", "ilus": "estrela-terra", "texto": "Entre famílias tupi guarani da aldeia Ywy Pyhaú, em São Paulo, o que um sonho vai trazer depende do que fazem quem sonhou e quem ouviu, ao acordar e nos dias seguintes (Lígia Rodrigues de Almeida, 2022).\n\nNesse olhar, o sonho pede cuidado.\n\nA prática liga a noite ao dia. Você responde ao sonho com um gesto simples, feito no mundo desperto.", "passos": ["Anote o sonho ao acordar.","Releia com calma e pergunte-se que pequeno gesto de cuidado ele sugere: com você, com alguém ou com um lugar.","Escolha um gesto simples, que caiba no seu dia.","Faça esse gesto no mesmo dia.","Nos dias seguintes, repare no que mudou e anote no diário.","Se nenhum gesto vier à mente, apenas cuide de algo vivo naquele dia: uma planta, um bicho, uma pessoa."]},
    {"nome": "A terra onde eu durmo", somSug: "cosmos", "afirm": ["Eu durmo sobre uma terra viva."], "de": "inspirado no respeito à terra dos povos aborígenes da Austrália", "ilus": "estrela-terra", "texto": "Para os Anangu, de Uluru, o Tjukurpa é a lei e o conhecimento que ligam as pessoas, os animais, as plantas e a terra. Parte desse saber é sagrada e só deles.\n\nEste gesto foi inspirado nesse respeito à terra e não reproduz um rito aborígene. Ele serve para lembrar a terra onde você dorme.\n\nDormir se sentindo parte de um lugar acalma a mente. Você deita com a atenção no que está em volta.", "passos": ["Antes de deitar, lembre o nome do lugar onde você está.","Lembre também os povos que viveram ali antes. Se não souber quais, procure saber nos próximos dias.","Pense em uma coisa viva desse lugar: uma árvore, um rio, um bicho.","Agradeça em silêncio.","Durma com a imagem dessa coisa viva.","Se acordar de madrugada, volte à mesma imagem antes de dormir de novo."]},
    {"nome": "Receber e trabalhar", somSug: "vazio", "afirm": ["O que chega no sonho, eu trago e cuido."], "de": "inspirado nos cantores do norte da Austrália", "ilus": "ondas", "texto": "No norte da Austrália, as canções wangga são entendidas como vindas dos ancestrais, que as cantam ao cantor em sonho; o etnomusicólogo Allan Marett registrou cantores trabalhando a canção recebida até ela tomar forma.\n\nEntre os Warlpiri, Barbara Glowczewski gravou sonhos que viraram canções, danças e pinturas. Esta prática não pretende receber o Dreaming nem imitar a arte deles. Ela guarda só o gesto de trazer o que vem do sonho e trabalhar com isso.\n\nO que vem do sonho chega em pedaços. Trabalhar nesses pedaços durante o dia dá forma a eles, sem precisar explicar o que significam.", "passos": ["Deixe papel e lápis ao lado da cama.","Ao acordar, antes de levantar, anote ou desenhe qualquer som, imagem ou forma do sonho.","Não se preocupe com a qualidade do desenho ou da escrita.","Volte a esse registro durante o dia e trabalhe nele: cante, desenhe de novo, escreva mais.","Não force um sentido. Deixe que a forma apareça com o trabalho.","Se nada vier do sonho, desenhe a primeira imagem que vier à mente ao acordar."]},
    {"nome": "Deitar em pureza", somSug: "esferas", "afirm": ["Ó Deus, eu me entrego a Ti."], "de": "um hadith de Sahih al-Bukhari (247)", "ilus": "estrela-lilas", "texto": "Segundo al-Bara' ibn 'Azib, o Profeta ensinou: quando fores para a cama, faz a ablução como para a oração, deita-te sobre o lado direito e diz a súplica de entrega, que começa com “Ó Deus, eu me entrego a Ti”.\n\nO hadith está em Sahih al-Bukhari, uma das coleções mais respeitadas da tradição islâmica.\n\nA ablução limpa o corpo, e a súplica entrega a noite. Você deita sem carregar o dia.", "passos": ["Antes de deitar, faça a ablução como para a oração.","Deite-se sobre o lado direito.","Diga a súplica de entrega. Quem não é muçulmano pode dizer uma frase de entrega no mesmo espírito.","Fique em silêncio, sentindo a entrega, até adormecer.","Se acordar de madrugada, volte para o lado direito e repita a súplica antes de dormir de novo."]},
    {"nome": "A proteção da noite", somSug: "tacas", "afirm": ["Eu durmo guardado até o amanhecer."], "de": "hadiths de Sahih al-Bukhari (2311 e 5017)", "ilus": "lua", "texto": "Segundo os hadiths, quem recita o Versículo do Trono (Alcorão 2:255) antes de dormir tem um guardião da parte de Deus até o amanhecer.\n\nAisha conta que toda noite, ao deitar, o Profeta juntava as mãos, soprava nelas, recitava as três últimas suratas do Alcorão e passava as mãos pelo corpo, três vezes.\n\nO gesto das mãos leva a proteção do que foi recitado para o corpo inteiro. Você deita sabendo que está guardado.", "passos": ["Sente-se na cama e recite o Versículo do Trono (Alcorão 2:255).","Junte as mãos, recite as suratas Al-Ikhlas, Al-Falaq e An-Nas e sopre nas mãos.","Passe as mãos pela cabeça, pelo rosto e pelo corpo.","Faça isso três vezes.","Deite e durma em silêncio.","Se acordar com medo, recite de novo o Versículo do Trono antes de voltar a dormir."]},
    {"nome": "Ao acordar de um sonho", somSug: "chuva", "afirm": ["Eu agradeço o sonho bom e deixo ir o ruim."], "de": "hadiths de Sahih al-Bukhari (6985) e Sahih Muslim (2261, 2262)", "ilus": "estrela-cadente", "texto": "Os hadiths ensinam: do sonho bom, agradeça a Deus e conte a quem você ama; do sonho ruim, busque refúgio em Deus, vire para o outro lado e não o conte a ninguém, que ele não fará mal.\n\nOs ensinamentos estão em Sahih al-Bukhari e Sahih Muslim. No Osirion, o que você anota fica só com você.\n\nVirar para o outro lado muda a posição do corpo e marca o fim do sonho ruim. Assim ele não se prolonga no resto da noite.", "passos": ["Ao acordar de um sonho bom, agradeça.","Se quiser, conte esse sonho a alguém que você ama.","Ao acordar de um sonho ruim, busque refúgio em Deus três vezes.","Vire para o outro lado na cama.","Não conte o sonho ruim a ninguém. Anote-o só no seu diário.","Volte a dormir com calma. Se o sonho ruim se repetir, faça de novo os mesmos gestos."]},
    // Mais do caminho de Castaneda: só o que os livros confirmam
    {"nome": "O terceiro portão", somSug: "nebulosa", "afirm": ["Eu me vejo dormindo e permaneço desperto."], "de": "nos livros de Castaneda (A arte de sonhar, 1993)", "ilus": "figura-deitada", "texto": "Em A arte de sonhar, o terceiro portão é alcançado quando, no sonho, a pessoa se vê dormindo na própria cama.\n\nVer o próprio corpo assim pode assustar: é só um sinal de que a consciência está desperta dentro do sono. Quem já decidiu antes de dormir que vai ficar calmo reage melhor quando acontece.\n\nO susto costuma acordar a pessoa na mesma hora. Com a prática, você consegue observar a cena por mais tempo.", "passos": ["Ao deitar, decida com calma: “Se eu me vir dormindo, eu fico sereno.”","Adormeça com essa decisão.","Se acontecer, não lute: respire devagar e observe.","Olhe a cena sem tentar mudar nada, pelo tempo que conseguir.","Para acordar, mexa devagar um dedo do corpo físico.","De manhã, anote como foi. Se acordou assustado, respire devagar e lembre que não houve perigo."]},
    {"nome": "O ovo de luz", somSug: "aurora", "afirm": ["Eu sou um ovo de luz."], "de": "nos livros de Castaneda (O fogo interior, 1984)", "ilus": "estrela-dourada", "texto": "Em O fogo interior, de 1984, Don Juan diz que quem “vê” percebe o ser humano como um ovo de luz, e que há nele um ponto de brilho intenso, a cerca de um braço de distância atrás das omoplatas, onde a percepção se monta.\n\nMover esse ponto seria ver de outro jeito. Aqui, o ovo de luz é só uma imagem de concentração.\n\nUma imagem grande, que envolve o corpo inteiro, ajuda a mente a se soltar das preocupações do dia e a pousar numa só coisa.", "passos": ["Deitado, feche os olhos e respire devagar.","Imagine o seu corpo dentro de um grande ovo de luz, do tamanho dos braços abertos.","Imagine um ponto mais brilhante atrás das costas, a um braço de distância.","Respire e imagine esse ponto deslizando devagar, como uma luz que muda de lugar.","Adormeça com a imagem do ovo inteiro brilhando.","Se a imagem sumir, comece de novo pelo ovo, sem se preocupar com o ponto."]},
    {"nome": "O pássaro que sai e volta", somSug: "elevar", "afirm": ["Eu saio de dia e volto inteiro."], "de": "inspirado nas fórmulas do ba no Livro dos Mortos egípcio", "ilus": "figura-voo", "texto": "O Livro dos Mortos egípcio chamava-se, na língua deles, “Livro de sair de dia”. Nele há fórmulas para tomar a forma de um ba vivo, de uma andorinha, e para o ba voltar a se unir ao corpo.\n\nNas ilustrações, o ba é um pássaro com cabeça humana pousado sobre o corpo. Eram textos para os mortos; aqui é só uma imagem para adormecer.\n\nA imagem do pássaro dá à mente uma forma leve para a passagem do sono. Ela também traz a segurança da volta: o pássaro sai e pousa de novo.", "passos": ["Deitado, imagine um pequeno pássaro de luz pousado sobre o seu peito: é o seu ba.","Sinta o peso leve dele subindo e descendo com a respiração.","Ao sentir o sono chegando, imagine que ele levanta voo devagar, sem medo.","Diga por dentro: “Eu saio de dia e volto inteiro.”","De manhã, antes de abrir os olhos, imagine o pássaro pousando de novo no peito, e lembre o sonho.","Se acordar no meio da noite, veja o pássaro no peito e deixe-o levantar voo outra vez."]},
    // O Japão: o diário de Myōe, os templos de Kannon, o Baku e o primeiro sonho do ano
    {"nome": "O caderno de Myōe", somSug: "chuva", "afirm": ["Ao acordar, eu guardo o que a noite me deu."], "de": "o monge Myōe, no Japão do século XIII", "ilus": "lua", "texto": "O monge Myōe, do templo Kōzanji, em Kyoto, anotou os seus sonhos e visões por cerca de 40 anos, até morrer, em 1232. O caderno ficou conhecido como Yume no ki, o registro dos sonhos.\n\nDe manhã, a primeira coisa que fazia era pegar o caderno. Depois acrescentava comentários e relia os sonhos antigos, ligando uns aos outros.\n\nAnotar logo guarda o sonho. Reler com o tempo mostra os temas, os lugares e as pessoas que voltam, coisas que uma noite sozinha não mostra.", "passos": ["Deixe o diário ao lado da cama antes de dormir.","Ao acordar, antes de levantar, anote o sonho, mesmo que seja só um pedaço.","Mais tarde, escreva uma linha de comentário: o que este sonho lembra?","Uma vez por semana, releia os sonhos antigos e procure o fio que os liga.","Se uma noite não lembrar de nada, anote a data e “nada”. A constância conta mais que o tamanho das anotações."]},
    {"nome": "Pedir um sonho a Kannon", somSug: "tacas", "afirm": ["Que um sonho me seja concedido."], "de": "os retiros nos templos de Kannon, no Japão antigo", "ilus": "estrela-lilas", "texto": "No Japão dos séculos X a XII, peregrinos passavam noites nos templos de Kannon, como Hasedera e Ishiyamadera, dormindo no salão e pedindo que um sonho lhes fosse concedido.\n\nNo Diário de Sarashina (por volta de 1060), a autora passa três dias em Hasedera e sonha com um ramo de cedro lançado no quarto. Era um pedido, sem garantia de resposta.\n\nUma única pergunta mantém a mente focada. Por isso a prática pede uma só intenção por noite, e a paciência de repetir.", "passos": ["Escolha uma única pergunta ou intenção para a noite.","Coma leve à noite. Nada de jejum.","Antes de dormir, peça em silêncio que um sonho lhe seja concedido sobre essa pergunta.","Adormeça com a pergunta, sem tentar responder.","Ao acordar, anote qualquer imagem, mesmo pequena: no diário, um ramo de cedro foi o sinal.","Se não vier nada, repita o mesmo pedido nas noites seguintes, como os peregrinos faziam."]},
    {"nome": "Entregar o pesadelo ao Baku", somSug: "sono", "afirm": ["O Baku leva o que não é meu."], "de": "o folclore japonês do Baku", "ilus": "estrela-terra", "texto": "No Japão, o Baku é o ser que come os pesadelos. Desde o período Edo, havia amuletos e travesseiros com a figura dele.\n\nEm algumas regiões, quem acordava com medo dizia três vezes: “Baku, coma o meu pesadelo.”\n\nO gesto dá ao medo um destino. Você entrega o pesadelo, anota e fecha a página, e a mente entende que pode voltar a descansar.", "passos": ["Ao acordar de um pesadelo, sente-se e respire devagar.","Diga três vezes: “Baku, leve este sonho.”","Anote o sonho e feche a página.","Antes de voltar a dormir, pense numa imagem calma.","Deite e respire devagar até o sono voltar.","Se os pesadelos forem frequentes, procure ajuda de um profissional."]},
    {"nome": "O barco do primeiro sonho", somSug: "mar", "afirm": ["Que o primeiro sonho do ciclo seja bom."], "de": "o hatsuyume, o primeiro sonho do ano no Japão", "ilus": "ondas", "texto": "No Japão, o primeiro sonho do ano se chama hatsuyume. O costume é pôr sob o travesseiro a imagem de um barco do tesouro, o takarabune, com um poema que se lê igual de trás para frente.\n\nSe o sonho fosse ruim, a imagem era jogada no rio pela manhã. Aqui, o barco marca o começo de um ciclo: um mês, uma técnica, um ano.\n\nMarcar o começo de um ciclo com um gesto dá peso à intenção. O primeiro sonho fica como lembrança do que você quis no começo.", "passos": ["No começo de um ciclo, desenhe um pequeno barco num papel e escreva nele a sua intenção.","Ponha o papel sob o travesseiro.","Ao deitar, lembre a intenção escrita no barco.","Ao acordar, anote o primeiro sonho.","Se o sonho foi ruim, rasgue o papel e jogue fora com respeito.","Se não lembrar de nenhum sonho, deixe o barco sob o travesseiro mais uma noite."]},
    // O nome do sonho: pedir ao sonho o nome interno (em todos os caminhos)
    {"nome": "O nome do sonho", "somSug": "mata", "afirm": ["Esta noite eu peço o meu nome.", "Eu recebo o nome de quem eu sou do outro lado."], "de": "os Guarani Mbya e o Osirion", "ilus": "estrela-dourada", "texto": "Entre os Guarani Mbya, o nome de uma pessoa é a própria alma dela. Ele vem de uma das moradas divinas, e o rezador da aldeia o recebe e o revela à família.\n\nNo Osirion, você faz esse pedido por si: antes de dormir, pede ao sonho o seu nome interno, o nome de quem você é do outro lado. Ele pode chegar como uma palavra, um som, uma imagem ou alguém que chama você. Às vezes chega inteiro numa noite; às vezes, em pedaços, ao longo de semanas.\n\nQuando o nome chegar, guarde-o no app. A partir daí, o Osirion passa a chamar você por ele.", "passos": ["Antes de deitar, deixe papel e caneta ao lado da cama, ou o celular com o Diário aberto.", "Deitado, respire devagar até o corpo ficar pesado.", "Repita em silêncio, com calma e com o coração aberto: “Esta noite eu peço o meu nome. Quem eu sou do outro lado, me diga o meu nome.”", "Adormeça com essa pergunta, sem tentar inventar uma resposta.", "Ao acordar, antes de se mexer, pergunte: “Qual era o nome?” Anote qualquer palavra, som ou imagem, mesmo sem sentido.", "Repita o pedido nas noites seguintes. Quando um nome voltar, ou chegar com certeza, guarde-o em Jornada, no cartão O nome do sonho."]},
    // O corpo de sonho, o duplo: Castaneda, a utupë dos Yanomami e o ka do Egito
    {"nome":"Despertar o corpo de sonho","somSug":"limiar","afirm":["Esta noite o meu corpo de sonho desperta.","No sonho, eu vejo as minhas mãos e sinto o meu corpo."],"de":"dom Juan, nos livros de Carlos Castaneda","ilus":"figura-fio","texto":"Nos livros de Carlos Castaneda, dom Juan chama de duplo, ou corpo de sonho, o corpo com que você vive o sonho. Em A arte de sonhar, de 1993, ele ensina que esse corpo se forma com a atenção de sonhar.\n\nA técnica tem duas partes. Antes de dormir, você sente o corpo por dentro, para que a atenção aprenda o caminho. Dentro do sonho, você procura as mãos e o corpo e firma a atenção neles.\n\nNo começo, o sonho costuma tremer ou se desfazer quando você olha para as mãos. Olhe por pouco tempo, desvie o olhar para a cena e volte às mãos.","passos":["Deite de costas e respire devagar até o corpo ficar pesado.","Sinta o contorno do corpo, parte por parte: os pés, as pernas, as mãos, o rosto.","Agora sinta o espaço dentro do corpo, como se ele estivesse cheio de luz, e perceba que existe um segundo corpo ali, com a sua mesma forma.","Repita devagar: “Esta noite o meu corpo de sonho desperta. No sonho, eu vejo as minhas mãos.”","Dentro do sonho, olhe para as mãos por um instante, depois para a cena, e volte às mãos. Sinta os pés no chão do sonho.","Se o sonho tremer, gire o corpo de sonho devagar ou esfregue as mãos uma na outra. Ao acordar, anote como era esse corpo."]},
    {"nome":"A imagem que se desprende","somSug":"mata","afirm":["Esta noite a minha imagem viaja e volta.","O que a minha imagem viver, eu lembro."],"de":"inspirado no que os Yanomami contam da utupë","ilus":"estrela-verde","texto":"Para os Yanomami, todo ser tem uma imagem, a utupë. De dia, ela fica presa ao corpo. À noite, o corpo fica na rede, e a imagem se desprende e vive as suas experiências no tempo do sonho. A antropóloga Hanna Limulja registrou isso a partir do que ouviu dos próprios Yanomami.\n\nEste gesto foi inspirado no que eles contam e não reproduz um rito deles. A ideia é adormecer sentindo que você tem uma imagem mais leve que o corpo, pronta para sair e voltar.\n\nO que essa imagem vive aparece como sonho. Por isso, a parte mais importante é lembrar e anotar ao acordar.","passos":["Deite e deixe o corpo pesar inteiro sobre a cama, como numa rede.","Sinta que, dentro do corpo, existe uma imagem sua, mais leve que ele, com a sua mesma forma.","Escolha um lugar da natureza para onde essa imagem vai: uma floresta, um rio, uma montanha.","Repita em silêncio: “Esta noite a minha imagem viaja e volta. O que ela viver, eu lembro.”","Adormeça vendo esse lugar, sem forçar a saída.","Ao acordar, fique parado e pergunte: “Por onde a minha imagem andou?” Anote tudo, mesmo um pedaço."]},
    {"nome":"Os braços do ka","somSug":"vazio","afirm":["O meu duplo desperta comigo.","O meu ka me acompanha na noite."],"de":"inspirado no ka do Egito antigo","ilus":"figura-cruz","texto":"No Egito antigo, cada pessoa nascia com o seu ka, a força vital, que os egiptólogos traduzem muitas vezes como o duplo. O hieróglifo do ka são dois braços erguidos, abertos para o alto.\n\nEsta é uma prática do Osirion inspirada nesse símbolo. Você faz o gesto do ka antes de deitar, sente a sua forma inteira e adormece com a intenção de que esse duplo desperte com você no sonho.\n\nO gesto ajuda o corpo a guardar a intenção. Com as noites, você pode começar a sentir, ao adormecer, uma presença com a sua forma ao seu lado: fique calmo e deixe que ela fique.","passos":["Antes de deitar, fique de pé ou sentado e erga os dois braços com as palmas para a frente, como o hieróglifo do ka.","Respire devagar três vezes e sinta a sua forma inteira, da cabeça aos pés.","Baixe os braços devagar e deite.","De olhos fechados, sinta que existe ao seu lado um duplo com a sua mesma forma, deitado junto de você.","Repita: “O meu duplo desperta comigo.” Adormeça com essa frase.","Ao acordar, anote o sonho e qualquer sensação de presença ou de um segundo corpo."]},
    {"nome": "A lua à meia-noite", "lua": true, "somSug": "tacas", "afirm": ["Esta noite a lua me acorda dentro do sonho.", "A luz da lua me guia do outro lado."], "de": "o gachirinkan do budismo Shingon e a lua de Myōe", "ilus": "lua", "texto": "No Japão, o monge Kūkai trouxe da China, no começo do século IX, o budismo Shingon. Uma das suas meditações mais antigas é o gachirinkan, a contemplação do disco da lua. O praticante vê no peito uma lua cheia, branca e fria, e a faz crescer até que ela ocupe o mundo inteiro. Depois a recolhe de volta ao peito.\n\nPara o Shingon, esse disco é a própria mente desperta, limpa como a lua sem nuvens.\n\nO monge Myōe, o mesmo que anotou os seus sonhos por quase quarenta anos, escrevia poemas para a lua que o acompanhava na volta da meditação noturna. Em 1968, ao receber o Nobel, o escritor Yasunari Kawabata lembrou que Myōe era chamado de o poeta da lua.\n\nEsta prática do Osirion junta as duas coisas: olhar a lua verdadeira à meia-noite e levar o disco dela para dentro do peito antes de dormir. Siga a lua do dia. Na cheia, ela está no alto do céu à meia-noite. Na crescente, desce a oeste. Na minguante, ainda está subindo, ou só nasce de madrugada. Na lua nova, ela não aparece, e você faz a prática com a lua imaginada.\n\nCom as noites, a lua passa a ser um sinal. Quando ela aparecer num sonho, pergunte: estou sonhando?", "passos": ["Antes de deitar, veja aqui a lua desta noite: a fase e onde ela fica à meia-noite.", "À meia-noite, vá até uma janela ou para fora e procure a lua. Se ela não estiver visível, feche os olhos e imagine a lua desta noite no céu.", "Olhe a lua sem pressa, respirando devagar. Deixe os olhos descansarem na luz dela.", "Sinta que da lua desce um filamento de luz branca até a sua testa, fino e contínuo, como um fio de prata.", "Deixe o filamento descer da testa até o meio do peito. Ali a luz forma um pequeno disco, como uma lua cheia.", "A cada inspiração, o disco cresce. A cada expiração, a luz se espalha pelo corpo. Fique assim por alguns minutos.", "Volte para a cama com o disco aceso no peito. Deitado, deixe que ele se expanda até o tamanho do quarto, depois da casa, depois do céu.", "Repita: “Esta noite a lua me acorda dentro do sonho.” Adormeça com o disco de luz.", "No sonho, procure a lua no céu. Quando ela aparecer, pergunte: estou sonhando?", "Ao acordar, anote o sonho e se a lua apareceu nele."]}

  ];

  // As afirmações antes de dormir: uma por noite, em sequência (a mesma lista está em netlify/functions/lembretes.mjs).
  const AFIRMACOES = [
    // Na linha de William Buhlman
    "Eu sou mais do que o meu corpo físico.",
    "Agora eu estou fora do corpo.",
    "Clareza, agora!",
    "Consciência, agora!",
    "Esta noite eu me lembro de tudo.",
    // Sobre quem eu sou
    "Eu sou um ser multidimensional.",
    "Eu sou consciência além deste corpo.",
    "Eu sou um espírito que atravessa os mundos.",
    "O meu corpo dorme; eu permaneço desperto.",
    "Eu sou luz, e a luz não dorme.",
    // Para despertar no sonho
    "Ao cair no sono, eu permaneço consciente.",
    "Esta noite eu percebo que estou sonhando.",
    "Quando algo estranho acontecer, eu desperto.",
    "Eu atravesso o limiar e volto lembrando de tudo.",
    // De proteção e entrega
    "Só o que é da luz me alcança nesta noite.",
    "Eu viajo em segurança e volto inteiro ao meu corpo."
  ];

  // Depois dos cinco atos do Arhat: as práticas que não são do livro
  const EXTRAS = [ATENCAO, FORCAS, DIALOGO, VER];

  // As práticas do dia das tradições (programa.js → ESTILOS[].dia). Só o que as fontes documentam; o resto é adaptação declarada.
  const DESPERTA = {
    k: "desperta", hora: "ao nascer do sol", ilus: "olho", ico: "sol", nome: "Desperta em paz", det: "Saudar a luz da manhã, como no templo de Dendera",
    texto: [
      { p: "No templo de Hathor, em Dendera, um hino gravado na fachada do santuário pede que a deusa e as outras deusas despertem em paz, e diz que os deuses madrugam todos os dias para adorá-la. Nos templos egípcios, o ritual do dia começava logo depois da primeira luz." },
      { p: "No Ano Novo, os sacerdotes subiam com a estátua de Hathor até um pequeno quiosque no telhado do templo, para que ela recebesse os primeiros raios do sol: a união da deusa com o disco solar." },
      { p: "Esta prática é uma adaptação inspirada nisso, e não o rito do templo. Logo ao acordar, vá até uma janela ou um lugar aberto com a luz da manhã." },
      { p: "Fique de pé, de frente para a luz, sem olhar direto para o sol." },
      { p: "Diga em voz baixa: “Desperta em paz.” É uma frase inspirada no hino, não a tradução dele." },
      { p: "Respire devagar por dois ou três minutos, sentindo a luz no rosto e nas mãos." },
      { p: "Pergunte a si mesmo: “Estou acordado?” E lembre o sonho da noite." }
    ]
  };

  const PUREZA = {
    k: "pureza", hora: "no fim da tarde", ilus: "rio", ico: "agua", nome: "Pensamentos puros", det: "Preparar-se para a noite como no santuário de Asclépio",
    texto: [
      { p: "Segundo Porfírio (Da Abstinência 2.19), sobre a entrada do santuário de Asclépio em Epidauro havia uma inscrição: puro deve ser quem entra no templo perfumado, e pureza é pensar coisas santas. A data dessa inscrição é discutida pelos estudiosos." },
      { p: "Antes de dormir no santuário, quem vinha pedir um sonho se purificava com um banho e fazia uma oferenda e uma prece (Emma e Ludwig Edelstein, Asclepius, 1945)." },
      { p: "Esta prática é uma adaptação inspirada nisso. No fim da tarde, lave o rosto e as mãos com água fresca, como um banho simbólico." },
      { p: "Leia devagar a frase da inscrição: “Puro deve ser quem entra; pureza é pensar coisas santas.”" },
      { p: "Por três minutos, deixe passar as preocupações do dia e troque cada uma por um pensamento bom." },
      { p: "Diga numa frase o que você pede ao sonho desta noite. E não leve discussões nem telas para a hora de dormir." }
    ]
  };
  const FLORESTA = {
    k: "floresta", hora: "durante o dia, ao ar livre", ilus: "morro-figuras", ico: "raiz", nome: "Sonhar a floresta", det: "Escutar os seres vivos e levar um deles para a noite",
    texto: [
      { p: "Em A queda do céu, com Bruce Albert, o xamã yanomami Davi Kopenawa diz que os brancos dormem muito, mas sonham só com eles mesmos, enquanto os Yanomami sonham longe; e que quem não sabe sonhar a floresta não a defende." },
      { p: "Na etnografia de Hanna Limulja, o sonho yanomami tem consequência durante o dia: quem sonha presta atenção ao que está em volta." },
      { p: "Não é um rito yanomami: é um gesto inspirado no que eles contam. Fique cinco minutos ao ar livre, ou junto a uma árvore ou uma planta." },
      { p: "Escute os sons e repare em três seres vivos que não são gente: um pássaro, um inseto, uma árvore." },
      { p: "Escolha um deles e guarde a imagem. À noite, ao deitar, lembre dele e deseje sonhar mais longe que você mesmo." }
    ]
  };
  const ESCUTA = {
    k: "escuta", hora: "uma vez ao dia, em silêncio", ilus: "estrela-terra", ico: "lua", nome: "Escuta profunda", det: "Inspirada em dadirri, como Miriam-Rose Ungunmerr-Baumann a ofereceu",
    texto: [
      { p: "Dadirri é uma palavra dos povos Ngan'gikurungkurr e Ngen'giwumirri, da região do rio Daly, no norte da Austrália. A educadora Miriam-Rose Ungunmerr-Baumann a descreve como escuta interior e profunda e consciência quieta, e a ofereceu aos australianos como um presente." },
      { p: "Ela fala de aprender observando e escutando, esperando, e só então agindo. Dadirri não é uma técnica de sonho: é uma escuta que acalma por dentro." },
      { p: "Esta prática é inspirada nas palavras dela, e não um rito aborígene. Sente-se ao ar livre ou junto a uma janela, sem o celular." },
      { p: "Escute os sons de perto e de longe, sem dar nome e sem julgar." },
      { p: "Espere. Não faça nada: só repare na quietude por dentro." },
      { p: "Leve essa mesma escuta para a hora de dormir." }
    ]
  };
  const VERDADE = {
    k: "verdade", hora: "o dia inteiro", ilus: "estrela-lilas", ico: "luz", nome: "A fala verdadeira", det: "Durante o dia, falar só a verdade",
    texto: [
      { p: "Um hadith de Sahih Muslim (2263) liga o dia ao sonho: os sonhos mais verdadeiros vêm aos que são mais verdadeiros na fala." },
      { p: "A tradição registra também que o Profeta e os seus companheiros faziam uma sesta breve ao meio-dia (Sahih al-Bukhari 939 e 6281)." },
      { p: "Esta prática é uma adaptação inspirada nesse hadith. De manhã, proponha a si mesmo: hoje não digo nada que não seja verdade, nem exagero." },
      { p: "Ao meio-dia, repare onde a fala quis escapar da verdade." },
      { p: "No fim da tarde, por cinco minutos, reveja o dia. Se disse algo errado a alguém, corrija quando for possível." },
      { p: "Antes de dormir, lembre o hadith: a fala verdadeira prepara o sonho verdadeiro." }
    ]
  };
  // O homem pássaro: uma prática do dia diferente a cada técnica (os capítulos de Viagem a Ixtlan, 1972)
  const HISTORIA = {
    k: "historia", hora: "o dia inteiro", ilus: "fita-estrela", ico: "pena", nome: "Apagar a história pessoal", det: "Não repetir hoje uma história sobre si mesmo",
    texto: [
      { p: "Em Viagem a Ixtlan, no capítulo “Apagar a história pessoal”, Don Juan ensina a deixar o passado de lado e a não alimentar a imagem que os outros fazem de nós: assim se fica mais livre e menos previsível." },
      { p: "Hoje, repare numa história sobre você que você costuma contar: “eu sou assim”, “comigo sempre acontece isso”." },
      { p: "Durante o dia, não a repita, nem em voz alta, nem por dentro." },
      { p: "À noite, antes de dormir, repare como ficou mais leve." }
    ]
  };
  const MORTE = {
    k: "conselheira", hora: "o dia inteiro", ilus: "figura-fio", ico: "pena", nome: "A conselheira à esquerda", det: "Dar peso a cada gesto do dia",
    texto: [
      { p: "Em Viagem a Ixtlan, no capítulo “A morte é uma conselheira”, Don Juan diz que a morte está sempre à nossa esquerda, a um braço de distância, e que lembrar dela tira a mesquinharia e dá peso a cada ato." },
      { p: "Aqui não se trata de pensar em morrer: é lembrar que este dia é precioso e não volta." },
      { p: "Quando se irritar com algo pequeno hoje, sinta o espaço à sua esquerda e pergunte: isto importa mesmo?" },
      { p: "À noite, lembre um gesto do dia que você fez inteiro, com atenção." }
    ]
  };
  const SOMBRAS = {
    k: "sombras", hora: "à tarde, por três minutos", ilus: "fitas", ico: "luz", nome: "Olhar as sombras", det: "O não-fazer: reparar no que sempre se ignora",
    texto: [
      { p: "Em Viagem a Ixtlan, no capítulo “Não-fazer”, Don Juan ensina a prestar atenção ao que normalmente ignoramos: por exemplo, olhar as sombras das folhas, e não as folhas." },
      { p: "Escolha uma planta ou uma árvore com luz batendo nela." },
      { p: "Por três minutos, com os olhos relaxados, olhe só as sombras: as formas, os buracos de luz, como elas se mexem." },
      { p: "Quando os olhos quiserem voltar às folhas, volte às sombras." }
    ]
  };
  const MARCHA = {
    k: "marcha", hora: "numa caminhada do dia", ilus: "figura-descendo", ico: "pena", nome: "O passo atento", det: "Caminhar confiando no corpo",
    texto: [
      { p: "Em Viagem a Ixtlan, no capítulo “A marcha de poder”, Don Juan ensina a correr no escuro, em terreno difícil, com os olhos fixos no chão logo à frente, confiando no corpo e não na vista." },
      { p: "O app não indica correr no escuro: esta é uma adaptação segura. Caminhe devagar num lugar plano e iluminado." },
      { p: "Deixe o olhar suave, um pouco à frente dos pés, sem fixar em nada." },
      { p: "Sinta cada passo tocando o chão e deixe o corpo encontrar o caminho." },
      { p: "Faça por cinco a dez minutos." }
    ]
  };
  const MEDITAR_SONHO = {
    k: "meditar-sonho", hora: "no fim do dia, sentado", ilus: "lua", ico: "lua", nome: "Meditar para sonhar", det: "Como o monge Myōe, orientar o sonho pela meditação",
    texto: [
      { p: "O monge Myōe meditava sentado e recitava no templo Kōzanji. Pela meditação, ele tentava conduzir a mente a sonhar com o que buscava, e anotava no mesmo caderno as visões da meditação e os sonhos da noite." },
      { p: "Esta prática é uma adaptação inspirada nele. Sente-se em silêncio, de dia, por cinco a dez minutos." },
      { p: "No fim, traga à mente a imagem ou o tema que você quer sonhar esta noite." },
      { p: "Se surgir alguma imagem durante a meditação, anote no diário como “visão”." },
      { p: "Depois, compare as visões do dia com os sonhos da noite, como Myōe fazia." }
    ]
  };
  const DIAS = [DESPERTA, PUREZA, FLORESTA, ESCUTA, VERDADE, HISTORIA, MORTE, SOMBRAS, MARCHA, MEDITAR_SONHO];
  return { ATOS, ALVOS, VIAGENS, NOITE, AFIRMACOES, EXTRAS, DIAS };
})();
