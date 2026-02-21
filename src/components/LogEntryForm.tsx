import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { DOMAINS, TASK_TYPES, Domain, TaskType, DOMAIN_LABELS } from '../types';
import { cn } from '../lib/utils';
import { Save, Loader2 } from 'lucide-react';

export default function LogEntryForm({ onSuccess }: { onSuccess?: () => void }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [domain, setDomain] = useState<Domain>('Japanese');
  const [minutes, setMinutes] = useState<number>(60);
  const [taskType, setTaskType] = useState<TaskType>('Deep Work');
  const [notes, setNotes] = useState('');
  const [difficulty, setDifficulty] = useState(3);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      await addDoc(collection(db, 'logs'), {
        userId: user.uid,
        domain,
        minutes: Number(minutes),
        taskType,
        notes,
        difficulty,
        timestamp: serverTimestamp(),
        createdAt: new Date().toISOString()
      });
      setNotes('');
      setMinutes(60);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error adding document: ", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold font-mono text-gray-900">NEW_ENTRY</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-mono uppercase text-gray-500">Domain</label>
          <select 
            value={domain} 
            onChange={(e) => setDomain(e.target.value as Domain)}
            className="w-full p-2 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-black focus:border-transparent outline-none"
          >
            {DOMAINS.map(d => (
              <option key={d} value={d}>{DOMAIN_LABELS[d]}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono uppercase text-gray-500">Task Type</label>
          <select 
            value={taskType} 
            onChange={(e) => setTaskType(e.target.value as TaskType)}
            className="w-full p-2 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-black focus:border-transparent outline-none"
          >
            {TASK_TYPES.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono uppercase text-gray-500">Duration (Minutes)</label>
          <input 
            type="number" 
            value={minutes} 
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="w-full p-2 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-black focus:border-transparent outline-none"
            min="1"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono uppercase text-gray-500">Difficulty (1-5)</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDifficulty(level)}
                className={cn(
                  "flex-1 py-2 border rounded-md font-mono text-sm transition-colors",
                  difficulty === level 
                    ? "bg-black text-white border-black" 
                    : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                )}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-mono uppercase text-gray-500">Notes</label>
        <textarea 
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-black focus:border-transparent outline-none h-24 resize-none"
          placeholder="What did you learn?"
        />
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-black text-white py-3 rounded-md font-mono text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        Commit Log
      </button>
    </form>
  );
}
