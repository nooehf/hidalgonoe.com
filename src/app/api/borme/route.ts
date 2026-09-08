import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// Polyfills requeridos por la librería pdf-parse en entornos Node modernos (Next.js)
if (typeof globalThis !== 'undefined') {
  (globalThis as any).DOMMatrix = (globalThis as any).DOMMatrix || class {};
  (globalThis as any).Path2D = (globalThis as any).Path2D || class {};
  (globalThis as any).ImageData = (globalThis as any).ImageData || class {};
  
  if (!(globalThis as any).pdfjsWorker) {
    try {
      (globalThis as any).pdfjsWorker = require('pdfjs-dist/build/pdf.worker.mjs')
    } catch (e) {
      console.warn('pdf.worker.mjs loading notice:', e)
    }
  }
}

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

async function parsePdfText(arrayBuffer: ArrayBuffer): Promise<string> {
  const uint8Array = new Uint8Array(arrayBuffer)
  try {
    const pdfModule = require('pdf-parse')
    const PDFParseClass = pdfModule.PDFParse || pdfModule.default?.PDFParse || pdfModule.default || pdfModule
    
    if (typeof PDFParseClass === 'function') {
      const parser = new PDFParseClass(uint8Array)
      await parser.load()
      const textResult = await parser.getText()
      if (typeof textResult === 'string') return textResult
      if (textResult?.text) return textResult.text
      if (textResult?.pages) return textResult.pages.map((p: any) => p.text).join('\n')
    }
  } catch (e: any) {
    console.error('[BORME API] PDF parsing error:', e?.message || e)
  }
  return ''
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const rawDate = searchParams.get('date') || new Date().toISOString().split('T')[0]
  const dateStr = rawDate.replace(/-/g, '')
  const selectedProvincia = searchParams.get('provincia') // undefined, 'ALL', or specific province name
  
  const displayDate = `${dateStr.slice(0, 4)}-${dateStr.slice(4, 6)}-${dateStr.slice(6, 8)}`

  try {
    // 1. Fetch sumario from official BOE Open Data API
    const boeUrl = `https://www.boe.es/datosabiertos/api/borme/sumario/${dateStr}`
    const response = await fetch(boeUrl, {
      cache: 'no-store',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    })

    if (!response.ok) {
      if (response.status === 404 || response.status === 400) {
        return NextResponse.json({ 
          success: false, 
          message: `No hay boletín del BORME para la fecha ${displayDate} (${dateStr}). Puede ser fin de semana, festivo o fecha sin publicaciones.` 
        }, { status: 404 })
      }
      throw new Error(`BOE API error: ${response.status}`)
    }

    const boeData = await response.json()
    if (!boeData?.data?.sumario?.diario) {
      return NextResponse.json({ 
        success: false, 
        message: `No hay publicaciones registradas para la fecha ${displayDate}.` 
      }, { status: 404 })
    }

    const diarioRaw = boeData.data.sumario.diario
    const diarioArray = Array.isArray(diarioRaw) ? diarioRaw : [diarioRaw]
    
    // Find Section A (Actos inscritos) items
    const sectionAItems: { titulo: string; pdfUrl: string }[] = []
    for (const diarioItem of diarioArray) {
      if (!diarioItem.seccion) continue
      const seccionArray = Array.isArray(diarioItem.seccion) ? diarioItem.seccion : [diarioItem.seccion]
      
      for (const sec of seccionArray) {
        if (sec.codigo === 'A' && sec.item) {
          const itemsArray = Array.isArray(sec.item) ? sec.item : [sec.item]
          for (const item of itemsArray) {
            const pdfUrl = item?.url_pdf?.texto
            const titulo = item?.titulo || ''
            if (pdfUrl && titulo && !titulo.toUpperCase().startsWith('ÍNDICE') && !titulo.toUpperCase().startsWith('INDICE')) {
              sectionAItems.push({
                titulo,
                pdfUrl
              })
            }
          }
        }
      }
    }

    if (sectionAItems.length === 0) {
      return NextResponse.json({ 
        success: false, 
        message: `No se encontraron actos inscritos (Sección A) para la fecha ${displayDate}.` 
      }, { status: 404 })
    }

    const availableProvincias = sectionAItems.map(i => i.titulo)

    // MODE 1: If no provincia parameter is provided, return index of available provinces
    if (!selectedProvincia) {
      return NextResponse.json({
        success: true,
        fecha: dateStr,
        displayDate,
        provincias: availableProvincias,
        total_provincias: availableProvincias.length
      })
    }

    // Helper to fetch all rows for dateStr from Supabase without 1000 row truncation limit
    const fetchAllFromSupabase = async (filterProvincia?: string) => {
      let allRows: any[] = []
      let from = 0
      const pageSize = 1000
      while (true) {
        let query = supabase
          .from('borme_constituciones')
          .select('*')
          .eq('fecha', dateStr)
        
        if (filterProvincia) {
          query = query.ilike('provincia', `%${filterProvincia}%`)
        }

        const { data, error } = await query.range(from, from + pageSize - 1)
        if (error || !data || data.length === 0) break
        allRows.push(...data)
        if (data.length < pageSize) break
        from += pageSize
      }
      
      // Filter out any broken/truncated cached rows (saved by old parser)
      return allRows.filter(d => 
        d.texto_constitucion && 
        d.texto_constitucion.length >= 50 && 
        (d.texto_constitucion.toLowerCase().includes('objeto') || d.texto_constitucion.toLowerCase().includes('comienzo'))
      )
    }

    let targetItems = sectionAItems

    // MODE 2: Query database or fetch PDFs for requested provincia / ALL
    if (selectedProvincia !== 'ALL') {
      const existingData = await fetchAllFromSupabase(selectedProvincia)

      if (existingData && existingData.length > 0) {
        return NextResponse.json({ 
          success: true, 
          source: 'database', 
          provincia: selectedProvincia,
          total_found: existingData.length, 
          data: existingData 
        })
      }
      
      targetItems = sectionAItems.filter(i => i.titulo.toLowerCase() === selectedProvincia.toLowerCase() || i.titulo.toLowerCase().includes(selectedProvincia.toLowerCase()))
      if (targetItems.length === 0) {
        return NextResponse.json({
          success: false,
          message: `La provincia "${selectedProvincia}" no tiene publicaciones en la fecha ${displayDate}.`
        }, { status: 404 })
      }

    } else {
      const existingData = await fetchAllFromSupabase()

      if (existingData && existingData.length > 0) {
        // Check which provinces we already have in database
        const dbProvinciasNorm = new Set(existingData.map(d => (d.provincia || '').toLowerCase().trim()))
        
        // Determine missing items from BOE sumario
        const missingItems = sectionAItems.filter(item => {
          const itemProvNorm = item.titulo.toLowerCase().trim()
          return !Array.from(dbProvinciasNorm).some(dbP => dbP.includes(itemProvNorm) || itemProvNorm.includes(dbP))
        })

        if (missingItems.length === 0) {
          return NextResponse.json({ 
            success: true, 
            source: 'database', 
            provincia: 'ALL',
            total_found: existingData.length, 
            data: existingData 
          })
        }

        // Only fetch missing provinces
        targetItems = missingItems
      }
    }

    // Fetch and parse PDF(s) for target items
    const constituciones: { fecha: string; provincia: string; empresa_nombre: string; texto_constitucion: string }[] = []
    
    const BATCH_SIZE = 5
    for (let i = 0; i < targetItems.length; i += BATCH_SIZE) {
      const batch = targetItems.slice(i, i + BATCH_SIZE)
      
      const batchResults = await Promise.all(
        batch.map(async (pdfItem) => {
          const itemsFound: { fecha: string; provincia: string; empresa_nombre: string; texto_constitucion: string }[] = []
          try {
            const pdfRes = await fetch(pdfItem.pdfUrl, { 
              cache: 'no-store',
              headers: { 'User-Agent': 'Mozilla/5.0' } 
            })
            if (!pdfRes.ok) return []
            
            const arrayBuffer = await pdfRes.arrayBuffer()
            const rawText = await parsePdfText(arrayBuffer)
            
            // Clean BOE official page headers, footers and page number noise safely without wiping page content
            const cleanText = rawText
              .replace(/BOLETÍN OFICIAL DEL REGISTRO MERCANTIL/gi, '')
              .replace(/https:\/\/www\.boe\.es/gi, '')
              .replace(/cve:\s*BORME-[A-Z0-9-]+/gi, '')
              .replace(/D\.L\.:\s*M-\d+-\d+/gi, '')
              .replace(/ISSN:\s*\d+-\d+/gi, '')
              .replace(/--\s*\d+\s*of\s*\d+\s*--/gi, '')
              .replace(/Núm\.\s*\d+.*?Pág\.\s*\d+/gi, '')
              .replace(/SECCIÓN\s+(?:PRIMERA|SEGUNDA)/gi, '')
              .replace(/Empresarios\s*Actos\s*inscritos/gi, '')

            // Extract entries: match company name and full text until the start of the next company entry (\d{4,8} - ...)
            const regex = /(\d{4,8}\s*-\s*[^.\n]+)\.\s*(Constituci[óo]n\.[\s\S]*?)(?=\n\d{4,8}\s*-\s*[A-ZÁÉÍÓÚÑ0-9]|$)/gi
            let match: RegExpExecArray | null
            
            while ((match = regex.exec(cleanText)) !== null) {
              const empresa = match[1].trim()
              // Clean multi-line whitespace and leftover page header remnants inside the constitution text
              const constitucionText = match[2]
                .replace(/\s+/g, ' ')
                .replace(/cve:\s*BORME-[A-Z0-9-]+/gi, '')
                .replace(/https:\/\/www\.boe\.es/gi, '')
                .trim()
              
              if (empresa && constitucionText) {
                itemsFound.push({
                  fecha: dateStr,
                  provincia: pdfItem.titulo,
                  empresa_nombre: empresa,
                  texto_constitucion: constitucionText
                })
              }
            }
          } catch (e) {
            console.error(`Error processing PDF ${pdfItem.pdfUrl}:`, e)
          }
          return itemsFound
        })
      )

      for (const resList of batchResults) {
        constituciones.push(...resList)
      }
    }

    // Attempt best-effort cache save to Supabase
    if (constituciones.length > 0) {
      try {
        if (selectedProvincia !== 'ALL') {
          await supabase.from('borme_constituciones').delete().eq('fecha', dateStr).ilike('provincia', `%${selectedProvincia}%`)
        }
        await supabase.from('borme_constituciones').insert(constituciones)
      } catch (e) {
        console.error("Notice: Supabase cache insert skipped:", e)
      }
    }

    // Try fetching aggregated data from Supabase, or fallback to freshly parsed constituciones
    const dbData = await fetchAllFromSupabase(selectedProvincia === 'ALL' ? undefined : selectedProvincia)
    const returnData = (dbData && dbData.length > 0) ? dbData : constituciones

    return NextResponse.json({ 
      success: true, 
      source: constituciones.length > 0 ? 'boe' : 'database',
      provincia: selectedProvincia,
      total_found: returnData.length,
      data: returnData 
    })

  } catch (error: any) {
    console.error("Error API BORME:", error)
    return NextResponse.json({ success: false, message: error.message || 'Error en servidor' }, { status: 500 })
  }
}
