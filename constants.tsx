
import { Book } from './types';

export const BOOKS: Book[] = [
  {
    id: 'guia-produtividade',
    title: 'Guia de Produtividade com Princípios Bíblicos',
    description: 'Transforme sua rotina em um ato de adoração. Aprenda a equilibrar trabalho, fé e descanso, eliminando a ansiedade e priorizando o que tem valor eterno através de passos práticos e fundamentação bíblica sólida para uma vida verdadeiramente frutífera.',
    coverImage: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=2070&auto=format&fit=crop',
    status: 'active',
    chapters: [
      {
        id: 'introducao',
        title: 'Introdução: Produtividade é Viver Melhor',
        sections: [
          {
            id: 'intro-1',
            title: 'O Conceito',
            type: 'text',
            content: 'Produtividade não é fazer mais. Produtividade é viver melhor. Muitas pessoas associam produtividade a correria, ansiedade e excesso de tarefas. Mas, quando olhamos para a Bíblia, percebemos que Deus valoriza algo muito diferente: ordem, equilíbrio e propósito.'
          },
          {
            id: 'intro-2',
            title: 'O Propósito Cristão',
            type: 'list',
            content: [
              'Deus esteja em primeiro lugar',
              'O trabalho seja feito com excelência',
              'O descanso seja respeitado',
              'A rotina tenha paz'
            ]
          },
          {
            id: 'intro-3',
            title: 'O Método do Caderno',
            type: 'text',
            content: 'Este guia nasceu de um método real, simples e totalmente prático: a organização da vida usando apenas um caderno e princípios bíblicos. Nada de aplicativos complicados. Nada de sistemas difíceis. Apenas disciplina, clareza e propósito.'
          },
          {
            id: 'intro-4',
            title: 'Versículo de Abertura',
            type: 'verse',
            content: {
              text: 'Tudo, porém, seja feito com decência e ordem.',
              reference: '1 Coríntios 14:40'
            }
          },
          {
            id: 'intro-5',
            title: 'Oração Inicial',
            type: 'prayer',
            content: {
              title: 'Consagração do Estudo',
              text: 'Senhor Deus, entrego em Tuas mãos minha rotina e minha vida. Ensina-me a viver com ordem, disciplina e propósito. Que este aprendizado me aproxime de Ti e organize meus caminhos. Amém.'
            }
          }
        ]
      },
      {
        id: 'capitulo-1',
        title: '1. O Fundamento da Produtividade Cristã',
        sections: [
          {
            id: 'c1-s1',
            title: 'Começa no Coração',
            type: 'text',
            content: 'Antes de falar de horários, listas e cadernos, precisamos entender algo essencial: Produtividade cristã começa no coração. O mundo ensina que ser produtivo é fazer muitas coisas, ganhar mais e estar sempre ocupado. Mas a Bíblia nos ensina outro caminho.'
          },
          {
            id: 'c1-s2',
            title: 'A Verdadeira Produtividade',
            type: 'list',
            content: [
              'Cumprir o propósito de Deus',
              'Viver com equilíbrio',
              'Administrar bem o tempo',
              'Cuidar da vida espiritual',
              'Trabalhar com dedicação',
              'Descansar com consciência tranquila'
            ]
          },
          {
            id: 'c1-s3',
            title: 'Deus de Ordem',
            type: 'text',
            content: 'Deus é um Deus de ordem. A criação é organizada. Os dias têm começo, meio e fim. Sem organização, a oração fica de lado, o trabalho vira bagunça e o descanso não acontece.'
          },
          {
            id: 'c1-s4',
            title: 'Palavra de Entrega',
            type: 'verse',
            content: {
              text: 'Entrega o teu caminho ao Senhor, confia nele, e o mais Ele fará.',
              reference: 'Salmos 37:5'
            }
          },
          {
            id: 'c1-s5',
            title: 'Oração de Entrega',
            type: 'prayer',
            content: {
              title: 'Oração por Direção',
              text: 'Pai, eu Te entrego meus dias e minhas tarefas. Me ensina a organizar minha vida segundo a Tua vontade. Que minha produtividade seja para Tua glória e não para minha ansiedade. Amém.'
            }
          }
        ]
      },
      {
        id: 'capitulo-2',
        title: '2. A Simplicidade do Caderno',
        sections: [
          {
            id: 'c2-s1',
            title: 'Seu Maior Aliado',
            type: 'text',
            content: 'A produtividade verdadeira não precisa de tecnologia avançada. Ela precisa de clareza e disciplina. Meu método utiliza um caderno comum para organizar a vida em quatro partes: Rotina Diária, Prioridades da Semana, Estudos e Organização da Oração.'
          },
          {
            id: 'c2-s2',
            title: 'A Primeira Página: Organização do Dia',
            type: 'list',
            content: [
              'Horário que pretendo acordar',
              'Horário da oração da manhã',
              'Horário da academia / exercícios',
              'Horário de trabalho e pausas',
              'Horário de voltar para casa',
              'Momento tranquilo da noite'
            ]
          },
          {
            id: 'c2-s3',
            title: 'Versículo da Sabedoria',
            type: 'verse',
            content: {
              text: 'Ensina-nos a contar os nossos dias, para que alcancemos coração sábio.',
              reference: 'Salmos 90:12'
            }
          },
          {
            id: 'c2-s4',
            title: 'Oração pelo Tempo',
            type: 'prayer',
            content: {
              title: 'Pedido de Sabedoria',
              text: 'Senhor, me ajuda a valorizar meu tempo. Que eu aprenda a organizar meus dias com sabedoria e equilíbrio. Coloco meus horários em Tuas mãos. Amém.'
            }
          }
        ]
      },
      {
        id: 'capitulo-3',
        title: '3. Prioridades da Semana',
        sections: [
          {
            id: 'c3-s1',
            title: 'Focando no Essencial',
            type: 'text',
            content: 'Em outra página, escrevo tudo que preciso fazer na semana e separo por urgência. Sem essa organização, acabamos esquecendo tarefas e nos perdendo em coisas pequenas.'
          },
          {
            id: 'c3-s2',
            title: 'Método de 4 Passos',
            type: 'list',
            content: [
              'Liste todas as tarefas sem filtro',
              'Marco as mais urgentes (impacto imediato)',
              'Defino o que é prioridade (valor eterno)',
              'Distribuo ao longo da semana no calendário'
            ]
          },
          {
            id: 'c3-s3',
            title: 'Versículo do Reino',
            type: 'verse',
            content: {
              text: 'Buscai primeiro o Reino de Deus e a sua justiça, e todas estas coisas vos serão acrescentadas.',
              reference: 'Mateus 6:33'
            }
          },
          {
            id: 'c3-s4',
            title: 'Oração por Discernimento',
            type: 'prayer',
            content: {
              title: 'Priorizando o Reino',
              text: 'Deus, me dá discernimento para priorizar o que realmente importa. Que eu não me perca em distrações e saiba organizar minhas responsabilidades. Amém.'
            }
          }
        ]
      },
      {
        id: 'capitulo-4',
        title: '4. Crescimento Pessoal e Estudos',
        sections: [
          {
            id: 'c4-s1',
            title: 'Investindo em Si Mesmo',
            type: 'text',
            content: 'Produtividade também é evoluir como pessoa. Separo uma página específica para "O que preciso estudar" e "O que quero aprender". Isso evita deixar sonhos sempre para "um dia".'
          },
          {
            id: 'c4-s2',
            title: 'Como fazer na Prática',
            type: 'list',
            content: [
              'Escreva algo que PRECISO estudar (ex: curso técnico, CNH)',
              'Escreva algo que QUERO aprender (ex: um tema novo, um livro)',
              'Encaixe pequenas metas nos horários já organizados'
            ]
          },
          {
            id: 'c4-s3',
            title: 'Versículo do Planejamento',
            type: 'verse',
            content: {
              text: 'O coração do homem planeja o seu caminho, mas o Senhor lhe dirige os passos.',
              reference: 'Provérbios 16:9'
            }
          },
          {
            id: 'c4-s4',
            title: 'Oração pelo Conhecimento',
            type: 'prayer',
            content: {
              title: 'Disciplina nos Estudos',
              text: 'Senhor, guia meus estudos e meu crescimento. Me dá disciplina para aprender o que preciso e sabedoria para usar esse conhecimento da maneira correta. Amém.'
            }
          }
        ]
      },
      {
        id: 'capitulo-5',
        title: '5. Produtividade na Oração',
        sections: [
          {
            id: 'c5-s1',
            title: 'Oração Intencional',
            type: 'text',
            content: 'A oração organizada deixa de ser vaga e passa a ser direcionada. Não é mecânico, é intencional. Ajuda a lembrar das pessoas e acompanhar as respostas de Deus.'
          },
          {
            id: 'c5-s2',
            title: 'Categorias de Oração',
            type: 'list',
            content: [
              'Gratidão (pela vida, família, provisão)',
              'Pedidos pessoais (direção, saúde)',
              'Família e Relacionamentos',
              'Trabalho e Projetos',
              'Intercessão (amigos, igreja, necessitados)'
            ]
          },
          {
            id: 'c5-s3',
            title: 'Versículo da Constância',
            type: 'verse',
            content: {
              text: 'Não andeis ansiosos por coisa alguma; antes, em tudo, sejam os vossos pedidos conhecidos diante de Deus pela oração.',
              reference: 'Filipenses 4:6'
            }
          },
          {
            id: 'c5-s4',
            title: 'Oração pela Vida Espiritual',
            type: 'prayer',
            content: {
              title: 'Hábito da Comunhão',
              text: 'Pai, me ensina a ter uma vida de oração organizada e constante. Que eu nunca deixe de falar Contigo e que minhas orações sejam sinceras e cheias de fé. Amém.'
            }
          }
        ]
      },
      {
        id: 'capitulo-6',
        title: '6. Equilíbrio: Trabalho e Descanso',
        sections: [
          {
            id: 'c6-s1',
            title: 'Saber Parar',
            type: 'text',
            content: 'Deus criou o trabalho, mas também criou o descanso. Produtividade bíblica envolve saber encerrar o dia. Quando o descanso é planejado, ele se torna muito mais eficaz para a recuperação da mente.'
          },
          {
            id: 'c6-s2',
            title: 'A Disciplina do Repouso',
            type: 'list',
            content: [
              'Defina um horário rígido de término do trabalho',
              'Crie um ritual de desaceleração à noite',
              'Valorize o sono como provisão divina',
              'Tenha momentos de "ócio santo" para meditação'
            ]
          },
          {
            id: 'c6-s3',
            title: 'Versículo da Paz',
            type: 'verse',
            content: {
              text: 'Em paz me deito e logo adormeço, pois só tu, Senhor, me fazes viver em segurança.',
              reference: 'Salmos 4:8'
            }
          },
          {
            id: 'c6-s4',
            title: 'Oração pelo Equilíbrio',
            type: 'prayer',
            content: {
              title: 'Descanso sem Culpa',
              text: 'Senhor, me ensina a trabalhar com dedicação e descansar sem culpa. Que eu saiba equilibrar esforço e repouso segundo a Tua vontade. Amém.'
            }
          }
        ]
      },
      {
        id: 'capitulo-7',
        title: '7. O Protocolo de Organização Semanal',
        sections: [
          {
            id: 'c7-intro',
            title: 'A Estrutura de Batalha',
            type: 'text',
            content: 'Para vencer a guerra da procrastinação, você não precisa de sorte, precisa de um protocolo. O resultado prático deste guia é que você tenha, todos os dias, clareza absoluta sobre 5 âncoras temporais: Acordar, Orar, Trabalhar, Estudar e Dormir.'
          },
          {
            id: 'c7-anchors',
            title: '1. Definição das Âncoras Diárias',
            type: 'table',
            content: {
              headers: ['Âncora', 'Ação Obrigatória', 'Seu Horário (Defina)'],
              rows: [
                ['Despertar', 'Levantar imediatamente, sem soneca.', '___:___'],
                ['Oração (Primícias)', 'Seu primeiro compromisso do dia deve ser com Deus.', '___:___'],
                ['Bloco de Trabalho', 'O período onde você vai resolver as pendências da semana.', 'Das ___:___ às ___:___'],
                ['Bloco de Estudo', 'O horário sagrado para seu crescimento intelectual.', 'Das ___:___ às ___:___'],
                ['Descanso/Dormir', 'A hora de desconectar para recuperar as forças.', '___:___']
              ]
            }
          },
          {
            id: 'c7-weekly-flow',
            title: '2. O Ciclo de Execução (Segunda a Sábado)',
            type: 'text',
            content: 'De segunda a sábado, você não planeja, você executa. O planejamento já foi feito. Durante estes 6 dias, sua única missão é obedecer aos horários que você definiu para Orar, Trabalhar (resolver problemas/tarefas) e Estudar.'
          },
          {
            id: 'c7-daily-template',
            title: 'Exemplo de Dia de Combate',
            type: 'table',
            content: {
              headers: ['Batalha', 'Estratégia'],
              rows: [
                ['Oração', 'Defina um tema específico de oração para cada dia da semana.'],
                ['Resolução (Trabalho)', 'Liste exatamente QUAL problema você vai resolver neste dia.'],
                ['Estudo', 'Defina QUAL capítulo ou aula você vai consumir no seu horário de estudo.']
              ]
            }
          },
          {
            id: 'c7-sunday-reset',
            title: '3. O Domingo: O Dia do Reagrupamento',
            type: 'text',
            content: 'O Domingo não é apenas descanso, é preparação. É o dia de organizar a semana seguinte. No domingo, você deve sentar e definir os horários e metas de segunda a sábado.'
          },
          {
            id: 'c7-sunday-checklist',
            title: 'Checklist de Domingo',
            type: 'list',
            content: [
              'Revisar como foi a semana que passou (Vitorias e falhas)',
              'Definir o horário de acordar e orar para a próxima semana',
              'Listar o que precisa ser RESOLVIDO (Trabalho) de Seg a Sáb',
              'Listar o que será ESTUDADO de Seg a Sáb',
              'Consagrar a semana a Deus em oração'
            ]
          },
          {
            id: 'c7-final',
            title: 'Conclusão Operacional',
            type: 'text',
            content: 'Não comece uma semana sem saber o que fará nela. Não comece um dia sem ter horário para Deus, para crescer e para produzir. A liberdade vem da disciplina.'
          }
        ]
      }
    ]
  },
  {
    id: 'planner-cristao',
    title: 'Planner de Produtividade Cristã',
    description: 'A ferramenta que faltava para tirar seus propósitos do papel e vivê-los na prática. Um sistema completo de organização para quem deseja uma vida disciplinada, honrando a Deus em cada compromisso, meta e projeto estabelecido.',
    coverImage: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2072&auto=format&fit=crop',
    status: 'coming_soon'
  },
  {
    id: 'oracao-madrugada',
    title: 'O Poder da Oração da Madrugada',
    description: 'O segredo bíblico para uma vida de vitória e clareza mental. Descubra como as primeiras horas do dia podem destravar uma intimidade profunda com o Criador, blindar seu espírito e preparar sua mente para os desafios diários.',
    coverImage: 'https://images.unsplash.com/photo-1499209974431-9dac3adaf471?q=80&w=2070&auto=format&fit=crop',
    status: 'coming_soon'
  }
];
