/**
 * mentorMessages — Mensagens de incentivo contextuais.
 * Nunca genéricas. Sempre sugerem ação concreta.
 * Tom: acolhedor, gentil, nunca robótico.
 */

const messages = {
  // ── Quando o estudante volta após ausência ──
  return: [
    'Que bom ver você de volta. Cada retorno já é uma vitória. Que tal começar com apenas 15 minutos hoje?',
    'Você voltou, e isso importa mais do que o tempo que ficou fora. Quer retomar de onde parou?',
    'Sem julgamentos. O importante é que você está aqui agora. Vamos recomeçar com algo leve?',
    'Às vezes a gente precisa de uma pausa. Agora que voltou, que tal rever algo que você já domina para ganhar confiança?',
  ],

  // ── Quando detecta procrastinação ──
  procrastination: [
    'Parece que hoje está difícil começar. E se você tentasse apenas 5 minutos? Só para quebrar a inércia.',
    'Começar é sempre a parte mais difícil. Escolha a matéria mais fácil e comece por ela.',
    'Às vezes o segredo não é motivação, é simplesmente começar. Que tal abrir uma sessão de 10 minutos?',
    'Você não precisa estudar tudo hoje. Escolha uma coisa pequena e faça bem feita.',
    'A resistência que você sente agora é normal. Ela costuma desaparecer depois dos primeiros 5 minutos.',
  ],

  // ── Quando detecta cansaço/baixa energia ──
  lowEnergy: [
    'Seu nível de energia parece baixo hoje. Que tal uma revisão leve em vez de conteúdo novo?',
    'Dias de baixa energia são ótimos para revisar flashcards. Menos esforço, mesmo resultado.',
    'Respeite seu corpo. Uma sessão curta e focada vale mais que horas forçando.',
    'Talvez hoje seja dia de descansar. Estudar esgotado raramente é produtivo.',
    'Quando a energia está baixa, mudança de formato ajuda. Que tal assistir uma aula em vez de ler?',
  ],

  // ── Quando detecta desânimo ──
  discouraged: [
    'Aprender é difícil mesmo. Mas cada minuto que você dedica está construindo algo.',
    'Dificuldade não significa incapacidade. Significa que você está tentando algo que importa.',
    'Olhe para trás — você já aprendeu coisas que antes pareciam impossíveis. Essa também vai passar.',
    'Ninguém aprende em linha reta. Os momentos difíceis são parte do processo.',
    'Hoje pode ser difícil, mas amanhã você vai se agradecer por não ter desistido.',
  ],

  // ── Quando conquista algo ──
  achievement: [
    'Isso foi incrível. Seu esforço está aparecendo nos resultados.',
    'Parabéns! Cada conquista é prova de que seu método está funcionando.',
    'Você merece reconhecer o progresso. Não é pouca coisa o que você fez.',
    'Consistência gera resultados. E você está sendo consistente.',
  ],

  // ── Quando está em sequência (streak) ──
  streak: [
    'dias seguidos estudando. Essa consistência é o que separa quem aprende de quem apenas tenta.',
    'dias de sequência! Seu cérebro agradece a regularidade.',
    'dias seguidos. Isso não é sorte — é disciplina. Continue assim.',
  ],

  // ── Insights baseados em dados ──
  insight: [
    'Percebi que você rende mais {period}. Que tal concentrar as matérias difíceis nesse horário?',
    'Quando você dorme mais de {hours}h, seu foco no dia seguinte melhora bastante.',
    'Suas sessões de {subject} têm sido mais curtas ultimamente. Quer falar sobre isso?',
    'Você tende a pausar mais depois de {minutes} minutos. Que tal sessões mais curtas?',
    'Parece que {subject} precisa de mais atenção. A última revisão foi há {days} dias.',
  ],

  // ── Saudações com contexto ──
  greetingMorning: [
    'Manhã é ótima para matérias que exigem mais concentração.',
    'Um café e uma boa sessão de estudo. O dia começou bem.',
    'Seu cérebro está fresco agora. Aproveite para o que é mais difícil.',
  ],

  greetingAfternoon: [
    'Depois do almoço o foco pode cair. Que tal começar com algo mais leve?',
    'Boa tarde. Se a energia estiver baixa, revisão é uma boa opção.',
    'Metade do dia já passou. Ainda dá tempo de uma boa sessão.',
  ],

  greetingEvening: [
    'À noite, revisão e flashcards funcionam melhor que conteúdo novo.',
    'Antes de dormir, uma revisão leve ajuda a consolidar o que estudou hoje.',
    'Se ainda tem energia, uma sessão curta pode fechar bem o dia.',
  ],

  greetingLateNight: [
    'Estudar até tarde pode parecer produtivo, mas o sono é essencial para a memória.',
    'Se ainda está acordado, que tal apenas revisar notas em vez de conteúdo novo?',
    'Considere descansar. O que você estudou hoje precisa do sono para ser consolidado.',
  ],
};

/**
 * Retorna uma mensagem aleatória de uma categoria.
 * Evita repetir a última mensagem mostrada.
 */
let lastMessageIndex = {};

export function getMessage(category, replacements = {}) {
  const pool = messages[category];
  if (!pool || pool.length === 0) return '';

  let index;
  do {
    index = Math.floor(Math.random() * pool.length);
  } while (pool.length > 1 && index === lastMessageIndex[category]);

  lastMessageIndex[category] = index;

  let message = pool[index];

  // Replace placeholders
  Object.entries(replacements).forEach(([key, value]) => {
    message = message.replace(`{${key}}`, value);
  });

  return message;
}

/**
 * Retorna mensagem de saudação baseada no sub-período.
 */
export function getGreeting(subPeriod) {
  const map = {
    'morning': 'greetingMorning',
    'afternoon-early': 'greetingAfternoon',
    'afternoon': 'greetingAfternoon',
    'evening': 'greetingEvening',
    'late-night': 'greetingLateNight',
  };
  return getMessage(map[subPeriod] || 'greetingMorning');
}

/**
 * Retorna mensagem de streak formatada.
 */
export function getStreakMessage(days) {
  if (days < 2) return '';
  const msg = getMessage('streak');
  return `${days} ${msg}`;
}

export default messages;
