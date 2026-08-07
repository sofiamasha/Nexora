/**
 * aiEngine — Motor de Inteligência Artificial do Learning OS.
 *
 * Analisa dados do estudante e gera insights, perfil de aprendizagem
 * e sugestões proativas. Não usa LLM — é um motor de regras inteligente
 * que interpreta padrões nos dados locais.
 */

/**
 * Analisa as sessões de estudo e retorna insights sobre performance.
 */
export function analyzeStudyPatterns(sessions, journalEntries) {
  if (!sessions || sessions.length < 3) return null;

  const patterns = {
    bestHour: null,
    worstHour: null,
    avgSessionDuration: 0,
    avgFocusScore: 0,
    totalHours: 0,
    sessionsPerDay: {},
    focusByHour: {},
    pauseFrequency: 0,
    commonPauseReasons: [],
    productivityTrend: 'stable',
  };

  // Aggregate sessions by hour
  const hourBuckets = {};
  let totalPauses = 0;
  const pauseReasonCounts = {};

  sessions.forEach(session => {
    const hour = session.startedAt ? new Date(session.startedAt).getHours() : null;
    if (hour !== null) {
      if (!hourBuckets[hour]) hourBuckets[hour] = { totalFocus: 0, count: 0, totalDuration: 0 };
      hourBuckets[hour].totalFocus += session.focusScore || 0;
      hourBuckets[hour].totalDuration += session.duration || 0;
      hourBuckets[hour].count++;
    }

    patterns.totalHours += (session.duration || 0) / 3600;
    totalPauses += session.pauseCount || 0;

    if (session.pauseReasons) {
      session.pauseReasons.forEach(pr => {
        const reason = pr.reason || 'Desconhecido';
        pauseReasonCounts[reason] = (pauseReasonCounts[reason] || 0) + 1;
      });
    }

    // Group by date
    const dateStr = session.startedAt ? session.startedAt.split('T')[0] : null;
    if (dateStr) {
      if (!patterns.sessionsPerDay[dateStr]) patterns.sessionsPerDay[dateStr] = 0;
      patterns.sessionsPerDay[dateStr]++;
    }
  });

  // Find best/worst hours
  let bestScore = -1, worstScore = Infinity;
  Object.entries(hourBuckets).forEach(([hour, data]) => {
    const avgFocus = data.totalFocus / data.count;
    patterns.focusByHour[hour] = avgFocus;
    if (avgFocus > bestScore && data.count >= 2) { bestScore = avgFocus; patterns.bestHour = parseInt(hour); }
    if (avgFocus < worstScore && data.count >= 2) { worstScore = avgFocus; patterns.worstHour = parseInt(hour); }
  });

  // Averages
  patterns.avgSessionDuration = sessions.reduce((s, ses) => s + (ses.duration || 0), 0) / sessions.length;
  patterns.avgFocusScore = sessions.reduce((s, ses) => s + (ses.focusScore || 0), 0) / sessions.length;
  patterns.pauseFrequency = totalPauses / sessions.length;

  // Common pause reasons
  patterns.commonPauseReasons = Object.entries(pauseReasonCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([reason, count]) => ({ reason, count }));

  // Productivity trend (last 7 sessions vs previous 7)
  if (sessions.length >= 14) {
    const recent = sessions.slice(0, 7).reduce((s, ses) => s + (ses.focusScore || 0), 0) / 7;
    const previous = sessions.slice(7, 14).reduce((s, ses) => s + (ses.focusScore || 0), 0) / 7;
    if (recent > previous + 5) patterns.productivityTrend = 'improving';
    else if (recent < previous - 5) patterns.productivityTrend = 'declining';
  }

  // Correlate with journal entries (sleep influence)
  if (journalEntries && journalEntries.length >= 3) {
    const sleepCorrelation = analyzeSleepCorrelation(sessions, journalEntries);
    patterns.sleepInfluence = sleepCorrelation;
  }

  return patterns;
}

/**
 * Correlaciona sono com performance no dia seguinte.
 */
