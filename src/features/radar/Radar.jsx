import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, BellRing, Brain, ShieldAlert, Zap } from 'lucide-react';
import { useAiStore } from '../../stores/aiStore';
import { Card } from '../../design-system/components/Card/Card';
import './Radar.css';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export function Radar() {
  const { runAnalysis, alerts, insights, lastAnalysis } = useAiStore();
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    // Força uma análise ao abrir o radar
    setIsScanning(true);
    const t = setTimeout(() => {
      runAnalysis();
      setIsScanning(false);
    }, 1500);
    return () => clearTimeout(t);
  }, [runAnalysis]);

  const allItems = [...alerts.map(a => ({...a, isAlert: true})), ...insights];

  return (
    <div className="radar fade-slide-in">
      <header className="radar__header">
        <div className="radar__title-wrap">
          <div className="radar__icon">
            <Target size={32} />
            <div className={`radar__pulse ${isScanning ? 'radar__pulse--active' : ''}`} />
          </div>
          <div>
            <h1 className="radar__title">Radar do Sistema</h1>
            <p className="radar__subtitle">
              Monitoramento ativo de prazos, performance e oportunidades.
            </p>
          </div>
        </div>
      </header>

      <div className="radar__content">
        {isScanning ? (
          <div className="radar__scanning">
            <div className="radar__scanner-ring" />
            <p>Analisando seus dados locais...</p>
          </div>
        ) : (
          <div className="radar__grid">
            <AnimatePresence>
              {allItems.length === 0 ? (
                <motion.div {...fadeUp} className="radar__empty">
                  <ShieldAlert size={48} className="radar__empty-icon" />
                  <p>Radar limpo. Tudo sob controle.</p>
                </motion.div>
              ) : (
                allItems.map((item, idx) => (
                  <motion.div key={idx} {...fadeUp} transition={{ delay: idx * 0.1 }}>
                    <Card 
                      variant="glass" 
                      className={`radar-item radar-item--${item.isAlert ? item.severity : item.type}`}
                    >
                      <div className="radar-item__icon-wrap">
                        {item.isAlert ? <BellRing size={24} /> : <Zap size={24} />}
                      </div>
                      <div className="radar-item__content">
                        <h3 className="radar-item__title">{item.title}</h3>
                        <p className="radar-item__message">{item.message}</p>
                      </div>
                    </Card>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
