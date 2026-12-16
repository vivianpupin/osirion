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
  // quando: "dia" (o presente fica no Agora, para fazer durante o dia), "noite" (volta na tela da noite, em Vou dormir)
  // ou "manha" (também volta na tela da noite, como o que fazer ao acordar).
  // k: a chave do momento (a condição fica no index.html). {tradicao} é trocado pela linha do caminho.
  // Os textos são em parágrafos curtos (separados por uma linha em branco), sem quebras dentro deles.
  FALAS: [
    { k: "inicio", titulo: "O início",
      fala: "Que bom que você chegou.\n\nVocê está começando um caminho muito bonito: o de despertar o seu potencial como ser humano.\n\nTodas as noites, ao dormir, você entra em outro mundo: anda por lugares, encontra pessoas, sente medo, alegria, saudade. E, ao acordar, quase tudo se apaga, como se nada tivesse acontecido.\n\nLembrar, perceber, despertar dentro do sonho, viajar: são faculdades que todo ser humano tem e que, na maioria das pessoas, seguem adormecidas. Elas podem ser despertadas.\n\nCada tradição deu a elas um nome diferente, mas todas falam do mesmo. {tradicao}\n\nCada passo abre o seguinte, no seu tempo. Eu caminho ao seu lado. Quando houver algo a dizer, eu apareço.",
      quando: "manha", presente: { nome: "A pergunta da manhã", texto: "Ao acordar, antes de abrir os olhos e antes de se mexer, pergunte por dentro: onde eu estava?\n\nFique quieto alguns instantes. O sonho costuma voltar pelo fio de uma imagem ou de uma sensação. Puxe esse fio devagar." },
      missao: "Por três manhãs, anote o que voltar, mesmo que seja só uma cor, uma sensação, uma imagem. Às vezes, algo aleatório pode se desenrolar em uma longa história." },
    { k: "primeiro-sonho", titulo: "A primeira página",
      fala: "Você trouxe o primeiro sonho.\n\nParece pouco. Mas a mente percebe quando alguém começa a prestar atenção nela, e passa a guardar mais.\n\nDaqui a algumas semanas, esta página vai parecer o começo de um mapa.",
      quando: "dia", presente: { nome: "O sinal de sonho", texto: "Releia o que escreveu e procure o que só poderia acontecer num sonho: um lugar que muda, alguém que já partiu, uma luz estranha.\n\nIsso é um sinal de sonho. Quando ele voltar, vai ser o seu aviso." },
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
      quando: "dia", presente: { nome: "Os sonhos repetidos", texto: "No Diário, em Sonhos repetidos, aparecem as palavras que mais voltam.\n\nEscolha uma. Durante o dia, sempre que encontrá-la, pare e pergunte: estou sonhando?" },
      missao: "Escolha o seu sinal de sonho e leve-o com você esta semana." },
    { k: "lucidez", titulo: "O olho entreaberto",
      fala: "Por um instante, você soube que sonhava.\n\nTalvez tenha durado um segundo e a cena tenha se desfeito logo em seguida. Acontece com quase todo mundo no começo.\n\nEsse instante é uma semente. Ele volta, e a cada vez fica um pouco mais.",
      quando: "noite", presente: { nome: "Clareza, agora!", texto: "Quando perceber que sonha e a cena começar a se desfazer, esfregue as mãos dentro do sonho e diga com firmeza: “Clareza, agora!”\n\nO toque e a voz ancoram você no sonho." },
      missao: "Nas próximas três noites, antes de dormir, lembre do instante em que você soube." },
    { k: "lucido", titulo: "Desperto no sonho",
      fala: "Você despertou dentro do sonho, sabendo onde estava.\n\nPoucas pessoas vivem isso. Guarde cada detalhe: a luz, o chão, o que o corpo sentiu.\n\nO próximo passo é ficar. Com calma, sem pressa de fazer nada.",
      quando: "noite", presente: { nome: "O giro", texto: "Se a cena começar a escapar, gire o corpo como um pião.\n\nO movimento firma o sonho ou abre um lugar novo. Nos dois casos, você continua lá." },
      missao: "No próximo sonho lúcido, olhe as mãos e respire fundo três vezes antes de qualquer coisa." },
    { k: "estagio", titulo: "Um novo estágio",
      fala: "Você atravessou um estágio.\n\nO que foi praticado até aqui não se perde. Fica no corpo, como um caminho que o pé já conhece.\n\nAgora o chão muda um pouco. Vá devagar e deixe o novo se mostrar.",
      quando: "dia", presente: { nome: "A releitura", texto: "Na Jornada, em O que já passou, está tudo o que você recebeu até aqui.\n\nVolte a um ensinamento antigo. Hoje ele vai dizer outra coisa." },
      missao: "Leia hoje o primeiro ensinamento do novo estágio." },
    { k: "pesadelo", titulo: "O medo",
      fala: "Veio uma noite difícil.\n\nO pesadelo também é um mensageiro. Ele chega com tanta força que muitas vezes é ali que alguém percebe, pela primeira vez, que está sonhando.\n\nDa próxima vez, em vez de fugir, fique. E olhe.",
      quando: "noite", presente: { nome: "A pergunta ao medo", texto: "Se o pesadelo voltar e você perceber que sonha, vire-se para o que assusta e pergunte: “Quem é você?” ou “O que você veio me mostrar?”\n\nMuitas vezes a figura muda diante da pergunta." },
      missao: "Releia o pesadelo e escreva como ele terminaria se você tivesse ficado." },
    { k: "alvo", titulo: "O alvo acertado",
      fala: "Você acertou o alvo.\n\nO sonho começou a ouvir a sua intenção. É assim que nascem as viagens.\n\nEu li o seu sonho ao lado do alvo. Abra o presente.",
      quando: "dia", presente: { nome: "A leitura do alvo", texto: "{leitura}" },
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
    quando: "dia", presente: { nome: "A leitura do alvo", texto: "{leitura}" },
    missao: "Releia o sonho e anote um detalhe do lugar que ainda não estava escrito." }
};
