import "dotenv/config";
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

const escritorio: CourseSeed = {
  title: "Informática para Escritório",
  description:
    "Domine a rotina real de um escritório: organização digital, atalhos de teclado, Word, Excel (do básico ao PROCV e Tabelas Dinâmicas), PowerPoint, Outlook, Teams e os primeiros passos em Power BI.",
  cover: "/images/covers/escritorio.svg",
  objectives: [
    "Organizar arquivos, pastas e a área de trabalho como um profissional que nunca perde documentos",
    "Ganhar velocidade real com atalhos de teclado e o histórico da Área de Transferência",
    "Produzir documentos profissionais e estruturados no Word, com sumário automático e seções",
    "Construir planilhas com fórmulas, Função SE, PROCV e Tabelas Dinâmicas no Excel",
    "Criar apresentações claras no PowerPoint e comunicar-se com Outlook e Teams",
    "Transformar planilhas em decisões visuais com dashboards no Power BI",
  ],
  modules: [
    {
      title: "Módulo I — Introdução ao Ambiente de Escritório Digital",
      image: "/images/lessons/esc-m01.svg",
      lessons: [
        {
          title: "1.1 Hardware e software: as duas camadas",
          blocks: [
            {
              type: "text",
              content:
                "Antes de aprender Word, Excel ou PowerPoint, todo profissional de escritório precisa dominar uma habilidade mais básica — e, ao mesmo tempo, mais negligenciada: organizar o próprio computador. Tudo começa entendendo que a máquina é formada por duas camadas complementares.",
            },
            {
              type: "card",
              title: "Hardware — a parte física",
              content:
                "É tudo o que você pode tocar: o processador, a memória RAM, o armazenamento (HD ou SSD), o monitor, o teclado e o mouse. É o corpo do computador.",
            },
            {
              type: "card",
              title: "Software — a parte lógica",
              content:
                "É o conjunto de programas e instruções que fazem o hardware funcionar de forma útil — desde o sistema operacional (Windows) até os aplicativos do dia a dia, como o Word ou o navegador.",
            },
            {
              type: "card",
              title: "Analogia do cotidiano",
              content:
                "Pense no hardware como o corpo de um carro — motor, rodas, carroceria. O software é o motorista: quem decide para onde o carro vai e como ele se comporta.",
            },
            {
              type: "card",
              title: "Por que isso importa no trabalho",
              content:
                "Saber diferenciar hardware de software ajuda a diagnosticar problemas: uma tela travada pode ser falha de software (basta reiniciar o programa) ou de hardware (o computador está superaquecendo, por exemplo).",
            },
          ],
          questions: [
            {
              prompt: "Qual das opções abaixo é um exemplo de hardware?",
              options: ["Microsoft Word", "Memória RAM", "Windows", "Navegador de internet"],
              correct: 1,
            },
            {
              prompt: "O software pode ser definido como:",
              options: [
                "A parte física que você pode tocar",
                "Apenas o sistema operacional Windows",
                "O conjunto de programas e instruções que fazem o hardware funcionar",
                "O gabinete do computador",
              ],
              correct: 2,
            },
          ],
        },
        {
          title: "1.2 Estrutura de diretórios: nunca mais perca um arquivo",
          blocks: [
            {
              type: "text",
              content:
                "O Windows organiza todas as informações do computador em uma estrutura de pastas e subpastas, chamada de estrutura de diretórios. Imagine um armário de escritório: o computador é o armário, cada gaveta é uma pasta principal e, dentro de cada gaveta, existem pastas menores organizando documentos por assunto.",
            },
            {
              type: "steps",
              title: "Criando sua estrutura de pastas",
              steps: [
                "Abra o Explorador de Arquivos com o atalho Win + E",
                'Identifique o "Disco Local (C:)" e a pasta "Documentos", local recomendado para arquivos de trabalho',
                "Clique com o botão direito em uma área vazia e selecione Novo > Pasta",
                'Nomeie a pasta de forma clara e objetiva — por exemplo, "Contratos 2026" em vez de "Nova pasta (2)"',
                "Organize por hierarquia: uma pasta principal para a empresa ou projeto e, dentro dela, subpastas por departamento, cliente ou tipo de documento",
              ],
            },
            {
              type: "card",
              title: "Boas práticas de nomeação",
              content:
                'Use nomes descritivos e datas no formato ANO-MÊS-DIA (ex.: "Relatorio_2026-03-15") para que os arquivos fiquem automaticamente ordenados cronologicamente. Evite acentos, espaços duplos e caracteres especiais (/, \\, *, ?) — eles podem causar erros em sistemas corporativos.',
            },
            {
              type: "card",
              title: "Desafio prático",
              content:
                'Crie a pasta "Empresa XPTO" e, dentro dela, três subpastas: "Financeiro", "Recursos Humanos" e "Comercial". Em seguida, crie um arquivo de texto dentro de cada subpasta, nomeando-os de forma descritiva.',
            },
          ],
          questions: [
            {
              prompt: "Qual é o atalho que abre o Explorador de Arquivos no Windows?",
              options: ["Win + D", "Win + E", "Ctrl + E", "Alt + Tab"],
              correct: 1,
            },
            {
              prompt: "Por que organizar arquivos em pastas hierárquicas é melhor do que salvar tudo na Área de Trabalho?",
              options: [
                "Porque a Área de Trabalho tem limite de 10 arquivos",
                "Porque você sabe exatamente em qual pasta procurar, economizando tempo e evitando perda de documentos",
                "Porque arquivos na Área de Trabalho são apagados ao desligar",
                "Porque pastas deixam o computador mais rápido",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "1.3 Extensões de arquivo e Barra de Tarefas",
          blocks: [
            {
              type: "text",
              content:
                'Toda vez que você salva um arquivo, o computador acrescenta ao final do nome um pequeno código — a extensão — que indica que tipo de arquivo é aquele e qual programa deve abri-lo. A extensão vem sempre depois de um ponto final: em "Relatorio.docx", a extensão é ".docx".',
            },
            {
              type: "card",
              title: ".DOCX e .XLSX",
              content:
                ".DOCX é o documento de texto do Microsoft Word — contratos, ofícios, currículos, relatórios. .XLSX é a planilha do Microsoft Excel — orçamentos, controles financeiros, listas de dados.",
            },
            {
              type: "card",
              title: ".PDF e .ZIP",
              content:
                ".PDF é o documento portátil que preserva a formatação em qualquer computador, ideal para envio final. .ZIP é a pasta compactada, que reúne vários arquivos em um só, ocupando menos espaço.",
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                'Tentar abrir um arquivo .xlsx com duplo clique quando não há o Excel instalado gera erro ou abre um programa incorreto. Sempre confira a extensão antes de perguntar "por que este arquivo não abre" — na maioria das vezes, falta o programa correto.',
            },
            {
              type: "card",
              title: "Dica profissional — Barra de Tarefas",
              content:
                'A Barra de Tarefas é a faixa na parte inferior da tela. Fixe nela os programas que você usa todos os dias (Word, Excel, navegador, e-mail): clique com o botão direito sobre o ícone do programa aberto e selecione "Fixar na barra de tarefas". Isso elimina a busca no menu Iniciar toda vez.',
            },
            {
              type: "card",
              title: "Curiosidade",
              content:
                'A metáfora de "pastas" e "arquivos" usada pelos sistemas operacionais foi criada nos anos 1970 pela Xerox para tornar computadores mais intuitivos para pessoas sem formação técnica — reproduzindo a organização de um escritório físico dentro da tela.',
            },
          ],
          questions: [
            {
              prompt: 'A extensão ".xlsx" identifica um arquivo de qual programa?',
              options: ["Word", "PowerPoint", "Excel", "Outlook"],
              correct: 2,
            },
            {
              prompt: "Qual formato é o mais indicado para enviar um documento final sem risco de desconfiguração?",
              options: [".docx", ".pdf", ".zip", ".xlsx"],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo II — Atalhos de Ouro: O Teclado como Ferramenta",
      image: "/images/lessons/esc-m02.svg",
      lessons: [
        {
          title: "2.1 Atalhos de gestão de conteúdo",
          blocks: [
            {
              type: "text",
              content:
                "Observar um profissional experiente trabalhando revela um detalhe importante: as mãos raramente saem do teclado. Analistas de alta performance resolvem cerca de 80% de suas tarefas sem tocar no mouse, usando combinações de teclas chamadas atalhos.",
            },
            {
              type: "card",
              title: "Ctrl + C / Ctrl + V / Ctrl + X",
              content:
                "Ctrl + C copia o item selecionado, Ctrl + V cola o item copiado e Ctrl + X recorta (copia e remove). São os três atalhos mais usados em qualquer programa do Windows.",
            },
            {
              type: "card",
              title: "Ctrl + Z / Ctrl + A / Ctrl + S",
              content:
                "Ctrl + Z desfaz a última ação, Ctrl + A seleciona todo o conteúdo do documento e Ctrl + S salva o arquivo atual. Salvar com frequência é o hábito que evita perder horas de trabalho.",
            },
            {
              type: "card",
              title: "Ctrl + P",
              content: "Abre a janela de impressão em praticamente qualquer programa, do Word ao navegador.",
            },
          ],
          questions: [
            {
              prompt: "Qual atalho desfaz a última ação realizada?",
              options: ["Ctrl + X", "Ctrl + Z", "Ctrl + A", "Ctrl + S"],
              correct: 1,
            },
            {
              prompt: "O atalho Ctrl + X executa qual ação?",
              options: [
                "Copia o item, mantendo-o no lugar",
                "Recorta o item, copiando e removendo-o",
                "Salva o arquivo atual",
                "Seleciona todo o conteúdo",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "2.2 Busca, navegação e atalhos de sistema",
          blocks: [
            {
              type: "card",
              title: "Ctrl + F e Ctrl + H",
              content:
                "Ctrl + F localiza uma palavra ou trecho dentro do documento ou página. Ctrl + H localiza e substitui um termo por outro automaticamente (no navegador, abre o histórico).",
            },
            {
              type: "text",
              content:
                "Em um documento de 40 páginas, procurar manualmente por um nome de cliente pode levar minutos. Com Ctrl + F, o mesmo processo leva segundos — é um dos atalhos mais usados por quem trabalha com documentos longos.",
            },
            {
              type: "card",
              title: "Navegação: Ctrl + T, Ctrl + W e Ctrl + Shift + T",
              content:
                "Ctrl + T abre uma nova aba no navegador, Ctrl + W fecha a aba atual e Ctrl + Shift + T reabre a última aba fechada por engano — o atalho que salva quem fechou a página errada.",
            },
            {
              type: "card",
              title: "Sistema: Win + D, Win + E, Win + L e Alt + Tab",
              content:
                "Win + D minimiza todas as janelas e mostra a Área de Trabalho. Win + E abre o Explorador de Arquivos. Win + L bloqueia o computador rapidamente ao se ausentar. Alt + Tab alterna entre janelas e programas abertos.",
            },
          ],
          questions: [
            {
              prompt: "Para localizar uma palavra dentro de um documento aberto, o atalho correto é:",
              options: ["Ctrl + L", "Ctrl + F", "Ctrl + P", "Win + F"],
              correct: 1,
            },
            {
              prompt: "Qual atalho bloqueia o computador rapidamente ao se ausentar da mesa?",
              options: ["Win + D", "Win + L", "Alt + Tab", "Ctrl + W"],
              correct: 1,
            },
          ],
        },
        {
          title: "2.3 O segredo dos profissionais: Win + V",
          blocks: [
            {
              type: "text",
              content:
                "Diferente do Ctrl + V comum, que cola apenas o último item copiado, o atalho Win + V abre um histórico com os últimos itens copiados — inclusive de horas atrás. Isso permite colar informações copiadas em momentos diferentes sem precisar copiar tudo de novo.",
            },
            {
              type: "steps",
              title: "Atividade prática guiada",
              steps: [
                "Ative o histórico da Área de Transferência: pressione Win + V pela primeira vez e confirme a ativação",
                "Abra o navegador e copie (Ctrl + C) o nome de uma empresa qualquer em um site",
                "Abra o Bloco de Notas e copie uma segunda informação, como um número de telefone fictício",
                "Pressione Win + V e observe as duas informações disponíveis para colar",
                "Use Alt + Tab para alternar entre o navegador e o Bloco de Notas sem usar o mouse",
              ],
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                "Usar apenas Ctrl + C e Ctrl + V repetidamente para transcrever várias informações diferentes, uma de cada vez. Isso é bem mais lento do que usar o Win + V, que permite copiar várias informações e colá-las na ordem mais conveniente.",
            },
            {
              type: "card",
              title: "Desafio prático",
              content:
                "Faça uma pesquisa na internet sobre um assunto de sua escolha e monte um resumo de cinco linhas no Bloco de Notas sem tocar no mouse em nenhum momento — utilize apenas atalhos de teclado para navegar, copiar e colar.",
            },
          ],
          questions: [
            {
              prompt: "Qual atalho abre o histórico da Área de Transferência?",
              options: ["Ctrl + V", "Win + V", "Ctrl + H", "Win + H"],
              correct: 1,
            },
            {
              prompt: "Qual é a diferença prática entre Ctrl + V e Win + V?",
              options: [
                "Não há diferença, ambos colam o mesmo conteúdo",
                "Ctrl + V cola apenas o último item copiado; Win + V mostra um histórico de vários itens",
                "Win + V cola somente imagens",
                "Ctrl + V funciona apenas no Word",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo III — Microsoft Word I: Fundamentos e Escrita",
      image: "/images/lessons/esc-m03.svg",
      lessons: [
        {
          title: "3.1 O Word e a Área de Transferência",
          blocks: [
            {
              type: "text",
              content:
                "O Microsoft Word é, historicamente, o programa mais usado em ambientes de escritório para a produção de documentos: ofícios, memorandos, contratos, currículos e relatórios.",
            },
            {
              type: "card",
              title: "O que é e para que serve",
              content:
                "É um processador de texto — programa criado para digitar, formatar e organizar documentos. Serve para produzir qualquer documento escrito: ofícios, contratos, relatórios, cartas e currículos.",
            },
            {
              type: "card",
              title: "Onde é usado e como funciona",
              content:
                'Está presente em praticamente todo setor: administrativo, jurídico, comercial, educacional e saúde. Você digita o texto em uma "folha" virtual e aplica formatações visuais e estruturais sobre ele.',
            },
            {
              type: "card",
              title: "Área de Transferência",
              content:
                'É o espaço de memória temporária que guarda o que você copia ou recorta, até colar em outro lugar. No Word, ela fica no canto superior esquerdo da guia "Página Inicial" e reúne Colar, Recortar, Copiar e o Pincel de Formatação.',
            },
          ],
          questions: [
            {
              prompt: "O Microsoft Word é classificado como qual tipo de programa?",
              options: [
                "Planilha eletrônica",
                "Processador de texto",
                "Ferramenta de Business Intelligence",
                "Gerenciador de e-mails",
              ],
              correct: 1,
            },
            {
              prompt: "A Área de Transferência serve para:",
              options: [
                "Guardar temporariamente o conteúdo copiado ou recortado até ser colado",
                "Salvar o documento automaticamente na nuvem",
                "Corrigir a ortografia do texto",
                "Numerar as páginas do documento",
              ],
              correct: 0,
            },
          ],
        },
        {
          title: "3.2 Fonte, Parágrafo e o padrão profissional",
          blocks: [
            {
              type: "text",
              content:
                "O grupo Fonte controla a aparência das letras: tipo de fonte, tamanho, negrito, itálico, sublinhado e cor. O grupo Parágrafo controla como o texto se organiza no espaço da página: alinhamento, espaçamento entre linhas, recuos e marcadores.",
            },
            {
              type: "card",
              title: "Padrão profissional de documentos",
              content:
                "A maioria dos documentos corporativos segue um padrão: fonte Arial ou Calibri, tamanho 11 ou 12, alinhamento justificado (que alinha o texto nas duas margens, como em livros e jornais) e espaçamento entre linhas de 1,5. Adotar esse padrão já eleva imediatamente a percepção de profissionalismo do seu trabalho.",
            },
            {
              type: "card",
              title: "Por que justificar?",
              content:
                "O alinhamento justificado distribui o texto uniformemente entre as duas margens, dando ao documento uma aparência organizada e limpa. O alinhamento à esquerda deixa a margem direita irregular — aceitável em textos informais, mas menos formal para contratos, ofícios e relatórios oficiais.",
            },
          ],
          questions: [
            {
              prompt: "Qual grupo de comandos do Word controla o alinhamento do texto?",
              options: ["Fonte", "Parágrafo", "Área de Transferência", "Revisão"],
              correct: 1,
            },
            {
              prompt: "Qual combinação representa o padrão profissional de documentos corporativos?",
              options: [
                "Comic Sans, tamanho 16, centralizado",
                "Arial ou Calibri, tamanho 11 ou 12, justificado, espaçamento 1,5",
                "Times New Roman, tamanho 8, alinhado à direita",
                "Qualquer fonte, desde que colorida",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "3.3 Pincel de Formatação e a redação de um ofício",
          blocks: [
            {
              type: "text",
              content:
                'O Pincel de Formatação copia toda a formatação de um trecho de texto (fonte, tamanho, cor, estilo) e permite "pintar" essa mesma formatação em outro trecho, sem reconfigurar cada detalhe manualmente. É a ferramenta mais rápida para manter um documento visualmente consistente.',
            },
            {
              type: "steps",
              title: "Usando o Pincel de Formatação",
              steps: [
                "Selecione o texto que já está formatado do jeito que você quer replicar",
                "Clique no ícone de pincel no grupo Área de Transferência, ou use Ctrl + Shift + C para copiar a formatação",
                "Selecione o texto que deve receber a mesma formatação, ou use Ctrl + Shift + V para colar a formatação",
                "Confira se as duas formatações ficaram idênticas",
              ],
            },
            {
              type: "card",
              title: "Localizar e Substituir",
              content:
                "O Word permite localizar palavras com Ctrl + F e substituir termos automaticamente com Ctrl + H — útil, por exemplo, para trocar o nome de um cliente em todas as ocorrências de um contrato de uma só vez.",
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                "Formatar cada parágrafo manualmente, um por um, em vez de usar o Pincel de Formatação ou os Estilos. Isso consome tempo e aumenta o risco de inconsistências — um parágrafo com fonte diferente do restante do documento, por exemplo.",
            },
            {
              type: "steps",
              title: "Atividade prática — redigindo um ofício",
              steps: [
                "Abra um novo documento em branco no Word",
                "Digite o cabeçalho com o nome da empresa remetente, alinhado à esquerda",
                'Insira "Ofício nº 001/2026" e a cidade e data, alinhados à direita',
                "Escreva o corpo do texto em três parágrafos, com alinhamento justificado e espaçamento 1,5",
                'Finalize com "Atenciosamente," seguido do nome e cargo do remetente',
              ],
            },
          ],
          questions: [
            {
              prompt: "O atalho para copiar formatação no Word é:",
              options: ["Ctrl + C", "Ctrl + Shift + C", "Ctrl + F", "Ctrl + P"],
              correct: 1,
            },
            {
              prompt: "Qual atalho localiza e substitui um termo automaticamente no Word?",
              options: ["Ctrl + F", "Ctrl + H", "Ctrl + S", "Ctrl + P"],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo IV — Word II: Documentos Estruturados e Longos",
      image: "/images/lessons/esc-m04.svg",
      lessons: [
        {
          title: "4.1 Quebras de Página e de Seção",
          blocks: [
            {
              type: "text",
              content:
                'Documentos curtos podem ser formatados manualmente sem dificuldade. Mas documentos longos — contratos de várias páginas, relatórios, manuais — exigem recursos mais avançados. Um profissional experiente constrói documentos longos usando estrutura, não "força bruta".',
            },
            {
              type: "card",
              title: "Quebra de Página (Ctrl + Enter)",
              content:
                'Um erro comum de iniciantes é pressionar "Enter" repetidamente até o texto "cair" para a próxima página. Esse método quebra facilmente: se você editar o texto anterior, tudo se desalinha. O correto é usar a Quebra de Página, que força o início de uma nova página independentemente de edições futuras.',
            },
            {
              type: "card",
              title: "Quebra de Seção",
              content:
                "Divide o documento em blocos independentes, permitindo que cada seção tenha sua própria numeração de página, cabeçalho ou orientação (retrato ou paisagem) — essencial, por exemplo, quando a capa de um relatório não deve ser numerada, mas o restante do documento sim.",
            },
          ],
          questions: [
            {
              prompt: "Qual recurso permite que a numeração de página comece apenas na segunda página do documento?",
              options: ["Quebra de Página", "Quebra de Seção", "Sumário Automático", "Pincel de Formatação"],
              correct: 1,
            },
            {
              prompt: 'Por que usar "Enter" repetidamente para pular de página é uma prática pouco profissional?',
              options: [
                "Porque o Word não permite mais de 10 Enters seguidos",
                "Porque qualquer edição no texto anterior desloca tudo, exigindo reorganização manual",
                "Porque aumenta o tamanho do arquivo",
                "Porque impede a impressão do documento",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "4.2 Cabeçalho, rodapé e numeração a partir da página 2",
          blocks: [
            {
              type: "text",
              content:
                "O Cabeçalho e o Rodapé são áreas fixas no topo e na base de cada página, geralmente usadas para logotipo, título do documento, número de página ou data. Combinados com Quebras de Seção, é possível ter cabeçalhos diferentes em partes diferentes do mesmo documento.",
            },
            {
              type: "steps",
              title: "Numerando a partir da página 2 (capa sem número)",
              steps: [
                "Insira uma Quebra de Seção (Próxima Página) ao final da capa",
                "Abra o cabeçalho/rodapé da segunda seção com duplo clique na área",
                'Desative a opção "Vincular ao Anterior" para desconectar as duas seções',
                "Insira a numeração de página e configure para começar em 1",
                "Confira: a capa fica sem número e a página seguinte inicia a contagem",
              ],
            },
          ],
          questions: [
            {
              prompt: "Para que a capa fique sem numeração e o restante do documento seja numerado, é necessário:",
              options: [
                'Apagar o número manualmente da capa',
                'Inserir uma Quebra de Seção e desativar "Vincular ao Anterior"',
                "Usar duas fontes diferentes",
                "Salvar o documento em PDF",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "4.3 Sumários automáticos e Estilos de Título",
          blocks: [
            {
              type: "text",
              content:
                "O recurso de Sumário Automático gera, com um clique, uma lista organizada de todos os títulos e subtítulos do documento, com os respectivos números de página — e se atualiza automaticamente se o conteúdo mudar de posição.",
            },
            {
              type: "steps",
              title: "Gerando um sumário automático",
              steps: [
                'Aplique o estilo "Título 1" aos títulos principais e "Título 2" aos subtítulos',
                "Posicione o cursor onde o sumário deve aparecer",
                'Vá até a guia "Referências" e clique em "Sumário"',
                "Escolha um modelo automático — o Word gera a lista com base nos estilos aplicados",
                'Sempre que o documento mudar, clique com o botão direito no sumário e selecione "Atualizar Campo"',
              ],
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                "Aumentar manualmente o tamanho da fonte para simular um título, em vez de aplicar o Estilo de Título correspondente. Isso impede que o Sumário Automático reconheça aquele texto como título, quebrando a geração automática.",
            },
          ],
          questions: [
            {
              prompt: "Para que o Sumário Automático funcione corretamente, os títulos do documento devem:",
              options: [
                "Ter fonte maior aplicada manualmente",
                "Usar os Estilos de Título",
                "Estar em negrito",
                "Estar sublinhados",
              ],
              correct: 1,
            },
            {
              prompt: "O que fazer quando o conteúdo do documento muda de posição depois do sumário criado?",
              options: [
                "Refazer o sumário do zero",
                'Clicar com o botão direito no sumário e selecionar "Atualizar Campo"',
                "Apagar os Estilos de Título",
                "Nada — o sumário nunca muda",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "4.4 Tabelas de dados",
          blocks: [
            {
              type: "text",
              content:
                "Tabelas organizam informações em linhas e colunas, facilitando comparação e leitura — muito usadas em contratos (cláusulas de pagamento), relatórios (dados comparativos) e formulários.",
            },
            {
              type: "card",
              title: "Inserir tabela",
              content: "Guia Inserir > Tabela > escolha o número de linhas e colunas desejado.",
            },
            {
              type: "card",
              title: "Mesclar células",
              content:
                'Selecione duas ou mais células, clique com o botão direito e escolha "Mesclar Células" — útil para criar títulos que ocupam a largura inteira da tabela.',
            },
            {
              type: "card",
              title: "Desafio prático",
              content:
                "Crie um documento de cinco páginas simulando um contrato simples, com uma capa (sem numeração) e as páginas seguintes numeradas a partir de 1. Use pelo menos dois níveis de Estilo de Título e gere um Sumário Automático ao final.",
            },
          ],
          questions: [
            {
              prompt: "Para unir duas células de uma tabela em uma só, o comando correto é:",
              options: ["Dividir Células", "Mesclar Células", "Inserir Linha", "Excluir Coluna"],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo V — Microsoft Excel I: O Poder das Células",
      image: "/images/lessons/esc-m05.svg",
      lessons: [
        {
          title: "5.1 O Excel e os tipos de dados",
          blocks: [
            {
              type: "text",
              content:
                "O Microsoft Excel é o programa de planilhas mais usado no mundo corporativo, aplicado a orçamentos, controles financeiros, listas de dados e cálculos de todo tipo. Tudo começa entendendo um princípio fundamental: no Excel, você não soma números, você soma endereços de células.",
            },
            {
              type: "card",
              title: "O que é e como funciona",
              content:
                "É um programa de planilha eletrônica organizado em linhas e colunas, formando células. Cada célula tem um endereço único (ex.: A1, B2) e pode conter texto, número ou fórmula.",
            },
            {
              type: "card",
              title: "Texto e Número",
              content:
                "Textos (palavras e letras) são alinhados automaticamente à esquerda da célula. Números são alinhados automaticamente à direita — esse alinhamento automático é uma pista rápida de que o Excel reconheceu corretamente o tipo de dado.",
            },
            {
              type: "card",
              title: "Moeda e Data",
              content:
                "Moeda são números formatados com símbolo monetário (ex.: R$ 1.500,00). Data são valores reconhecidos como datas, permitindo cálculos como a diferença entre dias.",
            },
          ],
          questions: [
            {
              prompt: "No Excel, um número digitado em uma célula é alinhado automaticamente:",
              options: ["À esquerda", "À direita", "Ao centro", "Justificado"],
              correct: 1,
            },
            {
              prompt: "O que identifica unicamente cada célula em uma planilha?",
              options: [
                "A cor de preenchimento",
                "Seu endereço, formado pela coluna e pela linha (ex.: A1)",
                "O tipo de fonte usada",
                "A ordem de digitação",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "5.2 Operadores básicos e o poder dos endereços",
          blocks: [
            {
              type: "text",
              content:
                "Toda fórmula no Excel começa com o sinal de igual (=), seguido da operação desejada usando endereços de célula.",
            },
            {
              type: "card",
              title: "Soma e subtração",
              content:
                "=A1+B1 soma o conteúdo da célula A1 com o da célula B1. =A1-B1 subtrai o conteúdo de B1 do conteúdo de A1.",
            },
            {
              type: "card",
              title: "Multiplicação e divisão",
              content:
                "=A1*B1 multiplica o conteúdo das duas células. =A1/B1 divide o conteúdo de A1 pelo conteúdo de B1.",
            },
            {
              type: "card",
              title: "Por que usar endereços em vez de números fixos",
              content:
                "Se você digitar =10+20, o resultado nunca muda. Mas se digitar =A1+B1 e depois alterar o valor de A1, o resultado se atualiza automaticamente. É esse comportamento dinâmico que torna o Excel tão poderoso para controles que mudam com frequência, como um orçamento mensal.",
            },
          ],
          questions: [
            {
              prompt: "Toda fórmula no Excel deve começar com qual símbolo?",
              options: ["#", "=", "@", "&"],
              correct: 1,
            },
            {
              prompt: "Por que =A1+B1 é melhor do que =10+20 em uma planilha de controle financeiro?",
              options: [
                "Porque é mais rápido de digitar",
                "Porque a fórmula recalcula automaticamente quando os valores de origem mudam",
                "Porque ocupa menos espaço no arquivo",
                "Porque o Excel não aceita números fixos",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "5.3 AutoSoma, Alça de Preenchimento e orçamento doméstico",
          blocks: [
            {
              type: "text",
              content:
                "A AutoSoma é um botão de atalho (ícone Σ na guia Página Inicial) que soma automaticamente um intervalo de células selecionado, sem que você precise digitar a fórmula manualmente.",
            },
            {
              type: "steps",
              title: "Usando a AutoSoma",
              steps: [
                "Selecione a célula logo abaixo (ou ao lado) da coluna de números que deseja somar",
                "Clique no ícone AutoSoma (Σ) na guia Página Inicial, ou use o atalho Alt + =",
                "O Excel sugere automaticamente o intervalo a somar — confira se está correto",
                "Pressione Enter para confirmar",
              ],
            },
            {
              type: "card",
              title: "Alça de Preenchimento",
              content:
                "É o pequeno quadrado no canto inferior direito de uma célula selecionada. Ao clicar e arrastar essa alça, o Excel repete ou continua um padrão automaticamente — copiando uma fórmula para outras linhas ou completando uma sequência de números, datas ou meses.",
            },
            {
              type: "card",
              title: "Curiosidade",
              content:
                'Se você digitar "Janeiro" em uma célula e arrastar a Alça de Preenchimento, o Excel completa automaticamente "Fevereiro", "Março" e assim por diante — ele reconhece sequências lógicas comuns, como meses, dias da semana e números.',
            },
            {
              type: "steps",
              title: "Atividade prática — orçamento doméstico",
              steps: [
                'Crie uma coluna "Receitas" e uma coluna "Despesas"',
                "Liste ao menos três receitas e cinco despesas, com seus respectivos valores",
                "Use a AutoSoma para calcular o total de receitas e o total de despesas",
                "Em uma célula separada, calcule o saldo subtraindo as despesas das receitas",
                'Formate os valores monetários usando o formato "Moeda"',
              ],
            },
          ],
          questions: [
            {
              prompt: "Qual recurso permite copiar uma fórmula rapidamente para outras células arrastando o mouse?",
              options: ["AutoSoma", "Alça de Preenchimento", "Pincel de Formatação", "Ctrl + H"],
              correct: 1,
            },
            {
              prompt: "Qual é o atalho de teclado para a AutoSoma?",
              options: ["Ctrl + S", "Alt + =", "Ctrl + Shift + S", "Alt + Enter"],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo VI — Excel II: Funções de Lógica e Análise",
      image: "/images/lessons/esc-m06.svg",
      lessons: [
        {
          title: "6.1 Funções estatísticas básicas",
          blocks: [
            {
              type: "text",
              content:
                "Depois de dominar operações matemáticas básicas, é hora de usar funções — fórmulas prontas do Excel que realizam cálculos mais complexos com um simples comando.",
            },
            {
              type: "card",
              title: "=MÉDIA(intervalo) e =MÁX(intervalo)",
              content:
                "=MÉDIA() calcula a média aritmética dos valores do intervalo selecionado. =MÁX() retorna o maior valor encontrado no intervalo.",
            },
            {
              type: "card",
              title: "=MÍN(intervalo) e =CONT.VALORES(intervalo)",
              content:
                "=MÍN() retorna o menor valor encontrado no intervalo. =CONT.VALORES() conta quantas células do intervalo contêm algum valor preenchido.",
            },
          ],
          questions: [
            {
              prompt: "Qual função retorna o maior valor de um intervalo de células?",
              options: ["=MÉDIA()", "=MÁX()", "=CONT.VALORES()", "=SE()"],
              correct: 1,
            },
            {
              prompt: "A função =CONT.VALORES() serve para:",
              options: [
                "Somar todos os valores do intervalo",
                "Contar quantas células do intervalo contêm algum valor preenchido",
                "Retornar o menor valor",
                "Calcular a média aritmética",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "6.2 Função SE: fazendo a planilha decidir",
          blocks: [
            {
              type: "text",
              content:
                "A Função SE testa uma condição e retorna um resultado se ela for verdadeira, e outro resultado se for falsa. Sua estrutura é: =SE(condição; valor_se_verdadeiro; valor_se_falso).",
            },
            {
              type: "card",
              title: "Exemplo prático",
              content:
                '=SE(B2>=6;"Aprovado";"Reprovado") — verifica se o valor da célula B2 é maior ou igual a 6; se for, exibe "Aprovado"; se não, exibe "Reprovado".',
            },
            {
              type: "card",
              title: "Aplicações reais no mercado de trabalho",
              content:
                'A Função SE é usada para automatizar status como "No Prazo" ou "Atrasado" em controles de entrega, "Aprovado" ou "Reprovado" em avaliações, e "Meta Batida" ou "Meta Não Batida" em relatórios de vendas — eliminando a necessidade de classificar cada linha manualmente.',
            },
            {
              type: "steps",
              title: "Atividade prática — lista de presença com status automático",
              steps: [
                "Crie uma lista com nomes de alunos e três notas para cada um",
                "Use =MÉDIA() para calcular a média de cada aluno",
                'Use a Função SE para exibir "Aprovado" se a média for maior ou igual a 6, e "Reprovado" caso contrário',
                "Use =CONT.VALORES() para contar quantos alunos estão na lista",
              ],
            },
          ],
          questions: [
            {
              prompt: 'Na fórmula =SE(B2>=6;"Aprovado";"Reprovado"), o que acontece se B2 for igual a 5?',
              options: ['Exibe "Aprovado"', "Exibe erro", 'Exibe "Reprovado"', "Fica em branco"],
              correct: 2,
            },
            {
              prompt: "Qual é a estrutura correta da Função SE?",
              options: [
                "=SE(valor_se_verdadeiro; condição; valor_se_falso)",
                "=SE(condição; valor_se_verdadeiro; valor_se_falso)",
                "=SE(intervalo; critério)",
                "=SE(condição)",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "6.3 Filtros e Classificação",
          blocks: [
            {
              type: "text",
              content:
                "Os Filtros permitem exibir apenas as linhas de uma tabela que atendem a um critério específico, ocultando temporariamente as demais. A Classificação reorganiza as linhas em ordem crescente ou decrescente, com base em uma ou mais colunas.",
            },
            {
              type: "steps",
              title: "Aplicando filtros e classificação",
              steps: [
                "Selecione a tabela de dados, incluindo os cabeçalhos das colunas",
                'Na guia "Dados", clique em "Filtro" — pequenas setas aparecerão em cada cabeçalho',
                'Clique na seta da coluna desejada e defina o critério (ex.: "Maior que" e o valor)',
                'Para classificar, use "Classificar de A a Z" (crescente) ou "Classificar de Z a A" (decrescente)',
              ],
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                "Aplicar filtro ou classificação selecionando apenas uma coluna, em vez de toda a tabela. Isso embaralha os dados, porque apenas a coluna selecionada é reordenada enquanto as demais permanecem na ordem original — quebrando a relação entre as linhas.",
            },
            {
              type: "card",
              title: "Desafio prático",
              content:
                "Em uma tabela com pelo menos 10 vendas (produto e valor), aplique um filtro para exibir apenas as vendas acima de R$ 500,00 e classifique o resultado em ordem decrescente de valor.",
            },
          ],
          questions: [
            {
              prompt: "Qual é o erro mais comum ao classificar uma tabela no Excel?",
              options: [
                "Selecionar apenas uma coluna, embaralhando a relação entre as linhas",
                "Selecionar a tabela inteira",
                "Incluir os cabeçalhos na seleção",
                "Usar a ordem crescente",
              ],
              correct: 0,
            },
            {
              prompt: "O que um Filtro faz com as linhas que não atendem ao critério?",
              options: [
                "Apaga permanentemente",
                "Oculta temporariamente",
                "Move para outra planilha",
                "Marca em vermelho",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo VII — Excel III: Inteligência e Dados Avançados",
      image: "/images/lessons/esc-m07.svg",
      lessons: [
        {
          title: "7.1 PROCV: cruzando dados entre tabelas",
          blocks: [
            {
              type: "text",
              content:
                "Este módulo apresenta duas das ferramentas mais valorizadas pelo mercado: o PROCV, frequentemente citado como a função mais cobrada em entrevistas de emprego, e as Tabelas Dinâmicas, a ferramenta mais poderosa do Excel para resumir grandes volumes de dados.",
            },
            {
              type: "card",
              title: "O que é o PROCV",
              content:
                'O PROCV ("Procura Vertical") busca um valor em uma coluna e retorna uma informação correspondente de outra coluna da mesma linha. Sua estrutura é: =PROCV(valor_procurado; tabela; número_da_coluna; falso).',
            },
            {
              type: "card",
              title: "Exemplo prático",
              content:
                'Em uma tabela de estoque com colunas "Produto" e "Preço", a fórmula =PROCV(A2;EstoqueTabela;2;FALSO) busca o produto digitado em A2 dentro da tabela de estoque e retorna automaticamente o preço correspondente, da segunda coluna.',
            },
            {
              type: "card",
              title: "Por que o PROCV é tão valorizado",
              content:
                "O PROCV conecta tabelas diferentes sem que você precise copiar e colar informações manualmente. É a base de sistemas simples de consulta — como um catálogo de produtos onde o vendedor escolhe o item e o preço aparece automaticamente.",
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                'Usar o PROCV com o último argumento como "VERDADEIRO" (ou omiti-lo) quando se busca uma correspondência exata. Isso pode retornar resultados incorretos. Para buscas exatas, sempre use "FALSO" como último argumento.',
            },
          ],
          questions: [
            {
              prompt: "O que a função PROCV busca ao ser utilizada?",
              options: [
                "O maior valor de uma coluna",
                "Um valor em uma coluna e retorna informação correspondente de outra",
                "A média de uma tabela",
                "Duplicatas em uma lista",
              ],
              correct: 1,
            },
            {
              prompt: "Para uma busca exata com PROCV, qual deve ser o último argumento?",
              options: ["VERDADEIRO", "FALSO", "Pode ser omitido sem problema", "Tanto faz"],
              correct: 1,
            },
          ],
        },
        {
          title: "7.2 Validação de Dados e listas suspensas",
          blocks: [
            {
              type: "text",
              content:
                "A Validação de Dados restringe o que pode ser digitado em uma célula — por exemplo, permitindo escolher apenas entre opções pré-definidas em uma lista suspensa. Isso evita erros de digitação e padroniza a entrada de informações.",
            },
            {
              type: "steps",
              title: "Criando uma lista suspensa",
              steps: [
                "Selecione a célula onde a lista suspensa deve aparecer",
                'Vá até a guia "Dados" e clique em "Validação de Dados"',
                'Em "Permitir", escolha "Lista"',
                'Em "Fonte", digite as opções separadas por ponto e vírgula, ou selecione um intervalo que já contenha a lista',
                "Confirme — uma seta de seleção aparecerá na célula",
              ],
            },
            {
              type: "steps",
              title: "Atividade prática — sistema de busca de estoque",
              steps: [
                'Crie uma tabela "Estoque" com colunas Produto, Preço e Quantidade',
                "Em outra área da planilha, crie uma célula com Validação de Dados listando os produtos disponíveis",
                "Ao lado, use PROCV para que o preço do produto escolhido apareça automaticamente",
              ],
            },
          ],
          questions: [
            {
              prompt: "Qual recurso permite restringir a digitação em uma célula a uma lista pré-definida de opções?",
              options: ["Tabela Dinâmica", "PROCV", "Validação de Dados", "Filtro"],
              correct: 2,
            },
          ],
        },
        {
          title: "7.3 Tabelas Dinâmicas",
          blocks: [
            {
              type: "text",
              content:
                "Uma Tabela Dinâmica resume automaticamente centenas ou milhares de linhas de dados em uma tabela compacta, permitindo agrupar, somar e comparar informações com poucos cliques — sem escrever uma única fórmula.",
            },
            {
              type: "steps",
              title: "Criando uma Tabela Dinâmica",
              steps: [
                "Selecione toda a tabela de dados de origem, incluindo cabeçalhos",
                'Vá até a guia "Inserir" e clique em "Tabela Dinâmica"',
                "Escolha onde ela será criada (nova planilha é o mais comum)",
                'No painel lateral, arraste os campos desejados para as áreas "Linhas", "Colunas" e "Valores"',
                'Ajuste o tipo de cálculo (soma, média, contagem) clicando no campo em "Valores"',
              ],
            },
            {
              type: "card",
              title: "Curiosidade",
              content:
                "É possível resumir uma tabela com mais de 10 mil linhas em uma Tabela Dinâmica com apenas alguns cliques — o mesmo processo que, feito manualmente com fórmulas, levaria horas e ainda estaria mais sujeito a erros.",
            },
            {
              type: "card",
              title: "Desafio prático",
              content:
                "A partir de uma planilha de vendas (com colunas Vendedor, Mês e Valor), crie uma Tabela Dinâmica que mostre o total de vendas agrupado por Vendedor e por Mês.",
            },
          ],
          questions: [
            {
              prompt: "Por que uma Tabela Dinâmica é mais eficiente do que somar manualmente centenas de linhas?",
              options: [
                "Porque agrupa e soma automaticamente ao arrastar campos, atualizando-se quando os dados mudam",
                "Porque apaga as linhas desnecessárias",
                "Porque só funciona com até 100 linhas",
                "Porque converte a planilha em PDF",
              ],
              correct: 0,
            },
            {
              prompt: "Ao montar uma Tabela Dinâmica de vendas por vendedor e por mês, onde o campo Valor deve ser arrastado?",
              options: ["Linhas", "Colunas", "Valores", "Filtros"],
              correct: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo VIII — Microsoft PowerPoint I: Design e Clareza",
      image: "/images/lessons/esc-m08.svg",
      lessons: [
        {
          title: "8.1 O PowerPoint e os layouts de slide",
          blocks: [
            {
              type: "text",
              content:
                "O PowerPoint é a ferramenta usada no escritório para vender ideias, apresentar resultados e reportar números para chefias, clientes ou equipes. Uma apresentação bem construída transmite clareza e profissionalismo; uma mal construída prejudica até uma boa ideia.",
            },
            {
              type: "card",
              title: "O que é e para que serve",
              content:
                "É um programa para criar apresentações visuais organizadas em slides. Serve para apresentar ideias, resultados, projetos e propostas de forma visual e objetiva — em reuniões, treinamentos, vendas e defesas de projeto.",
            },
            {
              type: "card",
              title: "Layouts de slide",
              content:
                "Um layout define a estrutura de um slide — onde ficam o título, o texto e as imagens. Usar o layout adequado para cada tipo de conteúdo (título e conteúdo, comparação de duas colunas, apenas imagem) evita reorganizar elementos manualmente em cada slide.",
            },
          ],
          questions: [
            {
              prompt: "O que define um layout de slide?",
              options: [
                "A cor de fundo da apresentação",
                "A estrutura que organiza onde ficam título, texto e imagens",
                "O número de slides da apresentação",
                "A velocidade das transições",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "8.2 Formas e SmartArt",
          blocks: [
            {
              type: "text",
              content:
                "As Formas (retângulos, setas, círculos) e o SmartArt (diagramas prontos como organogramas, listas e processos) transformam informações em texto puro em representações visuais — muito mais fáceis de entender rapidamente do que um parágrafo denso.",
            },
            {
              type: "card",
              title: "Quando usar SmartArt",
              content:
                "Sempre que perceber que está listando etapas de um processo, uma hierarquia (como um organograma) ou relações entre conceitos, considere substituir o texto por um SmartArt. A guia Inserir > SmartArt oferece dezenas de modelos prontos.",
            },
            {
              type: "steps",
              title: "Inserindo um SmartArt",
              steps: [
                'Vá até a guia "Inserir" e clique em "SmartArt"',
                'Escolha a categoria adequada — "Hierarquia" para organogramas, "Processo" para etapas sequenciais, "Lista" para tópicos',
                "Digite o texto diretamente nas formas ou no painel de texto lateral",
                'Ajuste cores e estilo na guia "Ferramentas de SmartArt"',
              ],
            },
            {
              type: "steps",
              title: "Atividade prática — organograma empresarial",
              steps: [
                'Insira um SmartArt do tipo "Hierarquia" no slide',
                "Digite os cargos de uma empresa fictícia: Diretoria no topo, seguida de Gerências, seguida de Equipes",
                "Aplique uma paleta de cores consistente com o restante da apresentação",
              ],
            },
          ],
          questions: [
            {
              prompt: "Qual recurso do PowerPoint é ideal para representar visualmente um organograma?",
              options: ["Tabela", "SmartArt", "Gráfico de Pizza", "WordArt"],
              correct: 1,
            },
            {
              prompt: "Qual categoria de SmartArt é a mais indicada para representar etapas sequenciais?",
              options: ["Hierarquia", "Processo", "Lista", "Matriz"],
              correct: 1,
            },
          ],
        },
        {
          title: "8.3 Padronização de cores e fontes",
          blocks: [
            {
              type: "text",
              content:
                "Uma apresentação profissional usa, no máximo, duas ou três fontes e uma paleta de cores consistente do início ao fim — normalmente alinhada à identidade visual da empresa. Alternar fontes e cores aleatoriamente entre slides é um dos erros mais comuns que denunciam falta de planejamento.",
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                "Preencher o slide inteiro com texto corrido, como se fosse um documento do Word. Slides devem conter apenas os pontos-chave — o detalhamento cabe à fala de quem apresenta, não ao slide.",
            },
            {
              type: "card",
              title: 'Por que "menos é mais"',
              content:
                "Slides servem de apoio visual à fala, não de leitura para a audiência. Excesso de texto compete com a atenção que deveria estar no apresentador e dificulta a leitura à distância em salas de reunião.",
            },
            {
              type: "card",
              title: "Desafio prático",
              content:
                'Crie três slides com o tema "Missão, Visão e Valores" de uma empresa fictícia, utilizando pelo menos um SmartArt e uma paleta de cores consistente entre os três slides.',
            },
          ],
          questions: [
            {
              prompt: "Qual é considerado um erro comum de design em apresentações?",
              options: [
                "Usar poucas fontes",
                "Preencher o slide com texto corrido",
                "Usar paleta de cores consistente",
                "Usar layouts padronizados",
              ],
              correct: 1,
            },
            {
              prompt: "Quantas fontes diferentes uma apresentação profissional deve usar, no máximo?",
              options: ["Uma única fonte obrigatoriamente", "Duas ou três", "Cinco a seis", "Não há limite"],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo IX — PowerPoint II: Dinamismo e Storytelling",
      image: "/images/lessons/esc-m09.svg",
      lessons: [
        {
          title: "9.1 A transição Transformar (Morph)",
          blocks: [
            {
              type: "text",
              content:
                'Depois de dominar o design básico, é hora de dar vida à apresentação — usando movimento com propósito, não para "enfeitar" o slide, mas para guiar a atenção da audiência e contar uma história com fluidez, técnica conhecida como storytelling visual.',
            },
            {
              type: "card",
              title: "O que é a transição Morph",
              content:
                "Cria um efeito de movimento suave entre dois slides que compartilham um mesmo elemento, fazendo-o parecer que se move, cresce ou se transforma naturalmente de um slide para o outro — diferente das transições tradicionais, que apenas trocam o slide inteiro de uma vez.",
            },
            {
              type: "steps",
              title: "Aplicando a transição Morph",
              steps: [
                'Duplique o slide atual (botão direito sobre o slide > "Duplicar Slide")',
                "No slide duplicado, mova, redimensione ou reposicione o elemento que deve se transformar",
                'Selecione o segundo slide, vá até a guia "Transições" e escolha "Transformar"',
                "Reproduza a apresentação para conferir o efeito de movimento suave entre os dois slides",
              ],
            },
            {
              type: "card",
              title: "Dica profissional",
              content:
                "A transição Morph é ideal para mostrar a evolução de um gráfico ao longo do tempo, mover um item em destaque entre categorias ou dar zoom em um detalhe específico — sempre de forma suave, sem cortes bruscos que quebrem a atenção.",
            },
          ],
          questions: [
            {
              prompt: "A transição Morph é indicada para:",
              options: [
                "Trocar o slide inteiro abruptamente",
                "Criar movimento suave entre elementos compartilhados por dois slides",
                "Inserir hiperlinks",
                "Exportar para vídeo",
              ],
              correct: 1,
            },
            {
              prompt: "Qual é o primeiro passo para aplicar a transição Morph?",
              options: [
                "Exportar a apresentação em PDF",
                "Duplicar o slide e reposicionar o elemento no slide duplicado",
                "Inserir um SmartArt",
                "Criar um hiperlink interno",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "9.2 Animações de ênfase",
          blocks: [
            {
              type: "text",
              content:
                'Diferente das transições (que afetam a troca entre slides), as animações afetam elementos dentro de um mesmo slide. As animações de ênfase destacam um elemento já visível — por exemplo, fazendo um número "pulsar" no momento em que é mencionado na fala.',
            },
            {
              type: "card",
              title: "Atenção",
              content:
                'Uma apresentação profissional não deve ser "barulhenta". Use animações com moderação e sempre com propósito — para guiar o olhar da audiência no momento certo, nunca apenas para decorar o slide.',
            },
          ],
          questions: [
            {
              prompt: "Qual é a diferença entre transição e animação no PowerPoint?",
              options: [
                "Não há diferença, são sinônimos",
                "Transição afeta a troca entre slides; animação afeta elementos dentro de um mesmo slide",
                "Transição afeta elementos; animação afeta slides",
                "Animação só funciona em vídeos",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "9.3 Hiperlinks internos e exportação",
          blocks: [
            {
              type: "text",
              content:
                "É possível criar hiperlinks que levam de um slide para outro dentro da mesma apresentação — útil para criar sumários clicáveis, botões de navegação ou voltar a um slide de referência durante perguntas da audiência.",
            },
            {
              type: "steps",
              title: "Criando um hiperlink interno",
              steps: [
                "Selecione o texto ou objeto que servirá de link",
                'Vá até a guia "Inserir" e clique em "Link"',
                'Escolha "Colocar neste documento" e selecione o slide de destino',
              ],
            },
            {
              type: "card",
              title: "Exportação para PDF e vídeo",
              content:
                "Ao final da produção, exporte em PDF para envio por e-mail sem risco de desconfiguração, ou em vídeo (MP4) para compartilhamento em redes sociais e reprodução automática sem a necessidade do PowerPoint instalado.",
            },
            {
              type: "card",
              title: "Desafio prático",
              content:
                'Crie dois slides mostrando um gráfico de metas crescendo de um valor menor para um valor maior, usando a transição "Transformar" para simular o crescimento entre os dois slides.',
            },
          ],
          questions: [
            {
              prompt: "Para navegar entre slides específicos durante a apresentação, o recurso indicado é:",
              options: ["Animação de Ênfase", "Hiperlink Interno", "Transição Morph", "SmartArt"],
              correct: 1,
            },
            {
              prompt: "Qual formato de exportação é o mais indicado para enviar a apresentação por e-mail sem risco de desconfiguração?",
              options: ["MP4", "PDF", "PPTX", "ZIP"],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo X — Microsoft Outlook e Gestão de Tempo",
      image: "/images/lessons/esc-m10.svg",
      lessons: [
        {
          title: "10.1 Assinaturas profissionais",
          blocks: [
            {
              type: "text",
              content:
                "O e-mail continua sendo o principal canal formal de comunicação no ambiente corporativo — e, diferente de um chat informal, exige organização e etiqueta profissional.",
            },
            {
              type: "card",
              title: "O que é uma assinatura de e-mail",
              content:
                "É o bloco de identificação inserido automaticamente ao final de cada mensagem — com nome, cargo, empresa e contato. Ela transmite credibilidade e facilita que o destinatário identifique e retorne o contato.",
            },
            {
              type: "steps",
              title: "Configurando sua assinatura",
              steps: [
                'Vá até "Arquivo" > "Opções" > "Email" > "Assinaturas"',
                'Clique em "Novo" e digite nome, cargo e informações de contato',
                "Insira o logotipo da empresa, se desejado, usando o botão de imagem",
                "Defina essa assinatura como padrão para novas mensagens",
              ],
            },
            {
              type: "card",
              title: "E-mail de trabalho não é chat",
              content:
                "Um e-mail profissional deve ter assunto claro, saudação, corpo objetivo e assinatura. Evite abreviações de chat e responda dentro de um prazo razoável — o padrão de mercado costuma ser até 24 horas úteis.",
            },
          ],
          questions: [
            {
              prompt: "Uma assinatura de e-mail profissional deve conter, no mínimo:",
              options: [
                "Apenas o primeiro nome",
                "Nome, cargo e informações de contato",
                "Uma frase motivacional",
                "O logotipo apenas",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "10.2 Regras, prioridades e Cco",
          blocks: [
            {
              type: "text",
              content:
                "As Regras automatizam ações sobre e-mails recebidos — por exemplo, mover automaticamente mensagens de um remetente específico para uma pasta, ou marcar como importante e-mails que contenham determinada palavra no assunto. Isso mantém a caixa de entrada organizada sem esforço manual repetitivo.",
            },
            {
              type: "card",
              title: "Alta Prioridade",
              content:
                "É possível sinalizar mensagens como Alta Prioridade quando exigem atenção imediata do destinatário. Use com parcimônia: se tudo é urgente, nada é urgente.",
            },
            {
              type: "card",
              title: "Cco — Cópia Oculta",
              content:
                "Permite enviar uma cópia da mensagem para alguém sem que os demais destinatários saibam — útil para proteger a privacidade de uma lista grande de contatos.",
            },
            {
              type: "steps",
              title: "Atividade prática — resposta automática de férias",
              steps: [
                'Vá até "Arquivo" > "Respostas Automáticas"',
                "Ative a opção e defina o período de ausência",
                "Redija uma mensagem informando a ausência, a data de retorno e um contato alternativo para urgências",
              ],
            },
          ],
          questions: [
            {
              prompt: 'O campo "Cco" em um e-mail serve para:',
              options: [
                "Marcar prioridade alta",
                "Enviar cópia oculta a um destinatário",
                "Anexar arquivos",
                "Criar uma regra automática",
              ],
              correct: 1,
            },
            {
              prompt: 'O que as "Regras de Mensagens" do Outlook automatizam?',
              options: [
                "A formatação da assinatura",
                "Ações sobre e-mails recebidos, como mover para pastas",
                "O agendamento de reuniões",
                "A resposta automática de férias",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "10.3 Calendário e agendamento de reuniões",
          blocks: [
            {
              type: "text",
              content:
                "O Calendário do Outlook permite agendar compromissos, convidar colegas para reuniões e anexar materiais de apoio — como a pauta da reunião — diretamente ao convite.",
            },
            {
              type: "steps",
              title: "Agendando uma reunião",
              steps: [
                'Abra o Calendário e clique em "Nova Reunião"',
                "Defina título, data, horário de início e término",
                'No campo "Convidados", digite os e-mails dos participantes',
                'Anexe a pauta da reunião clicando em "Anexar Arquivo"',
                'Clique em "Enviar" para despachar o convite a todos os convidados',
              ],
            },
            {
              type: "card",
              title: "Erro comum",
              content:
                "Agendar reuniões sem anexar pauta ou objetivo claro. Isso gera reuniões improdutivas, pois os participantes chegam sem saber o que será discutido ou o que precisam preparar previamente.",
            },
          ],
          questions: [
            {
              prompt: "Por que anexar uma pauta ao convite de reunião é considerado uma boa prática profissional?",
              options: [
                "Porque o Outlook exige um anexo em todo convite",
                "Porque os participantes chegam com contexto, evitando perda de tempo com alinhamentos básicos",
                "Porque reduz o tamanho do e-mail",
                "Porque garante que todos aceitem o convite",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo XI — Microsoft Teams e Trabalho Híbrido",
      image: "/images/lessons/esc-m11.svg",
      lessons: [
        {
          title: "11.1 Chats, grupos e canais de equipe",
          blocks: [
            {
              type: "text",
              content:
                'Com a consolidação do trabalho híbrido e remoto, o Microsoft Teams se tornou o "escritório virtual" de milhares de empresas — reunindo chat, reuniões por vídeo e edição colaborativa de documentos em um só lugar.',
            },
            {
              type: "card",
              title: "Chats individuais e grupos",
              content:
                "O Teams permite conversas individuais, entre duas pessoas, e conversas em grupo, reunindo várias pessoas em uma mesma conversa — útil para alinhamentos rápidos que não exigem um canal formal de equipe.",
            },
            {
              type: "card",
              title: "Canais de equipe",
              content:
                'Um Canal é um espaço de trabalho permanente dentro de uma "Equipe", organizado por projeto, departamento ou assunto. Diferente de um chat comum, o canal reúne conversas, arquivos e abas de referência de forma persistente — todos os membros têm acesso ao mesmo histórico.',
            },
            {
              type: "steps",
              title: "Criando um canal",
              steps: [
                'Dentro de uma Equipe, clique em "Adicionar Canal"',
                'Nomeie o canal de forma clara, associada a um projeto ou tema (ex.: "Projeto Cliente XPTO")',
                'Clique em "+" no topo do canal para fixar uma aba — como um site, documento ou planilha de referência',
              ],
            },
          ],
          questions: [
            {
              prompt: "O que diferencia um Canal de um chat comum no Teams?",
              options: [
                "O Canal não permite arquivos",
                "O Canal organiza conversas e arquivos de forma persistente por projeto",
                "O chat é mais permanente",
                "Não há diferença",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "11.2 OneDrive e coautoria",
          blocks: [
            {
              type: "text",
              content:
                "O OneDrive é o serviço de armazenamento em nuvem integrado ao Teams. Arquivos compartilhados em um canal ficam automaticamente sincronizados na nuvem, permitindo que vários colegas editem o mesmo documento simultaneamente — recurso chamado de coautoria.",
            },
            {
              type: "card",
              title: "O diferencial da coautoria",
              content:
                "Antes da coautoria, era comum enviar um documento por e-mail, esperar a edição de um colega e só depois continuar — gerando várias versões conflitantes do mesmo arquivo. Com o Teams e o OneDrive, todos editam o mesmo arquivo ao mesmo tempo, eliminando esse retrabalho.",
            },
            {
              type: "steps",
              title: "Atividade prática — edição colaborativa",
              steps: [
                'Crie um "Canal de Projeto" dentro de uma Equipe',
                "Envie um arquivo do Word para o canal",
                "Abra o arquivo diretamente no Teams, sem baixar para o computador",
                "Edite o documento simultaneamente com outra pessoa, observando as alterações em tempo real",
              ],
            },
          ],
          questions: [
            {
              prompt: "Coautoria significa:",
              options: [
                "Editar um documento sozinho",
                "Duas ou mais pessoas editando o mesmo documento simultaneamente",
                "Enviar um documento por e-mail",
                "Salvar um documento em PDF",
              ],
              correct: 1,
            },
            {
              prompt: 'Como a coautoria resolve o problema de "várias versões do mesmo arquivo"?',
              options: [
                "Bloqueando o arquivo para um único usuário por vez",
                "Mantendo um único arquivo na nuvem, editado simultaneamente por todos",
                "Enviando uma cópia para cada pessoa",
                "Convertendo tudo em PDF automaticamente",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "11.3 Status de presença",
          blocks: [
            {
              type: "text",
              content:
                "O Status de Presença (Disponível, Ocupado, Ausente, Não Perturbe) informa aos colegas sua disponibilidade em tempo real, evitando interrupções desnecessárias durante reuniões ou tarefas que exigem concentração.",
            },
            {
              type: "card",
              title: "Desafio prático",
              content:
                'Crie um "Canal de Projeto" fictício e fixe uma aba com um site de referência relacionado ao tema do canal. Em seguida, configure seu status de presença como "Não Perturbe" durante um bloco de trabalho concentrado.',
            },
          ],
          questions: [
            {
              prompt: "Qual é a função do Status de Presença no Teams?",
              options: [
                "Registrar o ponto de entrada e saída do funcionário",
                "Informar aos colegas sua disponibilidade em tempo real, evitando interrupções",
                "Controlar quem pode enviar arquivos",
                "Definir quem é o administrador da equipe",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo XII — Power BI: O Futuro da Análise de Dados",
      image: "/images/lessons/esc-m12.svg",
      lessons: [
        {
          title: "12.1 Relatório x Dashboard",
          blocks: [
            {
              type: "text",
              content:
                "Encerrando o curso, este módulo apresenta o Power BI — a ferramenta de análise visual de dados da Microsoft. O mercado não busca apenas profissionais que preencham planilhas, mas profissionais que transformem dados em insights: informações que orientam decisões.",
            },
            {
              type: "card",
              title: "O que é o Power BI",
              content:
                "É uma ferramenta de Business Intelligence (inteligência de negócios) para análise visual de dados. Importa informações de fontes como Excel ou bancos de dados e permite montar visualizações interativas para acompanhar indicadores em tempo real.",
            },
            {
              type: "card",
              title: "Relatório",
              content:
                "Reúne diversas páginas de gráficos e tabelas detalhadas sobre um tema — como um documento aprofundado, pensado para análise detalhada.",
            },
            {
              type: "card",
              title: "Dashboard",
              content:
                'É uma tela única e resumida ("painel"), com os indicadores mais importantes visíveis de uma só vez — pensado para consulta rápida e monitoramento contínuo.',
            },
          ],
          questions: [
            {
              prompt: "Qual a principal diferença entre um Relatório e um Dashboard no Power BI?",
              options: [
                "Não há diferença",
                "O Dashboard é uma tela única e resumida; o Relatório é mais detalhado e aprofundado",
                "O Relatório só existe no Excel",
                "O Dashboard não permite gráficos",
              ],
              correct: 1,
            },
            {
              prompt: "O que significa Business Intelligence?",
              options: [
                "Um tipo de planilha avançada",
                "Inteligência de negócios — transformar dados em informação para decisões",
                "Um formato de arquivo da Microsoft",
                "Um cargo de gerência",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "12.2 Obter Dados",
          blocks: [
            {
              type: "text",
              content:
                "O recurso Obter Dados conecta o Power BI a diferentes fontes de informação — como planilhas Excel, bancos de dados ou páginas web — trazendo os dados para dentro da ferramenta para que sejam transformados em visualizações.",
            },
            {
              type: "steps",
              title: "Importando dados de uma planilha",
              steps: [
                'Abra o Power BI Desktop e clique em "Obter Dados"',
                'Escolha a fonte — por exemplo, "Excel" — e selecione o arquivo',
                "Selecione as tabelas ou planilhas que deseja importar",
                'Clique em "Carregar" para trazer os dados para o Power BI',
              ],
            },
          ],
          questions: [
            {
              prompt: "O recurso Obter Dados do Power BI serve para:",
              options: [
                "Criar gráficos automaticamente sem dados",
                "Conectar a ferramenta a fontes como Excel, bancos de dados e páginas web",
                "Exportar o dashboard em PDF",
                "Corrigir erros de fórmula do Excel",
              ],
              correct: 1,
            },
          ],
        },
        {
          title: "12.3 Gráficos interativos e mapa de calor",
          blocks: [
            {
              type: "text",
              content:
                "Diferente de um gráfico estático do Excel, os gráficos do Power BI são interativos: ao clicar em uma categoria de um gráfico, todos os demais gráficos e cartões do painel se atualizam automaticamente para refletir apenas aquela seleção.",
            },
            {
              type: "card",
              title: "Gráfico de Barras e Mapa",
              content:
                "O Gráfico de Barras compara valores entre categorias — ideal para comparar vendas entre regiões ou produtos. O Mapa exibe dados geograficamente, revelando onde a empresa vende mais ou menos.",
            },
            {
              type: "card",
              title: "Treemap e Cartão",
              content:
                "O Treemap exibe proporções entre categorias usando blocos de tamanhos variados. O Cartão exibe um único valor em destaque, como o faturamento total do período.",
            },
            {
              type: "steps",
              title: "Atividade prática — mapa de calor de vendas",
              steps: [
                "Importe uma planilha de vendas com colunas Estado, Produto e Valor",
                'Insira uma visualização do tipo "Mapa"',
                'Arraste o campo "Estado" para a localização geográfica e "Valor" para o tamanho das bolhas',
                "Observe como o mapa destaca automaticamente os estados com maior volume de vendas",
              ],
            },
            {
              type: "card",
              title: "Por que o mercado valoriza quem gera insights",
              content:
                "Preencher planilhas é uma tarefa operacional que qualquer pessoa treinada pode fazer. Gerar insights exige interpretar os dados e comunicar conclusões que orientem decisões — uma habilidade analítica mais rara e, por isso, mais valorizada.",
            },
          ],
          questions: [
            {
              prompt: "Qual visualização é mais indicada para exibir dados geograficamente?",
              options: ["Cartão", "Treemap", "Mapa", "Gráfico de Barras"],
              correct: 2,
            },
            {
              prompt: "O que torna os gráficos do Power BI interativos?",
              options: [
                "Eles mudam de cor sozinhos",
                "Ao clicar em uma categoria, os demais gráficos do painel se atualizam automaticamente",
                "Eles só funcionam com o mouse",
                "Eles são animados como vídeos",
              ],
              correct: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Módulo XIII — Projeto Final Integrador",
      image: "/images/lessons/esc-m13.svg",
      lessons: [
        {
          title: "Projeto Final — Kit de Onboarding da empresa fictícia",
          blocks: [
            {
              type: "text",
              content:
                'Chegou o momento de reunir tudo o que você aprendeu em um único projeto prático e realista. Você vai construir o "Kit de Onboarding" de uma empresa fictícia — o conjunto de materiais que, na vida real, toda empresa organizada entrega a um novo colaborador em seus primeiros dias de trabalho.',
            },
            {
              type: "card",
              title: "Etapa 1 — Organização Digital (Módulos I e II)",
              content:
                'Crie a estrutura de pastas do projeto: uma pasta principal "Onboarding [Nome da Empresa]" com subpastas "Documentos", "Planilhas" e "Apresentação". Realize todo o processo utilizando o máximo possível de atalhos de teclado.',
            },
            {
              type: "card",
              title: "Etapa 2 — Manual do Colaborador (Módulos III e IV)",
              content:
                'Redija, no Word, um "Manual do Colaborador" de 3 a 5 páginas, com capa, sumário automático gerado a partir de Estilos de Título, cabeçalho com o nome da empresa e numeração de página iniciando apenas na segunda página.',
            },
            {
              type: "card",
              title: "Etapa 3 — Planilha de Colaboradores (Módulos V, VI e VII)",
              content:
                "Monte, no Excel, uma planilha com ao menos 10 colaboradores fictícios (nome, cargo, data de admissão, salário). Use a Função SE para sinalizar quem está em período de experiência (menos de 90 dias), aplique PROCV para buscar o gestor de cada departamento e finalize com uma Tabela Dinâmica resumindo colaboradores por cargo.",
            },
            {
              type: "card",
              title: "Etapa 4 — Apresentação Institucional (Módulos VIII e IX)",
              content:
                "Crie uma apresentação de boas-vindas de 5 a 7 slides, com organograma em SmartArt, paleta de cores consistente e pelo menos uma transição Morph para dar dinamismo à apresentação.",
            },
            {
              type: "card",
              title: "Etapa 5 — Comunicação e Colaboração (Módulos X e XI)",
              content:
                "Configure uma assinatura de e-mail profissional e redija um e-mail de boas-vindas ao novo colaborador. Em seguida, simule a criação de um Canal de Equipe no Teams para esse colaborador, com uma aba fixada de referência.",
            },
            {
              type: "card",
              title: "Etapa 6 — Painel de Indicadores de RH (Módulo XII)",
              content:
                "Importe a planilha de colaboradores criada na Etapa 3 para o Power BI e monte um dashboard simples com um gráfico de barras (colaboradores por cargo) e um cartão com o total de colaboradores da empresa.",
            },
            {
              type: "card",
              title: "Critério de conclusão",
              content:
                "O projeto está concluído quando as seis etapas tiverem sido entregues como arquivos separados, organizados dentro da estrutura de pastas criada na Etapa 1 — reproduzindo, na prática, a rotina real de um profissional de escritório.",
            },
            {
              type: "steps",
              title: "Checklist final do curso",
              steps: [
                "Sei organizar pastas, reconhecer extensões e usar atalhos de teclado com fluidez",
                "Produzo documentos profissionais no Word, com seções, sumário automático e tabelas",
                "Construo planilhas com fórmulas, Função SE, PROCV e Tabelas Dinâmicas",
                "Crio apresentações claras no PowerPoint, com SmartArt e transições com propósito",
                "Comunico-me profissionalmente pelo Outlook e colaboro em equipe pelo Teams",
                "Transformo uma planilha em um dashboard de indicadores no Power BI",
              ],
            },
          ],
          questions: [
            {
              prompt: "Na Etapa 3 do projeto, qual função deve sinalizar colaboradores em período de experiência?",
              options: ["PROCV", "Função SE", "CONT.VALORES", "MÁX"],
              correct: 1,
            },
            {
              prompt: "O projeto final é considerado concluído quando:",
              options: [
                "Apenas o manual do Word estiver pronto",
                "As seis etapas forem entregues como arquivos separados, dentro da estrutura de pastas da Etapa 1",
                "O dashboard do Power BI for publicado na internet",
                "Todas as questões objetivas forem respondidas",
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

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "::1", "host.docker.internal"];

/**
 * O seed apaga todos os cursos antes de recriá-los. Como o banco de
 * desenvolvimento fica no Railway, rodar isso sem querer apagaria a produção —
 * então contra um host remoto exigimos SEED_ALLOW_REMOTE=yes explicitamente.
 */
function guardRemoteDatabase() {
  if (process.env.SEED_ALLOW_REMOTE === "yes") {
    console.warn("⚠  SEED_ALLOW_REMOTE=yes — recriando os cursos no banco remoto.");
    return;
  }

  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL não definida.");

  let hostname: string;
  try {
    hostname = new URL(url).hostname;
  } catch {
    return; // formato não reconhecido (ex.: file:) — trata como local
  }

  if (hostname && !LOCAL_HOSTS.includes(hostname)) {
    throw new Error(
      `Seed bloqueado: DATABASE_URL aponta para "${hostname}", que não é local.\n` +
        `Este script APAGA todos os cursos antes de recriá-los.\n` +
        `Se é mesmo isso que você quer, rode: SEED_ALLOW_REMOTE=yes npm run seed`,
    );
  }
}

// Senha que já esteve no código e, portanto, está no histórico público do Git.
const LEAKED_PASSWORD = "visil2026";

/**
 * A senha do admin nunca deve voltar para o código-fonte: qualquer valor
 * commitado fica no histórico do Git para sempre, mesmo que trocado depois.
 */
function requireAdminPassword(): string {
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    throw new Error(
      "ADMIN_PASSWORD não definida.\n" +
        "Defina-a no .env (local) ou nas variáveis do Railway (produção).\n" +
        'Para gerar uma: node -e "console.log(require(\'crypto\').randomBytes(12).toString(\'base64url\'))"',
    );
  }

  if (password === LEAKED_PASSWORD) {
    throw new Error(
      "Esta senha está no histórico público do Git e deve ser considerada comprometida. Escolha outra.",
    );
  }

  if (password.length < 10) {
    throw new Error("ADMIN_PASSWORD muito curta: use ao menos 10 caracteres.");
  }

  return password;
}

async function main() {
  guardRemoteDatabase();

  const adminEmail = process.env.ADMIN_EMAIL ?? "consultoriadolucas@gmail.com";
  const adminName = process.env.ADMIN_NAME ?? "Lucas Vinícius da Silva";
  const adminPassword = requireAdminPassword();
  const adminPasswordHash = await bcrypt.hash(adminPassword, 10);

  // update também redefine a senha: rodar o seed com ADMIN_PASSWORD nova
  // é a forma de rotacionar o acesso do administrador.
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash: adminPasswordHash, role: "admin" },
    create: {
      name: adminName,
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
  await seedCourse(escritorio);

  console.log("Seed concluído. Admin:", adminEmail, "(senha: a definida em ADMIN_PASSWORD)");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
