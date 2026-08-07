import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, AlertCircle, FileText } from 'lucide-react';
import { useCalendarStore } from '../../stores/calendarStore';
import { useUserStore } from '../../stores/userStore';
import { Card } from '../../design-system/components/Card/Card';
import { Button } from '../../design-system/components/Button/Button';
import './Calendar.css';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Calendar() {
  const { events } = useCalendarStore();
  const subjects = useUserStore((s) => s.subjects);
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

  const getDayEvents = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date.startsWith(dateStr));
  };

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) days.push(<div key={`empty-${i}`} className="calendar__day calendar__day--empty" />);
  for (let d = 1; d <= daysInMonth; d++) {
    const dayEvents = getDayEvents(d);
    days.push(
      <div key={d} className={`calendar__day ${dayEvents.length > 0 ? 'calendar__day--has-events' : ''}`}>
        <span className="calendar__day-number">{d}</span>
        {dayEvents.length > 0 && (
          <div className="calendar__day-indicators">
            {dayEvents.map(e => {
              const subject = subjects.find(s => s.id === e.subjectId);
              const color = subject?.color || 'var(--primary-500)';
              return <span key={e.id} className="calendar__indicator" style={{ background: color }} title={e.title} />;
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="calendar fade-slide-in">
      <header className="calendar__header">
        <div>
          <h1 className="calendar__title">Calendário Acadêmico</h1>
          <p className="calendar__subtitle">Visão panorâmica de provas e entregas.</p>
        </div>
        <Button variant="primary" leftIcon={<Plus size={18} />}>Adicionar Evento</Button>
      </header>

      <div className="calendar__layout">
        
        {/* Month View */}
        <Card variant="glass" padding="large" className="calendar__grid-card">
          <div className="calendar__controls">
            <h2 className="calendar__month-title">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <div className="calendar__nav">
              <button onClick={prevMonth} className="calendar__nav-btn"><ChevronLeft size={20} /></button>
              <button onClick={nextMonth} className="calendar__nav-btn"><ChevronRight size={20} /></button>
            </div>
          </div>

          <div className="calendar__grid">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
              <div key={d} className="calendar__weekday">{d}</div>
            ))}
            {days}
          </div>
        </Card>

        {/* Upcoming Events sidebar */}
        <div className="calendar__sidebar">
          <h3 className="calendar__sidebar-title">Próximos Eventos</h3>
          <div className="calendar__events-list">
            {events.length === 0 ? (
              <p className="calendar__empty">Nenhum evento próximo.</p>
            ) : (
              events.map((e) => {
                const subject = subjects.find(s => s.id === e.subjectId);
                const isExam = e.type === 'exam';
                return (
                  <motion.div key={e.id} variants={fadeUp} initial="initial" animate="animate" className="calendar__event-card hover-lift">
                    <div className="calendar__event-icon" style={{ color: subject?.color || 'var(--primary-500)' }}>
                      {isExam ? <AlertCircle size={20} /> : <FileText size={20} />}
                    </div>
                    <div className="calendar__event-info">
                      <h4 className="calendar__event-title">{e.title}</h4>
                      <p className="calendar__event-meta">
                        {new Date(e.date).toLocaleDateString('pt-BR')} • {subject?.name || 'Geral'}
                      </p>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
