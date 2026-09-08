async function findBOEDate() {
  const now = new Date();
  for (let i = 0; i < 30; i++) {
    const d = new Date(now.getTime() - i * 86400000);
    const yyyymmdd = d.toISOString().split('T')[0].replace(/-/g, '');
    const url = `https://www.boe.es/datosabiertos/api/borme/sumario/${yyyymmdd}`;
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (r.ok) {
      console.log('VALID BOE DATE:', yyyymmdd);
      const json = await r.json();
      const diarioRaw = json.data.sumario.diario;
      const diarioArray = Array.isArray(diarioRaw) ? diarioRaw : [diarioRaw];
      for (const item of diarioArray) {
        if (item.seccion) {
          console.log('Seccion found:', item.sumario_nomenclatura || item.codigo);
        }
      }
      break;
    }
  }
}
findBOEDate();
