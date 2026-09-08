async function check() {
  const d = '20240903';
  const url = `https://www.boe.es/datosabiertos/api/borme/sumario/${d}`;
  try {
    const res = await fetch(url, { headers: { 'Accept': 'application/json', 'User-Agent': 'Mozilla/5.0' } });
    if (res.ok) {
      const json = await res.json();
      const diario = Array.isArray(json.data.sumario.diario) ? json.data.sumario.diario : [json.data.sumario.diario];
      let pdfUrl = '';
      for (const item of diario) {
        if (item.seccion) {
          const sec = Array.isArray(item.seccion) ? item.seccion : [item.seccion];
          for (const s of sec) {
            if (s.codigo === 'A' && s.item) {
              const items = Array.isArray(s.item) ? s.item : [s.item];
              for (const it of items) {
                if (it.url_pdf && it.url_pdf.texto) {
                  pdfUrl = it.url_pdf.texto;
                  break;
                }
              }
            }
            if (pdfUrl) break;
          }
        }
        if (pdfUrl) break;
      }

      if (pdfUrl) {
        const fullUrl = pdfUrl.startsWith('http') ? pdfUrl : `https://www.boe.es${pdfUrl}`;
        const pRes = await fetch(fullUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const arrayBuf = await pRes.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuf);
        
        const pdfModule = require('pdf-parse');
        const PDFParseClass = pdfModule.PDFParse || pdfModule.default?.PDFParse || pdfModule.default || pdfModule;
        
        let parsedResult = '';
        if (typeof PDFParseClass === 'function') {
          const parser = new PDFParseClass(uint8Array);
          await parser.load();
          parsedResult = await parser.getText();
        } else {
          parsedResult = await pdfModule(uint8Array);
        }

        const rawText = typeof parsedResult === 'string' ? parsedResult : (parsedResult?.text || (parsedResult?.pages ? parsedResult.pages.map(p => p.text).join('\n') : ''));
        
        const cleanText = rawText
          .replace(/BOLETÍN OFICIAL DEL REGISTRO MERCANTIL/gi, '')
          .replace(/Verificable en https:\/\/www\.boe\.es/gi, '')
          .replace(/https:\/\/www\.boe\.es/gi, '')
          .replace(/cve:\s*BORME-[A-Z0-9-]+/gi, '')
          .replace(/BORME-[A-Z0-9-]+/gi, '')
          .replace(/D\.L\.:\s*M-\d+-\d+/gi, '')
          .replace(/ISSN:\s*\d+-\d+/gi, '')
          .replace(/--\s*\d+\s*of\s*\d+\s*--/gi, '')
          .replace(/Núm\.\s*\d+[\s\S]*?Pág\.\s*\d+/gi, '')
          .replace(/SECCIÓN\s+(?:PRIMERA|SEGUNDA)/gi, '')
          .replace(/Empresarios\s*Actos\s*inscritos/gi, '');

        const idx = cleanText.indexOf('379622');
        const snippet = cleanText.slice(idx, idx + 700);
        console.log('=== CLEAN TEXT SNIPPET ===');
        console.log(JSON.stringify(snippet));

        // Test regex 1:
        const r1 = /(\d{5,7}\s*-\s*[^.\n]+)\.\s*(Constituci[óo]n\.[\s\S]*?)(?=\n\d{5,7}\s*-\s*[A-ZÁÉÍÓÚÑ0-9]|\z)/gi;
        const m1 = r1.exec(snippet);
        console.log('\n=== REGEX 1 EXEC RESULT ===');
        if (m1) {
          console.log('Company:', m1[1]);
          console.log('Body length:', m1[2].length);
          console.log('Body:', JSON.stringify(m1[2]));
        }
      }
    }
  } catch (e) {
    console.error(e);
  }
}
check();
