import { useState, useEffect, useCallback } from 'react';

/**
 * Detecta o período do dia e retorna informações contextuais.
 * Atualiza automaticamente a cada minuto.
 */
export function useTimeOfDay() {
  const getTimeInfo = useCallback(() => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    // Morning: 06:00–17:59 | Night: 18:00–05:59
    const period = (hours >= 6 && hours < 18) ? 'morning' : 'night';

    // Sub-periods for more contextual greetings
    let subPeriod;
    if (hours >= 5 && hours < 12) subPeriod = 'morning';
    else if (hours >= 12 && hours < 14) subPeriod = 'afternoon-early';
    else if (hours >= 14 && hours < 18) subPeriod = 'afternoon';
    else if (hours >= 18 && hours < 21) subPeriod = 'evening';
    else subPeriod = 'late-night';

    // Greeting based on sub-period
    const greetings = {
      'morning': 'Bom dia',
      'afternoon-early': 'Boa tarde',
      'afternoon': 'Boa tarde',
      'evening': 'Boa noite',
      'late-night': 'Boa noite',
    };

    return {
      period,
      subPeriod,
      hours,
      minutes,
      greeting: greetings[subPeriod],
      isLateNight: hours >= 23 || hours < 5,
    };
  }, []);

  const [timeInfo, setTimeInfo] = useState(getTimeInfo);

  useEffect(() => {
    // Update every minute
    const interval = setInterval(() => {
      setTimeInfo(getTimeInfo());
    }, 60_000);

    return () => clearInterval(interval);
  }, [getTimeInfo]);

  return timeInfo;
}
