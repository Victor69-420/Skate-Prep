// Biblioteca de exercícios — categorias: aquecimento, alongamento, forca
// nivel: 'iniciante' | 'amador' | 'avancado' (aplica-se a todos os stances)
// stanceNota: observação específica para regular/goofy quando relevante

export const CATEGORIAS = {
  aquecimento: { label: 'Aquecimento', cor: 'warmup', icone: '🔥' },
  alongamento: { label: 'Alongamento', cor: 'stretch', icone: '🤸' },
  forca: { label: 'Fortalecimento', cor: 'strength', icone: '💪' },
};

export const EXERCICIOS = [
  // ---------------- AQUECIMENTO ----------------
  {
    id: 'aq_polichinelo',
    categoria: 'aquecimento',
    nome: 'Polichinelo',
    duracaoSeg: 40,
    descricao: 'Eleva a frequência cardíaca e aquece ombros e pernas antes de qualquer impacto.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Fique em pé, pés juntos e braços ao lado do corpo',
      'Salte abrindo pernas e braços ao mesmo tempo',
      'Volte à posição inicial em um movimento contínuo',
      'Mantenha ritmo constante durante todo o tempo',
    ],
  },
  {
    id: 'aq_corrida_estacionaria',
    categoria: 'aquecimento',
    nome: 'Corrida estacionária',
    duracaoSeg: 45,
    descricao: 'Ativa panturrilhas e quadríceps, essencial para o impulso no chão.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Corra no lugar elevando os joelhos até a altura do quadril',
      'Mantenha os braços em movimento de corrida',
      'Aumente o ritmo progressivamente nos últimos 10 segundos',
    ],
  },
  {
    id: 'aq_rotacao_tornozelo',
    categoria: 'aquecimento',
    nome: 'Rotação de tornozelos',
    duracaoSeg: 30,
    descricao: 'Fundamental pra quem anda de skate — o tornozelo absorve quase todo o impacto de pousos e manobras.',
    niveis: ['iniciante', 'amador', 'avancado'],
    stanceNota: 'Faça dos dois lados igualmente, mesmo que seu pé de trás (goofy: direito / regular: esquerdo) sofra mais impacto em ollies.',
    instrucoes: [
      'Apoie-se em uma perna, eleve a outra levemente do chão',
      'Gire o tornozelo 10x no sentido horário',
      'Gire 10x no sentido anti-horário',
      'Troque de perna e repita',
    ],
  },
  {
    id: 'aq_balanco_perna',
    categoria: 'aquecimento',
    nome: 'Balanço de perna (frente/trás e lateral)',
    duracaoSeg: 40,
    descricao: 'Solta o quadril e os isquiotibiais, melhora a amplitude de movimento antes de manobras técnicas.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Apoie a mão em uma parede ou objeto estável',
      'Balance uma perna para frente e para trás, 10 vezes',
      'Balance a mesma perna lateralmente, 10 vezes',
      'Troque de perna',
    ],
  },
  {
    id: 'aq_mobilidade_quadril',
    categoria: 'aquecimento',
    nome: 'Círculos de quadril',
    duracaoSeg: 30,
    descricao: 'Prepara o quadril para a rotação usada em manobras como kickflip e shove-it.',
    niveis: ['amador', 'avancado'],
    instrucoes: [
      'Mãos na cintura, pés afastados na largura do quadril',
      'Faça círculos amplos com o quadril, 8x em cada direção',
    ],
  },
  {
    id: 'aq_prancha_dinamica',
    categoria: 'aquecimento',
    nome: 'Prancha com toque no ombro',
    duracaoSeg: 30,
    descricao: 'Ativa o core, que estabiliza o corpo em qualquer manobra de equilíbrio.',
    niveis: ['amador', 'avancado'],
    instrucoes: [
      'Posição de prancha alta, mãos sob os ombros',
      'Toque o ombro esquerdo com a mão direita, volte à posição',
      'Alterne os lados mantendo o quadril estável',
    ],
  },

  // ---------------- ALONGAMENTO ----------------
  {
    id: 'al_panturrilha',
    categoria: 'alongamento',
    nome: 'Alongamento de panturrilha na parede',
    duracaoSeg: 30,
    descricao: 'Panturrilhas tensas reduzem a amplitude do tornozelo — direto afeta pop e pouso.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Apoie as mãos na parede, uma perna à frente e outra atrás',
      'Perna de trás esticada, calcanhar no chão',
      'Incline o corpo para frente até sentir o alongamento',
      'Segure 30s e troque de perna',
    ],
  },
  {
    id: 'al_isquiotibiais',
    categoria: 'alongamento',
    nome: 'Alongamento de isquiotibiais sentado',
    duracaoSeg: 30,
    descricao: 'Melhora a flexibilidade da parte posterior da perna, usada ao agachar para manobras.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Sente-se com uma perna esticada à frente e a outra dobrada',
      'Incline o tronco à frente em direção ao pé esticado',
      'Mantenha a coluna reta, sem forçar as costas',
      'Segure 30s e troque de perna',
    ],
  },
  {
    id: 'al_quadriceps',
    categoria: 'alongamento',
    nome: 'Alongamento de quadríceps em pé',
    duracaoSeg: 30,
    descricao: 'Libera a tensão da coxa anterior, essencial para flexão de joelhos ao pousar.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Em pé, segure o tornozelo e puxe o calcanhar em direção ao glúteo',
      'Mantenha os joelhos alinhados e o quadril neutro',
      'Segure 30s e troque de perna (use apoio se precisar de equilíbrio)',
    ],
  },
  {
    id: 'al_flexor_quadril',
    categoria: 'alongamento',
    nome: 'Alongamento de flexor de quadril (afundo)',
    duracaoSeg: 30,
    descricao: 'Quadril aberto facilita a rotação do tronco em manobras giratórias.',
    niveis: ['amador', 'avancado'],
    instrucoes: [
      'Posição de afundo, joelho de trás no chão',
      'Empurre o quadril levemente para frente',
      'Mantenha o tronco ereto',
      'Segure 30s e troque de perna',
    ],
  },
  {
    id: 'al_punho_antebraco',
    categoria: 'alongamento',
    nome: 'Alongamento de punho e antebraço',
    duracaoSeg: 20,
    descricao: 'Protege os punhos, os primeiros a sofrer em quedas com as mãos apoiadas.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Estenda o braço à frente, palma da mão para cima',
      'Com a outra mão, puxe os dedos levemente para baixo',
      'Segure 20s e inverta a palma para baixo, repita',
      'Troque de braço',
    ],
  },
  {
    id: 'al_coluna_gato_vaca',
    categoria: 'alongamento',
    nome: 'Gato-vaca (mobilidade de coluna)',
    duracaoSeg: 30,
    descricao: 'Solta a coluna torácica, importante para rotação do tronco em manobras técnicas.',
    niveis: ['amador', 'avancado'],
    instrucoes: [
      'Posição de quatro apoios (mãos e joelhos no chão)',
      'Inspire arqueando as costas para baixo (vaca)',
      'Expire arredondando as costas para cima (gato)',
      'Repita o movimento de forma lenta e controlada',
    ],
  },

  // ---------------- FORÇA ----------------
  {
    id: 'fo_agachamento',
    categoria: 'forca',
    nome: 'Agachamento livre',
    series: 3,
    reps: '12-15',
    descricao: 'Base de tudo: força de quadríceps e glúteos para impulsão e absorção de pousos.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Pés na largura dos ombros, ponta levemente para fora',
      'Desça como se fosse sentar numa cadeira, joelhos alinhados com os pés',
      'Desça até coxas paralelas ao chão (ou o quanto conseguir com boa forma)',
      'Suba controlando o movimento',
    ],
  },
  {
    id: 'fo_afundo_bulgaro',
    categoria: 'forca',
    nome: 'Afundo búlgaro (perna de trás elevada)',
    series: 3,
    reps: '10 por perna',
    descricao: 'Trabalha equilíbrio unilateral — fundamental porque no skate uma perna sempre lidera.',
    niveis: ['amador', 'avancado'],
    stanceNota: 'Dê atenção extra à perna de trás no seu stance (goofy: direita / regular: esquerda), que gera o pop nos ollies.',
    instrucoes: [
      'Apoie o peito do pé de trás em um banco ou superfície elevada',
      'Desça o joelho de trás em direção ao chão',
      'Mantenha o tronco ereto e o joelho da frente alinhado',
      'Suba controlando o movimento',
    ],
  },
  {
    id: 'fo_panturrilha_elevacao',
    categoria: 'forca',
    nome: 'Elevação de panturrilha',
    series: 3,
    reps: '15-20',
    descricao: 'Potência de tornozelo = mais altura e controle no ollie.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Em pé, apoie a ponta dos pés em um degrau (opcional)',
      'Suba o corpo todo na ponta dos pés',
      'Desça controladamente até sentir o alongamento',
    ],
  },
  {
    id: 'fo_prancha',
    categoria: 'forca',
    nome: 'Prancha isométrica',
    series: 3,
    reps: '30-45s',
    descricao: 'Core forte estabiliza o corpo durante qualquer manobra de equilíbrio.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Antebraços e pontas dos pés no chão, corpo alinhado',
      'Contraia abdômen e glúteos, sem deixar o quadril cair',
      'Respire normalmente durante a execução',
    ],
  },
  {
    id: 'fo_salto_agachamento',
    categoria: 'forca',
    nome: 'Agachamento com salto (jump squat)',
    series: 3,
    reps: '10-12',
    descricao: 'Treina potência explosiva — o mesmo padrão de movimento de um ollie.',
    niveis: ['amador', 'avancado'],
    instrucoes: [
      'Agache como no agachamento livre',
      'Exploda para cima saltando o mais alto possível',
      'Aterrisse suavemente flexionando os joelhos',
      'Repita imediatamente',
    ],
  },
  {
    id: 'fo_equilibrio_unipodal',
    categoria: 'forca',
    nome: 'Equilíbrio unipodal (uma perna)',
    series: 3,
    reps: '30-40s por perna',
    descricao: 'Treina a propriocepção do tornozelo — reduz risco de torção ao pousar.',
    niveis: ['iniciante', 'amador', 'avancado'],
    stanceNota: 'Treine mais tempo na perna de trás do seu stance, que estabiliza o corpo durante manobras.',
    instrucoes: [
      'Fique em pé sobre uma perna, joelho levemente flexionado',
      'Mantenha o olhar fixo em um ponto à frente',
      'Para dificultar, feche os olhos ou pise em superfície instável',
    ],
  },
  {
    id: 'fo_elevacao_pelvica',
    categoria: 'forca',
    nome: 'Elevação pélvica (hip thrust no chão)',
    series: 3,
    reps: '15',
    descricao: 'Fortalece glúteos e posterior de coxa, protegendo a lombar em quedas e pousos.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Deite-se de costas, joelhos dobrados, pés apoiados no chão',
      'Eleve o quadril contraindo os glúteos',
      'Segure 1-2s no topo e desça controladamente',
    ],
  },
  {
    id: 'fo_flexao_braco',
    categoria: 'forca',
    nome: 'Flexão de braço',
    series: 3,
    reps: '8-15',
    descricao: 'Força de braços e peito ajuda a amortecer quedas apoiando as mãos.',
    niveis: ['iniciante', 'amador', 'avancado'],
    instrucoes: [
      'Mãos um pouco mais abertas que os ombros',
      'Desça o corpo em linha reta até quase tocar o chão',
      'Empurre de volta à posição inicial',
      'Iniciantes podem apoiar os joelhos no chão',
    ],
  },
  {
    id: 'fo_burpee',
    categoria: 'forca',
    nome: 'Burpee',
    series: 3,
    reps: '8-10',
    descricao: 'Condicionamento completo de corpo inteiro — simula a demanda cardiovascular de uma sessão longa de skate.',
    niveis: ['avancado'],
    instrucoes: [
      'De pé, agache e apoie as mãos no chão',
      'Jogue as pernas para trás em posição de prancha',
      'Faça uma flexão (opcional), volte as pernas e salte para cima',
    ],
  },
];

// Monta uma rotina filtrando por categoria + nível
export function montarRotina(categoria, nivel) {
  return EXERCICIOS.filter(
    (ex) => ex.categoria === categoria && ex.niveis.includes(nivel)
  );
}

export function getExercicioPorId(id) {
  return EXERCICIOS.find((ex) => ex.id === id);
}

// Durações sugeridas por categoria e nível (em número de exercícios/tempo total aprox.)
export const DURACAO_ALVO = {
  iniciante: { aquecimento: 3, alongamento: 4, forca: 4 },
  amador: { aquecimento: 4, alongamento: 5, forca: 6 },
  avancado: { aquecimento: 5, alongamento: 6, forca: 8 },
};
