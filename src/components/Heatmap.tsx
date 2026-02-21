import { LogEntry } from '../types';
import { cn } from '../lib/utils';
import { format, subDays, isSameDay } from 'date-fns';

export default function Heatmap({ logs }: { logs: LogEntry[] }) {
  // Generate last 28 days (4 weeks)
  const today = new Date();
  const days = Array.from({ length: 28 }, (_, i) => subDays(today, 27 - i));

  const getIntensity = (date: Date) => {
    const dayLogs = logs.filter(log => isSameDay(new Date(log.createdAt), date));
    const totalMinutes = dayLogs.reduce((acc, log) => acc + log.minutes, 0);
    
    if (totalMinutes === 0) return 'bg-gray-100';
    if (totalMinutes < 30) return 'bg-emerald-100';
    if (totalMinutes < 60) return 'bg-emerald-300';
    if (totalMinutes < 120) return 'bg-emerald-500';
    return 'bg-emerald-700';
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold font-mono text-gray-900 mb-4">ACTIVITY_HEATMAP</h3>
      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-xs font-mono text-gray-400 mb-2">
            {day}
          </div>
        ))}
        {days.map((date, i) => (
          <div 
            key={i}
            className={cn(
              "aspect-square rounded-md transition-all hover:scale-110 cursor-default relative group",
              getIntensity(date)
            )}
          >
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-black text-white text-xs p-2 rounded whitespace-nowrap z-10 font-mono">
              {format(date, 'MMM d')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
