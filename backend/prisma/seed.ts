import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

type Block =
  | { type: "text"; content: string }
  | { type: "card"; title: string; content: string }
  | { type: "steps"; title?: string; steps: string[] };

interface QuestionSeed {
  prompt: string;
  options: string[];
  correct: number;
}

interface LessonSeed {
  title: string;
  blocks: Block[];
  questions?: QuestionSeed[];
}

interface ModuleSeed {
  title: string;
  image: string;
  lessons: LessonSeed[];
}

interface CourseSeed {
  title: string;
  description: string;
  cover: string;
  objectives: string[];
  modules: ModuleSeed[];
}

const fase1: CourseSeed = {
  title: "Fase 1 — Iniciando na Informática",
  description:
    "Aprenda do zero: as peças do computador, montagem, organização de arquivos, navegação segura, pesquisa com IA, Word, PowerPoint e a publicação do seu primeiro blog.",
  cover: "/images/covers/fase1.svg",
  objectives: [
    "Compreender o que é a informática e sua importância na vida pessoal e profissional",
    "Conhecer as peças do computador e montar um equipamento com segurança",
    "Organizar pastas, arquivos e automatizar tarefas com arquivos .BAT",
    "Navegar e pesquisar na internet com segurança, usando IA como tutora",
    "Produzir documentos no Word, apresentações no PowerPoint e publicar em um blog",
  ],
  modules: [
    {
      title: "Módulo I — Entendendo o Computador",
      image: "/images/lessons/f1-m01.svg",
      lessons: [
        {
          title: "As peças do computador e suas funções",
          blocks: [
            {
              type: "text",
              content:
                "Antes de usar um computador, é preciso entender o que existe dentro dele. Um computador é, na verdade, uma equipe: cada componente tem uma função e todos precisam conversar entre si para que tudo funcione.",
            },
            {
              type: "card",
              title: "CPU — a mente do computador",
              content:
                "A CPU (Unidade Central de Processamento) é o cérebro da máquina: ela pensa, calcula, toma decisões e coordena tudo, executando milhões de operações por segundo. Marcas comuns: Intel (Core i3, i5, i7, i9) e AMD (Ryzen).",
            },
            {
              type: "card",
              title: "Memória RAM — a mesa de trabalho",
              content:
                "A RAM guarda tudo o que está em uso no momento. Quanto maior a mesa, mais coisas dá para usar ao mesmo tempo sem travar. Ela é temporária: ao desligar o computador, tudo que estava nela é apagado.",
            },
            {
              type: "card",
              title: "Armazenamento (HD/SSD) — a mochila",
              content:
                "É onde ficam guardados arquivos, fotos e programas — e não se apaga ao desligar. Tipos: HDD (mecânico, barato e lento), SSD SATA (bem mais rápido) e SSD M.2 NVMe (o mais veloz, encaixado direto na placa-mãe).",
            },
            {
              type: "card",
              title: "Placa-mãe, fonte, vídeo e som",
              content:
                "A placa-mãe é como uma cidade: todas as peças se conectam a ela. A fonte é o coração, enviando energia para tudo. A placa de vídeo desenha as imagens na tela e a placa de som transforma sinais digitais em áudio.",
            },
            {
              type: "steps",
              title: "O caminho da informação ao abrir um programa",
              steps: [
                "O teclado e o mouse enviam o comando",
                "A CPU recebe o pedido e decide o que fazer",
                "As informações são buscadas no SSD e vão para a RAM",
                "A placa de vídeo desenha as imagens",
                "O monitor mostra o resultado, com a fonte energizando tudo",
              ],
            },
          ],
          questions: [
            {
              prompt: 'Qual peça é considerada o "cérebro" do computador?',
              options: ["Memória RAM", "Fonte de alimentação", "Processador (CPU)", "Monitor"],
              correct: 2,
            },
            {
              prompt: "O que acontece com as informações da memória RAM quando o computador é desligado?",
              options: [
                "São salvas automaticamente no HD",
                "São apagadas, pois a RAM é temporária",
                "São enviadas para a placa de vídeo",
                "Ficam guardadas para sempre",
              ],
              correct: 1,
            },
            {
              prompt: "Qual é o tipo de armazenamento mais rápido?",
              options: ["HDD mecânico", "SSD SATA", "SSD M.2 NVMe", "CD-ROM"],
              correct: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo II — A Função de Cada Peça",
      image: "/images/lessons/f1-m02.svg",
      lessons: [
        {
          title: "Periféricos: entrada e saída",
          blocks: [
            {
              type: "text",
              content:
                "Agora vamos olhar o computador por fora: gabinete, monitor, teclado, mouse e fone. O conceito essencial deste módulo é a diferença entre dispositivos de entrada e de saída.",
            },
            {
              type: "card",
              title: "Entrada (input)",
              content:
                "Leva informação para dentro do computador. Exemplos: teclado, mouse e microfone. Cada tecla pressionada vira um comando ou caractere dentro da máquina.",
            },
            {
              type: "card",
              title: "Saída (output)",
              content:
                "Leva informação do computador para fora, até você. Exemplos: monitor, caixas de som e fone. O headset é entrada e saída ao mesmo tempo: fone (saída) + microfone (entrada).",
            },
            {
              type: "card",
              title: "Gabinete não é CPU!",
              content:
                "Muita gente chama o gabinete de CPU, mas isso não é correto. A CPU é só o processador, uma peça pequena dentro do gabinete. O gabinete é a caixa que guarda e protege as peças, ajudando na ventilação.",
            },
            {
              type: "text",
              content:
                "Simulação de uma chamada de vídeo: sua voz entra pelo microfone (entrada), o computador processa, a voz da outra pessoa sai pelo fone (saída), a imagem aparece no monitor (saída) e você responde digitando no teclado (entrada).",
            },
          ],
          questions: [
            {
              prompt: "O teclado é classificado como um periférico de:",
              options: ["Saída (output)", "Entrada (input)", "Processamento", "Armazenamento"],
              correct: 1,
            },
            {
              prompt: "O headset é considerado entrada e saída ao mesmo tempo porque:",
              options: [
                "É colorido",
                "Tem fone (saída) e microfone (entrada)",
                "É sem fio",
                "Usa energia da fonte",
              ],
              correct: 1,
            },
            {
              prompt: "Dentro do gabinete NÃO encontramos normalmente:",
              options: ["Placa-mãe", "Memória RAM", "Fonte de energia", "Monitor"],
              correct: 3,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo III — Como Ligar e Montar um Computador",
      image: "/images/lessons/f1-m03.svg",
      lessons: [
        {
          title: "Montagem passo a passo",
          blocks: [
            {
              type: "text",
              content:
                "Montar um computador é como montar um LEGO: cada peça tem o lugar certo e só encaixa de um jeito. Neste módulo você verá a ordem correta de montagem e como conectar tudo com segurança antes de ligar.",
            },
            {
              type: "steps",
              title: "Ordem recomendada de montagem",
              steps: [
                "Placa-mãe (a base de tudo)",
                "Processador no soquete (observe a seta de alinhamento)",
                "Pasta térmica entre o processador e o cooler",
                "Cooler sobre a CPU para mantê-la fria",
                "Memória RAM nos slots (dá um clique quando firme)",
                "SSD ou HD (M.2 na placa; SATA nos suportes do gabinete)",
                "Fonte na parte inferior do gabinete",
                "Placa de vídeo no slot PCI-Express",
                "Cabos de energia e cabos de dados",
                "Teste final",
              ],
            },
            {
              type: "card",
              title: "Cabos da fonte",
              content:
                "24 pinos (placa-mãe), 8 pinos (CPU), SATA (HD/SSD) e PCI-E (placa de vídeo). Antes de ligar, confira se todas as peças estão firmes, os cabos conectados e a voltagem correta (110V/220V).",
            },
            {
              type: "card",
              title: "Boa prática: eletricidade estática",
              content:
                "Toque em uma parte metálica do gabinete antes de manusear as peças para descarregar a estática do corpo. Se algo não encaixar facilmente, pare e confira o alinhamento — nunca force.",
            },
          ],
          questions: [
            {
              prompt: "Qual é a PRIMEIRA peça a ser considerada na montagem, por ser a base das demais?",
              options: ["Fonte", "Placa de vídeo", "Placa-mãe", "Cooler"],
              correct: 2,
            },
            {
              prompt: "A pasta térmica serve para:",
              options: [
                "Colar a placa-mãe no gabinete",
                "Melhorar a passagem de calor entre CPU e cooler",
                "Aumentar a memória RAM",
                "Dar energia à fonte",
              ],
              correct: 1,
            },
            {
              prompt: "O cabo de 24 pinos da fonte conecta-se à:",
              options: ["Placa de vídeo", "Placa-mãe", "CPU diretamente", "Memória RAM"],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo IV — Organização de Pastas e Arquivos",
      image: "/images/lessons/f1-m04.svg",
      lessons: [
        {
          title: "Área de Trabalho e automação com .BAT",
          blocks: [
            {
              type: "text",
              content:
                "Ao ligar o computador você verá, nesta ordem: a tela da BIOS (verificação inicial), o carregamento do Windows e a Área de Trabalho. Nela ficam os ícones, a Lixeira, a Barra de Tarefas e o Menu Iniciar — a porta de entrada para tudo.",
            },
            {
              type: "card",
              title: "O que é um arquivo .BAT",
              content:
                "Um arquivo .bat é um conjunto de comandos executados em lote (um após o outro), criado para automatizar tarefas rotineiras. Basta escrever os comandos no Bloco de Notas e salvar com .bat no fim do nome (tipo: Todos os arquivos).",
            },
            {
              type: "card",
              title: "Comandos básicos",
              content:
                "ECHO escreve na tela; CLS limpa o console; PAUSE pausa e pede uma tecla; REM faz comentários; SET cria variáveis; START abre um programa; COPY copia arquivos; IF/ELSE, GOTO e FOR controlam o fluxo.",
            },
            {
              type: "steps",
              title: "Exemplo: .BAT de backup",
              steps: [
                "@echo off — oculta o código executado",
                "cls — limpa a tela do console",
                'echo "SCRIPT .BAT para realizar backup" — exibe a mensagem',
                "copy * d:\\Arquivos_Backup — copia todos os arquivos (o * significa tudo)",
                "start calc.exe — abre a calculadora",
              ],
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                'Salvar o arquivo como ".bat.txt" sem perceber. No Bloco de Notas, escolha o tipo "Todos os arquivos" para o nome terminar exatamente em .bat.',
            },
          ],
          questions: [
            {
              prompt: "A extensão .bat serve para:",
              options: [
                "Criar imagens",
                "Executar comandos em lote e automatizar tarefas",
                "Aumentar a RAM",
                "Acessar a BIOS",
              ],
              correct: 1,
            },
            {
              prompt: "Ao ligar o computador, a ordem correta das telas é:",
              options: [
                "Windows, BIOS, Área de Trabalho",
                "BIOS, carregamento do Windows, Área de Trabalho",
                "Área de Trabalho, BIOS, Windows",
                "Menu Iniciar, BIOS, Windows",
              ],
              correct: 1,
            },
            {
              prompt: "O comando REM é utilizado para:",
              options: ["Repetir comandos", "Fazer comentários no código", "Reiniciar o PC", "Remover arquivos"],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo V — BIOS e Interface (Arquivos e Pastas)",
      image: "/images/lessons/f1-m05.svg",
      lessons: [
        {
          title: "Arquivos, pastas e o copiador automático",
          blocks: [
            {
              type: "text",
              content:
                "Um arquivo é como uma folha de papel digital: foto, música, texto ou vídeo. Cada arquivo tem um nome e uma extensão (.jpg, .mp3, .docx) que diz ao computador de que tipo ele é. Uma pasta é a caixa que organiza esses arquivos por assunto.",
            },
            {
              type: "card",
              title: "Boa prática de nomes",
              content:
                'Dê nomes claros às pastas e arquivos. "Trabalho_Historia_Fogo" é muito melhor do que "sem nome 2". Você se encontra mais rápido e evita perder arquivos.',
            },
            {
              type: "steps",
              title: "O copiador automático (robocopy)",
              steps: [
                "Crie duas pastas de teste na Área de Trabalho",
                "No Bloco de Notas, defina as variáveis: set origem=... e set destino=...",
                'Use: robocopy "%origem%" "%destino%" /E /COPYALL /R:0 /W:0',
                "Salve como Copiador.BAT (tipo: Todos os arquivos)",
                "Execute e confira o resultado na pasta de destino",
              ],
            },
            {
              type: "card",
              title: "Entendendo os parâmetros",
              content:
                "/E copia também as subpastas (inclusive vazias); /COPYALL copia todas as informações dos arquivos; /R:0 /W:0 evita repetições e esperas em caso de erro. Use aspas em caminhos com espaços, senão o sistema entende cada palavra como um caminho diferente.",
            },
          ],
          questions: [
            {
              prompt: 'A "extensão" de um arquivo serve para:',
              options: [
                "Aumentar o tamanho do arquivo",
                "Indicar o tipo do arquivo (foto, texto, música...)",
                "Trocar a cor da pasta",
                "Apagar o arquivo",
              ],
              correct: 1,
            },
            {
              prompt: "No comando robocopy, o parâmetro /E serve para:",
              options: ["Apagar a pasta", "Copiar também as subpastas", "Renomear arquivos", "Encerrar o Windows"],
              correct: 1,
            },
            {
              prompt: 'Por que usamos aspas em "%origem%" no script?',
              options: [
                "Por enfeite",
                "Porque o caminho pode ter espaços no nome",
                "Para deixar mais rápido",
                "Para mudar a cor",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo VI — Navegador e Internet",
      image: "/images/lessons/f1-m06.svg",
      lessons: [
        {
          title: "Navegando e criando sua primeira página HTML",
          blocks: [
            {
              type: "text",
              content:
                "O navegador é o carro que usamos para viajar pela internet: Chrome, Edge, Firefox e Opera. É o programa que abre os sites e permite pesquisar e interagir com o mundo on-line.",
            },
            {
              type: "card",
              title: "Atalhos que economizam tempo",
              content:
                "CTRL+T abre uma nova aba; CTRL+W fecha a aba atual; CTRL+C copia e CTRL+V cola. Decore aos poucos — são os mais usados no dia a dia.",
            },
            {
              type: "card",
              title: "O que é HTML",
              content:
                "HTML (Linguagem de Marcação de HiperTexto) é a língua com a qual as páginas da internet são escritas. Ela usa tags entre sinais de menor e maior, como <p> para parágrafo e <h2> para título. O navegador lê essas marcas e monta a página.",
            },
            {
              type: "steps",
              title: "Criando seu primeiro quiz em HTML",
              steps: [
                'Crie uma pasta "Aula 06 - Navegador de Internet e Seguranca"',
                "Abra o Bloco de Notas e escreva a estrutura básica (<!DOCTYPE html>, <head>, <body>)",
                "Adicione o título, o texto da pergunta e os botões de resposta",
                "Salve como index.html (tipo: Todos os arquivos)",
                "Abra com dois cliques e veja seu quiz funcionando no navegador",
              ],
            },
          ],
          questions: [
            {
              prompt: "Qual atalho abre uma nova aba no navegador?",
              options: ["CTRL+W", "CTRL+T", "CTRL+C", "CTRL+V"],
              correct: 1,
            },
            {
              prompt: "No HTML, a tag <p> serve para criar:",
              options: ["Um título", "Uma imagem", "Um parágrafo", "Um link"],
              correct: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo VII — Sites Seguros, Pesquisa e Entretenimento",
      image: "/images/lessons/f1-m07.svg",
      lessons: [
        {
          title: "Segurança e bons lugares na internet",
          blocks: [
            {
              type: "text",
              content:
                "A internet é maravilhosa, mas também tem armadilhas. Aqui você aprende a reconhecer sites seguros, fugir de perigos e encontrar bons lugares para estudar e se divertir com responsabilidade.",
            },
            {
              type: "card",
              title: "Identificando sites seguros",
              content:
                'Procure o cadeado na barra de endereços. Sites seguros começam com https:// — o "s" significa seguro, indicando que as informações trafegam protegidas. Mas o cadeado sozinho não garante tudo: continue atento ao conteúdo.',
            },
            {
              type: "card",
              title: "Locais perigosos",
              content:
                'Janelas pop-up prometendo prêmios, downloads que começam sozinhos, promessas exageradas ("ganhe um celular grátis!") e links estranhos por mensagem. Desconfie do "bom demais para ser verdade".',
            },
            {
              type: "card",
              title: "Sites úteis para estudo",
              content:
                "Google, YouTube, Escola Kids, IBGE Jovem e Wikipédia (com supervisão, pois qualquer pessoa pode editá-la). Use sempre mais de uma fonte para confirmar uma informação.",
            },
            {
              type: "card",
              title: "Senhas fortes",
              content:
                "Nunca compartilhe senhas, endereço ou telefone em jogos e redes. Crie senhas fortes (letras, números e símbolos) e diferentes para cada serviço.",
            },
          ],
          questions: [
            {
              prompt: 'O "s" em https:// significa que o site é:',
              options: ["Simples", "Seguro", "Social", "Secreto"],
              correct: 1,
            },
            {
              prompt: "Qual destes é um sinal de perigo na internet?",
              options: [
                "Cadeado na barra de endereços",
                "Pop-up prometendo um celular grátis",
                "Site do governo terminando em .gov.br",
                "Pesquisar em mais de uma fonte",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo VIII — Distribuição de Temas e Pesquisas",
      image: "/images/lessons/f1-m08.svg",
      lessons: [
        {
          title: "Pesquisar de verdade, com IA como tutora",
          blocks: [
            {
              type: "text",
              content:
                "Aqui você aprende a habilidade mais poderosa do curso: pesquisar de verdade. Vai escolher um tema, investigar em boas fontes e organizar o conhecimento de um jeito que permita explicar o assunto para qualquer pessoa.",
            },
            {
              type: "card",
              title: "IA como tutora, não como cola",
              content:
                "Use a inteligência artificial fazendo perguntas certas (prompts) para aprender — e não apenas copiar respostas. Peça explicações, exemplos e resumos, e sempre confira as fontes.",
            },
            {
              type: "card",
              title: "Temas por inteligências múltiplas",
              content:
                "Os temas são organizados por tipos de inteligência: lógico-matemática (robôs, jogos programados), linguística (grandes discursos, lendas do Brasil), espacial (cidades futuristas, espaço sideral), musical (trilhas sonoras) e corporal (esportes, circo moderno). Escolha o que desperta sua curiosidade.",
            },
            {
              type: "steps",
              title: "As cinco etapas do método de pesquisa",
              steps: [
                "Escolha um tema que desperte sua curiosidade",
                "Investigue em boas fontes (mais de uma!)",
                "Anote e organize o que aprendeu",
                "Use a IA como tutora para tirar dúvidas",
                "Prepare-se para explicar o tema a qualquer pessoa",
              ],
            },
          ],
          questions: [
            {
              prompt: "Qual é a forma correta de usar a IA nos estudos?",
              options: [
                "Copiar as respostas prontas",
                "Usá-la como tutora, fazendo perguntas para aprender e checando as fontes",
                "Pedir para ela fazer o trabalho inteiro",
                "Não usar nunca",
              ],
              correct: 1,
            },
            {
              prompt: "Por que usar mais de uma fonte na pesquisa?",
              options: [
                "Para o trabalho ficar maior",
                "Para confirmar se a informação é verdadeira",
                "Porque uma fonte só é proibida",
                "Para gastar mais tempo",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo IX — Montagem de Documentos (Word)",
      image: "/images/lessons/f1-m09.svg",
      lessons: [
        {
          title: "Seu trabalho no Word com padrão ABNT",
          blocks: [
            {
              type: "text",
              content:
                "Toda a sua pesquisa precisa virar um documento bonito e bem organizado. Neste módulo você monta um trabalho no Word usando as ferramentas básicas e a formatação no padrão ABNT — as normas usadas em trabalhos escolares e acadêmicos no Brasil.",
            },
            {
              type: "card",
              title: "Ferramentas básicas",
              content:
                'Títulos e subtítulos organizam o texto; a fonte define tipo e tamanho das letras; parágrafos controlam espaçamento e alinhamento; imagens ilustram; legendas identificam figuras (ex.: "Figura 1 - Gabinete").',
            },
            {
              type: "card",
              title: "Estilos = sumário automático",
              content:
                'Aplique "Título 1" nos títulos principais, "Título 2" nos subtítulos e "Título 3" em destaques. Assim o Word gera o sumário automaticamente. Salve desde o início (CTRL+S) e vá salvando sempre.',
            },
            {
              type: "steps",
              title: "Elementos de uma capa escolar (centralizados)",
              steps: [
                "Nome da instituição/curso (ex.: VISIL - CURSOS / INFORMÁTICA)",
                "Nome do aluno",
                "Título do trabalho",
                "Cidade (ex.: Francisco Morato - SP)",
                "Ano",
              ],
            },
          ],
          questions: [
            {
              prompt: "Para o Word gerar o sumário automaticamente, você deve:",
              options: [
                "Digitar o sumário à mão",
                "Usar os Estilos (Título 1, Título 2, Título 3)",
                "Aumentar a fonte",
                "Colocar tudo em negrito",
              ],
              correct: 1,
            },
            {
              prompt: "Qual atalho salva o documento?",
              options: ["CTRL+C", "CTRL+V", "CTRL+S", "CTRL+T"],
              correct: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo X — Montagem de Slides",
      image: "/images/lessons/f1-m10.svg",
      lessons: [
        {
          title: "Apresentações que funcionam",
          blocks: [
            {
              type: "text",
              content:
                "Com o documento pronto, é hora de transformar o conteúdo em uma apresentação visual no PowerPoint: escolher um modelo, inserir textos e imagens e preparar o roteiro de fala.",
            },
            {
              type: "card",
              title: "Regra de ouro dos slides",
              content:
                "Pouco texto, boas imagens e uma ideia por slide. Quem fala é você; o slide só apoia. Use frases curtas — o slide não é um texto para ler inteiro.",
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                "Encher o slide de texto e ler tudo de costas para a plateia. Isso cansa quem assiste. Use tópicos curtos e olhe para as pessoas.",
            },
            {
              type: "steps",
              title: "Preparando a apresentação",
              steps: [
                "Escolha um modelo visual pronto",
                "Insira os textos em frases curtas",
                "Adicione imagens que ajudem a plateia a entender",
                "Treine a fala usando o roteiro como apoio, sem decorar palavra por palavra",
                "Ensaie em voz alta pelo menos duas vezes antes de apresentar",
              ],
            },
          ],
          questions: [
            {
              prompt: "A regra de ouro dos slides é:",
              options: [
                "Muito texto para não esquecer nada",
                "Pouco texto, boas imagens e uma ideia por slide",
                "Usar todas as cores possíveis",
                "Ler o slide de costas para a plateia",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo XI — Criar o Blog",
      image: "/images/lessons/f1-m11.svg",
      lessons: [
        {
          title: "Publicando seu trabalho para o mundo",
          blocks: [
            {
              type: "text",
              content:
                "Chegou a hora de publicar! Um blog é uma página na internet onde você publica textos, imagens e ideias — a forma de mostrar tudo o que você produziu ao longo do curso.",
            },
            {
              type: "steps",
              title: "Elementos da publicação",
              steps: [
                "Título: chame a atenção e resuma o tema",
                "Texto: o conteúdo principal, bem escrito e organizado",
                "Imagens: ilustram e deixam a página mais agradável",
                "Publicação: o momento de tornar o conteúdo visível para todos",
              ],
            },
            {
              type: "card",
              title: "Revisar antes de publicar",
              content:
                "Releia o texto procurando erros e confira se as imagens têm boa qualidade. Uma página revisada passa muito mais credibilidade.",
            },
            {
              type: "card",
              title: "Proteja seus dados",
              content:
                "Publique apenas conteúdo seu ou com autorização, e nunca exponha dados pessoais (endereço, telefone, senhas) no blog.",
            },
          ],
          questions: [
            {
              prompt: "Antes de publicar no blog, é importante:",
              options: [
                "Publicar rápido sem revisar",
                "Revisar o texto e a qualidade das imagens",
                "Incluir seu endereço e telefone",
                "Copiar conteúdo de outros sites sem autorização",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo XII — Fechamento e Projeto Integrador",
      image: "/images/lessons/f1-m12.svg",
      lessons: [
        {
          title: "O que você conquistou + Projeto Final",
          blocks: [
            {
              type: "text",
              content:
                "Você chegou ao último módulo da primeira fase! Ao longo de 12 aulas, você aprendeu como um computador funciona — da montagem das peças ao sistema operacional — além de navegar com segurança, pesquisar, criar documentos, slides e publicar em um blog.",
            },
            {
              type: "card",
              title: "Projeto Integrador",
              content:
                "Produzir, do começo ao fim, um trabalho completo de pesquisa sobre um tema escolhido, transformá-lo em documento, apresentação e publicação, e apresentá-lo à turma — operando o computador com autonomia em todas as etapas.",
            },
            {
              type: "steps",
              title: "Etapas do projeto",
              steps: [
                "Preparar o ambiente: ligue e opere o computador (Módulos I a IV)",
                "Organizar as pastas do projeto, podendo automatizar com .bat (Módulos V e VII)",
                "Escolher e pesquisar o tema com o método de 5 etapas e IA como tutora (Módulo VIII)",
                "Montar o documento no Word com capa ABNT e sumário (Módulo IX)",
                "Criar os slides com pouco texto e boas imagens (Módulo X)",
                "Publicar no blog com título, texto e imagens revisados (Módulo XI)",
                "Apresentar para a turma usando o roteiro de fala (Módulo XII)",
              ],
            },
            {
              type: "text",
              content:
                "Sua jornada não termina aqui. Continue praticando, explorando e criando — cada coisa nova que você aprender vai se somar a esta base. Obrigado por fazer parte desta jornada com a VISIL!",
            },
          ],
          questions: [
            {
              prompt: "O Projeto Integrador reúne:",
              options: [
                "Apenas o conteúdo do Módulo I",
                "Os conhecimentos de todos os módulos em uma única produção",
                "Somente a criação do blog",
                "Apenas exercícios teóricos",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
  ],
};

const fase2: CourseSeed = {
  title: "Fase 2 — Informática Intermediária",
  description:
    "Da gestão de um comércio à criação do seu primeiro site: PDV, Excel, pesquisa de dados, HTML/CSS/JavaScript, edição de vídeo no CapCut e o pitch profissional.",
  cover: "/images/covers/fase2.svg",
  objectives: [
    "Operar a gestão completa de um comércio em um sistema de PDV",
    "Organizar e analisar dados no Excel com tabelas, filtros e gráficos",
    "Coletar informações de campo e transformá-las em decisões",
    "Criar seu primeiro site com HTML, CSS e JavaScript",
    "Editar vídeos profissionais no CapCut e apresentar um pitch de entrevista",
  ],
  modules: [
    {
      title: "Módulos 1 e 2 — Gestão Comercial e PDV",
      image: "/images/lessons/f2-m01.svg",
      lessons: [
        {
          title: "1.1 Configuração e Cadastro no PDV",
          blocks: [
            {
              type: "text",
              content:
                "PDV significa Ponto de Venda (Point of Sale): é o lugar — e o programa — onde a venda acontece de verdade, onde o produto é registrado, o pagamento é recebido e o estoque é baixado. Simulação: você acabou de abrir um pequeno comércio e precisa configurar o sistema de vendas.",
            },
            {
              type: "card",
              title: "Identidade visual",
              content:
                "Antes de vender, o sistema precisa saber quem é a loja: configure o nome da empresa e o logotipo. Um cupom de venda com nome e logo certos transmite profissionalismo.",
            },
            {
              type: "card",
              title: "Atenção: custo ≠ venda",
              content:
                "O custo é o que sai do seu bolso para comprar o produto; o preço de venda é o que entra quando você vende. A diferença é o seu lucro. Se cadastrar o custo no lugar do preço de venda, você vende de graça sem perceber.",
            },
            {
              type: "steps",
              title: "Configurando o sistema do zero",
              steps: [
                "Acesse o PDV Visil com seu login",
                "Vá em Configurações e informe o nome da empresa e o logotipo",
                "Abra a tela de Produtos → Novo produto",
                "Preencha Nome, Categoria, Preço de custo, Preço de venda, Quantidade e imagem",
                "Salve e repita para cada produto, conferindo a lista ao final",
              ],
            },
            {
              type: "card",
              title: "Dica profissional",
              content:
                'Padronize os nomes: sempre "Produto + medida" (ex.: "Arroz 5kg", "Café 500g"). Isso evita produtos duplicados e facilita encontrar tudo na hora da venda.',
            },
          ],
          questions: [
            {
              prompt: "PDV significa:",
              options: ["Programa de Vendas", "Ponto de Venda", "Painel de Verificação", "Processo de Validação"],
              correct: 1,
            },
            {
              prompt: "Se você cadastrar o preço de custo no lugar do preço de venda:",
              options: [
                "O lucro aumenta",
                "Nada muda",
                "Você vende sem lucro ou no prejuízo sem perceber",
                "O estoque zera",
              ],
              correct: 2,
            },
          ],
        },
        {
          title: "1.2 Operação de Vendas",
          blocks: [
            {
              type: "text",
              content:
                "Vender no PDV é como montar um carrinho de supermercado na tela: você seleciona os produtos, define a quantidade e o sistema soma tudo automaticamente. Só depois de conferir o carrinho é que se escolhe a forma de pagamento e se finaliza a venda.",
            },
            {
              type: "card",
              title: "Formas de pagamento",
              content:
                "Dinheiro: você informa o valor recebido e o sistema calcula o troco. Cartão e PIX: o valor é registrado sem troco. Cada forma tem seu fluxo — o importante é conferir os itens e o total antes de finalizar.",
            },
            {
              type: "steps",
              title: "Fluxo de uma venda",
              steps: [
                "Adicione os produtos ao carrinho",
                "Ajuste as quantidades de cada item",
                "Confira os itens e o valor total",
                "Escolha a forma de pagamento",
                "Finalize a venda — o estoque baixa automaticamente",
              ],
            },
          ],
          questions: [
            {
              prompt: "O que deve ser conferido antes de finalizar uma venda no PDV?",
              options: ["Nada, pode finalizar direto", "Os itens e o valor total", "Apenas o nome do cliente", "A cor do sistema"],
              correct: 1,
            },
          ],
        },
        {
          title: "1.3 Gestão de Estoque (Abastecimento)",
          blocks: [
            {
              type: "text",
              content:
                "O estoque é a quantidade de produtos que você tem para vender. A cada venda, o sistema baixa a quantidade automaticamente. Quando o estoque chega perto do fim, você precisa abastecer: comprar mais e atualizar o sistema.",
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                'Esquecer de atualizar o estoque depois de receber mercadoria. Resultado: o sistema mostra "0 unidades" e você deixa de vender um produto que está na prateleira — ou vende algo que já acabou.',
            },
            {
              type: "steps",
              title: "Checklist do abastecimento",
              steps: [
                "Alterar a quantidade do produto ao receber mercadoria",
                "Atualizar o custo quando o fornecedor mudar o preço",
                "Controlar o estoque para evitar falta de produtos",
              ],
            },
          ],
          questions: [
            {
              prompt: "A cada venda realizada no PDV, o estoque:",
              options: ["Aumenta", "É baixado automaticamente", "Não muda", "É apagado"],
              correct: 1,
            },
          ],
        },
        {
          title: "1.4 Fechamento de Caixa e Lucratividade",
          blocks: [
            {
              type: "text",
              content:
                "No fim do dia, todo comércio faz o fechamento de caixa: conferir tudo o que entrou e comparar com o que saiu. Três palavras são essenciais: faturamento, custo e lucro bruto.",
            },
            {
              type: "card",
              title: "Lucro Bruto = Faturamento − Custo",
              content:
                "Faturamento é o total que entrou com as vendas; custo é quanto você pagou pelos produtos vendidos. Exemplo: 10 itens de custo R$ 10,00 (custo R$ 100) vendidos a R$ 25,00 (faturamento R$ 250) geram lucro bruto de R$ 150,00.",
            },
            {
              type: "card",
              title: "Boa prática",
              content:
                "Feche o caixa todos os dias, no mesmo horário, e anote o resultado. Acompanhar o lucro dia após dia permite saber quais produtos valem a pena e se o negócio está crescendo.",
            },
          ],
          questions: [
            {
              prompt: "Se o faturamento foi R$ 250 e o custo dos produtos vendidos foi R$ 100, o lucro bruto é:",
              options: ["R$ 350", "R$ 150", "R$ 100", "R$ 250"],
              correct: 1,
            },
          ],
        },
        {
          title: "1.5 Laboratórios práticos — 4 comércios reais",
          blocks: [
            {
              type: "text",
              content:
                "Agora você vai treinar com quatro negócios diferentes. Para cada um: cadastre os produtos da tabela e realize as ações de venda na ordem indicada, escolhendo a forma de pagamento certa. Ao final de cada loja, faça o fechamento e anote o lucro bruto.",
            },
            {
              type: "card",
              title: "Laboratório 1 — Depósito Constrular",
              content:
                "Cadastre produtos como Cimento 50kg (custo R$ 32,00 / venda R$ 45,00), Lâmpada LED, Areia, Tijolo Cerâmico e Rejunte 1kg. Depois simule as vendas e feche o caixa.",
            },
            {
              type: "steps",
              title: "Roteiro de cada laboratório",
              steps: [
                "Cadastre todos os produtos da tabela com custo e venda",
                "Realize as vendas na ordem indicada",
                "Escolha a forma de pagamento certa em cada venda",
                "Faça o fechamento de caixa",
                "Anote o lucro bruto e compare com os outros comércios",
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Módulos 3 e 4 — Excel Intermediário",
      image: "/images/lessons/f2-m02.svg",
      lessons: [
        {
          title: "2.1 Estruturação de Tabelas",
          blocks: [
            {
              type: "text",
              content:
                "O Excel é um programa de planilhas para organizar e calcular dados: dados nas células + fórmulas que recalculam sozinhas. Toda fórmula começa com o sinal de igual: =2+2 resulta em 4; =A1+B1 soma os valores das células A1 e B1.",
            },
            {
              type: "card",
              title: "Regra de ouro",
              content:
                "Cada coluna é um tipo de informação (Data, Vendedor, Produto, Valor) e cada linha é um registro (uma venda). A primeira linha guarda os cabeçalhos. Transformar o intervalo em Tabela Inteligente (Inserir → Tabela) facilita filtrar, somar e formatar.",
            },
            {
              type: "card",
              title: "Boa prática",
              content:
                'Nomeie as colunas de forma clara e sem abreviações confusas. "Valor Unitário" é melhor que "Vlr". Cabeçalhos bons evitam erros em fórmulas.',
            },
          ],
          questions: [
            {
              prompt: "No Excel, toda fórmula começa com:",
              options: ["O sinal de igual (=)", "Aspas", "O sinal de mais (+)", "Parênteses"],
              correct: 0,
            },
            {
              prompt: "Em uma tabela bem estruturada, cada linha representa:",
              options: ["Um tipo de informação", "Um registro (ex.: uma venda)", "Um cabeçalho", "Uma fórmula"],
              correct: 1,
            },
          ],
        },
        {
          title: "2.2 Filtros e Ordenação",
          blocks: [
            {
              type: "text",
              content:
                'Filtrar é mostrar só as linhas que atendem a uma condição (ex.: "apenas vendas acima de R$ 300,00"), escondendo o resto temporariamente. Ordenar é colocar em ordem — do maior para o menor, ou de A a Z. Juntos, eles criam rankings.',
            },
            {
              type: "card",
              title: "No mercado de trabalho",
              content:
                "Empresas usam filtros para decidir premiações e treinamentos. Decisões não são tomadas no achismo: são baseadas em dados. Quem domina filtros vira a pessoa que dá respostas rápidas para o chefe.",
            },
          ],
          questions: [
            {
              prompt: "Filtrar uma planilha significa:",
              options: [
                "Apagar as linhas indesejadas",
                "Mostrar só as linhas que atendem a uma condição",
                "Mudar a cor das células",
                "Somar todos os valores",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "2.3 Gráficos",
          blocks: [
            {
              type: "text",
              content:
                "Um gráfico transforma números em imagem. Para criar: selecione os dados e vá em Inserir → Gráfico. No gráfico de colunas, os nomes vão no eixo X (horizontal) e os valores no eixo Y (vertical).",
            },
            {
              type: "steps",
              title: "Os três gráficos mais usados",
              steps: [
                "Colunas/barras — para comparar valores (ex.: vendas por vendedor)",
                "Pizza — para mostrar partes de um todo (ex.: % que prefere café × chá × suco)",
                "Linha — para mostrar evolução no tempo (ex.: faturamento mês a mês)",
              ],
            },
          ],
          questions: [
            {
              prompt: "Para mostrar a evolução do faturamento mês a mês, o melhor gráfico é o de:",
              options: ["Pizza", "Linha", "Colunas", "Dispersão"],
              correct: 1,
            },
          ],
        },
        {
          title: "2.4 Laboratório — Loja de Calçados Frontal Fica",
          blocks: [
            {
              type: "text",
              content:
                "Você foi contratado como analista administrativo da loja Frontal Fica (Francisco Morato). O dono quer saber quem vende mais, quem vende menos, quem merece premiação e quem precisa de apoio.",
            },
            {
              type: "steps",
              title: "Sua missão",
              steps: [
                "Organize as vendas do mês em uma Tabela Inteligente",
                "Calcule a comissão de 10% de cada vendedor com fórmula",
                "Filtre e ordene para encontrar os melhores resultados",
                "Crie um gráfico comparando os vendedores",
                "Apresente as conclusões como faria em uma empresa real",
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Módulos 5 e 6 — Pesquisa e Análise de Dados",
      image: "/images/lessons/f2-m03.svg",
      lessons: [
        {
          title: "3.1 Pesquisa de Campo",
          blocks: [
            {
              type: "text",
              content:
                'Todo número esconde uma informação. Sozinho, "5 horas" não diz nada; mas "os jovens do bairro passam, em média, 5 horas por dia no celular" já é uma descoberta que pode virar oportunidade de negócio. O ciclo completo: pesquisar → organizar → calcular → visualizar → analisar → decidir.',
            },
            {
              type: "card",
              title: "Pesquisa de campo",
              content:
                'Sair e perguntar para pessoas reais. A qualidade da análise depende da qualidade da coleta: perguntas claras, objetivas e fáceis de tabular (de preferência com respostas curtas, como "Sim/Não", números ou opções).',
            },
          ],
          questions: [
            {
              prompt: "A qualidade da análise de dados depende principalmente:",
              options: ["Da sorte", "Da qualidade da coleta", "Da cor da planilha", "Do número de gráficos"],
              correct: 1,
            },
          ],
        },
        {
          title: "3.2 Tabulação",
          blocks: [
            {
              type: "text",
              content:
                "Tabular é passar as respostas para a planilha de forma organizada: uma coluna por pergunta, uma linha por pessoa entrevistada. Sem tabulação não há análise — é como tentar contar votos com as cédulas espalhadas pelo chão.",
            },
          ],
          questions: [
            {
              prompt: "Na tabulação correta, cada linha da planilha representa:",
              options: ["Uma pergunta", "Uma pessoa entrevistada", "Um gráfico", "Uma fórmula"],
              correct: 1,
            },
          ],
        },
        {
          title: "3.3 Inteligência de Dados",
          blocks: [
            {
              type: "text",
              content:
                'Aqui você faz as perguntas certas para os números: "Qual a média?", "Quantos responderam Sim?", "Qual a opção mais comum?". As respostas viram conclusões — e conclusões viram decisões.',
            },
            {
              type: "card",
              title: "De dado a decisão",
              content:
                "Se a pesquisa mostra que a maioria dos jovens quer aprender informática, isso é uma oportunidade real de negócio ou de projeto para a comunidade.",
            },
          ],
        },
        {
          title: "3.4 Laboratório — Hábitos dos Jovens do Bairro",
          blocks: [
            {
              type: "text",
              content:
                'Missão: fazer uma pesquisa real com amigos, família ou vizinhos respondendo "Como os jovens usam o tempo livre hoje?". Depois, organizar no Excel e descobrir o que eles mais fazem e o que pode virar oportunidade.',
            },
            {
              type: "steps",
              title: "Perguntas da pesquisa",
              steps: [
                "Idade",
                "Quanto tempo usa o celular por dia (horas)",
                "Atividade favorita",
                "Usa computador?",
                "Quer aprender informática?",
              ],
            },
            {
              type: "steps",
              title: "Depois da coleta",
              steps: [
                "Tabule as respostas (uma coluna por pergunta, uma linha por pessoa)",
                "Calcule a média de horas no celular",
                "Conte quantos usam computador e quantos querem o curso",
                "Crie um gráfico com a atividade favorita",
                "Escreva 3 conclusões práticas da pesquisa",
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Módulos 7 e 8 — HTML e Web",
      image: "/images/lessons/f2-m04.svg",
      lessons: [
        {
          title: "4.1 Introdução ao HTML, CSS e JavaScript",
          blocks: [
            {
              type: "text",
              content:
                "Pense em uma casa: o HTML são as paredes e cômodos (define o que aparece — textos, imagens, links); o CSS é a pintura e decoração (define a aparência — cores, fontes, layout); o JavaScript são os interruptores (define a interação — cliques, mudanças, ações).",
            },
            {
              type: "card",
              title: "HTML — a estrutura",
              content:
                "HTML é uma linguagem de marcação: você etiqueta cada parte do conteúdo com tags, quase sempre em par (abertura e fechamento). Principais tags: <h1> a <h6> (títulos), <p> (parágrafo), <img> (imagem), <a> (link), <ul>/<li> (listas) e <button> (botão).",
            },
            {
              type: "card",
              title: "CSS — o estilo",
              content:
                "O CSS escolhe um elemento e aplica regras de aparência dentro de <style>: body { background: #000; color: #fff; } muda o fundo e a cor do texto da página inteira.",
            },
            {
              type: "card",
              title: "JavaScript — a vida",
              content:
                "O JavaScript responde a ações do usuário. Exemplo: um botão que reage ao clique executando um comando. É ele que torna a página interativa.",
            },
            {
              type: "card",
              title: "Boa prática: indentação",
              content:
                "Indentar é deixar o código em escadinha, com recuos que mostram quais tags estão dentro de quais. Código indentado é fácil de ler e corrigir. Sempre feche as tags na ordem inversa em que as abriu.",
            },
          ],
          questions: [
            {
              prompt: "Qual linguagem cuida da aparência (cores e fontes)?",
              options: ["HTML", "CSS", "JavaScript", "PHP"],
              correct: 1,
            },
            {
              prompt: "Qual tag cria um link?",
              options: ["<p>", "<img>", "<a>", "<h1>"],
              correct: 2,
            },
          ],
        },
        {
          title: "4.2 Projeto: Biografia Pessoal",
          blocks: [
            {
              type: "text",
              content:
                "Todo site começa com uma ideia — e o site de hoje começa com quem você é. Seu primeiro projeto é uma página de biografia com texto, imagem e links, tudo em um único arquivo index.html (HTML + CSS + JavaScript).",
            },
            {
              type: "steps",
              title: "Construindo a biografia",
              steps: [
                'Responda ao questionário "Descobrindo quem eu sou" — cada resposta vira uma parte do site',
                "Crie a estrutura HTML com seu nome no <h1> e sua história nos parágrafos",
                "Adicione uma imagem de perfil e uma lista (UL) com suas 3 principais habilidades",
                "Estilize com CSS (cores, fontes e layout)",
                "Adicione um botão que muda a cor de fundo com JavaScript",
              ],
            },
          ],
        },
        {
          title: "4.3 Gamificação — 5 jogos para criar",
          blocks: [
            {
              type: "text",
              content:
                "Agora você vai criar jogos em HTML + CSS + JavaScript, cada um em um único arquivo index.html. Pode pedir ajuda a um assistente de IA — mas o profissional de verdade lê e entende o resultado.",
            },
            {
              type: "steps",
              title: "Os 5 jogos",
              steps: [
                "Adivinhe o Número — o sistema sorteia de 1 a 100 e diz se o palpite é maior ou menor",
                "Jogo da Velha — dois jogadores alternando, com verificação de vitória e empate",
                "Jogo da Forca — adivinhe a palavra letra por letra",
                "Damas — tabuleiro 8×8 com capturas, turnos e promoção a dama",
                "Estilo UNO — cartas coloridas contra a máquina, com cartas especiais",
              ],
            },
            {
              type: "card",
              title: "Atenção: entenda o que você cria",
              content:
                "Após gerar cada jogo com IA, identifique onde está o HTML, o CSS e o JavaScript, e tente mudar uma cor ou um texto por conta própria.",
            },
          ],
        },
        {
          title: "4.4 Publicação",
          blocks: [
            {
              type: "text",
              content:
                "Um site só serve quando está no ar. Publicar é colocar seus arquivos em um endereço da internet para qualquer pessoa acessar. Existem serviços gratuitos e simples (como o Netlify, usado pela VISIL) onde você arrasta a pasta do site e recebe um link para compartilhar.",
            },
          ],
          questions: [
            {
              prompt: "Publicar um site significa:",
              options: [
                "Salvar o arquivo no computador",
                "Colocar os arquivos em um endereço da internet acessível a todos",
                "Imprimir a página",
                "Enviar por e-mail",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulos 9 e 10 — CapCut: Edição de Vídeo",
      image: "/images/lessons/f2-m05.svg",
      lessons: [
        {
          title: "5.1 Interface e fundamentos",
          blocks: [
            {
              type: "text",
              content:
                "O CapCut é um editor de vídeo gratuito, disponível no celular e no computador, muito usado por criadores de conteúdo. Editar vídeo é como montar um quebra-cabeça no tempo: você corta os pedaços bons, junta na ordem certa, adiciona texto e som.",
            },
            {
              type: "card",
              title: "Conceitos da interface",
              content:
                "Linha do tempo (timeline): a faixa horizontal onde o vídeo é montado. Clipe: cada pedaço de vídeo ou áudio. Faixas/camadas: níveis sobrepostos — vídeo principal embaixo, textos e imagens por cima, música em outra faixa. Cortar/Dividir: separar um clipe em dois.",
            },
          ],
          questions: [
            {
              prompt: "Na timeline do CapCut, o vídeo é montado:",
              options: [
                "De cima para baixo",
                "Da esquerda (início) para a direita (fim)",
                "De trás para frente",
                "Aleatoriamente",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "5.2 O fluxo de edição: corte, camadas, áudio e exportação",
          blocks: [
            {
              type: "steps",
              title: "As 4 etapas da edição",
              steps: [
                "Corte e montagem — remover erros, gaguejos e silêncios",
                "Camadas de informação — sobrepor prints e imagens (overlay)",
                "Legendas e áudio — gerar legendas automáticas e equilibrar voz e música",
                "Exportação — salvar o arquivo final em alta qualidade (1080p)",
              ],
            },
            {
              type: "card",
              title: "Dica de áudio",
              content:
                "Adicione trilha sonora em volume baixo (sugerido -25 dB) para a voz continuar protagonista. Música mais alta que a voz é um dos erros mais comuns.",
            },
            {
              type: "card",
              title: "Erros comuns na edição",
              content:
                "Cortes secos que deixam frames pretos; música mais alta que a voz; vídeo exportado em baixa resolução; legendas com erros de português. Revise tudo antes de exportar.",
            },
          ],
          questions: [
            {
              prompt: "Para a voz continuar protagonista, a trilha sonora deve ficar:",
              options: ["Mais alta que a voz", "Em volume baixo (ex.: -25 dB)", "No mesmo volume", "Desligada sempre"],
              correct: 1,
            },
          ],
        },
        {
          title: '5.3 Laboratório — "Minha Jornada Tech" (vídeo de 60s)',
          blocks: [
            {
              type: "text",
              content:
                "Grave e edite um vídeo de 60 segundos contando sua evolução no curso, seguindo o roteiro: introdução (0-10s), Gestão e PDV (10-25s), Excel (25-40s), Web (40-50s) e conclusão (50-60s).",
            },
            {
              type: "steps",
              title: "Guia de edição",
              steps: [
                'Importe o vídeo e use "Dividir" para remover erros — o final deve ter 55 a 65 segundos',
                "Adicione camadas (overlay): print do PDV, do dashboard Excel e do seu site",
                'Use "Legendas Automáticas" e revise o português',
                "Adicione trilha em volume baixo e finalize com transição suave",
                "Exporte em 1080p",
              ],
            },
            {
              type: "card",
              title: "Por que mostrar prints dos seus trabalhos?",
              content:
                "Inserir imagens do que você fez enquanto fala gera prova social e autoridade digital: mostra visualmente que você domina as ferramentas.",
            },
          ],
        },
      ],
    },
    {
      title: "Módulos 11 e 12 — Projeto Final: Pitch Profissional",
      image: "/images/lessons/f2-m06.svg",
      lessons: [
        {
          title: "O Pitch Profissional",
          blocks: [
            {
              type: "text",
              content:
                "Um pitch é uma apresentação curta e objetiva (3 a 5 minutos) na qual você mostra seu valor com clareza e segurança. Para a banca, você deve estar com o site aberto, a planilha carregada e o vídeo pronto para dar play.",
            },
            {
              type: "steps",
              title: "Roteiro de apresentação",
              steps: [
                "Abertura e postura: levante-se, cumprimente a banca e mantenha contato visual",
                "Gestão comercial: mostre o PDV configurado e o fechamento de caixa",
                "Inteligência de dados: apresente a planilha com filtros e gráficos",
                "Desenvolvimento web: navegue pelo seu site e projetos",
                "Vídeo: dê play no seu portfólio em vídeo",
                "Fechamento: agradeça e se coloque à disposição para perguntas",
              ],
            },
            {
              type: "card",
              title: "Projeto Integrador Final — Meu Negócio Completo",
              content:
                "Reúna tudo: PDV configurado com produtos e vendas, planilha com análise e gráficos, site publicado e vídeo editado. Esse é o portfólio que prova que você não apenas opera o computador — você gerencia o resultado do negócio.",
            },
          ],
          questions: [
            {
              prompt: "Um pitch profissional deve ser:",
              options: [
                "Longo e detalhado, com mais de 30 minutos",
                "Curto e objetivo (3 a 5 minutos), mostrando seu valor com clareza",
                "Improvisado na hora",
                "Apenas por escrito",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
  ],
};

const fase3: CourseSeed = {
  title: "Fase 3 — Informática Avançada",
  description:
    "Deixe de ser usuário e torne-se solucionador de problemas: manutenção e formatação, drivers e periféricos, rotinas administrativas, navegação estratégica e criação de conteúdo digital.",
  cover: "/images/covers/fase3.svg",
  objectives: [
    "Preparar, manter e recuperar sistemas de computador",
    "Operar softwares e periféricos com autonomia, resolvendo falhas comuns",
    "Desenvolver rotinas administrativas profissionais: documentos, e-mails e currículos",
    "Navegar com estratégia: segurança, carreira (ETEC) e aprendizado contínuo",
    "Criar conteúdo digital e entregar um portfólio profissional com pitch",
  ],
  modules: [
    {
      title: "Módulos 1 e 2 — Manutenção e Preparação de Sistemas",
      image: "/images/lessons/f3-m01.svg",
      lessons: [
        {
          title: "2.1 BIOS/UEFI e ordem de boot",
          blocks: [
            {
              type: "text",
              content:
                "Quando você aperta o botão de ligar, o computador não vai direto para a área de trabalho. Primeiro, um pequeno programa gravado na placa-mãe acorda e confere se as peças estão funcionando: a BIOS (ou UEFI, a versão moderna) — o porteiro do prédio, que confere tudo antes de deixar a vida começar.",
            },
            {
              type: "card",
              title: "Ordem de boot",
              content:
                "É a lista que diz em qual dispositivo o PC procura o sistema primeiro (HD, SSD, pendrive...). Para formatar, precisamos que ele dê partida pelo pendrive de instalação: entre na BIOS/UEFI (Del, F2, F10 ou F12 ao ligar) e coloque o pendrive em primeiro lugar.",
            },
          ],
          questions: [
            {
              prompt: "A ordem de boot serve para:",
              options: [
                "Aumentar a memória RAM",
                "Definir em qual dispositivo o PC procura o sistema primeiro",
                "Limpar vírus automaticamente",
                "Acelerar a internet",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "2.2 Pendrive bootável e instalação do sistema",
          blocks: [
            {
              type: "text",
              content:
                "Um pendrive bootável é um pendrive comum que recebeu os arquivos de instalação de um sistema (como o Windows) de uma forma especial, que permite ao computador dar partida por ele. Criamos isso com programas como o Rufus ou a Media Creation Tool da Microsoft.",
            },
            {
              type: "steps",
              title: "Formatar um computador com segurança",
              steps: [
                "Faça o backup primeiro — copie os arquivos pessoais para um HD externo ou nuvem. Nunca pule esta etapa",
                "Crie o pendrive bootável (Media Creation Tool ou Rufus)",
                "Espete o pendrive e ligue/reinicie o computador",
                "Entre na BIOS/UEFI (Del, F2, F12...)",
                "Altere a ordem de boot colocando o pendrive em primeiro lugar e salve (F10)",
                'Siga o instalador: idioma, termos e "Instalação Personalizada"',
                "Escolha a partição do sistema (C:) e conclua",
                "Instale os drivers e os programas essenciais",
              ],
            },
          ],
          questions: [
            {
              prompt: "Qual é a PRIMEIRA etapa antes de formatar um computador?",
              options: [
                "Apagar tudo",
                "Fazer o backup dos arquivos pessoais",
                "Instalar jogos",
                "Trocar o monitor",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "2.3 Partições de disco (C: e D:)",
          blocks: [
            {
              type: "text",
              content:
                "Uma partição é uma divisão lógica do disco. Um único HD ou SSD pode ser dividido em pedaços que o sistema enxerga como discos separados (C:, D:...). Dividimos para separar o Sistema Operacional (C:) dos arquivos pessoais (D:).",
            },
            {
              type: "card",
              title: "Por que dividir?",
              content:
                "Numa formatação futura, podemos limpar só o C: e preservar os documentos do D:. Exemplo: num disco de 1 TB, o técnico cria C: de 200 GB para o sistema e D: de 800 GB para os arquivos do cliente.",
            },
          ],
          questions: [
            {
              prompt: "Dividir o disco em C: e D: tem como principal vantagem:",
              options: [
                "Deixar o PC mais bonito",
                "Separar o sistema dos arquivos pessoais",
                "Dobrar a velocidade da internet",
                "Aumentar o espaço total",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "2.4 Recuperação de arquivos antes de formatar",
          blocks: [
            {
              type: "text",
              content:
                'Simulação "O Recuperador": um cliente chega com o Windows que não inicia mais — e fotos da família que nunca foram salvas em outro lugar. Sua missão: acessar e copiar esses arquivos sem apagar nada, antes de pensar em formatar.',
            },
            {
              type: "steps",
              title: "Recuperar arquivos de um PC que não inicia",
              steps: [
                "Crie ou use um pendrive bootável (Windows ou Live USB Linux/WinPE)",
                "Dê partida pelo pendrive alterando a ordem de boot",
                'Em vez de "Instalar Agora", selecione "Reparar o computador"',
                "Acesse Solução de Problemas → Prompt de Comando",
                "Localize o disco do cliente e copie as pastas pessoais para um HD externo",
                "Só depois de tudo salvo, decida se vai reparar ou formatar",
              ],
            },
            {
              type: "card",
              title: "Atitude profissional",
              content:
                'Mesmo que o cliente diga que "não tem nada importante", confira antes de formatar. Formatar sem checar arquivos é o erro que mais gera prejuízo e reclamação.',
            },
          ],
          questions: [
            {
              prompt: "Num PC que não inicia, para acessar os arquivos sem instalar o sistema, você escolhe:",
              options: ['"Instalar Agora"', '"Reparar o computador"', '"Formatar disco"', '"Desligar"'],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulos 3 e 4 — Softwares e Periféricos",
      image: "/images/lessons/f3-m02.svg",
      lessons: [
        {
          title: "3.1 Drivers x softwares de aplicação",
          blocks: [
            {
              type: "text",
              content:
                "O driver é o tradutor que faz o hardware conversar com o sistema operacional — usado pelo sistema, nos bastidores. O software de aplicação é a ferramenta que você abre para realizar tarefas (Word, Excel, navegador, CapCut).",
            },
            {
              type: "card",
              title: "Se faltar o driver...",
              content:
                "O equipamento não funciona ou funciona errado. Sem o driver da impressora, por mais que você abra o Word, o documento não sai no papel. Exemplo real: a webcam não funcionava na reunião — faltava o driver do fabricante.",
            },
          ],
          questions: [
            {
              prompt: "O driver é:",
              options: [
                "Um programa que o usuário abre para trabalhar",
                "O tradutor que faz o hardware conversar com o sistema",
                "Um tipo de vírus",
                "Um periférico",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "3.2 Periféricos e a fila de impressão (Spooler)",
          blocks: [
            {
              type: "text",
              content:
                "Quando você manda imprimir, o documento não vai direto ao papel — ele entra primeiro numa fila de impressão, controlada por um serviço chamado Spooler. Se um documento trava nessa fila, todos os outros ficam parados atrás dele, mesmo com a impressora ligada e com papel.",
            },
            {
              type: "steps",
              title: "Resolver uma impressora que não imprime",
              steps: [
                "Verifique o óbvio: cabo, energia, papel e tinta",
                "Abra Configurações → Dispositivos → Impressoras",
                "Abra a Fila de Impressão e veja se há documentos travados",
                "Cancele os documentos parados (botão direito → Cancelar)",
                'Se necessário, reinicie o serviço "Spooler de Impressão" ou o computador',
                "Imprima uma página de teste para confirmar",
              ],
            },
          ],
          questions: [
            {
              prompt: "Impressora ligada, com papel e tinta, mas não imprime. O primeiro lugar a verificar é:",
              options: ["O monitor", "A fila de impressão (Spooler)", "O teclado", "A placa de vídeo"],
              correct: 1,
            },
          ],
        },
        {
          title: "3.3 Gerenciador de Tarefas e otimização da inicialização",
          blocks: [
            {
              type: "text",
              content:
                "Muitos programas se instalam para abrir automaticamente quando o Windows liga. Um ou dois, tudo bem — mas dez ou vinte iniciando juntos deixam o computador lento para ligar e travado nos primeiros minutos.",
            },
            {
              type: "steps",
              title: "Otimizar a inicialização do Windows",
              steps: [
                "Abra o Gerenciador de Tarefas com Ctrl + Shift + Esc",
                'Clique na aba "Inicializar" (ou "Aplicativos de inicialização")',
                "Identifique os programas que iniciam com o Windows",
                "Desabilite o que for desnecessário (sem desinstalar nada)",
                "Reinicie e compare o tempo de inicialização",
              ],
            },
          ],
          questions: [
            {
              prompt: "O atalho para abrir o Gerenciador de Tarefas é:",
              options: ["Ctrl + C", "Ctrl + Shift + Esc", "Alt + F4", "Ctrl + P"],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulos 5 e 6 — Rotinas Administrativas",
      image: "/images/lessons/f3-m03.svg",
      lessons: [
        {
          title: "4.1 Formatos de arquivo: PDF x DOCX",
          blocks: [
            {
              type: "text",
              content:
                "O .DOCX (Word) serve para escrever e editar textos — mas a formatação pode mudar de um computador para outro e qualquer um altera facilmente. O .PDF serve para enviar e apresentar a versão final: fica igual em qualquer dispositivo e evita edições acidentais.",
            },
            {
              type: "card",
              title: "Currículo sempre em PDF",
              content:
                "Ao enviar um currículo, o PDF é superior ao DOCX: garante que a formatação não mude, independentemente do dispositivo onde for aberto, e evita que alguém altere o conteúdo por acidente.",
            },
            {
              type: "steps",
              title: "Salvar um documento em PDF",
              steps: [
                "Abra o documento no Word (ou Google Docs)",
                "Revise o texto — erros de português derrubam qualquer currículo",
                'Vá em Arquivo → Salvar como (ou "Baixar")',
                "Escolha o formato PDF",
                "Confira o nome: Curriculo_SeuNome.pdf",
                "Abra o PDF gerado para conferir",
              ],
            },
          ],
          questions: [
            {
              prompt: "Para enviar a versão final de um currículo, o melhor formato é:",
              options: ["DOCX", "PDF", "TXT", "JPG"],
              correct: 1,
            },
          ],
        },
        {
          title: "4.2 E-mail profissional",
          blocks: [
            {
              type: "text",
              content:
                "O e-mail é o cartão de visitas digital. Três pontos definem se ele será levado a sério: o endereço (use nome.sobrenome@gmail.com, nunca apelidos), o campo Assunto (nunca vazio — sem ele o e-mail parece suspeito e pode cair no spam) e o corpo (saudação, mensagem objetiva e despedida formal).",
            },
            {
              type: "steps",
              title: "Enviar um e-mail profissional com currículo",
              steps: [
                "Preencha o destinatário corretamente",
                'Escreva o Assunto: ex. "Candidatura — Vaga de Auxiliar de TI"',
                "No corpo: saudação, apresentação objetiva e despedida formal (Atenciosamente)",
                'Anexe o currículo em PDF e cite o anexo no texto ("segue em anexo meu currículo")',
                "Confira se o anexo foi realmente adicionado e releia tudo antes de enviar",
              ],
            },
          ],
          questions: [
            {
              prompt: "O campo Assunto de um e-mail profissional:",
              options: [
                "É opcional e não influencia em nada",
                "Ajuda o destinatário a identificar o conteúdo e evita o spam",
                "Só serve para e-mails pessoais",
                "Deve ficar sempre vazio",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "4.3 Currículo e o uso do ChatGPT",
          blocks: [
            {
              type: "text",
              content:
                'Um bom currículo é claro, organizado e sem erros de português. E você não precisa fazê-lo sozinho: no ChatGPT, um prompt bem feito gera um currículo pronto para editar. Exemplo usado em aula: "preciso fazer o meu currículo para jovem aprendiz".',
            },
            {
              type: "steps",
              title: "Seções do currículo de Jovem Aprendiz",
              steps: [
                "Cabeçalho: nome completo, telefone, e-mail profissional, cidade/estado",
                "Objetivo: a oportunidade que você busca e o que quer desenvolver",
                "Formação: ensino em andamento ou concluído, escola e previsão de conclusão",
                "Habilidades: comunicação, trabalho em equipe, organização, informática básica",
                "Cursos: informática e outros que tiver (cite a instituição)",
                "Informações adicionais: disponibilidade e interesse em crescimento",
              ],
            },
            {
              type: "card",
              title: "Dicas",
              content:
                "Não precisa ter experiência — isso é normal nessa fase. Use linguagem simples, evite erros de português e inclua cursos e projetos escolares que mostrem o que você já sabe fazer.",
            },
          ],
          questions: [
            {
              prompt: "No currículo de Jovem Aprendiz, a falta de experiência profissional:",
              options: [
                "Impede a candidatura",
                "É normal nessa fase — valorize cursos e projetos",
                "Deve ser escondida com informações falsas",
                "Elimina o candidato automaticamente",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulos 7 e 8 — Navegação Estratégica",
      image: "/images/lessons/f3-m04.svg",
      lessons: [
        {
          title: "5.1 Segurança de sites (HTTPS e domínios)",
          blocks: [
            {
              type: "text",
              content:
                'Antes de digitar dados pessoais (CPF, RG, senha) em qualquer site, confira dois sinais: o cadeado com https:// (o "s" significa seguro: os dados trafegam criptografados) e o domínio oficial (.gov.br para governo, .edu.br para educação).',
            },
            {
              type: "card",
              title: "Erro mais comum (golpe!)",
              content:
                'Sites falsos imitam os oficiais para roubar dados — o famoso phishing. Se receber um link por mensagem com endereço estranho ("ETEC — confirme sua inscrição aqui"), confira o cadeado e o domínio antes de preencher qualquer formulário.',
            },
          ],
          questions: [
            {
              prompt: "Um site seguro para inserir dados pessoais costuma apresentar:",
              options: [
                "Muitas propagandas",
                "Cadeado e https:// com domínio oficial",
                "Endereço cheio de números aleatórios",
                "Pop-ups de prêmios",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "5.2 Carreira e oportunidades: Vestibulinho ETEC",
          blocks: [
            {
              type: "text",
              content:
                "A ETEC (Escola Técnica Estadual) oferece formação técnica gratuita e de qualidade, inclusive em Desenvolvimento de Sistemas e Informática. A prova de seleção é o Vestibulinho ETEC. Antes de tudo, leia o Manual do Candidato: regras, datas, pesos e documentos.",
            },
            {
              type: "steps",
              title: "Inscrição no Vestibulinho ETEC",
              steps: [
                "Acesse o portal oficial: vestibulinhoetec.com.br",
                'Na página inicial, procure "Acesso Rápido" → "Iniciar Inscrição"',
                "Preencha o cadastro com atenção total: nome exatamente como no RG, CPF só números",
                "Use o e-mail profissional criado nos Módulos 5 e 6",
                "Crie uma senha segura e anote — você precisará dela para local de prova e resultado",
                "Siga as 7 etapas: dados de acesso, unidade e curso, dados pessoais, pontuação acrescida, confirmação, questionário e conclusão",
              ],
            },
            {
              type: "card",
              title: "Atenção aos dados",
              content:
                "Digitar nome ou CPF errados pode impedir a prova ou invalidar a matrícula. Use sempre o mesmo e-mail profissional em inscrições importantes — é por ele que chegam confirmações e convocações.",
            },
          ],
          questions: [
            {
              prompt: "O Vestibulinho ETEC é:",
              options: [
                "Um curso pago",
                "A prova de seleção para escolas técnicas gratuitas",
                "Um aplicativo de jogos",
                "Uma rede social",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "5.3 Aprendizado contínuo: plataforma Cursa",
          blocks: [
            {
              type: "text",
              content:
                "A internet é a maior biblioteca do mundo. A plataforma Cursa (cursa.app/pt) oferece cursos online, muitos com certificado gratuito. O aplicativo para celular permite baixar as aulas para assistir offline, economizando dados móveis.",
            },
            {
              type: "steps",
              title: "Acessando a plataforma",
              steps: [
                'No computador: acesse cursa.app/pt e use "Entrar com Google" com seu e-mail profissional',
                'No celular: instale o app "Cursa" pela loja de aplicativos',
                'Busque por palavras-chave: "Excel", "Hardware", "Marketing Digital", "Inglês"',
                "Verifique se o curso oferece certificado gratuito ao final",
                "Adicione os certificados ao currículo — mostra que você é proativo",
              ],
            },
          ],
          questions: [
            {
              prompt: "Qual a vantagem do aplicativo do Cursa em relação ao site?",
              options: [
                "É pago",
                "Permite baixar aulas para assistir offline",
                "Tem menos cursos",
                "Não emite certificados",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulos 9 e 10 — Criador de Conteúdo: Estratégia",
      image: "/images/lessons/f3-m05.svg",
      lessons: [
        {
          title: "6.1 O ecossistema das redes sociais",
          blocks: [
            {
              type: "text",
              content:
                "Os técnicos mais bem pagos não apenas consertam PCs — eles ensinam as pessoas a cuidar de suas máquinas no TikTok, no Instagram e no YouTube. Cada rede tem linguagem própria, mas todas buscam retenção: manter a pessoa assistindo até o fim.",
            },
            {
              type: "card",
              title: "Formatos principais",
              content:
                "TikTok: vídeos curtos e verticais, ritmo rápido e gancho imediato. Instagram: Reels e fotos, estética e identidade visual. YouTube: vídeos longos/horizontais e Shorts, aprofundamento e busca.",
            },
            {
              type: "card",
              title: "Educativo x entretenimento",
              content:
                "O vídeo educativo resolve um problema ou ensina uma habilidade; o de entretenimento foca em diversão. Como técnico, seu forte é o educativo — mas você pode usar a linguagem do entretenimento para prender a atenção.",
            },
          ],
          questions: [
            {
              prompt: "Retenção, nas redes sociais, significa:",
              options: [
                "Bloquear usuários",
                "Manter a pessoa assistindo até o fim",
                "Guardar vídeos no celular",
                "Pagar por anúncios",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "6.2 Referências e o ChatGPT como roteirista",
          blocks: [
            {
              type: "text",
              content:
                "Identificar bons influenciadores de tecnologia e analisar o formato dos vídeos deles é a melhor escola. A regra de ouro: não é copiar, é entender o formato para fazer igual com o seu conhecimento.",
            },
            {
              type: "steps",
              title: "A estrutura de 5 etapas para vídeos curtos",
              steps: [
                "Gancho — uma frase de impacto que prende nos primeiros segundos",
                "Mistério — cria curiosidade e deixa o espectador querendo mais",
                "Revelação — entrega a informação principal",
                "Impacto — mostra a importância ou a consequência",
                "Fechamento — termina com uma pergunta que incentiva comentários",
              ],
            },
            {
              type: "card",
              title: "Escrevendo o prompt",
              content:
                'Peça à IA: "Atue como roteirista de vídeos curtos focado em retenção. Crie um roteiro de menos de 60 segundos sobre [TEMA], com uma frase curta por etapa e, entre parênteses, uma ideia de imagem para cada cena." Quanto mais específico o tema, melhor o roteiro.',
            },
          ],
          questions: [
            {
              prompt: "Na estrutura de 5 etapas, o gancho serve para:",
              options: [
                "Encerrar o vídeo",
                "Prender a atenção nos primeiros segundos",
                "Mostrar os créditos",
                "Adicionar música",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulos 11 e 12 — Criador de Conteúdo: Mão na Massa",
      image: "/images/lessons/f3-m06.svg",
      lessons: [
        {
          title: "7.1 Coleta, cronograma e roteiro",
          blocks: [
            {
              type: "text",
              content:
                "Chegou a hora de produzir de verdade: transformar material pedagógico em conteúdo digital dinâmico. Organize a ideia, grave com qualidade e edite no CapCut.",
            },
            {
              type: "steps",
              title: "Antes de gravar",
              steps: [
                "Colete o conteúdo: use seu material de informática (apostilas, fotos de peças) como base",
                "Organize a ideia: roteiro simples — o que falar no início, no meio e no fim",
                "Defina um cronograma: quando gravar, quando editar, quando postar",
              ],
            },
            {
              type: "card",
              title: "Iluminação > câmera",
              content:
                "Um vídeo gravado numa câmera cara, mas no escuro, fica granulado. Um celular simples, com boa iluminação, entrega resultado limpo. A iluminação é mais importante que a resolução da câmera para um vídeo educativo.",
            },
          ],
          questions: [
            {
              prompt: "Para um vídeo educativo, é mais importante:",
              options: ["A resolução da câmera", "A boa iluminação", "A marca do celular", "O tripé caro"],
              correct: 1,
            },
          ],
        },
        {
          title: "7.2 Edição e postagem no CapCut",
          blocks: [
            {
              type: "text",
              content:
                "O CapCut é gratuito, para celular e computador. Ferramentas essenciais: Dividir/Corte seco (remove silêncios e erros mantendo o ritmo), Legendas automáticas (o app ouve o áudio e cria as legendas) e Camada/Overlay (coloca imagem por cima do vídeo principal — ex.: o print do Rufus enquanto você explica o pendrive bootável).",
            },
            {
              type: "steps",
              title: "Edição e postagem",
              steps: [
                "Importe seus vídeos e imagens para o CapCut",
                "Use cortes secos, legendas e camadas para dar ritmo",
                "Vá em Texto → Legendas Automáticas e revise os erros",
                "Verifique: áudio claro? Legenda legível? Cortes bem feitos?",
                "Publique, acompanhe os comentários e observe o resultado",
              ],
            },
            {
              type: "card",
              title: "Boas práticas",
              content:
                "Sempre revise o vídeo inteiro antes de publicar; mantenha um cronograma simples para postar com constância; guarde os vídeos produzidos no seu portfólio.",
            },
          ],
          questions: [
            {
              prompt: "A ferramenta Camada (Overlay) do CapCut serve para:",
              options: [
                "Aumentar o volume",
                "Colocar um vídeo ou imagem por cima do vídeo principal",
                "Traduzir o áudio",
                "Apagar o vídeo",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Projeto Final — O Checklist do Mestre",
      image: "/images/lessons/f3-m07.svg",
      lessons: [
        {
          title: "Projeto integrador: do conserto à divulgação",
          blocks: [
            {
              type: "text",
              content:
                "Cenário: imagine que o seu computador estragou. Você precisa colocá-lo de volta em funcionamento e, ao mesmo tempo, transformar essa experiência em divulgação do seu serviço de técnico. Este projeto aplica os conhecimentos de todos os módulos.",
            },
            {
              type: "steps",
              title: "Tarefas obrigatórias",
              steps: [
                "Recuperação e instalação: descreva o sistema que instalaria, como recuperaria os arquivos antes de formatar e os 5 programas vitais",
                "Otimização: explique como deixaria a máquina rápida controlando a inicialização",
                "Organização profissional: monte um orçamento/currículo em PDF e escreva o e-mail (com assunto) para o cliente",
                "Navegação estratégica: indique uma plataforma (como o Cursa) para se atualizar",
                "Divulgação: crie um roteiro de 5 etapas e produza um vídeo curto no CapCut",
              ],
            },
            {
              type: "card",
              title: "Entregáveis (seu portfólio)",
              content:
                "Plano de ação escrito (sistema + 5 programas + otimização); currículo/orçamento em PDF; e-mail profissional redigido; roteiro de vídeo em 5 etapas; e o vídeo final editado.",
            },
          ],
          questions: [
            {
              prompt: "O Projeto Final da Fase 3 integra:",
              options: [
                "Apenas a edição de vídeo",
                "Manutenção, software, comunicação, navegação e criação de conteúdo",
                "Somente a formatação do PC",
                "Apenas o currículo",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
  ],
};

async function seedCourse(courseSeed: CourseSeed) {
  const course = await prisma.course.create({
    data: {
      title: courseSeed.title,
      description: courseSeed.description,
      coverUrl: courseSeed.cover,
      objectives: JSON.stringify(courseSeed.objectives),
    },
  });

  for (const [mi, moduleSeed] of courseSeed.modules.entries()) {
    const module = await prisma.module.create({
      data: { courseId: course.id, title: moduleSeed.title, orderIndex: mi },
    });

    for (const [li, lessonSeed] of moduleSeed.lessons.entries()) {
      const lesson = await prisma.lesson.create({
        data: {
          moduleId: module.id,
          title: lessonSeed.title,
          textContent: JSON.stringify(lessonSeed.blocks),
          imageUrl: moduleSeed.image,
          orderIndex: li,
        },
      });

      for (const q of lessonSeed.questions ?? []) {
        await prisma.question.create({
          data: {
            lessonId: lesson.id,
            promptText: q.prompt,
            optionsJson: JSON.stringify(q.options),
            correctOption: q.correct,
          },
        });
      }
    }
  }

  const lessonTotal = courseSeed.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  console.log(`Curso criado: ${courseSeed.title} (${courseSeed.modules.length} módulos, ${lessonTotal} aulas)`);
}

async function main() {
  const adminEmail = "consultoriadolucas@gmail.com";
  const adminPasswordHash = await bcrypt.hash("visil2026", 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: "Lucas Vinícius da Silva",
      email: adminEmail,
      passwordHash: adminPasswordHash,
      role: "admin",
    },
  });

  // Recria os cursos do zero (cascade remove módulos, aulas, questões e progresso)
  await prisma.course.deleteMany();

  await seedCourse(fase1);
  await seedCourse(fase2);
  await seedCourse(fase3);

  console.log("Seed concluído. Admin:", adminEmail, "/ senha: visil2026");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