function analyzeSleepCorrelation(sessions, entries) {
  const dayData = {};

  entries.forEach(entry => {
    if (entry.date) {
      dayData[entry.date] = { sleep: entry.sleepHours, energy: entry.energy, mood: entry.mood };
    }
  });

  let goodSleepFocus = [], badSleepFocus = [];

  sessions.forEach(session => {
    const dateStr = session.startedAt ? session.startedAt.split('T')[0] : null;
    if (dateStr && dayData[dateStr]) {
      const sleep = dayData[dateStr].sleep || 7;
      if (sleep >= 7) goodSleepFocus.push(session.focusScore || 0);
      else badSleepFocus.push(session.focusScore || 0);
    }
  });

  const avgGood = goodSleepFocus.length > 0 ? goodSleepFocus.reduce((a, b) => a + b, 0) / goodSleepFocus.length : null;
  const avgBad = badSleepFocus.length > 0 ? badSleepFocus.reduce((a, b) => a + b, 0) / badSleepFocus.length : null;

  return { avgFocusWithGoodSleep: avgGood, avgFocusWithBadSleep: avgBad, significant: avgGood !== null && avgBad !== null && Math.abs(avgGood - avgBad) > 8 };
}

/**
 * Analisa matérias e identifica as que precisam de atenção.
 */
export function analyzeSubjects(subjects, sessions) {
  if (!subjects || subjects.length === 0) return [];

  return subjects.map(subject => {
    const subjectSessions = sessions.filter(s => s.subjectId === subject.id);
    const totalTime = subjectSessions.reduce((sum, s) => sum + (s.duration || 0), 0) / 3600;

    const lastSession = subjectSessions.length > 0
      ? new Date(subjectSessions[0].startedAt || subjectSessions[0].createdAt)
      : null;
    const daysSinceLastStudy = lastSession
      ? Math.floor((Date.now() - lastSession.getTime()) / (1000 * 60 * 60 * 24))
      : null;

    const avgFocus = subjectSessions.length > 0
      ? subjectSessions.reduce((s, ses) => s + (ses.focusScore || 0), 0) / subjectSessions.length
      : 0;

    let status = 'normal';
    if (daysSinceLastStudy === null || daysSinceLastStudy > 7) status = 'forgotten';
    else if (avgFocus < 50) status = 'struggling';
    else if (avgFocus > 80 && totalTime > 5) status = 'mastered';

    return {
      ...subject,
      totalStudyHours: totalTime,
      daysSinceLastStudy,
      avgFocusScore: Math.round(avgFocus),
      sessionCount: subjectSessions.length,
      status,
    };
  });
}

/**
 * Gera o Perfil de Aprendizagem — texto escrito como um mentor inteligente.
 */
