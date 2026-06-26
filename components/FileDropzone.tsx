'use client';

import { useCallback, useState } from 'react';
import { Upload, FileSpreadsheet, X } from 'lucide-react';

interface FileDropzoneProps {
  onFileAccepted: (file: File) => void;
}

export default function FileDropzone({ onFileAccepted }: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');

  const validateAndSet = (f: File) => {
    if (!f.name.endsWith('.xlsx')) {
      setError('Only .xlsx files are supported.');
      return;
    }
    if (f.size > 50 * 1024 * 1024) {
      setError('File size must be under 50MB.');
      return;
    }
    setError('');
    setFile(f);
    onFileAccepted(f);
  };

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) validateAndSet(dropped);
  }, []);

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) validateAndSet(f);
  };

  const clearFile = () => {
    setFile(null);
    setError('');
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (file) {
    return (
      <div
        className="rounded-2xl p-6 flex items-center gap-4 animate-fade-in"
        style={{
          border: '2px solid #22C55E',
          background: '#F0FDF4',
        }}
      >
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: '#DCFCE7' }}
        >
          <FileSpreadsheet size={26} style={{ color: '#15803D' }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold truncate" style={{ color: '#111827' }}>
            {file.name}
          </p>
          <p className="text-sm mt-0.5" style={{ color: '#6B7280' }}>
            {formatSize(file.size)} · Excel Spreadsheet · Ready to process
          </p>
        </div>
        <button
          onClick={clearFile}
          className="p-2 rounded-lg transition-colors hover:bg-red-50"
          style={{ color: '#9CA3AF' }}
        >
          <X size={18} />
        </button>
      </div>
    );
  }

  return (
    <div>
      <label htmlFor="file-upload">
        <div
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          className="rounded-2xl cursor-pointer transition-all duration-200"
          style={{
            border: `2px dashed ${isDragging ? '#00B8FC' : '#D1D5DB'}`,
            background: isDragging ? '#EFF9FF' : '#FAFAFA',
            padding: '48px 32px',
            textAlign: 'center',
          }}
        >
          <div
            className="mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
            style={{
              background: isDragging
                ? 'linear-gradient(135deg, #00B8FC20, #00B8FC40)'
                : 'linear-gradient(135deg, #F0F9FF, #E0F2FE)',
            }}
          >
            <Upload
              size={28}
              style={{ color: isDragging ? '#00B8FC' : '#7DB8D4' }}
              className={isDragging ? 'animate-bounce' : ''}
            />
          </div>
          <p className="text-lg font-semibold mb-1" style={{ color: '#111827' }}>
            Drop Excel File Here
          </p>
          <p className="text-sm mb-4" style={{ color: '#6B7280' }}>
            or
          </p>
          <span
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all"
            style={{ background: '#00B8FC', color: 'white' }}
          >
            <FileSpreadsheet size={15} />
            Browse File
          </span>
          <p className="text-xs mt-4" style={{ color: '#9CA3AF' }}>
            Supported format: <strong>.xlsx</strong> · Maximum size: 50MB
          </p>
        </div>
      </label>
      <input
        id="file-upload"
        type="file"
        accept=".xlsx"
        onChange={onInputChange}
        className="hidden"
      />
      {error && (
        <p className="mt-2 text-sm font-medium" style={{ color: '#DC2626' }}>
          ⚠️ {error}
        </p>
      )}
    </div>
  );
}
