'use client';

import { useState } from 'react';
import { Zap, Info } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import FileDropzone from '@/components/FileDropzone';
import ProcessingLoader from '@/components/ProcessingLoader';
import SuccessCard from '@/components/SuccessCard';
import AuthGuard from '@/components/AuthGuard';
import { useNotification } from '@/components/NotificationProvider';

type PageState = 'idle' | 'processing' | 'success';

const EXPECTED_COLUMNS = [
  { key: 'transaction_date', type: 'Date', example: '2024-03-15' },
  { key: 'product_name', type: 'Text', example: 'MX Master 3S' },
  { key: 'product_category', type: 'Text', example: 'Mouse' },
  { key: 'quantity_sold', type: 'Number', example: '5' },
  { key: 'unit_price', type: 'Number', example: '1499000' },
  { key: 'total_sales', type: 'Number', example: '7495000' },
  { key: 'operating_profit', type: 'Number', example: '2398400' },
  { key: 'region', type: 'Text', example: 'Jakarta' },
  { key: 'sales_channel', type: 'Text', example: 'Online Store' },
];

// const N8N_WEBHOOK_URL = 'https://ai.artavista.net/webhook-test/data-analyze';
const N8N_WEBHOOK_URL = 'https://ai.artavista.net/webhook/data-analyze';

