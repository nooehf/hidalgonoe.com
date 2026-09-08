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

    // MODE 2: Query database or fetch PDFs for requested provincia / ALL
    const targetItems = selectedProvincia === 'ALL' 
      ? sectionAItems 
      : sectionAItems.filter(i => i.titulo.toLowerCase() === selectedProvincia.toLowerCase() || i.titulo.toLowerCase().includes(selectedProvincia.toLowerCase()))

    if (targetItems.length === 0) {
      return NextResponse.json({
        success: false,
        message: `La provincia "${selectedProvincia}" no tiene publicaciones en la fecha ${displayDate}.`
      }, { status: 404 })
    }

    // Check Supabase cache for selected provincia / ALL
    if (selectedProvincia !== 'ALL') {
      const { data: existingData } = await supabase
        .from('borme_constituciones')
        .select('*')
        .eq('fecha', dateStr)
        .ilike('provincia', `%${selectedProvincia}%`)

      if (existingData && existingData.length > 0) {
        return NextResponse.json({ 
          success: true, 
          source: 'database', 
          provincia: selectedProvincia,
          total_found: existingData.length, 
          data: existingData 
        })
      }
    } else {
      const { data: existingData } = await supabase
        .from('borme_constituciones')
        .select('*')
        .eq('fecha', dateStr)

      // If database contains entries for all available provinces
      if (existingData && existingData.length > 0) {
        const dbProvincias = new Set(existingData.map(d => d.provincia))
        if (dbProvincias.size >= availableProvincias.length * 0.8) {
          return NextResponse.json({ 
            success: true, 
            source: 'database', 
            provincia: 'ALL',
            total_found: existingData.length, 
            data: existingData 
          })
        }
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
            
            // Clean BOE official page headers, footers and page number noise
            const cleanText = rawText
              .replace(/BOLETÍN OFICIAL DEL REGISTRO MERCANTIL[\s\S]*?https:\/\/www\.boe\.es/gi, '')
              .replace(/cve:\s*BORME-[A-Z0-9-]+/gi, '')
              .replace(/--\s*\d+\s*of\s*\d+\s*--/gi, '')
              .replace(/Núm\.\s*\d+[\s\S]*?Pág\.\s*\d+/gi, '')

            const regex = /(\d{5,7}\s*-\s*[^.\n]+)\.\s*(Constitución\.[\s\S]*?)(?=\n\d{5,7}\s*-|\n[A-ZÁÉÍÓÚÑ\s]{4,}|\z)/gi
            let match: RegExpExecArray | null
            
            while ((match = regex.exec(cleanText)) !== null) {
              const empresa = match[1].trim()
              const constitucionText = match[2].trim()
              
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

    // Save to Supabase if any found
    if (constituciones.length > 0) {
      const { error: insertError } = await supabase
        .from('borme_constituciones')
        .insert(constituciones)
      
      if (insertError) {
        console.error("Notice: Failed to save to Supabase:", insertError.message)
      }
    }

    return NextResponse.json({ 
      success: true, 
      source: 'boe',
      provincia: selectedProvincia,
      total_found: constituciones.length,
      data: constituciones 
    })

  } catch (error: any) {
    console.error("Error API BORME:", error)
    return NextResponse.json({ success: false, message: error.message || 'Error en servidor' }, { status: 500 })
  }
}
