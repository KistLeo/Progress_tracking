import { LogEntry, DOMAIN_LABELS } from '../types';
import { AlertTriangle, TrendingUp, Download } from 'lucide-react';
import { differenceInDays, subDays } from 'date-fns';

export default function InsightsEngine({ logs }: { logs: LogEntry[] }) {
  const today = new Date();
  
  // Check for inactivity
  const lastLog = logs.length > 0 ? new Date(logs[0].createdAt) : null;
  const daysSinceLastLog = lastLog ? differenceInDays(today, lastLog) : 0;
  const isDegraded = daysSinceLastLog >= 2;

  // Weakest domain (last 7 days)
  const last7DaysLogs = logs.filter(log => differenceInDays(today, new Date(log.createdAt)) <= 7);
  const domainTotals: Record<string, number> = {};
  last7DaysLogs.forEach(log => {
    domainTotals[log.domain] = (domainTotals[log.domain] || 0) + log.minutes;
  });
  
  // Find min value, excluding 0 if possible, unless all are 0
  const entries = Object.entries(domainTotals);
  const weakestDomain = entries.length > 0 
    ? entries.sort((a, b) => a[1] - b[1])[0][0] 
    : 'All';

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "progress_logs.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleMarkdownExport = () => {
    let md = "# Engineer Progress OS - Weekly Report\n\n";
    md += `Generated: ${new Date().toLocaleDateString()}\n\n`;
    md += "## Summary\n\n";
    md += "| Domain | Minutes | Task |\n";
    md += "|--------|---------|------|\n";
    logs.slice(0, 10).forEach(log => {
      md += `| ${log.domain} | ${log.minutes} | ${log.taskType} |\n`;
    });
    
    const dataStr = "data:text/markdown;charset=utf-8," + encodeURIComponent(md);
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "weekly_report.md");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="space-y-4">
      {isDegraded && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-xl flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
          <div>
            <h4 className="font-mono font-bold text-red-800">SYSTEM_DEGRADATION_DETECTED</h4>
            <p className="text-sm text-red-700 mt-1">
              No activity recorded for {daysSinceLastLog} days. Consistency is key to engineering excellence.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-gray-500" />
          <h3 className="text-lg font-semibold font-mono text-gray-900">INSIGHTS</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <div className="text-xs font-mono text-gray-500 uppercase mb-1">Focus Recommendation</div>
            <p className="text-sm text-gray-800">
              Your weakest domain this week is <span className="font-bold font-mono text-indigo-600">{weakestDomain === 'All' ? 'All' : DOMAIN_LABELS[weakestDomain as keyof typeof DOMAIN_LABELS]}</span>. 
              Consider allocating 30 minutes of Deep Work today.
            </p>
          </div>
          
          <div className="pt-4 border-t border-gray-100">
            <div className="text-xs font-mono text-gray-500 uppercase mb-2">Data Export</div>
            <div className="flex gap-2">
              <button 
                onClick={handleExport}
                className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded text-xs font-mono text-gray-700 transition-colors"
              >
                <Download className="w-3 h-3" /> JSON
              </button>
              <button 
                onClick={handleMarkdownExport}
                className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded text-xs font-mono text-gray-700 transition-colors"
              >
                <Download className="w-3 h-3" /> Markdown
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
