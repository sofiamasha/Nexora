import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, VolumeX, X, Send, Sparkles, Brain, Radio } from 'lucide-react';
import { voiceAI } from '../../services/voiceAI';
import { useUserStore } from '../../stores/userStore';
import { useStudyStore } from '../../stores/studyStore';
import { useCalendarStore } from '../../stores/calendarStore';
import './VoiceAssistantModal.css';

export function VoiceAssistantModal({ isOpen, onClose }) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [inputText, setInputText] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const name = useUserStore(s => s.name);
  const getTotalHoursThisWeek = useStudyStore(s => s.getTotalHoursThisWeek);
  const getStreak = useStudyStore(s => s.getStreak);
  const subjects = useUserStore(s => s.subjects);
  const events = useCalendarStore(s => s.events);

  useEffect(() => {
    if (isOpen) {
      const welcome = `Olá ${name || 'Estudante'}! Sou sua assistente por voz Nexora. Como posso ajudar seu aprendizado hoje?`;
      setResponse(welcome);
      if (voiceEnabled) {
        voiceAI.speak(welcome, () => setIsSpeaking(true), () => setIsSpeaking(false));
      }
    } else {
      voiceAI.stopSpeaking();
      voiceAI.stopListening();
      setIsSpeaking(false);
      setIsListening(false);
    }
  }, [isOpen, name, voiceEnabled]);

  if (!isOpen) return null;

  const handleQuery = (text) => {
    if (!text.trim()) return;
    setTranscript(text);
    setInputText('');

    const contextData = {
      userName: name || 'Estudante',
      streak: getStreak(),
      totalHours: getTotalHoursThisWeek(),
      nextExam: events.find(e => e.type === 'exam'),
      subjectsCount: subjects.length
    };

    const aiReply = voiceAI.processQuery(text, contextData);
    setResponse(aiReply);

    if (voiceEnabled) {
      voiceAI.speak(
        aiReply,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false),
        () => setIsSpeaking(false)
      );
    }
  };

  const toggleListen = () => {
    if (isListening) {
      voiceAI.stopListening();
      setIsListening(false);
    } else {
      voiceAI.stopSpeaking();
      setIsSpeaking(false);
      setIsListening(true);
      setTranscript('Escutando...');

      voiceAI.listen(
        (recognizedText) => {
          setIsListening(false);
          handleQuery(recognizedText);
        },
        (err) => {
          setIsListening(false);
          console.warn('Voice error fallback:', err);
          // Fallback simulation text so it never breaks
          handleQuery('Resumo dos meus estudos');
        }
      );
    }
  };

  const quickPrompts = [
    'Resumo dos meus estudos',
    'O que devo estudar agora?',
    'Status da minha graduação',
    'Quando é minha próxima prova?'
  ];

  return (
    <AnimatePresence>
      <div className="voice-modal-overlay">
        <motion.div
          className="voice-modal glass-card"
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          {/* Header */}
          <div className="voice-modal__header">
            <div className="voice-modal__title-tag">
              <Sparkles size={18} className="voice-modal__sparkle" />
              <span>IA por Voz Nexora</span>
            </div>
            <div className="voice-modal__header-actions">
              <button
                className="voice-modal__icon-btn"
                onClick={() => {
                  setVoiceEnabled(!voiceEnabled);
                  if (isSpeaking) voiceAI.stopSpeaking();
                }}
                title={voiceEnabled ? 'Mutar áudio' : 'Ativar áudio'}
              >
                {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              <button className="voice-modal__icon-btn" onClick={onClose} title="Fechar">
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Central Animated Orb */}
          <div className="voice-modal__orb-container">
            <div className={`voice-orb ${isSpeaking ? 'speaking' : ''} ${isListening ? 'listening' : ''}`}>
              <div className="voice-orb__ring voice-orb__ring--1" />
              <div className="voice-orb__ring voice-orb__ring--2" />
              <div className="voice-orb__core">
                <Brain size={36} className="voice-orb__icon" />
              </div>
            </div>

            {/* Waveform Equalizer animation */}
            <div className="voice-modal__waves">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(bar => (
                <span
                  key={bar}
                  className={`voice-bar ${isSpeaking || isListening ? 'active' : ''}`}
                  style={{ animationDelay: `${bar * 0.12}s` }}
                />
              ))}
            </div>

            <span className="voice-modal__status">
              {isListening ? 'Escutando seu voz...' : isSpeaking ? 'Falando resposta...' : 'Aguardando seu comando'}
            </span>
          </div>

          {/* Response Box */}
          <div className="voice-modal__chat-box">
            {transcript && (
              <div className="voice-modal__user-query">
                <Radio size={14} />
                <span>"{transcript}"</span>
              </div>
            )}

            <div className="voice-modal__ai-response">
              <p>{response}</p>
            </div>
          </div>

          {/* Quick Prompts */}
          <div className="voice-modal__prompts">
            {quickPrompts.map((p, i) => (
              <button key={i} className="voice-modal__prompt-btn" onClick={() => handleQuery(p)}>
                {p}
              </button>
            ))}
          </div>

          {/* Controls / Inputs */}
          <div className="voice-modal__controls">
            <button
              className={`voice-modal__mic-btn ${isListening ? 'listening' : ''} press-scale`}
              onClick={toggleListen}
              title="Alternar Microfone"
            >
              {isListening ? <MicOff size={24} /> : <Mic size={24} />}
            </button>

            <div className="voice-modal__input-wrap">
              <input
                type="text"
                placeholder="Ou digite sua pergunta aqui..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleQuery(inputText)}
              />
              <button
                className="voice-modal__send-btn"
                onClick={() => handleQuery(inputText)}
                disabled={!inputText.trim()}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
