const pdfParse = require('pdf-parse');

async function debugPdf() {
  const dates = ['20260309', '20260306', '20260305', '20260304', '20260227'];
  let boeData = null;
  let validDate = '';
  for (const d of dates) {
    const url = `https://www.boe.es/datosabiertos/api/borme/sumario/${d}`;
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (r.ok) {
      boeData = await r.json();
      validDate = d;
      break;
    }
  }

  if (!boeData) {
    console.log('No sumario found for test dates');
    return;
  }

  console.log('Valid date found:', validDate);
  const diarioRaw = boeData.data.sumario.diario;
  const diarioArray = Array.isArray(diarioRaw) ? diarioRaw : [diarioRaw];
  let pdfUrl = null;
  let prov = null;
  for (const d of diarioArray) {
    if (!d.seccion) continue;
    const secArray = Array.isArray(d.seccion) ? d.seccion : [d.seccion];
    for (const s of secArray) {
      if (s.codigo === 'A' && s.item) {
        const items = Array.isArray(s.item) ? s.item : [s.item];
        for (const item of items) {
          if (item.titulo && item.url_pdf?.texto) {
            pdfUrl = item.url_pdf.texto;
            prov = item.titulo;
            break;
          }
        }
      }
      if (pdfUrl) break;
    }
    if (pdfUrl) break;
  }

  const fullPdfUrl = pdfUrl.startsWith('http') ? pdfUrl : `https://www.boe.es${pdfUrl}`;
  console.log(`Downloading PDF for province ${prov}: ${fullPdfUrl}`);
  const pdfRes = await fetch(fullPdfUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const arrayBuffer = await pdfRes.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const PDFParseClass = pdfParse.PDFParse || pdfParse.default?.PDFParse || pdfParse.default || pdfParse;
  let rawText = '';
  if (typeof PDFParseClass === 'function') {
    const parser = new PDFParseClass(buffer);
    await parser.load();
    rawText = await parser.getText();
  } else {
    const data = await pdfParse(buffer);
    rawText = data.text;
  }

  console.log('\n--- RAW TEXT SAMPLE (chars 0 to 1500) ---');
  console.log(rawText.slice(0, 1500));

  const regex = /(\d{4,8}\s*-\s*[^.\n]+)\.\s*(Constituci[óo]n\.[\s\S]*?)(?=\n\d{4,8}\s*-|\z)/gi;
  let match;
  let count = 0;
  console.log('\n--- PARSED ITEMS ---');
  while ((match = regex.exec(rawText)) !== null) {
    count++;
    console.log(`\nITEM #${count}:`);
    console.log(`Company: "${match[1]}"`);
    console.log(`Text (${match[2].length} chars): "${match[2]}"`);
    if (count >= 3) break;
  }
}

debugPdf().catch(console.error);