export default function UploadAnalysisPage() {
  const { addNotification } = useNotification();
  const [state, setState] = useState<PageState>('idle');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('logitech_analysis_report.pdf');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [isFetchComplete, setIsFetchComplete] = useState(false);
  const [fetchStatus, setFetchStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleFileAccepted = (file: File) => {
    setUploadedFile(file);
  };

  const handleStartAnalysis = async () => {
    if (!uploadedFile) return;
    setState('processing');
    setIsFetchComplete(false);
    setFetchStatus('idle');

    // Send file to n8n webhook
    try {
      const formData = new FormData();
      formData.append('file', uploadedFile);
      
      // We don't await the fetch here so the ProcessingLoader can run its UI sequence
      fetch(N8N_WEBHOOK_URL, { method: 'POST', body: formData }).then(async (response) => {
        if (response.ok) {
          const contentType = response.headers.get('content-type');
          if (contentType && contentType.includes('application/json')) {
            try {
              const result = await response.json();
              if (result && result.report && result.report.filename) setFileName(result.report.filename);
              
              if (result?.url) { setDownloadUrl(result.url); setFetchStatus('success'); }
              else if (result?.report?.url) { setDownloadUrl(result.report.url); setFetchStatus('success'); }
              else if (result?.download_url) { setDownloadUrl(result.download_url); setFetchStatus('success'); }
              else {
                setFetchStatus('error');
                console.error('Webhook responded but no valid download URL was found in the JSON.');
              }
            } catch (e) {
              console.log('Webhook success but invalid JSON format');
              setFetchStatus('error');
            }
          } else {
            // Assume it returned a file binary
            setFetchStatus('success');
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            setDownloadUrl(url);
            
            // Extract filename from Content-Disposition if possible
            const disposition = response.headers.get('content-disposition');
            if (disposition && disposition.indexOf('attachment') !== -1) {
              const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
              const matches = filenameRegex.exec(disposition);
              if (matches != null && matches[1]) { 
                setFileName(matches[1].replace(/['"]/g, ''));
              }
            }
          }
        } else {
          setFetchStatus('error');
        }
      }).catch(err => {
        console.log('Webhook fetch failed:', err.message);
        setFetchStatus('error');
      }).finally(() => setIsFetchComplete(true));
    } catch (e: any) {
      console.log('Unexpected error:', e.message);
      setFetchStatus('error');
      setIsFetchComplete(true);
    }
  };

  const handleComplete = () => {
    if (fetchStatus === 'success') {
      setState('success');
      addNotification('Analysis Complete', `Your file ${uploadedFile?.name || 'logitech_analysis.xlsx'} has been successfully processed and the AI report is ready.`);
    } else {
      setState('idle');
      addNotification('Analysis Failed', 'Failed to communicate with webhook or no valid file was returned. Make sure the webhook is configured to "Respond Using Respond to Webhook Node".');
    }
  };

  const handleReset = () => {
    setState('idle');
    setUploadedFile(null);
    setDownloadUrl(null);
  };

  return (
    <AuthGuard>
      <div 
        className="min-h-screen w-full flex"
        style={{ 
          background: 'linear-gradient(180deg, #BCE4FE 0%, #D8EEFE 40%, #F0F8FF 100%)',
          fontFamily: "'Inter', -apple-system, sans-serif" 
        }}
      >
        <Sidebar />
        <div className="main-layout flex-1 overflow-y-auto">
          <Header
            title="Upload Analysis"
            subtitle="Upload your Excel file to trigger automated AI analysis"
          />
          <main className="p-4 md:p-8">
            <div className="w-full">
              {state === 'idle' && (
                <>
                  {/* n8n webhook info banner */}
                  <div
                    className="rounded-xl px-5 py-4 mb-8 flex items-start gap-3 animate-fade-in"
                    style={{ background: '#EFF9FF', border: '1px solid #BAE6FD' }}
                  >
                    <Zap size={18} style={{ color: '#00B8FC', marginTop: 1, flexShrink: 0 }} />
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#0077A8' }}>
                        Automated Workflow via n8n
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: '#0369A1' }}>
                        Your file will be sent to the n8n webhook for automated processing: validation, cleaning,
                        aggregation, and Gemini AI analysis. A PDF report will be returned.
                      </p>
                      
                    </div>
                  </div>

                  {/* Upload Zone */}
                  <div className="card p-6 mb-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <h3 className="font-semibold text-base mb-5" style={{ color: '#111827' }}>
                      Upload Excel File
                    </h3>
                    <FileDropzone onFileAccepted={handleFileAccepted} />
                  </div>

                  {/* Expected structure */}
                  <div className="card p-6 mb-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
                    <div className="flex items-center gap-2 mb-4">
                      <Info size={16} style={{ color: '#6B7280' }} />
                      <h3 className="font-semibold text-base" style={{ color: '#111827' }}>
                        Expected File Structure
                      </h3>
                    </div>
                    <p className="text-sm mb-4" style={{ color: '#6B7280' }}>
                      Your Excel file must contain the following columns in the first sheet:
                    </p>
                    <div className="overflow-x-auto mb-6 rounded-xl" style={{ border: '1px solid #E5E7EB' }}>
                      <table className="data-table w-full">
                        <thead>
                          <tr>
                            <th>Column Name</th>
                            <th>Data Type</th>
                            <th>Example Value</th>
                          </tr>
                        </thead>
                        <tbody>
                          {EXPECTED_COLUMNS.map((col) => (
                            <tr key={col.key}>
                              <td>
                                <code
                                  className="px-2 py-0.5 rounded text-xs font-mono"
                                  style={{ background: '#F3F4F6', color: '#374151' }}
                                >
                                  {col.key}
                                </code>
                              </td>
                              <td>
                                <span
                                  className="badge"
                                  style={{
                                    background: col.type === 'Number' ? '#FFF7ED' : '#EFF9FF',
                                    color: col.type === 'Number' ? '#C2410C' : '#0077A8',
                                  }}
                                >
                                  {col.type}
                                </span>
                              </td>
                              <td style={{ color: '#6B7280', fontFamily: 'monospace', fontSize: 12 }}>
                                {col.example}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Start Analysis Button */}
                  <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
                    <button
                      id="start-analysis-btn"
                      onClick={handleStartAnalysis}
                      disabled={!uploadedFile}
                      className="btn-primary w-full justify-center py-4 text-base disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                    >
                      <Zap size={19} />
                      Start Analysis
                    </button>
                    {!uploadedFile && (
                      <p className="text-center text-sm mt-2" style={{ color: '#9CA3AF' }}>
                        Please upload an .xlsx file first
                      </p>
                    )}
                  </div>
                </>
              )}

              {state === 'processing' && (
                <div className="animate-fade-in">
                  <div className="text-center mb-8">
                    <h3 className="text-xl font-bold mb-2" style={{ color: '#111827' }}>
                      Processing Your File
                    </h3>
                    <p className="text-sm" style={{ color: '#6B7280' }}>
                      n8n workflow is running. Waiting for webhook response...
                    </p>
                  </div>
                  <ProcessingLoader isComplete={isFetchComplete} onComplete={handleComplete} />
                </div>
              )}

              {state === 'success' && (
                <div className="animate-fade-in">
                  <SuccessCard fileName={fileName} downloadUrl={downloadUrl} onReset={handleReset} />
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
