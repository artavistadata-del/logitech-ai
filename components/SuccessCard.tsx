'use client';

import { CheckCircle2, Download, FileText, BarChart3 } from 'lucide-react';

interface SuccessCardProps {
  fileName?: string;
  downloadUrl?: string | null;
  onReset: () => void;
}

export default function SuccessCard({ fileName = 'logitech_analysis_report.pdf', downloadUrl, onReset }: SuccessCardProps) {
  const handleDownload = () => {
    if (downloadUrl) {
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = fileName;
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
  };

  return (
    <div className="card p-8 animate-fade-in" style={{ border: '1px solid #BBF7D0' }}>
      {/* Success header */}
      <div className="flex flex-col items-center text-center mb-8">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
          style={{ background: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)' }}
        >
          <CheckCircle2 size={40} style={{ color: '#22C55E' }} />
        </div>
        <h3 className="text-xl font-bold mb-2" style={{ color: '#111827' }}>
          Analysis Completed Successfully
        </h3>
        <p className="text-sm max-w-sm" style={{ color: '#6B7280' }}>
          Your spreadsheet has been processed successfully. The AI-generated analysis report is ready to download.
        </p>
      </div>

      {/* Report info */}
      <div
        className="rounded-xl p-4 mb-6 flex items-center gap-4"
        style={{ background: '#F8FAFC', border: '1px solid #E5E7EB' }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #FFF7ED, #FED7AA)' }}
        >
          <FileText size={22} style={{ color: '#EA580C' }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold truncate" style={{ color: '#111827' }}>
            {fileName}
          </p>
          <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>
            PDF Report · AI-Generated Business Analysis
          </p>
        </div>
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0"
          style={{ background: '#F0FDF4', color: '#15803D' }}
        >
          Ready
        </span>
      </div>

      {/* Insight highlights */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Data Cleaned', value: '9,000 rows' },
          { label: 'Insights Generated', value: '12 insights' },
          { label: 'Report Pages', value: '8 pages' },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="rounded-xl p-3 text-center"
            style={{ background: '#F8FAFC', border: '1px solid #E5E7EB' }}
          >
            <p className="text-sm font-bold" style={{ color: '#111827' }}>{value}</p>
            <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={handleDownload}
          className="btn-primary flex-1 justify-center py-3"
          style={{ fontSize: 15 }}
        >
          <Download size={18} />
          Download Analysis Report
        </button>
        <button onClick={onReset} className="btn-secondary px-4">
          New Analysis
        </button>
      </div>
    </div>
  );
}
