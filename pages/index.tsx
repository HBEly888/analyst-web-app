import { useState, ChangeEvent } from 'react';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string>('Idle');
  const [log, setLog] = useState<string[]>([]);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setStatus('File selected');
      setLog([]);
      setDownloadUrl(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setStatus('Uploading…');

    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch('/api/convert', {
      method: 'POST',
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      setStatus('Error');
      setLog([data.error || 'Unknown error']);
      return;
    }

    setStatus('Completed');
    setLog(data.report?.fixes || []);
    setDownloadUrl(`/uploads/${data.cleanedFile}`);
  };

  return (
    <main style={{ padding: 40 }}>
      <h1>COBOL File Prep Tool</h1>

      <input type="file" accept=".csv" onChange={handleFileChange} />
      <br /><br />

      <button onClick={handleUpload} disabled={!file}>
        Generate COBOL File
      </button>

      <p>Status: {status}</p>

      {log.length > 0 && (
        <pre style={{ background: '#eee', padding: 10 }}>
          {log.join('\n')}
        </pre>
      )}

      {downloadUrl && (
        <a href={downloadUrl} download>
          Download COBOL File
        </a>
      )}
    </main>
  );
}

