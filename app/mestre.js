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
  // quando: "noite" (o presente volta na tela da noite, em Vou dormir) ou "manha" (também volta lá, como o que fazer ao acordar).
  // Os presentes do dia: práticas de presença para fazer acordado, que ficam no Agora.
  // Um a cada fala do mestre, junto com o presente da noite: primeiro os do caminho da pessoa, depois os de todos.
  // Os textos de tradição passam pela revisão da Vivian.
  DIA: {
    todos: [
      { nome: "Cinco respirações", texto: "Cinco vezes hoje, pare o que estiver fazendo e respire fundo cinco vezes.\n\nSinta o ar entrar frio e sair morno. Nesse instante, você está aqui, inteiro. É assim que a presença do dia chega à noite." },
      { nome: "A luz do sol", texto: "Pela manhã, fique alguns minutos ao sol, de olhos fechados, com o rosto voltado para a luz. Nunca olhe direto para ele.\n\nSinta o calor na pele e imagine a luz entrando pelo alto da cabeça e descendo pelo corpo, limpando o que pesa. A luz da manhã também acerta o relógio do sono." },
      { nome: "As mãos", texto: "Olhe para as suas mãos como se fosse a primeira vez: as linhas, a cor, o peso.\n\nPergunte: estou sonhando? E responda com calma, olhando ao redor. Quem faz isso de dia acaba fazendo dentro do sonho." },
      { nome: "Os sons ao redor", texto: "Por um minuto, feche os olhos e escute: o som mais longe, o mais perto, o silêncio entre eles.\n\nNão dê nome aos sons. Só escute. A atenção que escuta sem julgar é a mesma que desperta no sonho." },
      { nome: "Os passos", texto: "Ao caminhar, sinta o pé tocar o chão: o calcanhar, a planta, os dedos.\n\nDez passos inteiros, presentes. A cada um, você volta para o agora." },
      { nome: "As nuvens", texto: "Pare um instante e olhe as nuvens. Veja como mudam de forma devagar, sem pressa nenhuma.\n\nOs pensamentos também são assim: vêm, mudam e vão. Você só olha." },
      { nome: "A cor do dia", texto: "Escolha uma cor agora. Durante o dia, sempre que ela aparecer, pare e pergunte: estou sonhando?\n\nOlhe ao redor com calma antes de responder. É um jeito leve de levar a pergunta para dentro dos sonhos." },
      { nome: "O cheiro", texto: "Ao comer ou beber algo hoje, sinta primeiro o cheiro, de olhos fechados.\n\nO olfato traz você inteiro para o agora. E os cheiros também aparecem nos sonhos." },
      { nome: "O espelho", texto: "Ao passar por um espelho, olhe nos próprios olhos por três respirações.\n\nSem julgar o rosto. Só encontre quem está ali, presente." },
      { nome: "A árvore", texto: "Encontre uma árvore e fique um minuto perto dela. Veja o tronco firme e as folhas que se mexem.\n\nRespire como ela: raiz no chão, copa aberta para a luz." },
      { nome: "A pausa da porta", texto: "Toda vez que passar por uma porta hoje, faça uma pausa de uma respiração.\n\nDe um lugar para outro, você atravessa acordado. É o que se aprende a fazer no sonho." },
      { nome: "O sorriso de dentro", texto: "Feche os olhos e sorria de leve, só com o canto da boca.\n\nSinta o sorriso descer pelo rosto, pelo peito, pela barriga. O corpo relaxa e a mente clareia." },
      { nome: "O céu da tarde", texto: "No fim da tarde, olhe a luz mudar: o dourado, o rosa, o primeiro escuro.\n\nDespeça-se do dia com calma. É a primeira porta para a noite." },
      { nome: "A água", texto: "Ao beber água ou no banho, sinta a temperatura, o peso, o caminho que ela faz no corpo.\n\nDeixe a água levar o cansaço. Muitas tradições começam e terminam o dia com a água, como uma limpeza." }
    ],
    arhat: [
      { nome: "Desperto no dia", texto: "O Arhat é desperto no dia e na noite. Começa pelo dia.\n\nTrês vezes hoje, pare e diga por dentro: eu estou aqui. Sinta o corpo, o lugar, a hora. Esse instante de presença é a semente da lucidez." },
      { nome: "O céu e as nuvens", texto: "Observe o que você sente como quem olha o céu: os pensamentos passam como nuvens, e o céu fica.\n\nVocê é o céu. Volte a ele sempre que uma nuvem pesar." },
      { nome: "O sol no peito", texto: "Ao receber o sol, imagine a luz entrando pelo peito e acendendo ali um ponto claro.\n\nA cada respiração, ele cresce e limpa. Leve essa luz com você o dia inteiro." }
    ],
    guerreiro: [
      { nome: "Parar o mundo", texto: "Dom Juan, o mestre de Castaneda, ensinava a calar a voz que fala sem parar dentro da cabeça.\n\nHoje, escolha uma árvore ou um pedaço de céu e olhe por um minuto sem dar nome a nada: nem folha, nem nuvem, nem bonito. Só olhe.\n\nQuando essa voz se cala, o mundo parece diferente. Ele chamava isso de parar o mundo." },
      { nome: "A morte como conselheira", texto: "Dom Juan dizia que a morte caminha à nossa esquerda, como conselheira.\n\nDiante de uma escolha pequena, pergunte: se fosse o meu último dia, como eu faria isto? A resposta traz o guerreiro para o presente." },
      { nome: "A recapitulação", texto: "Os guerreiros recapitulam: relembram as cenas da vida respirando, para recolher a energia que ficou nelas.\n\nAo fim do dia, lembre um momento de hoje e respire devagar, virando o rosto de um ombro ao outro, até a cena ficar leve." }
    ],
    yoga: [
      { nome: "O céu aberto", texto: "No Tibete, mistura-se a mente com o céu. Olhe o céu, relaxe os olhos e deixe a atenção se abrir até não ter borda.\n\nFique alguns instantes nessa amplidão, sem pensar nela." },
      { nome: "O dia como sonho", texto: "No yoga dos sonhos tibetano, a prática começa de dia: lembre-se, ao longo das horas, de que tudo isto é como um sonho.\n\nAs formas, as falas, as emoções. Quem vê o dia como sonho passa a ver o sonho como sonho." },
      { nome: "O sankalpa", texto: "No Yoga Nidra, escolhe-se um sankalpa: uma intenção curta e verdadeira, dita no presente.\n\nEscolha a sua e repita três vezes, com calma, ao meio-dia." }
    ],
    himalaia: [
      { nome: "A água para o sol", texto: "Na Índia, ao nascer do sol, oferece-se água à luz: ela cai de um copo diante do sol, e os olhos veem o sol através dela.\n\nFaça o mesmo, ou só una as mãos no peito com o rosto voltado para a luz. Sinta a luz entrar e limpar." },
      { nome: "Neti neti", texto: "As Upanishads ensinam neti neti: não é isto, não é isto.\n\nQuando um pensamento ou um incômodo chegar, diga por dentro: não sou isto. E sinta o que fica: a consciência que vê." },
      { nome: "Mauna", texto: "Muitos sadhus guardam mauna, o silêncio.\n\nEscolha meia hora sem falar e sem celular. Escute o que o silêncio traz." }
    ],
    cosmico: [
      { nome: "O teste do texto", texto: "Stephen LaBerge propôs testar a realidade de dia: ler um texto, desviar os olhos e ler de novo.\n\nNo sonho, as letras mudam. Faça isso cinco vezes hoje, perguntando de verdade: estou sonhando?" },
      { nome: "Atenção plena", texto: "Estudos ligam a atenção plena a mais sonhos lúcidos.\n\nFaça uma tarefa simples, lavar a louça, escovar os dentes, com toda a atenção, como se fosse a primeira vez." },
      { nome: "Corpo solto, mente desperta", texto: "Robert Monroe ensinava a soltar o corpo e manter a mente acordada.\n\nNo meio do dia, sente-se, solte os ombros, o rosto, as mãos, e conte dez respirações. O corpo descansa e você fica." }
    ],
    egito: [
      { nome: "Khepri, o sol que nasce", texto: "No Egito, o sol da manhã era Khepri, o escaravelho que renasce a cada dia.\n\nAo ver a primeira luz, saúde o dia como um renascimento: o que ficou ontem, fica ontem." },
      { nome: "A pena de Maat", texto: "Maat era a verdade e a ordem. No outro mundo, o coração era pesado contra a sua pena.\n\nAntes de falar, pergunte: isto é verdadeiro? Um coração leve é um coração em paz." },
      { nome: "O voo do Ba", texto: "O Ba, a alma-pássaro, saía do corpo e voltava.\n\nAo ver um pássaro voando, acompanhe o voo com os olhos e sinta-se leve, como quem também pode sair e voltar." }
    ],
    grecia: [
      { nome: "A luz de Apolo", texto: "Asclépio era filho de Apolo, o deus da luz.\n\nAo receber o sol, imagine a luz entrando pelo corpo como cura, e agradeça." },
      { nome: "Conhece-te a ti mesmo", texto: "Na entrada do templo de Delfos estava escrito: conhece-te a ti mesmo.\n\nObserve uma reação sua como quem observa outra pessoa, com curiosidade e sem julgar." },
      { nome: "O banho do peregrino", texto: "Antes de dormir no templo de Asclépio, o peregrino se purificava para chegar limpo.\n\nNo banho de hoje, imagine a água levando o que pesa, e diga: eu me preparo para os sonhos." }
    ],
    indigenas: [
      { nome: "A escuta da floresta", texto: "Os povos da floresta aprendem cedo a escutar: o vento, os pássaros, a chuva que vem.\n\nPerto de árvores ou plantas, escute por três minutos. Encontre um som que nunca tinha notado." },
      { nome: "Pés na terra", texto: "Pise descalço na terra, na grama ou na areia por alguns minutos.\n\nSinta o chão sustentando você. Tudo o que vive está ligado a ele." },
      { nome: "O sonho contado", texto: "Em muitos povos da floresta, os sonhos são contados de manhã, para a família.\n\nConte um sonho a alguém de confiança. O sonho dito em voz alta fica vivo." }
    ],
    aborigenes: [
      { nome: "Dadirri", texto: "Os povos aborígenes falam de dadirri: a escuta profunda e quieta, estar inteiro onde se está.\n\nSente-se ao ar livre e só esteja ali, escutando, sem pressa nenhuma." },
      { nome: "A terra que conta", texto: "Para os aborígenes, a terra é viva: cada pedra, cada rio guarda uma história do Dreaming.\n\nOlhe um lugar conhecido como se ele tivesse uma história para contar a você." },
      { nome: "O caminho cantado", texto: "As songlines são caminhos cantados que atravessam a terra.\n\nAo caminhar, cantarole baixinho e sinta o caminho como uma canção." }
    ],
    sufis: [
      { nome: "O dhikr", texto: "Os sufis praticam o dhikr, a lembrança: repetir um nome sagrado junto com a respiração.\n\nA cada respiração, lembre-se do que é sagrado para você. Lembrar é despertar." },
      { nome: "Presença no respirar", texto: "Os sufis naqshbandi ensinam hosh dar dam: presença em cada respiração.\n\nA cada porta que atravessar hoje, sinta uma respiração inteira." },
      { nome: "Morrer antes de morrer", texto: "Os sufis dizem: morra antes de morrer.\n\nPor um minuto, solte o que você acha que é: o nome, a história, os planos. O que fica é o que está presente." }
    ],
    japao: [
      { nome: "O banho de floresta", texto: "No Japão, o shinrin-yoku, o banho de floresta, é andar entre árvores com todos os sentidos.\n\nPerto de uma árvore, respire fundo, toque a casca, sinta o cheiro. Deixe a natureza limpar você." },
      { nome: "Apenas sentar", texto: "No zen, senta-se e apenas se senta.\n\nCinco minutos, costas retas, olhos baixos. Quando um pensamento vier, volte para a respiração." },
      { nome: "Ichigo ichie", texto: "Ichigo ichie: um encontro, uma vez. Cada momento acontece uma só vez.\n\nNum encontro qualquer de hoje, esteja inteiro, como se ele nunca mais fosse se repetir." }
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
    { k: "lucidez", titulo: "O olho entreaberto",
      fala: "Por um instante, você soube que sonhava.\n\nTalvez tenha durado um segundo e a cena tenha se desfeito logo em seguida. Acontece com quase todo mundo no começo.\n\nEsse instante é uma semente. Ele volta, e a cada vez fica um pouco mais.",
      quando: "noite", presente: { nome: "Clareza, agora!", texto: "Quando você percebe que está sonhando, a cena costuma tremer e se apagar: a emoção da descoberta puxa o corpo para acordar.\n\nPara ficar no sonho, esfregue as mãos uma na outra e diga com firmeza: “Clareza, agora!”\n\nSentir as mãos e ouvir a própria voz prende a atenção lá dentro, e a cena volta a ficar nítida." },
      missao: "Nas próximas três noites, antes de dormir, lembre o momento em que percebeu que sonhava e imagine-se ali, esfregando as mãos e dizendo: “Clareza, agora!”" },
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
    { k: "alvo", titulo: "O alvo acertado",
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
