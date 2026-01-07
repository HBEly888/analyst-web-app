import { NextApiRequest, NextApiResponse } from 'next';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const form = new formidable.IncomingForm({ keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err || !files.file) {
      res.status(400).send('Error parsing file upload.');
      return;
    }

    const uploaded = Array.isArray(files.file) ? files.file[0] : files.file;
    const raw = fs.readFileSync(uploaded.filepath, 'utf8');
    const lines = raw.split(/\r?\n/).filter(Boolean);

    const output = lines.map((line, i) => {
      const cols = line.split(',');
      return cols.map(c => c.trim().padEnd(20).slice(0, 20)).join('');
    }).join('\n');

    res.setHeader('Content-Disposition', 'attachment; filename="cobol_ready.txt"');
    res.setHeader('Content-Type', 'text/plain');
    res.status(200).send(output);
  });
}