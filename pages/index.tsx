import { useState } from 'react';

export default function Home() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError('');
    setSuccess('');
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please upload a CSV file.');
      return;
    }
    setProcessing(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/process', {
        method: 'POST',
        body: formData,
      });
      const data = await res.blob();
      const url = window.URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'cobol_ready.txt';
      a.click();
      setSuccess('File processed successfully!');
    } catch (err) {
      setError('Error processing file.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <main style={{ padding: 40 }}>
      <h1>COBOL File Prep Tool</h1>
      <input type="file" accept=".csv" onChange={handleFileChange} />
      <br />
      <button onClick={handleUpload} disabled={processing}>
        {processing ? 'Processing...' : 'Generate COBOL File'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}
    </main>
  );
}