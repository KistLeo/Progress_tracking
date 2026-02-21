import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, where, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { LogEntry, DOMAIN_LABELS } from '../types';
import LogEntryForm from '../components/LogEntryForm';
import Heatmap from '../components/Heatmap';
import SkillRadar from '../components/SkillRadar';
import InsightsEngine from '../components/InsightsEngine';
import { LogOut, Terminal, Activity, Clock, Trash2 } from 'lucide-react';
import { auth } from '../lib/firebase';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const { user } = useAuth();
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'logs'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const logsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as LogEntry[];
      setLogs(logsData);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this log entry?')) {
      try {
        await deleteDoc(doc(db, 'logs', id));
      } catch (error) {
        console.error("Error deleting document: ", error);
      }
    }
  };

  const totalMinutes = logs.reduce((acc, log) => acc + log.minutes, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);

  return (
    <div className="min-h-screen bg-[#F4F4F5]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-black" />
            <h1 className="text-xl font-bold font-mono tracking-tight text-gray-900">ENGINEER_OS</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-mono text-gray-500 hidden sm:inline">{user?.email}</span>
            <button 
              onClick={() => auth.signOut()}
              className="p-2 text-gray-500 hover:text-black transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Input & Stats */}
          <div className="space-y-8">
            <LogEntryForm />
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-2 text-gray-500 mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase">Total Hours</span>
                </div>
                <div className="text-2xl font-bold font-mono">{totalHours}</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-2 text-gray-500 mb-2">
                  <Activity className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase">Entries</span>
                </div>
                <div className="text-2xl font-bold font-mono">{logs.length}</div>
              </div>
            </div>

            <InsightsEngine logs={logs} />
          </div>

          {/* Right Column: Visualizations */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <SkillRadar logs={logs} />
              <Heatmap logs={logs} />
            </div>

            {/* Recent Logs Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold font-mono text-gray-900">SYSTEM_LOGS</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500 font-mono text-xs uppercase">
                    <tr>
                      <th className="px-6 py-3">Date</th>
                      <th className="px-6 py-3">Domain</th>
                      <th className="px-6 py-3">Task</th>
                      <th className="px-6 py-3 text-right">Duration</th>
                      <th className="px-6 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {logs.slice(0, 10).map((log) => (
                      <tr key={log.id} className="hover:bg-gray-50 group">
                        <td className="px-6 py-4 font-mono text-gray-600">
                          {new Date(log.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-900">
                          {DOMAIN_LABELS[log.domain]}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          <span className={cn(
                            "px-2 py-1 rounded-full text-xs font-medium",
                            log.taskType === 'Deep Work' ? "bg-purple-100 text-purple-700" :
                            log.taskType === 'Practice' ? "bg-blue-100 text-blue-700" :
                            log.taskType === 'Test' ? "bg-red-100 text-red-700" :
                            "bg-gray-100 text-gray-700"
                          )}>
                            {log.taskType}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-gray-600">
                          {log.minutes}m
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => log.id && handleDelete(log.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                            title="Delete Log"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {logs.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-8 text-center text-gray-500 font-mono">
                          No data available. Initialize system by adding a log.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