export function generateLearningProfile(patterns, subjects, journalEntries, userName = '') {
  if (!patterns) {
    return {
      summary: 'Ainda estou te conhecendo. Continue estudando e registrando seu diário para que eu possa entender seus padrões de aprendizagem.',
      traits: [],
      recommendations: [],
    };
  }

  const traits = [];
  const recommendations = [];
  const paragraphs = [];

  const nameStr = userName ? `${userName}` : 'Você';

  // Best time analysis
  if (patterns.bestHour !== null) {
    const period = patterns.bestHour < 12 ? 'manhã' : patterns.bestHour < 18 ? 'tarde' : 'noite';
    const hourStr = `${patterns.bestHour}h`;
    traits.push({ label: 'Melhor horário', value: `${period} (${hourStr})`, icon: 'clock' });
    paragraphs.push(`${nameStr} aprende melhor pela ${period}, especialmente por volta das ${hourStr}. Nesse horário, seu foco é significativamente mais alto.`);
  }

  // Session duration preference
  if (patterns.avgSessionDuration > 0) {
    const mins = Math.round(patterns.avgSessionDuration / 60);
    if (mins < 25) {
      traits.push({ label: 'Estilo', value: 'Sessões curtas', icon: 'zap' });
      paragraphs.push(`${nameStr} rende mais em sessões curtas de ${mins} minutos. Isso é positivo — intervalos frequentes ajudam na consolidação da memória.`);
    } else if (mins > 50) {
      traits.push({ label: 'Estilo', value: 'Foco profundo', icon: 'brain' });
      paragraphs.push(`${nameStr} consegue manter sessões longas de ${mins} minutos em média. Isso indica boa capacidade de concentração profunda.`);
    } else {
      traits.push({ label: 'Duração ideal', value: `${mins}min`, icon: 'timer' });
      paragraphs.push(`Suas sessões duram em média ${mins} minutos, um equilíbrio saudável entre foco e descanso.`);
    }
  }

  // Focus score
  if (patterns.avgFocusScore > 0) {
    const quality = patterns.avgFocusScore > 80 ? 'excelente' : patterns.avgFocusScore > 60 ? 'bom' : 'em desenvolvimento';
    traits.push({ label: 'Qualidade de foco', value: `${Math.round(patterns.avgFocusScore)}% (${quality})`, icon: 'target' });
  }

  // Pause patterns
  if (patterns.pauseFrequency > 2) {
    recommendations.push('Você pausa com frequência durante as sessões. Experimente técnicas de foco progressivo — comece com 15min e aumente gradualmente.');
  }

  // Sleep influence
  if (patterns.sleepInfluence?.significant) {
    const diff = Math.round(patterns.sleepInfluence.avgFocusWithGoodSleep - patterns.sleepInfluence.avgFocusWithBadSleep);
    traits.push({ label: 'Sensibilidade ao sono', value: `Alta (+${diff}% com bom sono)`, icon: 'moon' });
    paragraphs.push(`O sono tem um impacto significativo no seu desempenho. Quando você dorme 7h ou mais, seu foco aumenta em média ${diff}%.`);
    recommendations.push('Priorize dormir pelo menos 7h antes de dias com matérias mais difíceis.');
  }

  // Productivity trend
  if (patterns.productivityTrend === 'improving') {
    paragraphs.push('Sua produtividade está em tendência de alta. O esforço está gerando resultados visíveis.');
  } else if (patterns.productivityTrend === 'declining') {
    paragraphs.push('Percebi uma leve queda na produtividade recente. Isso pode ser natural — considere ajustar a intensidade dos estudos ou fazer pausas mais longas.');
    recommendations.push('Considere um dia de descanso completo para recuperar a energia mental.');
  }

  // Worst hour
  if (patterns.worstHour !== null) {
    const period = patterns.worstHour < 12 ? 'manhã' : patterns.worstHour < 18 ? 'tarde' : 'noite';
    paragraphs.push(`Evite sessões longas depois das ${patterns.worstHour}h — seu rendimento cai significativamente nesse horário.`);
  }

  // Common distractions
  if (patterns.commonPauseReasons.length > 0) {
    const topReason = patterns.commonPauseReasons[0].reason;
    paragraphs.push(`A principal causa de interrupção nas suas sessões é: "${topReason}". Identificar esse padrão é o primeiro passo para minimizá-lo.`);
  }

  // Total hours
  if (patterns.totalHours > 0) {
    traits.push({ label: 'Total estudado', value: `${patterns.totalHours.toFixed(1)}h`, icon: 'book' });
  }

  return {
    summary: paragraphs.join(' '),
    traits,
    recommendations,
  };
}

/**
 * Gera sugestões proativas baseadas no estado atual.
 */
