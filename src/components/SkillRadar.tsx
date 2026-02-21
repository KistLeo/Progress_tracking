import { LogEntry, DOMAINS, DOMAIN_LABELS } from '../types';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';

export default function SkillRadar({ logs }: { logs: LogEntry[] }) {
  const data = DOMAINS.map(domain => {
    const totalMinutes = logs
      .filter(log => log.domain === domain)
      .reduce((acc, log) => acc + log.minutes, 0);
    
    return {
      subject: DOMAIN_LABELS[domain],
      A: totalMinutes,
      fullMark: Math.max(...DOMAINS.map(d => logs.filter(l => l.domain === d).reduce((a, l) => a + l.minutes, 0))) || 100
    };
  });

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-[400px]">
      <h3 className="text-lg font-semibold font-mono text-gray-900 mb-4">SKILL_DISTRIBUTION</h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12, fontFamily: 'monospace' }} />
          <PolarRadiusAxis angle={30} domain={[0, 'auto']} tick={false} axisLine={false} />
          <Radar
            name="Minutes"
            dataKey="A"
            stroke="#10b981"
            strokeWidth={2}
            fill="#10b981"
            fillOpacity={0.3}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e5e7eb',
              fontFamily: 'monospace',
              fontSize: '12px'
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
