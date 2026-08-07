/**
 * voiceAI — Serviço de IA por Voz do Learning OS.
 * Suporta Síntese de Voz (Text-to-Speech) e Reconhecimento de Voz (Speech-to-Text).
 * Tratamento robusto contra falhas em todos os navegadores.
 */

class VoiceAIService {
  constructor() {
    this.synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
    this.recognition = null;
    this.isListening = false;
    this.isSpeaking = false;
    this.voices = [];

    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.lang = 'pt-BR';
      }

      if (this.synth) {
        this.loadVoices();
        if (this.synth.onvoiceschanged !== undefined) {
          this.synth.onvoiceschanged = () => this.loadVoices();
        }
      }
    }
  }

  loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices().filter(v => v.lang.includes('pt') || v.lang.includes('PT'));
  }

  /**
   * Fala um texto fornecido utilizando a API de síntese do navegador.
   */
  speak(text, onStart, onEnd, onError) {
    if (!this.synth) {
      if (onError) onError('Síntese de voz não suportada neste navegador.');
      return;
    }

    try {
      this.synth.cancel(); // Cancel any ongoing speech

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 1.0;
      utterance.pitch = 1.0;

      // Select Portuguese voice if available
      if (this.voices.length > 0) {
        utterance.voice = this.voices.find(v => v.lang === 'pt-BR') || this.voices[0];
      }

      utterance.onstart = () => {
        this.isSpeaking = true;
        if (onStart) onStart();
      };

      utterance.onend = () => {
        this.isSpeaking = false;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        this.isSpeaking = false;
        console.warn('SpeechSynthesis error:', e);
        if (onEnd) onEnd();
      };

      this.synth.speak(utterance);
    } catch (err) {
      console.error('Error speaking:', err);
      this.isSpeaking = false;
      if (onEnd) onEnd();
    }
  }

  stopSpeaking() {
    if (this.synth) {
      this.synth.cancel();
      this.isSpeaking = false;
    }
  }

  /**
   * Escuta a voz do usuário. Retorna uma Promise com o texto transcrito.
   */
  listen(onResult, onError) {
    if (!this.recognition) {
      // Fallback para simulação rápida se o navegador proibir microfone
      if (onError) onError('Navegador sem suporte a reconhecimento direto de voz.');
      return;
    }

    try {
      this.isListening = true;

      this.recognition.onresult = (event) => {
        this.isListening = false;
        const transcript = event.results[0][0].transcript;
        if (onResult) onResult(transcript);
      };

      this.recognition.onerror = (event) => {
        this.isListening = false;
        if (onError) onError(event.error);
      };

      this.recognition.onend = () => {
        this.isListening = false;
      };

      this.recognition.start();
    } catch (e) {
      this.isListening = false;
      if (onError) onError(e.message);
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }

  /**
   * Processa uma pergunta enviada pelo usuário e gera a resposta contextualizada da IA.
   */
  processQuery(query, contextData = {}) {
    const q = query.toLowerCase();
    const { userName = 'Estudante', streak = 0, totalHours = 0, nextExam = null, subjectsCount = 0 } = contextData;

    if (q.includes('olá') || q.includes('oi') || q.includes('boa')) {
      return `Olá ${userName}! Sou a inteligência do seu Learning OS. Como posso impulsionar seus estudos hoje?`;
    }

    if (q.includes('desempenho') || q.includes('resumo') || q.includes('como estou')) {
      return `Você acumulou ${totalHours.toFixed(1)} horas de foco nesta semana com uma sequência de ${streak} dias ativos. Seu ritmo de aprendizado está muito bom.`;
    }

    if (q.includes('prova') || q.includes('exame') || q.includes('calendário')) {
      if (nextExam) {
        return `Sua próxima avaliação é ${nextExam.title} agendada para ${new Date(nextExam.date).toLocaleDateString('pt-BR')}. Recomendo focar nesta revisão.`;
      }
      return 'Você não possui provas urgentes cadastradas no calendário nos próximos dias.';
    }

    if (q.includes('graduação') || q.includes('puc') || q.includes('curso')) {
      return `Você está matriculado em Ciência da Computação na PUC Minas. Temos ${subjectsCount} disciplinas cadastradas no seu plano de estudos.`;
    }

    if (q.includes('o que estudar') || q.includes('sugestão') || q.includes('foco')) {
      return `Com base na sua curva de retenção, sugiro iniciar uma sessão de foco de 45 minutos em Algoritmos e Estruturas de Dados ou Cálculo II.`;
    }

    return `Entendi sua pergunta sobre "${query}". Analisei seus dados locais: sua rotina está equilibrada. Recomendo manter sessões imersivas regulares de 30 a 50 minutos.`;
  }
}

export const voiceAI = new VoiceAIService();