export function generateProactiveInsights(patterns, subjectAnalysis, journalEntries) {
  const insights = [];

  // Forgotten subjects
  if (subjectAnalysis) {
    const forgotten = subjectAnalysis.filter(s => s.status === 'forgotten');
    if (forgotten.length > 0) {
      insights.push({
        type: 'warning',
        priority: 'high',
        title: `${forgotten.length} matéria${forgotten.length > 1 ? 's' : ''} sem revisão`,
        message: `${forgotten.map(s => s.name).join(', ')} ${forgotten.length > 1 ? 'estão' : 'está'} sem estudo há mais de 7 dias. A curva de esquecimento age rápido.`,
        action: 'Agendar revisão',
        subjectIds: forgotten.map(s => s.id),
      });
    }

    const struggling = subjectAnalysis.filter(s => s.status === 'struggling');
    if (struggling.length > 0) {
      insights.push({
        type: 'attention',
        priority: 'medium',
        title: `${struggling[0].name} precisa de atenção`,
        message: `Seu foco em ${struggling[0].name} tem sido baixo (${struggling[0].avgFocusScore}%). Talvez mudar o formato de estudo ajude.`,
        action: 'Ver sugestões',
      });
    }
  }

  // Low energy trend
  if (journalEntries && journalEntries.length >= 3) {
    const recent = journalEntries.slice(0, 3);
    const avgEnergy = recent.reduce((s, e) => s + (e.energy || 3), 0) / recent.length;
    if (avgEnergy < 2.5) {
      insights.push({
        type: 'care',
        priority: 'high',
        title: 'Sua energia está baixa',
        message: 'Nos últimos dias, sua energia ficou abaixo do normal. Descanso ativo pode ser mais produtivo que forçar o estudo.',
        action: 'Ver recomendações',
      });
    }
  }

  // Productivity pattern
  if (patterns) {
    if (patterns.bestHour !== null) {
      const now = new Date().getHours();
      if (Math.abs(now - patterns.bestHour) <= 1) {
        insights.push({
          type: 'opportunity',
          priority: 'medium',
          title: 'Seu melhor horário é agora',
          message: `Esse é o horário em que você costuma ter o melhor rendimento. Aproveite para matérias mais desafiadoras.`,
          action: 'Iniciar sessão',
        });
      }
    }

    if (patterns.productivityTrend === 'improving') {
      insights.push({
        type: 'positive',
        priority: 'low',
        title: 'Produtividade em alta',
        message: 'Seu rendimento está melhorando consistentemente. Continue nesse ritmo.',
      });
    }
  }

  // Sort by priority
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  return insights.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}

/**
 * Gera mensagem de radar para alertas do sistema.
 */
export function generateRadarAlerts(subjects, sessions, journalEntries, calendarEvents = []) {
  const alerts = [];
  const now = new Date();

  // Upcoming exams
  calendarEvents
    .filter(e => e.type === 'exam' && new Date(e.date) > now)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3)
    .forEach(exam => {
      const daysUntil = Math.ceil((new Date(exam.date) - now) / (1000 * 60 * 60 * 24));
      if (daysUntil <= 7) {
        alerts.push({
          type: 'exam',
          severity: daysUntil <= 2 ? 'critical' : 'warning',
          title: exam.title,
          message: `Prova em ${daysUntil} dia${daysUntil > 1 ? 's' : ''}`,
          daysUntil,
          subjectId: exam.subjectId,
        });
      }
    });

  // Accumulated content
  const subjectAnalysis = analyzeSubjects(subjects, sessions);
  const forgotten = subjectAnalysis.filter(s => s.daysSinceLastStudy !== null && s.daysSinceLastStudy > 5);
  if (forgotten.length >= 3) {
    alerts.push({
      type: 'accumulation',
      severity: 'warning',
      title: 'Conteúdo acumulando',
      message: `${forgotten.length} matérias estão há mais de 5 dias sem revisão. Isso pode dificultar sua preparação.`,
    });
  }

  // Study overload (too many hours without rest)
  const recentSessions = sessions.filter(s => {
    const d = new Date(s.startedAt || s.createdAt);
    return (now - d) < 3 * 24 * 60 * 60 * 1000;
  });
  const recentHours = recentSessions.reduce((sum, s) => sum + (s.duration || 0), 0) / 3600;
  if (recentHours > 15) {
    alerts.push({
      type: 'overload',
      severity: 'info',
      title: 'Muitas horas seguidas',
      message: `Você estudou ${recentHours.toFixed(1)}h nos últimos 3 dias. Descanso é parte do aprendizado.`,
    });
  }

  // Productivity drop
  if (sessions.length >= 10) {
    const recent5 = sessions.slice(0, 5).reduce((s, ses) => s + (ses.focusScore || 0), 0) / 5;
    const previous5 = sessions.slice(5, 10).reduce((s, ses) => s + (ses.focusScore || 0), 0) / 5;
    if (recent5 < previous5 - 10) {
      alerts.push({
        type: 'decline',
        severity: 'info',
        title: 'Queda de rendimento',
        message: `Seu foco médio caiu de ${Math.round(previous5)}% para ${Math.round(recent5)}%. Pode ser hora de ajustar o ritmo.`,
      });
    }
  }

  return alerts.sort((a, b) => {
    const order = { critical: 0, warning: 1, info: 2 };
    return order[a.severity] - order[b.severity];
  });
}
