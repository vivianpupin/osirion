// A voz do mestre: nos momentos de avanço, o olho fala como um mestre, dá um presente e deixa uma missão.
// Uma fala por dia, numa janela à frente do app; as recebidas ficam na Jornada ("As palavras do mestre").
// As falas valem para todos os caminhos. Na primeira, a linha TRADICAO[caminho] diz o nome que aquela tradição dá
// às faculdades adormecidas. Os textos de tradição passam pela revisão da Vivian.
window.MESTRE = {
  TRADICAO: {
    arhat: "Neste caminho, o objetivo é tornar-se um Arhat: desperto no dia e na noite.",
    guerreiro: "Dom Juan falava da atenção de sonho e do corpo de sonho.",
    yoga: "No Tibete, falam da luz clara e do corpo ilusório. Na Índia, do Yoga Nidra, o sono desperto.",
    himalaia: "As Upanishads chamam de turīya, o quarto estado. Os Yoga Sūtras falam dos siddhis.",
    cosmico: "LaBerge chamou de sonho lúcido. Monroe, de segundo corpo.",
    egito: "No Egito, falavam do Ba, a alma que voa como um pássaro, e do Akh, o ser luminoso.",
    grecia: "Nos templos de Asclépio, o deus vinha encontrar quem dormia.",
    indigenas: "Os xamãs Yanomami veem em sonho os xapiri, os espíritos da floresta.",
    aborigenes: "Os povos da Austrália falam do Dreaming, o tempo que foi e ainda é.",
    sufis: "Ibn Arabi falava do barzakh, o mundo entre dois mundos.",
    japao: "O monge Myōe guardou os seus sonhos por mais de trinta anos, como uma prática."
  },
  // noites: N = a missão é uma prática de N noites; nessas noites ela é o foco da tela da noite, no lugar da técnica.
  // quando: "noite" (o presente volta na tela da noite, em Vou dormir) ou "manha" (também volta lá, como o que fazer ao acordar).
  // Os presentes do dia: práticas de presença para fazer acordado, que ficam no Agora.
  // Um a cada fala do mestre, junto com o presente da noite: primeiro os do caminho da pessoa, depois os de todos.
  // Os textos de tradição passam pela revisão da Vivian.
  DIA: {
    todos: [
      { nome: "Cinco respirações", texto: "Hoje, cinco vezes, pare o que estiver fazendo. Onde estiver: na fila, no trânsito, diante da tela.\n\nRespire fundo cinco vezes. Sinta o ar entrar fresco pelo nariz, encher o peito, e sair morno, levando junto um pouco do peso.\n\nNessas cinco respirações você está inteiro aqui. É essa presença do dia que, aos poucos, acorda dentro da noite." },
      { nome: "A luz do sol", texto: "Pela manhã, encontre um pouco de sol. Feche os olhos e vire o rosto para a luz. Nunca olhe direto para ele.\n\nSinta o calor na testa, nas pálpebras, nas bochechas. Imagine a luz entrando pelo alto da cabeça e descendo devagar, clareando por dentro tudo o que pesa.\n\nFique alguns minutos assim. A luz da manhã também acerta o relógio do corpo, e quem recebe o sol cedo dorme melhor à noite." },
      { nome: "As mãos", texto: "Pare e olhe para as suas mãos como se nunca as tivesse visto. As linhas da palma, a cor da pele, as unhas, o peso de cada dedo.\n\nAgora pergunte, de verdade: estou sonhando? Olhe ao redor com calma antes de responder. Tudo está firme? As letras ficam paradas?\n\nQuem faz essa pergunta com sinceridade durante o dia, um dia acaba fazendo dentro do sonho. E aí descobre que está sonhando." },
      { nome: "Os sons ao redor", texto: "Feche os olhos por um minuto e só escute.\n\nPrimeiro o som mais distante: um carro, um pássaro, o vento. Depois o mais perto: a sua própria respiração. E então o silêncio que fica entre eles.\n\nNão dê nome a nada. Deixe os sons chegarem e irem embora. A atenção que escuta assim, sem julgar, é a mesma que um dia desperta no sonho." },
      { nome: "Os passos", texto: "Na próxima vez que caminhar, diminua um pouco o ritmo.\n\nSinta o calcanhar tocar o chão, o peso passar pela planta do pé e chegar aos dedos. E o outro pé, que se levanta e vai.\n\nDez passos inteiros, assim. A cada passo, você volta para o agora, e a mente que corria para longe volta junto." },
      { nome: "As nuvens", texto: "Encontre um pedaço de céu e olhe as nuvens por alguns instantes.\n\nVeja como mudam de forma sem pressa: uma se desfaz, outra se junta, uma terceira atravessa o céu inteiro.\n\nOs pensamentos são assim também: chegam, mudam e vão embora. Você não precisa segurar nenhum. Só olhe, como quem olha o céu." },
      { nome: "A cor do dia", texto: "Escolha uma cor agora: azul, vermelho, amarelo.\n\nDurante o dia, sempre que ela aparecer, numa roupa, num carro, numa placa, pare um instante e pergunte: estou sonhando? Olhe ao redor com calma antes de responder.\n\nÉ um jeito leve de levar a pergunta para dentro dos sonhos. Um dia a cor aparece lá, e você se lembra." },
      { nome: "O cheiro", texto: "Hoje, antes de comer ou beber alguma coisa, feche os olhos e sinta o cheiro primeiro.\n\nO café, a fruta, o pão. Deixe o cheiro chegar inteiro, antes do primeiro gole ou da primeira mordida.\n\nO olfato traz você direto para o agora. E os cheiros também aparecem nos sonhos, às vezes com uma força que acorda a gente lá dentro." },
      { nome: "O espelho", texto: "Ao passar por um espelho hoje, pare e olhe nos próprios olhos por três respirações.\n\nSem arrumar o cabelo, sem julgar o rosto. Só encontre quem está ali, olhando de volta.\n\nÉ um encontro raro: você, presente, diante de você. Quem aprende a se encontrar assim de dia se reconhece mais fácil dentro do sonho." },
      { nome: "A árvore", texto: "Encontre uma árvore e fique um minuto perto dela.\n\nOlhe o tronco firme, a casca, as folhas se mexendo com o vento. Se puder, encoste a mão nela.\n\nRespire junto: os pés no chão como raízes, o peito aberto como a copa, recebendo a luz. Ela está ali há anos, inteira no agora. Fique um pouco com ela." },
      { nome: "A pausa da porta", texto: "Hoje, toda vez que passar por uma porta, faça uma pausa de uma respiração.\n\nSinta o momento de atravessar: o lugar que fica para trás, o lugar novo que começa.\n\nVocê atravessa acordado. No sonho, as cenas mudam o tempo todo, e é nessas passagens que a lucidez pode acender." },
      { nome: "O sorriso de dentro", texto: "Feche os olhos e sorria de leve, só com o canto da boca.\n\nSinta esse sorriso descer devagar: pelo rosto, que se solta; pelo pescoço; pelo peito, que se abre; pela barriga, que relaxa.\n\nFique um minuto assim. O corpo descansa, a mente clareia, e você volta para o dia mais leve." },
      { nome: "O céu da tarde", texto: "No fim da tarde, pare um pouco e olhe a luz mudar.\n\nO dourado sobre as coisas, o rosa no céu, o primeiro azul escuro que chega devagar. Fique até a primeira estrela, se puder.\n\nDespeça-se do dia com calma. O entardecer é a primeira porta para a noite e para os sonhos que vêm com ela." },
      { nome: "A água", texto: "No banho ou ao beber água, sinta a água de verdade.\n\nA temperatura na pele, o peso dela caindo nos ombros, o caminho fresco que faz por dentro do corpo.\n\nDeixe que ela leve o cansaço do dia. Em muitas tradições, a água abre e fecha o dia, como uma limpeza do corpo e da mente." }
    ],
    arhat: [
      { nome: "Desperto no dia", texto: "O caminho começa pelo dia: quem está desperto acordado aprende a despertar sonhando.\n\nTrês vezes hoje, pare e diga por dentro: eu estou aqui. Sinta o corpo, o lugar onde está, a luz, a hora.\n\nEsse instante de presença é a semente da lucidez. Plante três hoje." },
      { nome: "O céu e as nuvens", texto: "Feche os olhos e imagine um céu imenso e claro.\n\nO que você sente e pensa passa por ele como nuvens: uma preocupação, uma lembrança, um desejo. Elas chegam, mudam de forma e vão.\n\nO céu continua ali, aberto, sem se manchar. Você é o céu. Volte a ele sempre que uma nuvem pesar." },
      { nome: "O sol no peito", texto: "Ao receber o sol, feche os olhos e leve a atenção para o meio do peito.\n\nImagine a luz entrando ali e acendendo um ponto claro, pequeno como uma chama. A cada respiração, ele cresce um pouco e aquece por dentro.\n\nLeve essa luz com você o dia inteiro. À noite, é ela que você leva para os sonhos." }
    ],
    guerreiro: [
      { nome: "Parar o mundo", texto: "Dom Juan, o mestre de Castaneda, ensinava a calar a voz que fala sem parar dentro da cabeça.\n\nHoje, escolha uma árvore ou um pedaço de céu e olhe por um minuto sem dar nome a nada: nem folha, nem nuvem, nem bonito. Só olhe.\n\nQuando essa voz se cala, o mundo parece diferente. Ele chamava isso de parar o mundo." },
      { nome: "A morte como conselheira", texto: "Dom Juan dizia que a morte caminha sempre à nossa esquerda, a um braço de distância, como conselheira.\n\nHoje, diante de uma escolha pequena, sinta essa presença ao seu lado e pergunte: se este fosse o meu último dia, como eu faria isto?\n\nA resposta tira o peso do que não importa. O guerreiro vive cada ato como se fosse o último, e por isso vive inteiro." },
      { nome: "A recapitulação", texto: "Os guerreiros recapitulam: relembram as cenas da vida respirando, para recolher a energia que ficou presa nelas.\n\nAo fim do dia, lembre um momento de hoje. Inspire virando o rosto devagar de um ombro ao outro, e expire voltando, como quem varre a cena com a respiração.\n\nRepita até a lembrança ficar leve. A energia que volta para você é a que vai usar nos sonhos." }
    ],
    yoga: [
      { nome: "O céu aberto", texto: "No Tibete, os iogues misturam a mente com o céu.\n\nOlhe para um céu limpo. Solte os olhos, sem fixar em nada, e deixe a atenção se abrir até não ter mais borda, até o céu de fora e o espaço de dentro serem o mesmo.\n\nFique alguns instantes nessa amplidão, sem pensar nela. É dessa clareza que nasce o sonho lúcido." },
      { nome: "O dia como sonho", texto: "No yoga dos sonhos tibetano, a prática começa de dia.\n\nAo longo das horas, lembre-se: tudo isto é como um sonho. As formas, as vozes, o que você sente. Diga por dentro, ao ver cada coisa: isto é um sonho.\n\nNão é para fugir do mundo, mas para segurá-lo com mais leveza. Quem vê o dia como sonho passa a ver o sonho como sonho." },
      { nome: "O sankalpa", texto: "No Yoga Nidra, escolhe-se um sankalpa: uma intenção curta, verdadeira, dita no presente, como algo que já é.\n\nFeche os olhos e procure a sua. Pode ser: eu desperto nos meus sonhos. Ou: eu estou em paz.\n\nAo meio-dia, repita três vezes, com calma, sentindo cada palavra. Ela vai fundo e trabalha enquanto você dorme." }
    ],
    himalaia: [
      { nome: "A água para o sol", texto: "Na Índia, ao amanhecer, as pessoas entram no Ganges, o rio sagrado, e oferecem a sua água ao sol que nasce.\n\nCom as mãos em concha, elevam a água diante da luz e a deixam cair de volta ao rio, devagar, brilhando, enquanto rezam em silêncio.\n\nDe manhã cedo, faça a sua oferenda: um pouco de água nas mãos, o rosto voltado para a luz, sem olhar direto para o sol. Deixe a água cair e sinta a luz entrar e limpar." },
      { nome: "Neti neti", texto: "As Upanishads, os textos antigos da Índia, ensinam neti neti: não é isto, não é isto.\n\nHoje, quando um pensamento, uma dor ou um incômodo chegar, diga por dentro: não sou isto. E solte.\n\nPergunte então: e o que fica? Fica quem vê. Essa consciência silenciosa, que assiste a tudo, é o que você é, acordado ou sonhando." },
      { nome: "Mauna", texto: "Muitos sadhus, os renunciantes do Himalaia, guardam mauna: o voto de silêncio.\n\nEscolha meia hora de hoje sem falar e sem celular. Se estiver com alguém, avise antes.\n\nNo começo, a mente fala ainda mais alto. Depois, aos poucos, ela vai baixando a voz. Escute o que o silêncio traz." }
    ],
    cosmico: [
      { nome: "O teste do texto", texto: "Stephen LaBerge, que provou em laboratório que o sonho lúcido existe, propôs um teste simples: ler, desviar os olhos e ler de novo.\n\nNo sonho, as letras quase nunca ficam paradas. Mudam, se embaralham, viram outra coisa.\n\nFaça isso cinco vezes hoje, numa placa, num rótulo, numa tela. E pergunte de verdade, sem pressa: estou sonhando?" },
      { nome: "Atenção plena", texto: "Pesquisas mostram que quem pratica atenção plena tem mais sonhos lúcidos.\n\nEscolha uma tarefa simples de hoje: lavar a louça, escovar os dentes, fazer o café. Faça com toda a atenção, como se fosse a primeira vez.\n\nA água na mão, o som, o cheiro, cada movimento. Quando a mente fugir, traga de volta. É assim que se treina o despertar." },
      { nome: "Corpo solto, mente desperta", texto: "Robert Monroe, que estudou as viagens fora do corpo, ensinava um estado: o corpo dorme e a mente fica acordada.\n\nNo meio do dia, sente-se e solte, um por um: os ombros, o rosto, a mandíbula, as mãos. Sinta o corpo ficar pesado.\n\nConte dez respirações, sem deixar a atenção cair. O corpo descansa, e você continua ali, desperto." }
    ],
    egito: [
      { nome: "Khepri, o sol que nasce", texto: "No Egito antigo, o sol da manhã era Khepri, o escaravelho que empurra o sol para fora da noite e o faz renascer a cada dia.\n\nAo ver a primeira luz de hoje, pare um instante e saúde o dia como um renascimento.\n\nO que ficou ontem fica ontem. Hoje você também nasce de novo, com o sol." },
      { nome: "A pena de Maat", texto: "Para os egípcios, Maat era a verdade e a harmonia do mundo. No outro lado, o coração de cada um era pesado numa balança contra a sua pena.\n\nHoje, antes de falar, pergunte por dentro: isto é verdadeiro? É justo?\n\nUm coração leve como a pena é um coração em paz. E um coração em paz sonha com mais clareza." },
      { nome: "O voo do Ba", texto: "Os egípcios acreditavam no Ba, a alma em forma de pássaro com rosto humano, que saía do corpo, voava pelo mundo e voltava.\n\nHoje, ao ver um pássaro voando, acompanhe o voo com os olhos até onde puder.\n\nSinta-se leve, como ele, como quem também pode sair e voltar. É esse voo que se aprende nos sonhos." }
    ],
    grecia: [
      { nome: "A luz de Apolo", texto: "Na Grécia, Asclépio, o deus que curava pelos sonhos, era filho de Apolo, o deus da luz.\n\nAo receber o sol hoje, feche os olhos e imagine a luz entrando pelo corpo como um remédio, chegando aonde dói, onde pesa.\n\nAgradeça a luz. Os gregos acreditavam que a cura começava no dia e se completava no sonho." },
      { nome: "Conhece-te a ti mesmo", texto: "Na entrada do templo de Apolo, em Delfos, estava escrito: conhece-te a ti mesmo.\n\nHoje, quando sentir uma reação forte, raiva, pressa, alegria, dê um passo para trás por dentro e observe, como quem olha outra pessoa.\n\nCom curiosidade, sem julgar. Quem se conhece de dia se reconhece no sonho." },
      { nome: "O banho do peregrino", texto: "Antes de dormir no templo de Asclépio à espera de um sonho de cura, o peregrino se banhava para chegar limpo.\n\nNo banho de hoje, sinta a água cair e imagine que ela leva embora o que pesa: o cansaço, as palavras duras, as preocupações.\n\nAo sair, diga por dentro: eu me preparo para os sonhos." }
    ],
    indigenas: [
      { nome: "A escuta da floresta", texto: "Os povos da floresta aprendem desde pequenos a escutar: o vento que muda, o pássaro que avisa, a chuva que ainda vai chegar.\n\nPerto de árvores ou plantas, fique três minutos em silêncio, só escutando.\n\nProcure um som que você nunca tinha notado. A floresta fala o tempo todo com quem sabe ouvir." },
      { nome: "Pés na terra", texto: "Tire os sapatos e pise na terra, na grama ou na areia por alguns minutos.\n\nSinta a temperatura do chão, a textura, o peso do corpo descendo pelos pés.\n\nA terra sustenta você sem pedir nada. Tudo o que vive está ligado a ela. Respire e deixe o corpo lembrar disso." },
      { nome: "O sonho contado", texto: "Em muitos povos da floresta, os sonhos são contados de manhã, para a família, ao redor do fogo.\n\nHoje, conte um sonho seu a alguém de confiança. Com calma, com os detalhes que lembrar.\n\nO sonho dito em voz alta fica vivo, e quem conta os sonhos passa a lembrar mais deles." }
    ],
    aborigenes: [
      { nome: "Dadirri", texto: "Miriam-Rose Ungunmerr, uma anciã aborígene da Austrália, fala de dadirri: a escuta profunda e quieta.\n\nÉ estar inteiro onde se está, sem pressa, como a água parada de um poço.\n\nSente-se ao ar livre por alguns minutos e só esteja ali. Escutando a terra, o vento, você mesmo. Nada para fazer, nenhum lugar para ir." },
      { nome: "A terra que conta", texto: "Para os povos aborígenes, a terra é viva: cada pedra, cada rio, cada morro guarda uma história do Tempo do Sonho, quando os ancestrais criaram o mundo.\n\nHoje, olhe para um lugar que você conhece bem como se ele tivesse uma história para contar.\n\nO que esse lugar já viu? O que ele guarda? Escute." },
      { nome: "O caminho cantado", texto: "Os aborígenes atravessam a terra por songlines, caminhos cantados: cada trecho do caminho tem o seu canto, e quem canta sabe por onde ir.\n\nHoje, ao caminhar, cantarole baixinho, no ritmo dos passos.\n\nSinta o caminho virar canção. O corpo se lembra do caminho pelo canto." }
    ],
    sufis: [
      { nome: "O dhikr", texto: "Os sufis praticam o dhikr, a lembrança: repetir um nome sagrado junto com a respiração, até o coração repetir sozinho.\n\nHoje, escolha uma palavra que seja sagrada para você. Diga por dentro ao inspirar e ao expirar.\n\nLembrar é despertar. O coração que lembra de dia lembra também na noite." },
      { nome: "Presença no respirar", texto: "Os sufis naqshbandi ensinam hosh dar dam: presença em cada respiração. Nenhuma respiração sem lembrança.\n\nHoje, a cada porta que atravessar, sinta uma respiração inteira: o ar entrando, a pausa, o ar saindo.\n\nUma respiração consciente basta para trazer você de volta." },
      { nome: "Morrer antes de morrer", texto: "Os sufis dizem: morra antes de morrer.\n\nPor um minuto, de olhos fechados, solte o que você acha que é: o nome, a história, os planos, o que esperam de você.\n\nO que fica quando tudo isso se solta? Fica uma presença simples, viva. É ela que atravessa o sono acordada." }
    ],
    japao: [
      { nome: "O banho de floresta", texto: "No Japão, o shinrin-yoku, o banho de floresta, é andar entre árvores devagar, com todos os sentidos abertos.\n\nPerto de uma árvore ou de um jardim, respire fundo. Toque a casca, sinta o cheiro das folhas, escute o vento.\n\nNão é caminhada para chegar a lugar nenhum. É deixar a natureza entrar e limpar." },
      { nome: "Apenas sentar", texto: "No zen, senta-se e apenas se senta. Os japoneses chamam isso de shikantaza.\n\nCinco minutos: costas retas, olhos baixos, mãos no colo. Sinta a respiração entrar e sair.\n\nQuando um pensamento vier, não brigue com ele. Só volte para a respiração, quantas vezes for preciso." },
      { nome: "Ichigo ichie", texto: "Os mestres do chá japonês diziam ichigo ichie: um encontro, uma vez. Cada momento acontece uma só vez e nunca mais se repete.\n\nNum encontro de hoje, com alguém, com uma xícara de chá, com a luz da janela, esteja inteiro.\n\nComo se fosse o único. Porque é." }
    ]
  },

  // k: a chave do momento (a condição fica no index.html). {tradicao} é trocado pela linha do caminho.
  // Os textos são em parágrafos curtos (separados por uma linha em branco), sem quebras dentro deles.
  FALAS: [
    { k: "inicio", titulo: "O início",
      fala: "Que bom que você chegou.\n\nVocê está começando um caminho muito bonito: o de despertar o seu potencial como ser humano.\n\nTodas as noites, ao dormir, você entra em outro mundo: anda por lugares, encontra pessoas, sente medo, alegria, saudade. E, ao acordar, quase tudo se apaga, como se nada tivesse acontecido.\n\nLembrar, perceber, despertar dentro do sonho, viajar: são faculdades que todo ser humano tem e que, na maioria das pessoas, seguem adormecidas. Elas podem ser despertadas.\n\nCada tradição deu a elas um nome diferente, mas todas falam do mesmo. {tradicao}\n\nCada passo abre o seguinte, no seu tempo. Eu caminho ao seu lado. Quando houver algo a dizer, eu apareço.",
      quando: "manha", presente: { nome: "A pergunta da manhã", texto: "Ao acordar, antes de abrir os olhos e antes de se mexer, pergunte por dentro: onde eu estava?\n\nFique quieto alguns instantes. O sonho costuma voltar pelo fio de uma imagem ou de uma sensação. Puxe esse fio devagar." },
      missao: "Por três manhãs, anote o que voltar, mesmo que seja só uma cor, uma sensação, uma imagem. Às vezes, algo aleatório pode se desenrolar em uma longa história." },
    { k: "primeiro-sonho", titulo: "A primeira página",
      fala: "Você trouxe o primeiro sonho.\n\nParece pouco. Mas a mente percebe quando alguém começa a prestar atenção nela, e passa a guardar mais.\n\nDaqui a algumas semanas, esta página vai parecer o começo de um mapa.",
      presente: { nome: "O sinal de sonho", texto: "Releia o que escreveu e procure o que só poderia acontecer num sonho: um lugar que muda, alguém que já partiu, uma luz estranha.\n\nIsso é um sinal de sonho. Quando ele voltar, vai ser o seu aviso." },
      missao: "Anote o sonho por três manhãs seguidas, nem que seja um pedaço." },
    { k: "tres-dias", titulo: "A chama acesa",
      fala: "Três dias seguidos.\n\nOlhe a chama, no alto da tela. Ela cresce com a constância, e é a constância que abre as portas deste caminho.\n\nUm gesto pequeno, repetido todos os dias, vale mais do que um grande esforço de vez em quando.",
      quando: "manha", presente: { nome: "O primeiro minuto", texto: "Ao acordar, não pegue o celular e não levante. O primeiro minuto é do sonho.\n\nFique imóvel, de olhos fechados, e deixe as imagens voltarem. Só depois escreva." },
      missao: "Amanhã, fique um minuto imóvel antes de anotar o sonho." },
    { k: "semana", titulo: "Sete dias",
      fala: "Uma semana inteira.\n\nAlgo já mudou, mesmo que você ainda não perceba. Os sonhos ficam mais nítidos, voltam com mais facilidade, deixam rastros durante o dia.\n\nÉ a mente respondendo ao seu cuidado.",
      quando: "noite", presente: { nome: "O olhar da testemunha", texto: "Quando deitar, observe as imagens que surgem antes do sono, sem segui-las.\n\nFormas, rostos, cores, às vezes uma névoa de luz. Quem aprende a assistir o adormecer descobre que pode atravessá-lo acordado." },
      missao: "Por sete noites, faça a técnica da semana antes de dormir." },
    { k: "dez-sonhos", titulo: "O mapa das noites",
      fala: "Dez sonhos guardados.\n\nJá dá para ver um desenho. Lugares que se repetem, pessoas que voltam, uma emoção que insiste.\n\nEsses retornos são as portas das suas noites. Conhecê-las é o começo da lucidez.",
      presente: { nome: "Os sonhos repetidos", texto: "No Diário, em Sonhos repetidos, aparecem as palavras que mais voltam.\n\nEscolha uma. Durante o dia, sempre que encontrá-la, pare e pergunte: estou sonhando?" },
      missao: "Escolha o seu sinal de sonho e leve-o com você esta semana." },
    { k: "lucidez", noites: 3, titulo: "O olho entreaberto",
      fala: "Por um instante, você soube que sonhava.\n\nTalvez tenha durado um segundo e a cena tenha se desfeito logo em seguida. Acontece com quase todo mundo no começo.\n\nEsse instante é uma semente. Ele volta, e a cada vez fica um pouco mais.",
      quando: "noite", presente: { nome: "Clareza, agora!", texto: "Quando você percebe que está sonhando, a cena costuma tremer e se apagar: a emoção da descoberta puxa o corpo para acordar.\n\nPara ficar no sonho, esfregue as mãos uma na outra e diga com firmeza: “Clareza, agora!”\n\nSentir as mãos e ouvir a própria voz prende a atenção lá dentro, e a cena volta a ficar nítida." },
      missao: "Por três noites, antes de dormir, lembre o momento em que percebeu que sonhava e imagine-se ali, esfregando as mãos e dizendo: “Clareza, agora!”" },
    { k: "lucido", titulo: "Desperto no sonho",
      fala: "Você despertou dentro do sonho, sabendo onde estava.\n\nPoucas pessoas vivem isso. Guarde cada detalhe: a luz, o chão, o que o corpo sentiu.\n\nO próximo passo é ficar. Com calma, sem pressa de fazer nada.",
      quando: "noite", presente: { nome: "O giro", texto: "Se a cena começar a escapar, gire o corpo como um pião.\n\nO movimento firma o sonho ou abre um lugar novo. Nos dois casos, você continua lá." },
      missao: "No próximo sonho lúcido, olhe as mãos e respire fundo três vezes antes de qualquer coisa." },
    { k: "estagio", titulo: "Um novo estágio",
      fala: "Você atravessou um estágio.\n\nO que foi praticado até aqui não se perde. Fica no corpo, como um caminho que o pé já conhece.\n\nAgora o chão muda um pouco. Vá devagar e deixe o novo se mostrar.",
      presente: { nome: "A releitura", texto: "Na Jornada, em O que já passou, está tudo o que você recebeu até aqui.\n\nVolte a um ensinamento antigo. Hoje ele vai dizer outra coisa." },
      missao: "Leia hoje o primeiro ensinamento do novo estágio." },
    { k: "pesadelo", titulo: "O medo",
      fala: "Veio uma noite difícil.\n\nO pesadelo também é um mensageiro. Ele chega com tanta força que muitas vezes é ali que alguém percebe, pela primeira vez, que está sonhando.\n\nDa próxima vez, em vez de fugir, fique. E olhe.",
      quando: "noite", presente: { nome: "A pergunta ao medo", texto: "Se o pesadelo voltar e você perceber que sonha, vire-se para o que assusta e pergunte: “Quem é você?” ou “O que você veio me mostrar?”\n\nMuitas vezes a figura muda diante da pergunta." },
      missao: "Releia o pesadelo e escreva como ele terminaria se você tivesse ficado." },
    { k: "alvo", noites: 3, titulo: "O alvo acertado",
      fala: "Você acertou o alvo.\n\nO sonho começou a ouvir a sua intenção. É assim que nascem as viagens.\n\nEu li o seu sonho ao lado do alvo. Abra o presente.",
      presente: { nome: "A leitura do alvo", texto: "{leitura}" },
      missao: "Sorteie um novo alvo e durma com ele por três noites." },
    { k: "trinta", titulo: "Um mês",
      fala: "Trinta dias no caminho.\n\nVocê já não dorme do mesmo jeito. O sono deixou de ser um apagão e virou um território, com lugares, rostos e trilhas que você reconhece.\n\nE quem conhece um território pode escolher para onde ir.",
      quando: "noite", presente: { nome: "Os alvos", texto: "No mundo da noite, o oráculo dos alvos mostra um lugar para visitar. Ele escolhe por você, como uma sincronicidade.\n\nAntes de dormir, imagine o lugar com todos os sentidos e adormeça dentro dele." },
      missao: "Quando o oráculo se abrir para você, durma com o alvo na sua mente, como se já estivesse nesse local." },
    { k: "viagem", titulo: "A travessia",
      fala: "Você saiu do corpo, ou sentiu a porta se abrir.\n\nTodas as tradições guardam relatos desse momento, e agora ele também é seu. Escreva o que viu enquanto ainda está vivo na memória.\n\nNão há pressa para voltar lá. A porta, uma vez aberta, reconhece você.",
      quando: "noite", presente: { nome: "O retorno", texto: "Para voltar, pense no seu corpo deitado e mexa devagar um dedo da mão física.\n\nO corpo chama você de volta, sempre." },
      missao: "Anote a viagem com todos os detalhes ainda hoje." }
  ],
  // Quando a pessoa chega a um alvo de novo, o mestre volta a falar (uma vez por sonho).
  OUTRO_ALVO: { titulo: "Mais um alvo acertado",
    fala: "Você acertou mais um alvo.\n\nA cada viagem, o caminho entre a intenção e o sonho fica mais curto.\n\nVeja o que esta noite trouxe.",
    presente: { nome: "A leitura do alvo", texto: "{leitura}" },
    missao: "Releia o sonho e anote um detalhe do lugar que ainda não estava escrito." }
};
