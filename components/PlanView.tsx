
import React from 'react';
import { ArrowLeft, CheckCircle2, Circle, Clock, BookOpen, AlertCircle } from 'lucide-react';
import { StudyPlan } from '../types';

interface PlanViewProps {
  plan: StudyPlan;
  onBack: () => void;
  onToggleTask: (taskId: string) => void;
}

const PlanView: React.FC<PlanViewProps> = ({ plan, onBack, onToggleTask }) => {
  const completedCount = plan.tasks.filter(t => t.completed).length;
  const progress = Math.round((completedCount / plan.tasks.length) * 100);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>
        
        <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200 flex items-center gap-6 shadow-sm">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase">Overall Progress</span>
            <span className="text-xl font-bold text-slate-800">{progress}%</span>
          </div>
          <div className="h-10 w-[1px] bg-slate-100" />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase">Days Left</span>
            <span className="text-xl font-bold text-indigo-600">
              {Math.max(0, Math.ceil((new Date(plan.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)))}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100">
            <h2 className="text-3xl font-bold mb-2">{plan.subject}</h2>
            <p className="text-indigo-100 opacity-80 mb-6">Expertly curated AI path to mastery.</p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl">
                <Clock className="w-6 h-6" />
                <div>
                  <p className="text-xs text-indigo-100/70 font-bold uppercase">Daily Target</p>
                  <p className="font-semibold">{plan.dailyHours} Hours Effort</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl">
                <BookOpen className="w-6 h-6" />
                <div>
                  <p className="text-xs text-indigo-100/70 font-bold uppercase">Total Topics</p>
                  <p className="font-semibold">{plan.tasks.length} Modules</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-indigo-600" />
              Pro Study Tips
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0" />
                Take a 5-minute break every 25 minutes (Pomodoro technique).
              </li>
              <li className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0" />
                Review the previous day's topics for 10 minutes before starting new ones.
              </li>
              <li className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0" />
                Stay hydrated and ensure you get at least 7 hours of sleep.
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Timeline */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-slate-800">Learning Roadmap</h3>
              <span className="text-sm font-medium text-slate-500">{completedCount}/{plan.tasks.length} Tasks Completed</span>
            </div>
            
            <div className="p-2">
              {plan.tasks.map((task, idx) => (
                <div 
                  key={task.id}
                  onClick={() => onToggleTask(task.id)}
                  className={`group flex items-start gap-4 p-5 rounded-2xl cursor-pointer transition-all ${
                    task.completed 
                      ? 'bg-emerald-50/50' 
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="mt-1">
                    {task.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-300 group-hover:text-indigo-400 transition-colors" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Day {task.day}</span>
                      <span className="text-xs font-semibold text-slate-400">{task.durationMinutes} mins</span>
                    </div>
                    <h4 className={`text-lg font-bold transition-all ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                      {task.topic}
                    </h4>
                    {task.subtopics && task.subtopics.length > 0 && !task.completed && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {task.subtopics.map((sub, sIdx) => (
                          <span key={sIdx} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase">
                            {sub}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanView;
