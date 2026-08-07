import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, Plus, Trash2, CalendarDays } from 'lucide-react';
import { usePlannerStore } from '../../stores/plannerStore';
import { useUserStore } from '../../stores/userStore';
import { Button } from '../../design-system/components/Button/Button';
import './Planner.css';

const fadeUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
};

export function Planner() {
  const { tasks, toggleTask, removeTask, addTask } = usePlannerStore();
  const subjects = useUserStore(s => s.subjects);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const pendingTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask({ title: newTaskTitle, priority: 'medium' });
    setNewTaskTitle('');
  };

  return (
    <div className="planner fade-slide-in">
      <header className="planner__header">
        <div>
          <h1 className="planner__title">Planner de Estudos</h1>
          <p className="planner__subtitle">Gerencie suas tarefas e listas de exercícios.</p>
        </div>
      </header>

      <div className="planner__content">
        <form className="planner__add-form" onSubmit={handleAdd}>
          <input 
            type="text" 
            className="planner__input" 
            placeholder="O que precisa ser feito?" 
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
          />
          <Button variant="primary" type="submit" leftIcon={<Plus size={18} />}>Adicionar</Button>
        </form>

        <div className="planner__lists">
          <div className="planner__list-section">
            <h3 className="planner__list-title">A fazer ({pendingTasks.length})</h3>
            <div className="planner__task-list">
              <AnimatePresence>
                {pendingTasks.map(task => (
                  <motion.div key={task.id} {...fadeUp} className="planner__task planner__task--pending">
                    <button className="planner__task-check" onClick={() => toggleTask(task.id)}>
                      <Circle size={24} />
                    </button>
                    <span className="planner__task-title">{task.title}</span>
                    <button className="planner__task-delete" onClick={() => removeTask(task.id)}>
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="planner__list-section">
            <h3 className="planner__list-title">Concluídas ({completedTasks.length})</h3>
            <div className="planner__task-list">
              <AnimatePresence>
                {completedTasks.map(task => (
                  <motion.div key={task.id} {...fadeUp} className="planner__task planner__task--completed">
                    <button className="planner__task-check" onClick={() => toggleTask(task.id)}>
                      <CheckCircle2 size={24} className="icon-completed" />
                    </button>
                    <span className="planner__task-title">{task.title}</span>
                    <button className="planner__task-delete" onClick={() => removeTask(task.id)}>
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
