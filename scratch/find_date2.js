async function findBOEDate() {
  const dates = ['20250908', '20250905', '20250904', '20240902', '20240903', '20240904'];
  for (const dateStr of dates) {
    const url = `https://www.boe.es/datosabiertos/api/borme/sumario/${dateStr}`;
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (r.ok) {
      console.log('VALID BOE DATE:', dateStr);
      const json = await r.json();
      console.log('Sumario retrieved for:', dateStr);
      break;
    }
  }
}
findBOEDate();
