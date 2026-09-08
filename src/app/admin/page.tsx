"use client"
import React, { useState, useEffect, useMemo } from 'react'
import Container from '@/components/ui/container'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

// SVG Icons (Formal, Minimalist, Line Style)
function IconSearch({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  )
}

function IconFolder({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </svg>
  )
}

function IconTarget({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="5" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.5" strokeWidth="1.5" />
    </svg>
  )
}

function IconLock({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  )
}

function IconDollar({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V6m0 12v-2m0 0c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function IconTrendingDown({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />
    </svg>
  )
}

function IconPhone({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  )
}

function IconMail({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
}

function IconExternalLink({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  )
}

function IconGlobe({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.6 9h16.8M3.6 15h16.8M12 3a15.3 15.3 0 014 9 15.3 15.3 0 01-4 9 15.3 15.3 0 01-4-9 15.3 15.3 0 014-9z" />
    </svg>
  )
}

function IconCheck({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
  )
}

function IconChevronRight({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
    </svg>
  )
}

interface Objetivo {
  id: string
  empresa_nombre: string
  provincia: string
  fecha: string
  texto_constitucion: string
  estado: 'Pendiente' | 'Contactado' | 'En conversaciones' | 'Descartado'
  notas?: string
  added_at: string
}

interface CuentaProyecto {
  id: string
  servicio: string
  usuario: string
  password?: string
  notas?: string
}

interface ObjetivoProyecto {
  id: string
  titulo: string
  completado: boolean
}

interface GastoProyecto {
  id: string
  concepto: string
  importe: number
  fecha: string
}

function formatPrecioConIVA(val?: string | number, suffix = '€'): string {
  if (val === undefined || val === null || val === '') return '—'
  const str = String(val).trim()
  if (!str) return '—'
  if (/IVA/i.test(str)) {
    return str
  }
  if (str.includes(suffix) || str.includes('€')) {
    return `${str} + IVA`
  }
  return `${str} ${suffix} + IVA`
}

interface BormePrioridad {
  nivel: 'ALTA' | 'MEDIA' | 'BAJA'
  label: string
  colorBadge: string
  keywordsEncontradas: string[]
}

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

function clasificarBormeItem(texto?: string, empresaNombre?: string): BormePrioridad {
  const combined = `${empresaNombre || ''} ${texto || ''}`
  if (!combined.trim()) return { nivel: 'MEDIA', label: 'INTERÉS MEDIO', colorBadge: 'bg-blue-50 text-blue-900 border-blue-300', keywordsEncontradas: [] }
  
  const norm = normalizeText(combined)

  // 1. Alta Prioridad Keywords (Direct Web, Software & Business Potential)
  const keywordsAlta = [
    // Hostelería & Gastronomía
    'restauran', 'hostel', 'bar ', 'bares', 'cafeter', 'pub', 'gastronom', 'catering', 'pizzer', 'burg', 'panader', 'pasteler', 'comida', 'coctel', 'helader',
    // Salud & Cuidado Personal
    'clinic', 'estetic', 'fisioterap', 'salud', 'psicolog', 'veterin', 'medic', 'peluquer', 'bellez', 'odontol', 'dent', 'podolog', 'masaj', 'optica', 'dermatol',
    // Turismo & Alojamientos
    'hotel', 'hostal', 'apartament', 'vivienda turist', 'turism', 'viaje', 'rural',
    // Comercio & Retail & E-Commerce
    'tienda', 'comercio', 'comercializac', 'venta', 'distribuc', 'e-commerce', 'ecommerce', 'online', 'moda', 'calzado', 'ropa', 'joyer', 'florister',
    // Servicios Profesionales, Agencias & Tecnología
    'software', 'tecnolog', 'desarrollo', 'web', 'diseno', 'marketing', 'publicid', 'agenci', 'evento', 'consultor', 'formac', 'academia', 'gimnasio', 'fitnes', 'deport', 'fotograf', 'estudio', 'producc', 'audiovisual',
    // Inmobiliarias & Reformas
    'inmobiliari', 'reforma', 'interioris', 'decorac', 'arquitect'
  ]

  // 2. Patrimonial / Baja Prioridad Keywords
  const keywordsBaja = [
    'holding', 'patrimonial', 'tenencia de valores', 'arrendamiento de inmuebles propios', 'compraventa de finca',
    'sociedad patrimonial', 'gestion de activos patrimoniales', 'inversiones inmobiliarias propias'
  ]

  const encontradasAlta = keywordsAlta.filter(k => norm.includes(k))
  const encontradasBaja = keywordsBaja.filter(k => norm.includes(k))

  if (encontradasAlta.length > 0) {
    return {
      nivel: 'ALTA',
      label: '🔥 ALTA PRIORIDAD',
      colorBadge: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold',
      keywordsEncontradas: encontradasAlta
    }
  }

  if (encontradasBaja.length > 0) {
    return {
      nivel: 'BAJA',
      label: '📁 PATRIMONIAL / BAJA',
      colorBadge: 'bg-zinc-100 text-zinc-600 border-zinc-300',
      keywordsEncontradas: encontradasBaja
    }
  }

  return {
    nivel: 'MEDIA',
    label: '⚡ INTERÉS MEDIO',
    colorBadge: 'bg-blue-50 text-blue-900 border-blue-300',
    keywordsEncontradas: []
  }
}

interface PresupuestoProyecto {
  desarrollo?: string | number
  mantenimiento?: string | number
  opcion1_desarrollo?: string | number
  opcion1_mantenimiento?: string | number
  opcion2_desarrollo?: string | number
  opcion2_mantenimiento?: string | number
  notas?: string
  google_doc_url?: string
}

interface Proyecto {
  id: string
  nombre_proyecto: string
  nombre_contacto: string
  telefono: string
  linkedin: string
  email: string
  estado: 'Fase Gratis' | 'Fase Pago' | 'Terminado'
  notas?: string
  created_at: string

  // Presupuesto SQL columns
  opcion1_desarrollo?: string
  opcion1_mantenimiento?: string
  opcion2_desarrollo?: string
  opcion2_mantenimiento?: string
  google_doc_url?: string
  notas_presupuesto?: string

  cuentas?: CuentaProyecto[]
  objetivos_proyecto?: ObjetivoProyecto[]
  presupuesto?: PresupuestoProyecto
  gastos?: GastoProyecto[]
}

export default function AdminPanel() {
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  
  // Navigation Tabs: 'borme' | 'proyectos'
  const [activeTab, setActiveTab] = useState<'borme' | 'proyectos'>('borme')
  // Sub-tab under Proyectos: 'objetivos' | 'listado'
  const [proyectosSubTab, setProyectosSubTab] = useState<'objetivos' | 'listado'>('objetivos')

  // Selected project for detail view
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [projectDetailSubTab, setProjectDetailSubTab] = useState<'cuentas' | 'objetivos' | 'presupuesto' | 'gastos'>('cuentas')

  // BORME State
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [provinciasList, setProvinciasList] = useState<string[]>([])
  const [selectedProvincia, setSelectedProvincia] = useState<string>('')
  const [constituciones, setConstituciones] = useState<any[]>([])
  const [loadingProvincias, setLoadingProvincias] = useState(false)
  const [loadingConstituciones, setLoadingConstituciones] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [bormeFilterNivel, setBormeFilterNivel] = useState<'TODOS' | 'ALTA' | 'MEDIA' | 'BAJA'>('TODOS')
  const [bormeSortOrder, setBormeSortOrder] = useState<'PRIORIDAD' | 'ORDEN'>('PRIORIDAD')

  // Objetivos (Leads / Targets) state
  const [objetivos, setObjetivos] = useState<Objetivo[]>([])
  const [objetivosFilterEstado, setObjetivosFilterEstado] = useState<string>('TODOS')
  const [objetivosSearch, setObjetivosSearch] = useState<string>('')

  // Proyectos state
  const [proyectos, setProyectos] = useState<Proyecto[]>([])
  const [proyectosFilterEstado, setProyectosFilterEstado] = useState<string>('TODOS')
  const [proyectosSearch, setProyectosSearch] = useState<string>('')
  const [showProjectModal, setShowProjectModal] = useState(false)
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null)
  const [projectForm, setProjectForm] = useState({
    nombre_proyecto: '',
    nombre_contacto: '',
    telefono: '',
    linkedin: '',
    email: '',
    estado: 'Fase Gratis' as 'Fase Gratis' | 'Fase Pago' | 'Terminado',
    notas: ''
  })

  // State for sub-modals inside project workspace
  const [showCuentaModal, setShowCuentaModal] = useState(false)
  const [cuentaForm, setCuentaForm] = useState({ servicio: '', usuario: '', password: '', notas: '' })
  const [showVisiblePasswords, setShowVisiblePasswords] = useState<{ [key: string]: boolean }>({})

  const [newObjetivoTitulo, setNewObjetivoTitulo] = useState('')
  
  const [gastoForm, setGastoForm] = useState({ concepto: '', importe: '', fecha: new Date().toISOString().split('T')[0] })
  const [showGastoModal, setShowGastoModal] = useState(false)

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  // Load auth session & fetch data from Supabase (fallback to localStorage)
  useEffect(() => {
    fetch('/api/auth')
      .then(res => res.json())
      .then(data => {
        if (data.authenticated) {
          setIsAuthenticated(true)
          loadProvinciasForDate(date)
          fetchDataFromSupabase()
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))

    try {
      const savedObjs = localStorage.getItem('nh_admin_objetivos')
      if (savedObjs) {
        setObjetivos(JSON.parse(savedObjs))
      }
      const savedProys = localStorage.getItem('nh_admin_proyectos')
      if (savedProys) {
        setProyectos(JSON.parse(savedProys))
      }
    } catch (e) {}
  }, [])

  const fetchDataFromSupabase = async () => {
    try {
      const { data: dbObjs, error: errObjs } = await supabase.from('borme_objetivos').select('*').order('added_at', { ascending: false })
      if (!errObjs && dbObjs) {
        setObjetivos(dbObjs)
        localStorage.setItem('nh_admin_objetivos', JSON.stringify(dbObjs))
      }
    } catch (e) {}

    try {
      const { data: dbProys, error: errProys } = await supabase.from('proyectos').select('*').order('created_at', { ascending: false })
      const { data: dbCuentas } = await supabase.from('proyecto_cuentas').select('*')
      const { data: dbGastos } = await supabase.from('proyecto_gastos').select('*')
      const { data: dbObjetivos } = await supabase.from('proyecto_objetivos').select('*')

      if (!errProys && dbProys) {
        const formattedProys = dbProys.map((p: any) => {
          const cuentasList = (dbCuentas && dbCuentas.length > 0)
            ? dbCuentas.filter((c: any) => c.proyecto_id === p.id)
            : (p.cuentas || [])

          const gastosList = (dbGastos && dbGastos.length > 0)
            ? dbGastos.filter((g: any) => g.proyecto_id === p.id)
            : (p.gastos || [])

          const objetivosList = (dbObjetivos && dbObjetivos.length > 0)
            ? dbObjetivos.filter((o: any) => o.proyecto_id === p.id)
            : (p.objetivos_proyecto || [])

          return {
            ...p,
            opcion1_desarrollo: p.opcion1_desarrollo || '',
            opcion1_mantenimiento: p.opcion1_mantenimiento || '',
            opcion2_desarrollo: p.opcion2_desarrollo || '',
            opcion2_mantenimiento: p.opcion2_mantenimiento || '',
            google_doc_url: p.google_doc_url || '',
            notas_presupuesto: p.notas_presupuesto || '',
            cuentas: cuentasList,
            gastos: gastosList,
            objetivos_proyecto: objetivosList
          }
        })
        setProyectos(formattedProys)
        localStorage.setItem('nh_admin_proyectos', JSON.stringify(formattedProys))
      }
    } catch (e) {}
  }

  // Sync Objetivos to localStorage & Supabase
  const updateObjetivos = async (newObjetivos: Objetivo[]) => {
    setObjetivos(newObjetivos)
    try {
      localStorage.setItem('nh_admin_objetivos', JSON.stringify(newObjetivos))
    } catch (e) {}

    try {
      await supabase.from('borme_objetivos').upsert(newObjetivos)
    } catch (e) {}
  }

  // Sync Proyectos to localStorage & Supabase
  const updateProyectos = async (newProyectos: Proyecto[]) => {
    setProyectos(newProyectos)
    try {
      localStorage.setItem('nh_admin_proyectos', JSON.stringify(newProyectos))
    } catch (e) {}

    try {
      // Map to clean payload without legacy 'presupuesto' JSON property
      const payload = newProyectos.map(p => {
        const { presupuesto, ...clean } = p as any
        return {
          id: clean.id,
          nombre_proyecto: clean.nombre_proyecto,
          nombre_contacto: clean.nombre_contacto || '',
          telefono: clean.telefono || '',
          linkedin: clean.linkedin || '',
          email: clean.email || '',
          estado: clean.estado || 'Fase Gratis',
          notas: clean.notas || '',
          created_at: clean.created_at,
          opcion1_desarrollo: clean.opcion1_desarrollo || '',
          opcion1_mantenimiento: clean.opcion1_mantenimiento || '',
          opcion2_desarrollo: clean.opcion2_desarrollo || '',
          opcion2_mantenimiento: clean.opcion2_mantenimiento || '',
          google_doc_url: clean.google_doc_url || '',
          notas_presupuesto: clean.notas_presupuesto || '',
          cuentas: clean.cuentas || [],
          objetivos_proyecto: clean.objetivos_proyecto || [],
          gastos: clean.gastos || []
        }
      })

      const { error: err } = await supabase.from('proyectos').upsert(payload)
      if (err) {
        console.error('Error al guardar en Supabase:', err)
      }
    } catch (e) {
      console.error('Error enviando datos a Supabase:', e)
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })
      const data = await res.json()
      
      if (data.success) {
        setIsAuthenticated(true)
        loadProvinciasForDate(date)
        fetchDataFromSupabase()
      } else {
        setError(data.message || 'Error de acceso')
      }
    } catch (err) {
      setError('Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  // Phase 1: Load list of available provinces for date
  const loadProvinciasForDate = async (selectedDate: string) => {
    setLoadingProvincias(true)
    setError('')
    setProvinciasList([])
    setSelectedProvincia('')
    setConstituciones([])

    try {
      const formattedDate = selectedDate.replace(/-/g, '')
      const res = await fetch(`/api/borme?date=${formattedDate}`)
      const data = await res.json()
      
      if (data.success && data.provincias) {
        setProvinciasList(data.provincias)
      } else {
        setError(data.message || 'No se pudieron cargar las provincias para esta fecha.')
      }
    } catch (err) {
      setError('Error al conectar con la API del BORME')
    } finally {
      setLoadingProvincias(false)
    }
  }

  // Phase 2: Load constitutions for selected province
  const loadConstituciones = async (selectedDate: string, provincia: string) => {
    setLoadingConstituciones(true)
    setError('')

    try {
      const formattedDate = selectedDate.replace(/-/g, '')
      const res = await fetch(`/api/borme?date=${formattedDate}&provincia=${encodeURIComponent(provincia)}`)
      const data = await res.json()
      
      if (data.success) {
        setConstituciones(data.data || [])
      } else {
        setError(data.message || 'Error al obtener datos de la provincia')
        setConstituciones([])
      }
    } catch (err) {
      setError('Error al descargar publicaciones')
    } finally {
      setLoadingConstituciones(false)
    }
  }

  const handleSelectProvincia = (prov: string) => {
    setSelectedProvincia(prov)
    loadConstituciones(date, prov)
  }

  // Add item from BORME to Objetivos
  const handleToggleObjetivo = (item: any) => {
    const existing = objetivos.find(o => o.empresa_nombre === item.empresa_nombre && o.fecha === item.fecha)
    
    if (existing) {
      setActiveTab('proyectos')
      setProyectosSubTab('objetivos')
    } else {
      const newObj: Objetivo = {
        id: `${item.fecha}-${item.empresa_nombre}-${Date.now()}`,
        empresa_nombre: item.empresa_nombre,
        provincia: item.provincia,
        fecha: item.fecha,
        texto_constitucion: item.texto_constitucion,
        estado: 'Pendiente',
        added_at: new Date().toISOString()
      }
      const updated = [newObj, ...objetivos]
      updateObjetivos(updated)
      showToast(`Añadido a Objetivos: ${item.empresa_nombre}`)
    }
  }

  // Change estado of an Objetivo
  const handleChangeEstado = (id: string, newEstado: 'Pendiente' | 'Contactado' | 'En conversaciones' | 'Descartado') => {
    const updated = objetivos.map(o => o.id === id ? { ...o, estado: newEstado } : o)
    updateObjetivos(updated)
    showToast(`Estado actualizado: ${newEstado}`)
  }

  // Delete an Objetivo
  const handleDeleteObjetivo = async (id: string) => {
    const updated = objetivos.filter(o => o.id !== id)
    updateObjetivos(updated)
    showToast('Objetivo eliminado')
    try {
      await supabase.from('borme_objetivos').delete().eq('id', id)
    } catch (e) {}
  }

  // Update notes of an Objetivo
  const handleUpdateNotas = (id: string, notas: string) => {
    const updated = objetivos.map(o => o.id === id ? { ...o, notas } : o)
    updateObjetivos(updated)
  }

  // Convert Objetivo into a Project
  const handleConvertObjetivoToProyecto = (obj: Objetivo) => {
    setEditingProjectId(null)
    setProjectForm({
      nombre_proyecto: obj.empresa_nombre,
      nombre_contacto: '',
      telefono: '',
      linkedin: '',
      email: '',
      estado: 'Fase Gratis',
      notas: `Creado desde Objetivo BORME (${obj.fecha} - ${obj.provincia}).\n\n${obj.notas || ''}`
    })
    setActiveTab('proyectos')
    setProyectosSubTab('listado')
    setShowProjectModal(true)
  }

  // Open Project Modal for creating
  const handleOpenCreateProject = () => {
    setEditingProjectId(null)
    setProjectForm({
      nombre_proyecto: '',
      nombre_contacto: '',
      telefono: '',
      linkedin: '',
      email: '',
      estado: 'Fase Gratis',
      notas: ''
    })
    setShowProjectModal(true)
  }

  // Open Project Modal for editing
  const handleOpenEditProject = (p: Proyecto) => {
    setEditingProjectId(p.id)
    setProjectForm({
      nombre_proyecto: p.nombre_proyecto,
      nombre_contacto: p.nombre_contacto,
      telefono: p.telefono,
      linkedin: p.linkedin,
      email: p.email,
      estado: p.estado,
      notas: p.notas || ''
    })
    setShowProjectModal(true)
  }

  // Save Project (Create or Update)
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!projectForm.nombre_proyecto.trim()) return

    if (editingProjectId) {
      const updated = proyectos.map(p => p.id === editingProjectId ? {
        ...p,
        ...projectForm
      } : p)
      updateProyectos(updated)
      showToast(`Proyecto actualizado: ${projectForm.nombre_proyecto}`)
    } else {
      const newProy: Proyecto = {
        id: `proy-${Date.now()}`,
        ...projectForm,
        created_at: new Date().toISOString(),
        opcion1_desarrollo: '',
        opcion1_mantenimiento: '',
        opcion2_desarrollo: '',
        opcion2_mantenimiento: '',
        google_doc_url: '',
        notas_presupuesto: '',
        cuentas: [],
        objetivos_proyecto: [],
        presupuesto: {
          desarrollo: '',
          mantenimiento: '',
          opcion1_desarrollo: '',
          opcion1_mantenimiento: '',
          opcion2_desarrollo: '',
          opcion2_mantenimiento: '',
          notas: '',
          google_doc_url: ''
        },
        gastos: []
      }
      const updated = [newProy, ...proyectos]
      updateProyectos(updated)
      showToast(`Nuevo proyecto creado: ${projectForm.nombre_proyecto}`)
    }

    setShowProjectModal(false)
  }

  // Delete a Project
  const handleDeleteProyecto = async (id: string) => {
    const updated = proyectos.filter(p => p.id !== id)
    updateProyectos(updated)
    if (selectedProjectId === id) setSelectedProjectId(null)
    showToast('Proyecto eliminado')
    try {
      await supabase.from('proyectos').delete().eq('id', id)
    } catch (e) {}
  }

  // Change Project Estado directly from card
  const handleChangeProyectoEstado = (id: string, newEstado: 'Fase Gratis' | 'Fase Pago' | 'Terminado') => {
    const updated = proyectos.map(p => p.id === id ? { ...p, estado: newEstado } : p)
    updateProyectos(updated)
    showToast(`Estado de proyecto: ${newEstado}`)
  }

  // SUB-MANAGEMENT FUNCTIONS FOR PROJECT WORKSPACE

  // Add account to selected project
  const handleAddCuenta = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedProjectId || !cuentaForm.servicio.trim()) return

    const newCuenta: CuentaProyecto = {
      id: `acc-${Date.now()}`,
      servicio: cuentaForm.servicio,
      usuario: cuentaForm.usuario,
      password: cuentaForm.password,
      notas: cuentaForm.notas
    }

    const updated = proyectos.map(p => {
      if (p.id === selectedProjectId) {
        return { ...p, cuentas: [...(p.cuentas || []), newCuenta] }
      }
      return p
    })

    setProyectos(updated)
    try {
      localStorage.setItem('nh_admin_proyectos', JSON.stringify(updated))
    } catch (e) {}

    setCuentaForm({ servicio: '', usuario: '', password: '', notas: '' })
    setShowCuentaModal(false)
    showToast(`Cuenta añadida: ${newCuenta.servicio}`)

    try {
      await supabase.from('proyecto_cuentas').insert({
        id: newCuenta.id,
        proyecto_id: selectedProjectId,
        servicio: newCuenta.servicio,
        usuario: newCuenta.usuario,
        password: newCuenta.password,
        notas: newCuenta.notas
      })
    } catch (e) {}
  }

  // Delete account from selected project
  const handleDeleteCuenta = async (cuentaId: string) => {
    if (!selectedProjectId) return
    const updated = proyectos.map(p => {
      if (p.id === selectedProjectId) {
        return { ...p, cuentas: (p.cuentas || []).filter(c => c.id !== cuentaId) }
      }
      return p
    })
    setProyectos(updated)
    try {
      localStorage.setItem('nh_admin_proyectos', JSON.stringify(updated))
    } catch (e) {}
    showToast('Cuenta eliminada')

    try {
      await supabase.from('proyecto_cuentas').delete().eq('id', cuentaId)
    } catch (e) {}
  }

  // Add objective to selected project
  const handleAddObjetivoProyecto = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedProjectId || !newObjetivoTitulo.trim()) return

    const newObj: ObjetivoProyecto = {
      id: `objp-${Date.now()}`,
      titulo: newObjetivoTitulo.trim(),
      completado: false
    }

    const updated = proyectos.map(p => {
      if (p.id === selectedProjectId) {
        return { ...p, objetivos_proyecto: [...(p.objetivos_proyecto || []), newObj] }
      }
      return p
    })

    setProyectos(updated)
    try {
      localStorage.setItem('nh_admin_proyectos', JSON.stringify(updated))
    } catch (e) {}
    setNewObjetivoTitulo('')
    showToast('Objetivo añadido')

    try {
      await supabase.from('proyecto_objetivos').insert({
        id: newObj.id,
        proyecto_id: selectedProjectId,
        titulo: newObj.titulo,
        completado: false
      })
    } catch (e) {}
  }

  // Toggle objective completed status
  const handleToggleObjetivoProyecto = async (objetivoId: string) => {
    if (!selectedProjectId) return
    let newStatus = false
    const updated = proyectos.map(p => {
      if (p.id === selectedProjectId) {
        const objs = (p.objetivos_proyecto || []).map(o => {
          if (o.id === objetivoId) {
            newStatus = !o.completado
            return { ...o, completado: newStatus }
          }
          return o
        })
        return { ...p, objetivos_proyecto: objs }
      }
      return p
    })
    setProyectos(updated)
    try {
      localStorage.setItem('nh_admin_proyectos', JSON.stringify(updated))
    } catch (e) {}

    try {
      await supabase.from('proyecto_objetivos').update({ completado: newStatus }).eq('id', objetivoId)
    } catch (e) {}
  }

  // Delete objective from selected project
  const handleDeleteObjetivoProyecto = async (objetivoId: string) => {
    if (!selectedProjectId) return
    const updated = proyectos.map(p => {
      if (p.id === selectedProjectId) {
        return { ...p, objetivos_proyecto: (p.objetivos_proyecto || []).filter(o => o.id !== objetivoId) }
      }
      return p
    })
    setProyectos(updated)
    try {
      localStorage.setItem('nh_admin_proyectos', JSON.stringify(updated))
    } catch (e) {}
    showToast('Objetivo eliminado')

    try {
      await supabase.from('proyecto_objetivos').delete().eq('id', objetivoId)
    } catch (e) {}
  }

  // Update Budget for selected project in local state
  const handleUpdatePresupuesto = (
    campo: 'opcion1_desarrollo' | 'opcion1_mantenimiento' | 'opcion2_desarrollo' | 'opcion2_mantenimiento' | 'notas_presupuesto' | 'google_doc_url',
    valor: string
  ) => {
    if (!selectedProjectId) return
    const updated = proyectos.map(p => {
      if (p.id === selectedProjectId) {
        return {
          ...p,
          [campo]: valor
        }
      }
      return p
    })
    setProyectos(updated)
    try {
      localStorage.setItem('nh_admin_proyectos', JSON.stringify(updated))
    } catch (e) {}
  }

  // Explicitly Save Budget
  const handleSavePresupuestoExplicit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!selectedProjectId) return
    await updateProyectos(proyectos)
    showToast('Presupuesto guardado')
  }

  // Add Expense to selected project
  const handleAddGasto = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedProjectId || !gastoForm.concepto.trim()) return

    const newGasto: GastoProyecto = {
      id: `gast-${Date.now()}`,
      concepto: gastoForm.concepto,
      importe: parseFloat(gastoForm.importe) || 0,
      fecha: gastoForm.fecha
    }

    const updated = proyectos.map(p => {
      if (p.id === selectedProjectId) {
        return { ...p, gastos: [...(p.gastos || []), newGasto] }
      }
      return p
    })

    setProyectos(updated)
    try {
      localStorage.setItem('nh_admin_proyectos', JSON.stringify(updated))
    } catch (e) {}

    setGastoForm({ concepto: '', importe: '', fecha: new Date().toISOString().split('T')[0] })
    setShowGastoModal(false)
    showToast('Gasto registrado')

    try {
      await supabase.from('proyecto_gastos').insert({
        id: newGasto.id,
        proyecto_id: selectedProjectId,
        concepto: newGasto.concepto,
        importe: newGasto.importe,
        fecha: newGasto.fecha
      })
    } catch (e) {}
  }

  // Delete expense
  const handleDeleteGasto = async (gastoId: string) => {
    if (!selectedProjectId) return
    const updated = proyectos.map(p => {
      if (p.id === selectedProjectId) {
        return { ...p, gastos: (p.gastos || []).filter(g => g.id !== gastoId) }
      }
      return p
    })
    setProyectos(updated)
    try {
      localStorage.setItem('nh_admin_proyectos', JSON.stringify(updated))
    } catch (e) {}
    showToast('Gasto eliminado')

    try {
      await supabase.from('proyecto_gastos').delete().eq('id', gastoId)
    } catch (e) {}
  }

  const selectedProject = useMemo(() => {
    return proyectos.find(p => p.id === selectedProjectId) || null
  }, [proyectos, selectedProjectId])

  // Classified and Filtered BORME Constituciones
  const { uniqueConstituciones, filteredConstituciones } = useMemo(() => {
    // Safely deduplicate entries by company name and date
    const uniqueMap = new Map<string, any>()
    
    constituciones.forEach((item, idx) => {
      const nameStr = (item.empresa_nombre || item.empresa || item.nombre || '').toString().toLowerCase().trim()
      const dateStr = (item.fecha || '').toString().trim()
      const key = nameStr ? `${nameStr}-${dateStr}` : `item-${idx}`
      
      if (!uniqueMap.has(key)) {
        uniqueMap.set(key, item)
      }
    })
    
    const uniqueList = Array.from(uniqueMap.values())
      .filter(item => item.texto_constitucion && item.texto_constitucion.trim().length > 5)
      .map(item => {
        const empNombre = item.empresa_nombre || item.empresa || item.nombre || 'EMPRESA CONSTITUIDA'
        return {
          ...item,
          empresa_nombre: empNombre,
          prioridad: clasificarBormeItem(item.texto_constitucion, empNombre)
        }
      })

    const filtered = uniqueList.filter(item => {
      const matchesSearch = !searchTerm ||
        item.empresa_nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.texto_constitucion?.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesPrioridad = bormeFilterNivel === 'TODOS' || item.prioridad.nivel === bormeFilterNivel

      return matchesSearch && matchesPrioridad
    })

    if (bormeSortOrder === 'PRIORIDAD') {
      const orderMap: Record<string, number> = { ALTA: 1, MEDIA: 2, BAJA: 3 }
      filtered.sort((a, b) => orderMap[a.prioridad.nivel] - orderMap[b.prioridad.nivel])
    }

    return {
      uniqueConstituciones: uniqueList,
      filteredConstituciones: filtered
    }
  }, [constituciones, searchTerm, bormeFilterNivel, bormeSortOrder])

  // Filtered Objetivos list
  const filteredObjetivos = useMemo(() => {
    return objetivos.filter(o => {
      const matchesEstado = objetivosFilterEstado === 'TODOS' || o.estado === objetivosFilterEstado
      const matchesSearch = !objetivosSearch ||
        o.empresa_nombre?.toLowerCase().includes(objetivosSearch.toLowerCase()) ||
        o.provincia?.toLowerCase().includes(objetivosSearch.toLowerCase()) ||
        o.texto_constitucion?.toLowerCase().includes(objetivosSearch.toLowerCase()) ||
        o.notas?.toLowerCase().includes(objetivosSearch.toLowerCase())
      
      return matchesEstado && matchesSearch
    })
  }, [objetivos, objetivosFilterEstado, objetivosSearch])

  // Filtered Proyectos list
  const filteredProyectos = useMemo(() => {
    return proyectos.filter(p => {
      const matchesEstado = proyectosFilterEstado === 'TODOS' || p.estado === proyectosFilterEstado
      const matchesSearch = !proyectosSearch ||
        p.nombre_proyecto?.toLowerCase().includes(proyectosSearch.toLowerCase()) ||
        p.nombre_contacto?.toLowerCase().includes(proyectosSearch.toLowerCase()) ||
        p.telefono?.toLowerCase().includes(proyectosSearch.toLowerCase()) ||
        p.email?.toLowerCase().includes(proyectosSearch.toLowerCase()) ||
        p.linkedin?.toLowerCase().includes(proyectosSearch.toLowerCase()) ||
        p.notas?.toLowerCase().includes(proyectosSearch.toLowerCase())
      
      return matchesEstado && matchesSearch
    })
  }, [proyectos, proyectosFilterEstado, proyectosSearch])

  // Counts by status for Objetivos
  const counts = useMemo(() => {
    return {
      todos: objetivos.length,
      pendiente: objetivos.filter(o => o.estado === 'Pendiente').length,
      contactado: objetivos.filter(o => o.estado === 'Contactado').length,
      conversaciones: objetivos.filter(o => o.estado === 'En conversaciones').length,
      descartado: objetivos.filter(o => o.estado === 'Descartado').length,
    }
  }, [objetivos])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-bg">
        <div className="w-8 h-8 border-2 border-brand-dark border-t-transparent animate-spin"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-bg p-4 font-sans">
        <div className="bg-white p-8 sm:p-10 border border-brand-border shadow-sm max-w-md w-full">
          <div className="mb-6">
            <Link href="/" className="font-display text-sm font-bold tracking-tight text-brand-muted hover:text-brand-text transition-colors block mb-2">
              ← volver a hidalgonoe.com
            </Link>
            <h1 className="font-display text-2xl font-bold tracking-tight text-brand-text">
              panel admin.
            </h1>
            <p className="text-xs text-brand-muted font-sans mt-1">
              Introduce la contraseña de acceso.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-display text-xs font-semibold uppercase tracking-wider text-brand-text mb-1.5">
                Contraseña
              </label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-brand-border bg-brand-bg text-brand-text px-3 py-2.5 text-sm font-mono focus:outline-none focus:border-brand-dark transition-colors rounded-none"
                placeholder="••••••••••••"
                required
              />
            </div>
            {error && <p className="text-red-600 text-xs font-mono">{error}</p>}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-brand-dark text-white font-display text-xs uppercase tracking-widest py-3 font-semibold hover:bg-zinc-800 transition-colors rounded-none"
            >
              Acceder al Panel
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans py-8 px-4 sm:px-6 relative">
      
      {/* Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-brand-dark text-white text-xs font-mono py-3 px-5 border border-brand-dark/20 shadow-xl flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* PROJECT CREATION / EDIT MODAL */}
      {showProjectModal && (
        <div className="fixed inset-0 z-50 bg-brand-dark/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-brand-border p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6">
            <div className="flex justify-between items-start border-b border-brand-border pb-4">
              <div>
                <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                  {editingProjectId ? 'Editar Proyecto' : 'Nuevo Proyecto'}
                </span>
                <h2 className="font-display text-xl font-bold tracking-tight text-brand-text mt-0.5">
                  {editingProjectId ? 'Actualizar Ficha de Proyecto' : 'Crear Ficha de Proyecto'}
                </h2>
              </div>
              <button 
                onClick={() => setShowProjectModal(false)}
                className="text-brand-muted hover:text-brand-text font-mono text-sm p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4 text-xs font-sans">
              <div>
                <label className="block font-display text-xs font-semibold uppercase tracking-wider text-brand-text mb-1">
                  Nombre del Proyecto *
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="ej: Web Corporativa Asesoría / E-commerce Moda"
                  value={projectForm.nombre_proyecto}
                  onChange={(e) => setProjectForm({ ...projectForm, nombre_proyecto: e.target.value })}
                  className="w-full border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-sans focus:outline-none focus:border-brand-dark rounded-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-display text-xs font-semibold uppercase tracking-wider text-brand-text mb-1">
                    Nombre del Contacto
                  </label>
                  <input 
                    type="text" 
                    placeholder="ej: Juan Pérez"
                    value={projectForm.nombre_contacto}
                    onChange={(e) => setProjectForm({ ...projectForm, nombre_contacto: e.target.value })}
                    className="w-full border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-sans focus:outline-none focus:border-brand-dark rounded-none"
                  />
                </div>

                <div>
                  <label className="block font-display text-xs font-semibold uppercase tracking-wider text-brand-text mb-1">
                    Número de Teléfono
                  </label>
                  <input 
                    type="tel" 
                    placeholder="ej: +34 600 000 000"
                    value={projectForm.telefono}
                    onChange={(e) => setProjectForm({ ...projectForm, telefono: e.target.value })}
                    className="w-full border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-sans focus:outline-none focus:border-brand-dark rounded-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-display text-xs font-semibold uppercase tracking-wider text-brand-text mb-1">
                    Email
                  </label>
                  <input 
                    type="email" 
                    placeholder="ej: contacto@empresa.com"
                    value={projectForm.email}
                    onChange={(e) => setProjectForm({ ...projectForm, email: e.target.value })}
                    className="w-full border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-sans focus:outline-none focus:border-brand-dark rounded-none"
                  />
                </div>

                <div>
                  <label className="block font-display text-xs font-semibold uppercase tracking-wider text-brand-text mb-1">
                    Perfil de LinkedIn
                  </label>
                  <input 
                    type="text" 
                    placeholder="ej: linkedin.com/in/usuario"
                    value={projectForm.linkedin}
                    onChange={(e) => setProjectForm({ ...projectForm, linkedin: e.target.value })}
                    className="w-full border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-sans focus:outline-none focus:border-brand-dark rounded-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-display text-xs font-semibold uppercase tracking-wider text-brand-text mb-1">
                  Estado del Proyecto
                </label>
                <select
                  value={projectForm.estado}
                  onChange={(e) => setProjectForm({ ...projectForm, estado: e.target.value as any })}
                  className="w-full border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-display font-semibold uppercase tracking-wider focus:outline-none focus:border-brand-dark rounded-none"
                >
                  <option value="Fase Gratis">FASE GRATIS</option>
                  <option value="Fase Pago">FASE PAGO</option>
                  <option value="Terminado">TERMINADO</option>
                </select>
              </div>

              <div>
                <label className="block font-display text-xs font-semibold uppercase tracking-wider text-brand-text mb-1">
                  Notas / Detalles del Proyecto
                </label>
                <textarea 
                  rows={3}
                  placeholder="Detalles del acuerdo, requerimientos técnicos, enlaces..."
                  value={projectForm.notas}
                  onChange={(e) => setProjectForm({ ...projectForm, notas: e.target.value })}
                  className="w-full border border-brand-border bg-brand-bg text-brand-text p-3 text-xs font-sans focus:outline-none focus:border-brand-dark rounded-none"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-brand-border">
                <button
                  type="button"
                  onClick={() => setShowProjectModal(false)}
                  className="px-4 py-2 border border-brand-border text-brand-muted hover:text-brand-text font-display text-xs uppercase tracking-wider rounded-none"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-brand-dark text-white font-display text-xs uppercase tracking-wider font-semibold hover:bg-zinc-800 rounded-none"
                >
                  {editingProjectId ? 'Guardar Cambios' : 'Crear Proyecto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL FOR ADDING ACCOUNT TO PROJECT */}
      {showCuentaModal && selectedProjectId && (
        <div className="fixed inset-0 z-50 bg-brand-dark/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-brand-border p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-brand-border pb-3">
              <h3 className="font-display text-base font-bold text-brand-text flex items-center gap-2">
                <IconLock className="w-4 h-4 text-brand-text" />
                <span>Añadir Cuenta o Acceso</span>
              </h3>
              <button onClick={() => setShowCuentaModal(false)} className="text-brand-muted font-mono text-sm">✕</button>
            </div>

            <form onSubmit={handleAddCuenta} className="space-y-3 text-xs">
              <div>
                <label className="block font-display text-[10px] uppercase font-semibold text-brand-text mb-1">
                  Servicio / Plataforma *
                </label>
                <input
                  type="text"
                  required
                  placeholder="ej: Supabase / Vercel / Email Hostinger"
                  value={cuentaForm.servicio}
                  onChange={(e) => setCuentaForm({ ...cuentaForm, servicio: e.target.value })}
                  className="w-full border border-brand-border bg-brand-bg px-3 py-2 text-xs font-sans rounded-none focus:outline-none focus:border-brand-dark"
                />
              </div>

              <div>
                <label className="block font-display text-[10px] uppercase font-semibold text-brand-text mb-1">
                  Usuario / Email
                </label>
                <input
                  type="text"
                  placeholder="ej: admin@cliente.com"
                  value={cuentaForm.usuario}
                  onChange={(e) => setCuentaForm({ ...cuentaForm, usuario: e.target.value })}
                  className="w-full border border-brand-border bg-brand-bg px-3 py-2 text-xs font-sans rounded-none focus:outline-none focus:border-brand-dark"
                />
              </div>

              <div>
                <label className="block font-display text-[10px] uppercase font-semibold text-brand-text mb-1">
                  Contraseña
                </label>
                <input
                  type="text"
                  placeholder="••••••••••••"
                  value={cuentaForm.password}
                  onChange={(e) => setCuentaForm({ ...cuentaForm, password: e.target.value })}
                  className="w-full border border-brand-border bg-brand-bg px-3 py-2 text-xs font-mono rounded-none focus:outline-none focus:border-brand-dark"
                />
              </div>

              <div>
                <label className="block font-display text-[10px] uppercase font-semibold text-brand-text mb-1">
                  Notas de Acceso
                </label>
                <textarea
                  rows={2}
                  placeholder="ej: Requiere 2FA activado / Enlace de login..."
                  value={cuentaForm.notas}
                  onChange={(e) => setCuentaForm({ ...cuentaForm, notas: e.target.value })}
                  className="w-full border border-brand-border bg-brand-bg p-2 text-xs font-sans rounded-none focus:outline-none focus:border-brand-dark"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-brand-border">
                <button
                  type="button"
                  onClick={() => setShowCuentaModal(false)}
                  className="px-3 py-1.5 border border-brand-border text-brand-muted font-display text-xs uppercase"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 bg-brand-dark text-white font-display text-xs uppercase font-semibold"
                >
                  Guardar Acceso
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL FOR ADDING EXPENSE TO PROJECT */}
      {showGastoModal && selectedProjectId && (
        <div className="fixed inset-0 z-50 bg-brand-dark/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-brand-border p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-brand-border pb-3">
              <h3 className="font-display text-base font-bold text-brand-text flex items-center gap-2">
                <IconTrendingDown className="w-4 h-4 text-brand-text" />
                <span>Registrar Gasto del Proyecto</span>
              </h3>
              <button onClick={() => setShowGastoModal(false)} className="text-brand-muted font-mono text-sm">✕</button>
            </div>

            <form onSubmit={handleAddGasto} className="space-y-3 text-xs">
              <div>
                <label className="block font-display text-[10px] uppercase font-semibold text-brand-text mb-1">
                  Concepto del Gasto *
                </label>
                <input
                  type="text"
                  required
                  placeholder="ej: Dominio / Plugin Pro / Licencia API"
                  value={gastoForm.concepto}
                  onChange={(e) => setGastoForm({ ...gastoForm, concepto: e.target.value })}
                  className="w-full border border-brand-border bg-brand-bg px-3 py-2 text-xs font-sans rounded-none focus:outline-none focus:border-brand-dark"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-display text-[10px] uppercase font-semibold text-brand-text mb-1">
                    Importe (€)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="ej: 29.99"
                    value={gastoForm.importe}
                    onChange={(e) => setGastoForm({ ...gastoForm, importe: e.target.value })}
                    className="w-full border border-brand-border bg-brand-bg px-3 py-2 text-xs font-mono rounded-none focus:outline-none focus:border-brand-dark"
                  />
                </div>

                <div>
                  <label className="block font-display text-[10px] uppercase font-semibold text-brand-text mb-1">
                    Fecha
                  </label>
                  <input
                    type="date"
                    value={gastoForm.fecha}
                    onChange={(e) => setGastoForm({ ...gastoForm, fecha: e.target.value })}
                    className="w-full border border-brand-border bg-brand-bg px-2 py-2 text-xs font-mono rounded-none focus:outline-none focus:border-brand-dark"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-brand-border">
                <button
                  type="button"
                  onClick={() => setShowGastoModal(false)}
                  className="px-3 py-1.5 border border-brand-border text-brand-muted font-display text-xs uppercase"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 bg-brand-dark text-white font-display text-xs uppercase font-semibold"
                >
                  Guardar Gasto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Container className="max-w-6xl space-y-8">
        
        {/* Brand Admin Header */}
        <header className="border-b border-brand-border pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="flex items-center gap-3">
              <Link href="/" className="font-display text-lg font-bold tracking-tight text-brand-text hover:opacity-75 transition-opacity">
                noé hidalgo.
              </Link>
              <span className="text-xs font-mono border border-brand-dark/15 px-2 py-0.5 text-brand-muted uppercase">
                panel admin
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-text mt-3">
              Gestión Comercial & Proyectos
            </h1>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border border-brand-border p-1 bg-white select-none w-full md:w-auto">
            <button
              onClick={() => {
                setActiveTab('borme')
                setSelectedProjectId(null)
              }}
              className={`flex-1 md:flex-none px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'borme'
                  ? 'bg-brand-dark text-white'
                  : 'text-brand-muted hover:text-brand-text bg-transparent'
              }`}
            >
              <IconSearch className="w-3.5 h-3.5" />
              <span>Prospectos (BORME)</span>
            </button>

            <button
              onClick={() => setActiveTab('proyectos')}
              className={`flex-1 md:flex-none px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'proyectos'
                  ? 'bg-brand-dark text-white'
                  : 'text-brand-muted hover:text-brand-text bg-transparent'
              }`}
            >
              <IconFolder className="w-3.5 h-3.5" />
              <span>Proyectos</span>
              {proyectos.length > 0 && (
                <span className={`text-[10px] font-mono px-1.5 py-0.2 ${
                  activeTab === 'proyectos' ? 'bg-white text-brand-dark font-bold' : 'bg-brand-dark/10 text-brand-dark font-bold'
                }`}>
                  {proyectos.length}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* TAB 1: BORME / PROSPECTOS */}
        {activeTab === 'borme' && (
          <div className="space-y-8">
            <div className="bg-white border border-brand-border p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                    Buscador BORME
                  </span>
                  <h2 className="font-display text-xl font-bold tracking-tight text-brand-text mt-1">
                    Nuevas Empresas Constituidas
                  </h2>
                  <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                    Paso 1: Elige fecha para listar las provincias publicadas en el Registro Mercantil.
                  </p>
                </div>
                
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <input 
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-mono focus:outline-none focus:border-brand-dark rounded-none"
                  />
                  <button 
                    onClick={() => loadProvinciasForDate(date)}
                    disabled={loadingProvincias}
                    className="bg-brand-dark text-white px-5 py-2.5 font-display text-xs uppercase tracking-wider font-semibold hover:bg-zinc-800 disabled:opacity-50 transition-colors whitespace-nowrap rounded-none flex items-center gap-2"
                  >
                    <IconSearch className="w-3.5 h-3.5" />
                    <span>{loadingProvincias ? 'Consultando...' : 'Consultar Fecha'}</span>
                  </button>
                </div>
              </div>

              {error && (
                <div className="border border-red-200 bg-red-50/50 text-red-800 p-4 text-xs font-mono">
                  {error}
                </div>
              )}
            </div>

            {/* Phase 1: Province Selection Grid */}
            {loadingProvincias ? (
              <div className="bg-white border border-brand-border p-12 text-center">
                <div className="w-6 h-6 border-2 border-brand-dark border-t-transparent animate-spin mx-auto mb-3"></div>
                <p className="text-xs text-brand-muted font-mono">Consultando el sumario del BOE...</p>
              </div>
            ) : provinciasList.length > 0 ? (
              <div className="bg-white border border-brand-border p-6 sm:p-8 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                      Paso 2
                    </span>
                    <h3 className="font-display text-lg font-bold tracking-tight text-brand-text">
                      Provincias Disponibles ({provinciasList.length})
                    </h3>
                  </div>
                  {selectedProvincia && (
                    <span className="text-xs font-mono border border-brand-dark/20 px-3 py-1 bg-brand-bg">
                      PROVINCIA: {selectedProvincia === 'ALL' ? 'TODAS' : selectedProvincia}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    onClick={() => handleSelectProvincia('ALL')}
                    className={`px-3.5 py-2 text-xs font-display font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                      selectedProvincia === 'ALL'
                        ? 'bg-brand-dark text-white'
                        : 'bg-brand-bg text-brand-text border border-brand-border hover:border-brand-dark'
                    }`}
                  >
                    <IconGlobe className="w-3.5 h-3.5" />
                    <span>TODAS LAS PROVINCIAS ({provinciasList.length})</span>
                  </button>

                  {provinciasList.map((prov) => (
                    <button
                      key={prov}
                      onClick={() => handleSelectProvincia(prov)}
                      className={`px-3.5 py-2 text-xs font-display font-medium transition-colors ${
                        selectedProvincia === prov
                          ? 'bg-brand-dark text-white font-bold'
                          : 'bg-brand-bg text-brand-muted hover:text-brand-text border border-brand-border hover:border-brand-dark'
                      }`}
                    >
                      {prov}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Phase 2: Constituciones List */}
            {selectedProvincia && (
              <div className="space-y-4">
                {loadingConstituciones ? (
                  <div className="bg-white border border-brand-border p-16 text-center">
                    <div className="w-8 h-8 border-2 border-brand-dark border-t-transparent animate-spin mx-auto mb-4"></div>
                    <p className="font-display text-sm font-bold text-brand-text">
                      Analizando PDF de: {selectedProvincia === 'ALL' ? 'Todas las provincias' : selectedProvincia}
                    </p>
                    <p className="text-xs text-brand-muted font-mono mt-1">Extrayendo actos de constitución...</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-white border border-brand-border p-5 space-y-4">
                      {/* Search and Sort Row */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <input
                          type="text"
                          placeholder="Buscar por empresa u objeto social..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full sm:w-80 border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-sans focus:outline-none focus:border-brand-dark rounded-none"
                        />

                        <div className="flex items-center gap-2 self-end sm:self-auto text-xs font-sans">
                          <span className="text-brand-muted font-display font-semibold uppercase text-[10px]">Ordenar por:</span>
                          <select
                            value={bormeSortOrder}
                            onChange={(e) => setBormeSortOrder(e.target.value as any)}
                            className="border border-brand-border bg-brand-bg text-brand-text px-3 py-1.5 text-xs font-mono focus:outline-none focus:border-brand-dark rounded-none cursor-pointer"
                          >
                            <option value="PRIORIDAD">MÁS INTERESANTES PRIMERO (🔥)</option>
                            <option value="ORDEN">ORDEN DEL BORME</option>
                          </select>
                        </div>
                      </div>

                      {/* Filter Pills Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-brand-border/60">
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => setBormeFilterNivel('TODOS')}
                            className={`px-3 py-1 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                              bormeFilterNivel === 'TODOS'
                                ? 'bg-brand-dark text-white border-brand-dark'
                                : 'bg-brand-bg text-brand-muted border-brand-border hover:border-brand-dark'
                            }`}
                          >
                            TODAS ({uniqueConstituciones.length})
                          </button>

                          <button
                            onClick={() => setBormeFilterNivel('ALTA')}
                            className={`px-3 py-1 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                              bormeFilterNivel === 'ALTA'
                                ? 'bg-emerald-700 text-white border-emerald-700'
                                : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:border-emerald-400'
                            }`}
                          >
                            🔥 ALTA PRIORIDAD ({uniqueConstituciones.filter(c => c.prioridad.nivel === 'ALTA').length})
                          </button>

                          <button
                            onClick={() => setBormeFilterNivel('MEDIA')}
                            className={`px-3 py-1 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                              bormeFilterNivel === 'MEDIA'
                                ? 'bg-blue-700 text-white border-blue-700'
                                : 'bg-blue-50 text-blue-900 border-blue-200 hover:border-blue-400'
                            }`}
                          >
                            ⚡ INTERÉS MEDIO ({uniqueConstituciones.filter(c => c.prioridad.nivel === 'MEDIA').length})
                          </button>

                          <button
                            onClick={() => setBormeFilterNivel('BAJA')}
                            className={`px-3 py-1 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                              bormeFilterNivel === 'BAJA'
                                ? 'bg-zinc-700 text-white border-zinc-700'
                                : 'bg-zinc-100 text-zinc-700 border-zinc-300 hover:border-zinc-500'
                            }`}
                          >
                            📁 PATRIMONIAL / BAJA ({uniqueConstituciones.filter(c => c.prioridad.nivel === 'BAJA').length})
                          </button>
                        </div>

                        <span className="text-xs font-mono text-brand-muted">
                          MOSTRANDO: {filteredConstituciones.length} / {uniqueConstituciones.length}
                        </span>
                      </div>
                    </div>

                    {filteredConstituciones.length === 0 ? (
                      <div className="text-center py-16 text-brand-muted bg-white border border-dashed border-brand-border font-sans text-xs">
                        No se encontraron actos de constitución para los filtros seleccionados.
                      </div>
                    ) : (
                      filteredConstituciones.map((item, index) => {
                        const targetObj = objetivos.find(o => o.empresa_nombre === item.empresa_nombre && o.fecha === item.fecha)
                        
                        return (
                          <div key={index} className="bg-white border border-brand-border p-6 space-y-4 hover:border-brand-dark/30 transition-colors">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-brand-border/60 pb-3">
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-brand-text">
                                    {item.empresa_nombre}
                                  </h3>
                                  <span className={`text-[10px] font-mono border px-2 py-0.5 uppercase ${item.prioridad.colorBadge}`}>
                                    {item.prioridad.label}
                                  </span>
                                </div>
                                <span className="inline-block mt-1 font-mono text-[10px] text-brand-muted uppercase">
                                  PROVINCIA: {item.provincia || 'DESCONOCIDA'}
                                </span>
                              </div>

                              <button
                                onClick={() => handleToggleObjetivo(item)}
                                className={`text-xs font-display font-semibold uppercase tracking-wider px-4 py-2 border transition-all shrink-0 flex items-center gap-1.5 ${
                                  targetObj
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                    : 'bg-brand-dark text-white border-brand-dark hover:bg-zinc-800'
                                }`}
                              >
                                {targetObj ? (
                                  <>
                                    <IconCheck className="w-3.5 h-3.5" />
                                    <span>EN OBJETIVOS ({targetObj.estado.toUpperCase()})</span>
                                  </>
                                ) : (
                                  <>
                                    <IconTarget className="w-3.5 h-3.5" />
                                    <span>AÑADIR A OBJETIVOS</span>
                                  </>
                                )}
                              </button>
                            </div>

                            <p className="text-brand-text text-xs sm:text-sm font-sans leading-relaxed whitespace-pre-line text-pretty opacity-90">
                              {item.texto_constitucion}
                            </p>
                          </div>
                        )
                      })
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROYECTOS & OBJETIVOS */}
        {activeTab === 'proyectos' && (
          <div className="space-y-8">
            
            {/* If a project is selected, show DETAILED PROJECT WORKSPACE */}
            {selectedProject ? (
              <div className="space-y-6">
                
                {/* Workspace Header & Breadcrumbs */}
                <div className="bg-white border border-brand-border p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-border pb-4">
                    <div>
                      <button
                        onClick={() => setSelectedProjectId(null)}
                        className="text-xs font-display font-semibold uppercase tracking-widest text-brand-muted hover:text-brand-text transition-colors block mb-2"
                      >
                        ← Volver al listado de proyectos
                      </button>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-display text-2xl font-bold tracking-tight text-brand-text">
                          {selectedProject.nombre_proyecto}
                        </h2>
                        <select
                          value={selectedProject.estado}
                          onChange={(e) => handleChangeProyectoEstado(selectedProject.id, e.target.value as any)}
                          className={`text-xs font-display font-semibold uppercase tracking-wider px-3 py-1 border focus:outline-none cursor-pointer ${
                            selectedProject.estado === 'Fase Gratis' ? 'bg-amber-50 text-amber-900 border-amber-300' :
                            selectedProject.estado === 'Fase Pago' ? 'bg-blue-50 text-blue-900 border-blue-300' :
                            'bg-emerald-50 text-emerald-900 border-emerald-300'
                          }`}
                        >
                          <option value="Fase Gratis">FASE GRATIS</option>
                          <option value="Fase Pago">FASE PAGO</option>
                          <option value="Terminado">TERMINADO</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEditProject(selectedProject)}
                        className="text-xs font-display font-semibold uppercase tracking-wider border border-brand-border px-4 py-2 hover:border-brand-dark transition-colors"
                      >
                        Editar Datos Contacto
                      </button>
                      <button
                        onClick={() => handleDeleteProyecto(selectedProject.id)}
                        className="text-xs font-display font-semibold uppercase tracking-wider border border-red-200 text-red-700 bg-red-50 hover:bg-red-100 px-3 py-2 transition-colors"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>

                  {/* Contact Summary Bar */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-brand-bg p-4 border border-brand-border/60 text-xs font-sans">
                    <div>
                      <span className="font-display text-[10px] font-semibold uppercase tracking-wider text-brand-muted block">
                        Contacto
                      </span>
                      <span className="font-semibold text-brand-text block mt-0.5">
                        {selectedProject.nombre_contacto || '— Sin nombre'}
                      </span>
                    </div>

                    <div>
                      <span className="font-display text-[10px] font-semibold uppercase tracking-wider text-brand-muted block">
                        Teléfono
                      </span>
                      {selectedProject.telefono ? (
                        <a href={`tel:${selectedProject.telefono}`} className="font-mono text-blue-700 hover:underline block mt-0.5 flex items-center gap-1">
                          <IconPhone />
                          <span>{selectedProject.telefono}</span>
                        </a>
                      ) : <span className="text-brand-muted block mt-0.5">—</span>}
                    </div>

                    <div>
                      <span className="font-display text-[10px] font-semibold uppercase tracking-wider text-brand-muted block">
                        Email
                      </span>
                      {selectedProject.email ? (
                        <a href={`mailto:${selectedProject.email}`} className="font-mono text-blue-700 hover:underline block mt-0.5 truncate flex items-center gap-1">
                          <IconMail />
                          <span className="truncate">{selectedProject.email}</span>
                        </a>
                      ) : <span className="text-brand-muted block mt-0.5">—</span>}
                    </div>

                    <div>
                      <span className="font-display text-[10px] font-semibold uppercase tracking-wider text-brand-muted block">
                        LinkedIn
                      </span>
                      {selectedProject.linkedin ? (
                        <a 
                          href={selectedProject.linkedin.startsWith('http') ? selectedProject.linkedin : `https://${selectedProject.linkedin}`} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="font-mono text-blue-700 hover:underline block mt-0.5 truncate flex items-center gap-1"
                        >
                          <IconExternalLink />
                          <span>Ver Perfil</span>
                        </a>
                      ) : <span className="text-brand-muted block mt-0.5">—</span>}
                    </div>
                  </div>

                  {/* Project Workspace Navigation Subtabs */}
                  <div className="flex border-b border-brand-border overflow-x-auto gap-2 text-xs font-display font-semibold uppercase tracking-wider">
                    <button
                      onClick={() => setProjectDetailSubTab('cuentas')}
                      className={`py-3 px-4 border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
                        projectDetailSubTab === 'cuentas'
                          ? 'border-brand-dark text-brand-text font-bold'
                          : 'border-transparent text-brand-muted hover:text-brand-text'
                      }`}
                    >
                      <IconLock />
                      <span>Cuentas & Accesos ({selectedProject.cuentas?.length || 0})</span>
                    </button>

                    <button
                      onClick={() => setProjectDetailSubTab('objetivos')}
                      className={`py-3 px-4 border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
                        projectDetailSubTab === 'objetivos'
                          ? 'border-brand-dark text-brand-text font-bold'
                          : 'border-transparent text-brand-muted hover:text-brand-text'
                      }`}
                    >
                      <IconTarget />
                      <span>Objetivos del Proyecto ({selectedProject.objetivos_proyecto?.length || 0})</span>
                    </button>

                    <button
                      onClick={() => setProjectDetailSubTab('presupuesto')}
                      className={`py-3 px-4 border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
                        projectDetailSubTab === 'presupuesto'
                          ? 'border-brand-dark text-brand-text font-bold'
                          : 'border-transparent text-brand-muted hover:text-brand-text'
                      }`}
                    >
                      <IconDollar />
                      <span>Presupuesto</span>
                    </button>

                    <button
                      onClick={() => setProjectDetailSubTab('gastos')}
                      className={`py-3 px-4 border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
                        projectDetailSubTab === 'gastos'
                          ? 'border-brand-dark text-brand-text font-bold'
                          : 'border-transparent text-brand-muted hover:text-brand-text'
                      }`}
                    >
                      <IconTrendingDown />
                      <span>Control de Gastos ({selectedProject.gastos?.length || 0})</span>
                    </button>
                  </div>
                </div>

                {/* SUBTAB 1: CUENTAS Y ACCESOS */}
                {projectDetailSubTab === 'cuentas' && (
                  <div className="bg-white border border-brand-border p-6 sm:p-8 space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-border pb-4">
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-tight text-brand-text flex items-center gap-2">
                          <IconLock className="w-5 h-5" />
                          <span>Cuentas y Credenciales de Acceso</span>
                        </h3>
                        <p className="text-xs text-brand-muted mt-0.5">
                          Guarda aquí las credenciales usadas en el proyecto (Email, Supabase, Hosting, Vercel, WordPress...).
                        </p>
                      </div>
                      <button
                        onClick={() => setShowCuentaModal(true)}
                        className="bg-brand-dark text-white font-display text-xs uppercase tracking-wider font-semibold px-4 py-2 hover:bg-zinc-800 transition-colors shrink-0"
                      >
                        + Añadir Cuenta
                      </button>
                    </div>

                    {(!selectedProject.cuentas || selectedProject.cuentas.length === 0) ? (
                      <div className="text-center py-12 border border-dashed border-brand-border text-brand-muted text-xs font-sans">
                        No hay cuentas ni contraseñas guardadas para este proyecto aún.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedProject.cuentas.map((acc) => {
                          const isPassVisible = showVisiblePasswords[acc.id] || false
                          return (
                            <div key={acc.id} className="border border-brand-border p-4 bg-brand-bg space-y-3 relative group">
                              <div className="flex justify-between items-start">
                                <div>
                                  <span className="font-display text-xs font-bold uppercase tracking-wider text-brand-text block">
                                    {acc.servicio}
                                  </span>
                                  <span className="font-mono text-xs text-blue-700 block mt-0.5">
                                    {acc.usuario || '— Sin usuario'}
                                  </span>
                                </div>
                                <button
                                  onClick={() => handleDeleteCuenta(acc.id)}
                                  className="text-brand-muted hover:text-red-600 font-mono text-xs p-1"
                                  title="Eliminar cuenta"
                                >
                                  ✕
                                </button>
                              </div>

                              {acc.password && (
                                <div className="flex items-center gap-2 bg-white border border-brand-border px-3 py-2 font-mono text-xs">
                                  <span className="flex-grow text-brand-text select-all">
                                    {isPassVisible ? acc.password : '••••••••••••'}
                                  </span>
                                  <button
                                    onClick={() => setShowVisiblePasswords({ ...showVisiblePasswords, [acc.id]: !isPassVisible })}
                                    className="text-[10px] font-display uppercase tracking-wider text-brand-muted hover:text-brand-text px-1"
                                  >
                                    {isPassVisible ? 'Ocultar' : 'Ver'}
                                  </button>
                                  <button
                                    onClick={() => {
                                      navigator.clipboard.writeText(acc.password || '')
                                      showToast('Contraseña copiada')
                                    }}
                                    className="text-[10px] font-display uppercase tracking-wider text-emerald-700 hover:text-emerald-900 px-1 border-l border-brand-border"
                                  >
                                    Copiar
                                  </button>
                                </div>
                              )}

                              {acc.notas && (
                                <p className="text-[11px] text-brand-muted leading-relaxed font-sans bg-white/50 p-2 border border-brand-border/40">
                                  {acc.notas}
                                </p>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* SUBTAB 2: OBJETIVOS DEL PROYECTO */}
                {projectDetailSubTab === 'objetivos' && (
                  <div className="bg-white border border-brand-border p-6 sm:p-8 space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-border pb-4">
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-tight text-brand-text flex items-center gap-2">
                          <IconTarget className="w-5 h-5" />
                          <span>Objetivos y Tareas del Proyecto</span>
                        </h3>
                        <p className="text-xs text-brand-muted mt-0.5">
                          Listado de metas y entregables específicos para este desarrollo.
                        </p>
                      </div>

                      {/* Progress Bar */}
                      {selectedProject.objetivos_proyecto && selectedProject.objetivos_proyecto.length > 0 && (
                        <div className="flex items-center gap-3 bg-brand-bg px-4 py-2 border border-brand-border">
                          <span className="font-mono text-xs text-brand-text font-bold">
                            {Math.round((selectedProject.objetivos_proyecto.filter(o => o.completado).length / selectedProject.objetivos_proyecto.length) * 100)}%
                          </span>
                          <div className="w-24 h-2 bg-brand-border rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-emerald-600 transition-all duration-300"
                              style={{ width: `${(selectedProject.objetivos_proyecto.filter(o => o.completado).length / selectedProject.objetivos_proyecto.length) * 100}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <form onSubmit={handleAddObjetivoProyecto} className="flex gap-2">
                      <input
                        type="text"
                        required
                        placeholder="ej: Configurar base de datos Supabase / Diseñar Landing Page..."
                        value={newObjetivoTitulo}
                        onChange={(e) => setNewObjetivoTitulo(e.target.value)}
                        className="flex-grow border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-sans focus:outline-none focus:border-brand-dark rounded-none"
                      />
                      <button
                        type="submit"
                        className="bg-brand-dark text-white font-display text-xs uppercase tracking-wider font-semibold px-5 py-2 hover:bg-zinc-800 transition-colors shrink-0"
                      >
                        + Añadir Objetivo
                      </button>
                    </form>

                    {(!selectedProject.objetivos_proyecto || selectedProject.objetivos_proyecto.length === 0) ? (
                      <div className="text-center py-12 border border-dashed border-brand-border text-brand-muted text-xs font-sans">
                        No hay objetivos ni tareas asociadas a este proyecto aún.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {selectedProject.objetivos_proyecto.map((obj) => (
                          <div 
                            key={obj.id}
                            className={`flex items-center justify-between p-3 border transition-colors ${
                              obj.completado 
                                ? 'bg-emerald-50/50 border-emerald-200 text-emerald-900 line-through opacity-85' 
                                : 'bg-brand-bg border-brand-border text-brand-text'
                            }`}
                          >
                            <label className="flex items-center gap-3 cursor-pointer flex-grow text-xs font-sans">
                              <input
                                type="checkbox"
                                checked={obj.completado}
                                onChange={() => handleToggleObjetivoProyecto(obj.id)}
                                className="w-4 h-4 rounded-none border-brand-border text-brand-dark focus:ring-0 cursor-pointer"
                              />
                              <span className="select-none">{obj.titulo}</span>
                            </label>

                            <button
                              onClick={() => handleDeleteObjetivoProyecto(obj.id)}
                              className="text-brand-muted hover:text-red-600 font-mono text-xs px-2"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* SUBTAB 3: PRESUPUESTO */}
                {projectDetailSubTab === 'presupuesto' && (
                  <div className="bg-white border border-brand-border p-6 sm:p-8 space-y-6">
                    <div className="border-b border-brand-border pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-tight text-brand-text flex items-center gap-2">
                          <IconDollar className="w-5 h-5" />
                          <span>Presupuesto & Condiciones Financieras</span>
                        </h3>
                        <p className="text-xs text-brand-muted mt-0.5">
                          Define las opciones de desarrollo, mantenimiento, enlace al documento de Google y condiciones (+ IVA).
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-900 border border-amber-300 font-bold px-2.5 py-1">
                          + IVA INCLUIDO
                        </span>
                        <button
                          type="button"
                          onClick={handleSavePresupuestoExplicit}
                          className="bg-brand-dark text-white font-display text-xs uppercase tracking-wider font-semibold px-4 py-2 hover:bg-zinc-800 transition-colors flex items-center gap-1.5"
                        >
                          <IconCheck className="w-4 h-4 text-emerald-400" />
                          <span>Guardar Presupuesto</span>
                        </button>
                      </div>
                    </div>

                    <form onSubmit={handleSavePresupuestoExplicit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-5">
                        
                        {/* OPCIÓN 1 */}
                        <div className="bg-brand-bg p-5 border border-brand-border space-y-4">
                          <div className="flex justify-between items-center border-b border-brand-border/60 pb-2">
                            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-brand-text flex items-center gap-2">
                              <span className="w-5 h-5 bg-brand-dark text-white rounded-full flex items-center justify-center text-[10px] font-mono">1</span>
                              <span>Opción 1 de Presupuesto (+ IVA)</span>
                            </h4>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block font-display text-[11px] font-semibold uppercase tracking-wider text-brand-text mb-1">
                                Precio Desarrollo (€)
                              </label>
                              <input
                                type="text"
                                placeholder="ej: 1.200 €"
                                value={selectedProject.opcion1_desarrollo || ''}
                                onChange={(e) => handleUpdatePresupuesto('opcion1_desarrollo', e.target.value)}
                                className="w-full border border-brand-border bg-white text-brand-text px-3 py-2 text-sm font-mono focus:outline-none focus:border-brand-dark rounded-none"
                              />
                            </div>

                            <div>
                              <label className="block font-display text-[11px] font-semibold uppercase tracking-wider text-brand-text mb-1">
                                Mantenimiento (€/mes)
                              </label>
                              <input
                                type="text"
                                placeholder="ej: 50 €/mes"
                                value={selectedProject.opcion1_mantenimiento || ''}
                                onChange={(e) => handleUpdatePresupuesto('opcion1_mantenimiento', e.target.value)}
                                className="w-full border border-brand-border bg-white text-brand-text px-3 py-2 text-sm font-mono focus:outline-none focus:border-brand-dark rounded-none"
                              />
                            </div>
                          </div>
                        </div>

                        {/* OPCIÓN 2 */}
                        <div className="bg-brand-bg p-5 border border-brand-border space-y-4">
                          <div className="flex justify-between items-center border-b border-brand-border/60 pb-2">
                            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-brand-text flex items-center gap-2">
                              <span className="w-5 h-5 bg-brand-dark text-white rounded-full flex items-center justify-center text-[10px] font-mono">2</span>
                              <span>Opción 2 de Presupuesto (+ IVA)</span>
                            </h4>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block font-display text-[11px] font-semibold uppercase tracking-wider text-brand-text mb-1">
                                Precio Desarrollo (€)
                              </label>
                              <input
                                type="text"
                                placeholder="ej: 1.800 €"
                                value={selectedProject.opcion2_desarrollo || ''}
                                onChange={(e) => handleUpdatePresupuesto('opcion2_desarrollo', e.target.value)}
                                className="w-full border border-brand-border bg-white text-brand-text px-3 py-2 text-sm font-mono focus:outline-none focus:border-brand-dark rounded-none"
                              />
                            </div>

                            <div>
                              <label className="block font-display text-[11px] font-semibold uppercase tracking-wider text-brand-text mb-1">
                                Mantenimiento (€/mes)
                              </label>
                              <input
                                type="text"
                                placeholder="ej: 80 €/mes"
                                value={selectedProject.opcion2_mantenimiento || ''}
                                onChange={(e) => handleUpdatePresupuesto('opcion2_mantenimiento', e.target.value)}
                                className="w-full border border-brand-border bg-white text-brand-text px-3 py-2 text-sm font-mono focus:outline-none focus:border-brand-dark rounded-none"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Google Doc & Notes */}
                        <div className="bg-brand-bg p-5 border border-brand-border space-y-4">
                          <div>
                            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-brand-text mb-1">
                              Enlace a Documento de Google Docs / Drive
                            </label>
                            <div className="space-y-2">
                              <input
                                type="url"
                                placeholder="https://docs.google.com/document/d/..."
                                value={selectedProject.google_doc_url || ''}
                                onChange={(e) => handleUpdatePresupuesto('google_doc_url', e.target.value)}
                                className="w-full border border-brand-border bg-white text-brand-text px-3 py-2 text-xs font-mono focus:outline-none focus:border-brand-dark rounded-none"
                              />
                              {selectedProject.google_doc_url && (
                                <a
                                  href={selectedProject.google_doc_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs font-display font-semibold uppercase tracking-wider text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 transition-colors"
                                >
                                  <IconExternalLink className="w-3.5 h-3.5" />
                                  <span>Abrir Documento en Google Docs</span>
                                </a>
                              )}
                            </div>
                          </div>

                          <div>
                            <label className="block font-display text-xs font-semibold uppercase tracking-wider text-brand-text mb-1">
                              Notas y Condiciones de Pago
                            </label>
                            <textarea
                              rows={3}
                              placeholder="ej: 50% por adelantado, 50% a la entrega. Precios más IVA vigente..."
                              value={selectedProject.notas_presupuesto || ''}
                              onChange={(e) => handleUpdatePresupuesto('notas_presupuesto', e.target.value)}
                              className="w-full border border-brand-border bg-white text-brand-text p-3 text-xs font-sans focus:outline-none focus:border-brand-dark rounded-none"
                            />
                          </div>
                        </div>

                        {/* Explicit Save Button at bottom */}
                        <div className="pt-2 flex justify-start">
                          <button
                            type="submit"
                            className="bg-brand-dark text-white font-display text-xs uppercase tracking-wider font-semibold px-6 py-3 hover:bg-zinc-800 transition-colors flex items-center gap-2 shadow-sm"
                          >
                            <IconCheck className="w-4 h-4 text-emerald-400" />
                            <span>Guardar Presupuesto</span>
                          </button>
                        </div>
                      </div>

                      {/* Budget Summary Card */}
                      <div className="border border-brand-border p-6 bg-white space-y-6 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                                Resumen Financiero
                              </span>
                              <h4 className="font-display text-xl font-bold tracking-tight text-brand-text mt-1">
                                Ficha de Facturación
                              </h4>
                            </div>
                            <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-900 border border-amber-300 font-bold px-2 py-0.5">
                              PRECIOS + IVA
                            </span>
                          </div>

                          <div className="space-y-5 mt-6">
                            {/* OPCIÓN 1 CARD */}
                            <div className="p-4 bg-brand-bg border border-brand-border space-y-2">
                              <span className="font-display text-xs font-bold uppercase tracking-wider text-brand-text block border-b border-brand-border/60 pb-1">
                                OPCIÓN 1 (+ IVA)
                              </span>
                              <div className="flex justify-between items-center text-xs">
                                <span className="text-brand-muted uppercase font-display font-semibold">Desarrollo:</span>
                                <span className="font-mono text-sm font-bold text-brand-text">
                                  {formatPrecioConIVA(selectedProject.opcion1_desarrollo)}
                                </span>
                              </div>
                              <div className="flex justify-between items-center text-xs">
                                <span className="text-brand-muted uppercase font-display font-semibold">Mantenimiento:</span>
                                <span className="font-mono text-sm font-bold text-blue-700">
                                  {formatPrecioConIVA(selectedProject.opcion1_mantenimiento, '€/mes')}
                                </span>
                              </div>
                            </div>

                            {/* OPCIÓN 2 CARD */}
                            <div className="p-4 bg-brand-bg border border-brand-border space-y-2">
                              <span className="font-display text-xs font-bold uppercase tracking-wider text-brand-text block border-b border-brand-border/60 pb-1">
                                OPCIÓN 2 (+ IVA)
                              </span>
                              <div className="flex justify-between items-center text-xs">
                                <span className="text-brand-muted uppercase font-display font-semibold">Desarrollo:</span>
                                <span className="font-mono text-sm font-bold text-brand-text">
                                  {formatPrecioConIVA(selectedProject.opcion2_desarrollo)}
                                </span>
                              </div>
                              <div className="flex justify-between items-center text-xs">
                                <span className="text-brand-muted uppercase font-display font-semibold">Mantenimiento:</span>
                                <span className="font-mono text-sm font-bold text-blue-700">
                                  {formatPrecioConIVA(selectedProject.opcion2_mantenimiento, '€/mes')}
                                </span>
                              </div>
                            </div>

                            {/* GOOGLE DOC ROW */}
                            <div className="flex justify-between items-center border-b border-brand-border pb-3">
                              <span className="text-xs text-brand-muted uppercase font-display font-semibold">Documento Google:</span>
                              {selectedProject.google_doc_url ? (
                                <a
                                  href={selectedProject.google_doc_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-mono font-bold text-blue-700 hover:underline"
                                >
                                  <span>Abrir Doc</span>
                                  <IconExternalLink className="w-3 h-3" />
                                </a>
                              ) : (
                                <span className="font-mono text-xs text-brand-muted">— Sin enlace</span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-mono flex items-center gap-2">
                          <IconCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                          <span>Pulsa "Guardar Presupuesto" para guardar los cambios (+ IVA incluido).</span>
                        </div>
                      </div>
                    </form>
                  </div>
                )}

                {/* SUBTAB 4: GASTOS */}
                {projectDetailSubTab === 'gastos' && (
                  <div className="bg-white border border-brand-border p-6 sm:p-8 space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-border pb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-lg font-bold tracking-tight text-brand-text flex items-center gap-2">
                            <IconTrendingDown className="w-5 h-5" />
                            <span>Control de Gastos del Proyecto</span>
                          </h3>
                          <span className="text-[10px] font-mono bg-brand-dark/10 border border-brand-dark/20 text-brand-dark px-2 py-0.5 uppercase font-bold">
                            EN DESARROLLO
                          </span>
                        </div>
                        <p className="text-xs text-brand-muted mt-0.5">
                          Registra compras de dominios, plugins, APIs o licencias asociadas a este proyecto.
                        </p>
                      </div>

                      <button
                        onClick={() => setShowGastoModal(true)}
                        className="bg-brand-dark text-white font-display text-xs uppercase tracking-wider font-semibold px-4 py-2 hover:bg-zinc-800 transition-colors shrink-0"
                      >
                        + Registrar Gasto
                      </button>
                    </div>

                    {(!selectedProject.gastos || selectedProject.gastos.length === 0) ? (
                      <div className="text-center py-12 border border-dashed border-brand-border space-y-3">
                        <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted block">
                          Sin gastos registrados
                        </span>
                        <p className="text-xs text-brand-muted max-w-sm mx-auto">
                          Pulsa en "+ Registrar Gasto" para añadir compras de dominios, plugins o servidores.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex justify-between items-center bg-brand-bg p-3 border border-brand-border text-xs font-mono font-bold">
                          <span>TOTAL GASTOS:</span>
                          <span className="text-red-700">
                            {selectedProject.gastos.reduce((acc, g) => acc + (g.importe || 0), 0).toFixed(2)} €
                          </span>
                        </div>

                        {selectedProject.gastos.map((gasto) => (
                          <div key={gasto.id} className="flex justify-between items-center p-3 border border-brand-border bg-white text-xs">
                            <div>
                              <span className="font-bold text-brand-text block">{gasto.concepto}</span>
                              <span className="text-[10px] font-mono text-brand-muted block">{gasto.fecha}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-xs font-bold text-red-600">
                                -{gasto.importe.toFixed(2)} €
                              </span>
                              <button
                                onClick={() => handleDeleteGasto(gasto.id)}
                                className="text-brand-muted hover:text-red-600 font-mono text-xs p-1"
                              >
                                ✕
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

              </div>
            ) : (
              /* If no project selected, show standard Subtabs & List */
              <div className="space-y-8">
                {/* Header & Subtabs */}
                <div className="bg-white border border-brand-border p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                      Workspace
                    </span>
                    <h2 className="font-display text-xl font-bold tracking-tight text-brand-text mt-0.5">
                      Proyectos & Objetivos Comerciales
                    </h2>
                  </div>

                  <div className="flex border border-brand-border p-1 bg-brand-bg w-full sm:w-auto">
                    <button
                      onClick={() => setProyectosSubTab('objetivos')}
                      className={`px-4 py-2 text-xs font-display font-semibold uppercase tracking-wider transition-colors flex items-center gap-2 ${
                        proyectosSubTab === 'objetivos'
                          ? 'bg-brand-dark text-white'
                          : 'text-brand-muted hover:text-brand-text'
                      }`}
                    >
                      <IconTarget className="w-3.5 h-3.5" />
                      <span>OBJETIVOS</span>
                      <span className="font-mono text-[10px] px-1.5 border border-current">
                        {objetivos.length}
                      </span>
                    </button>

                    <button
                      onClick={() => setProyectosSubTab('listado')}
                      className={`px-4 py-2 text-xs font-display font-semibold uppercase tracking-wider transition-colors flex items-center gap-2 ${
                        proyectosSubTab === 'listado'
                          ? 'bg-brand-dark text-white'
                          : 'text-brand-muted hover:text-brand-text'
                      }`}
                    >
                      <IconFolder className="w-3.5 h-3.5" />
                      <span>MIS PROYECTOS</span>
                      <span className="font-mono text-[10px] px-1.5 border border-current">
                        {proyectos.length}
                      </span>
                    </button>
                  </div>
                </div>

                {/* SUB-TAB 1: OBJETIVOS / LEADS */}
                {proyectosSubTab === 'objetivos' && (
                  <div className="space-y-6">
                    
                    {/* Filter Controls Bar */}
                    <div className="bg-white border border-brand-border p-6 space-y-4">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => setObjetivosFilterEstado('TODOS')}
                            className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                              objetivosFilterEstado === 'TODOS'
                                ? 'bg-brand-dark text-white border-brand-dark'
                                : 'bg-brand-bg text-brand-muted border-brand-border hover:border-brand-dark'
                            }`}
                          >
                            TODOS ({counts.todos})
                          </button>

                          <button
                            onClick={() => setObjetivosFilterEstado('Pendiente')}
                            className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                              objetivosFilterEstado === 'Pendiente'
                                ? 'bg-amber-600 text-white border-amber-600'
                                : 'bg-amber-50 text-amber-800 border-amber-200 hover:border-amber-400'
                            }`}
                          >
                            PENDIENTE ({counts.pendiente})
                          </button>

                          <button
                            onClick={() => setObjetivosFilterEstado('Contactado')}
                            className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                              objetivosFilterEstado === 'Contactado'
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-blue-50 text-blue-800 border-blue-200 hover:border-blue-400'
                            }`}
                          >
                            CONTACTADO ({counts.contactado})
                          </button>

                          <button
                            onClick={() => setObjetivosFilterEstado('En conversaciones')}
                            className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                              objetivosFilterEstado === 'En conversaciones'
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-400'
                            }`}
                          >
                            CONVERSACIONES ({counts.conversaciones})
                          </button>

                          <button
                            onClick={() => setObjetivosFilterEstado('Descartado')}
                            className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                              objetivosFilterEstado === 'Descartado'
                                ? 'bg-red-600 text-white border-red-600'
                                : 'bg-red-50 text-red-800 border-red-200 hover:border-red-400'
                            }`}
                          >
                            DESCARTADO ({counts.descartado})
                          </button>
                        </div>

                        <input
                          type="text"
                          placeholder="Filtrar objetivos..."
                          value={objetivosSearch}
                          onChange={(e) => setObjetivosSearch(e.target.value)}
                          className="border border-brand-border bg-brand-bg text-brand-text px-3 py-1.5 text-xs font-sans focus:outline-none focus:border-brand-dark w-full sm:w-64 rounded-none"
                        />
                      </div>
                    </div>

                    {/* Objetivos Cards List */}
                    {filteredObjetivos.length === 0 ? (
                      <div className="text-center py-20 bg-white border border-dashed border-brand-border space-y-3">
                        <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted block">
                          Sin Objetivos
                        </span>
                        <p className="text-xs text-brand-muted font-sans max-w-md mx-auto">
                          Puedes añadir prospectos desde la pestaña <button onClick={() => setActiveTab('borme')} className="underline text-brand-text font-semibold">Prospectos (BORME)</button>.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredObjetivos.map((obj) => (
                          <div key={obj.id} className="bg-white border border-brand-border p-6 space-y-4 hover:border-brand-dark/30 transition-colors">
                            
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-brand-border pb-4">
                              <div>
                                <div className="flex items-center gap-2">
                                  <h3 className="font-display text-lg font-bold tracking-tight text-brand-text">
                                    {obj.empresa_nombre}
                                  </h3>
                                  <span className="font-mono text-[10px] border border-brand-border px-2 py-0.5 text-brand-muted uppercase">
                                    {obj.provincia}
                                  </span>
                                </div>
                                <span className="text-[10px] font-mono text-brand-muted block mt-1">
                                  FECHA BORME: {obj.fecha} • REGISTRADO: {new Date(obj.added_at).toLocaleDateString('es-ES')}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-3 self-end sm:self-auto">
                                <button
                                  onClick={() => handleConvertObjetivoToProyecto(obj)}
                                  className="text-xs font-display font-semibold uppercase tracking-wider px-3 py-1.5 bg-brand-dark text-white hover:bg-zinc-800 transition-colors"
                                >
                                  + Convertir a Proyecto
                                </button>

                                <select
                                  value={obj.estado}
                                  onChange={(e) => handleChangeEstado(obj.id, e.target.value as any)}
                                  className={`text-xs font-display font-semibold uppercase tracking-wider px-3 py-1.5 border focus:outline-none rounded-none cursor-pointer ${
                                    obj.estado === 'Pendiente' ? 'bg-amber-50 text-amber-900 border-amber-300' :
                                    obj.estado === 'Contactado' ? 'bg-blue-50 text-blue-900 border-blue-300' :
                                    obj.estado === 'En conversaciones' ? 'bg-emerald-50 text-emerald-900 border-emerald-300' :
                                    'bg-red-50 text-red-900 border-red-300'
                                  }`}
                                >
                                  <option value="Pendiente">PENDIENTE</option>
                                  <option value="Contactado">CONTACTADO</option>
                                  <option value="En conversaciones">EN CONVERSACIONES</option>
                                  <option value="Descartado">DESCARTADO</option>
                                </select>

                                <button
                                  onClick={() => handleDeleteObjetivo(obj.id)}
                                  className="text-brand-muted hover:text-red-600 font-mono text-xs p-1"
                                  title="Eliminar objetivo"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>

                            <p className="text-brand-text text-xs sm:text-sm font-sans leading-relaxed whitespace-pre-line opacity-90">
                              {obj.texto_constitucion}
                            </p>

                            <div className="pt-3 border-t border-brand-border">
                              <div className="flex justify-between items-center mb-2">
                                <label className="font-display text-xs font-semibold uppercase tracking-wider text-brand-text">
                                  Notas de Seguimiento & Contacto
                                </label>
                                {obj.notas && (
                                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                                    GUARDADO
                                  </span>
                                )}
                              </div>
                              <textarea
                                rows={3}
                                placeholder="Escribe aquí notas de seguimiento (teléfono, reuniones, propuesta enviada...)"
                                value={obj.notas || ''}
                                onChange={(e) => handleUpdateNotas(obj.id, e.target.value)}
                                className="w-full border border-brand-border bg-brand-bg text-brand-text text-xs font-sans p-3 focus:outline-none focus:border-brand-dark rounded-none leading-relaxed"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* SUB-TAB 2: LISTADO DE PROYECTOS */}
                {proyectosSubTab === 'listado' && (
                  <div className="space-y-6">
                    
                    {/* Proyectos Controls Header */}
                    <div className="bg-white border border-brand-border p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setProyectosFilterEstado('TODOS')}
                          className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                            proyectosFilterEstado === 'TODOS'
                              ? 'bg-brand-dark text-white border-brand-dark'
                              : 'bg-brand-bg text-brand-muted border-brand-border hover:border-brand-dark'
                          }`}
                        >
                          TODOS ({proyectos.length})
                        </button>

                        <button
                          onClick={() => setProyectosFilterEstado('Fase Gratis')}
                          className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                            proyectosFilterEstado === 'Fase Gratis'
                              ? 'bg-amber-600 text-white border-amber-600'
                              : 'bg-amber-50 text-amber-800 border-amber-200 hover:border-amber-400'
                          }`}
                        >
                          FASE GRATIS ({proyectos.filter(p => p.estado === 'Fase Gratis').length})
                        </button>

                        <button
                          onClick={() => setProyectosFilterEstado('Fase Pago')}
                          className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                            proyectosFilterEstado === 'Fase Pago'
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-blue-50 text-blue-800 border-blue-200 hover:border-blue-400'
                          }`}
                        >
                          FASE PAGO ({proyectos.filter(p => p.estado === 'Fase Pago').length})
                        </button>

                        <button
                          onClick={() => setProyectosFilterEstado('Terminado')}
                          className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider border transition-colors ${
                            proyectosFilterEstado === 'Terminado'
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-400'
                          }`}
                        >
                          TERMINADO ({proyectos.filter(p => p.estado === 'Terminado').length})
                        </button>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <input
                          type="text"
                          placeholder="Buscar proyectos..."
                          value={proyectosSearch}
                          onChange={(e) => setProyectosSearch(e.target.value)}
                          className="border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-sans focus:outline-none focus:border-brand-dark flex-grow sm:w-64 rounded-none"
                        />

                        <button 
                          onClick={handleOpenCreateProject}
                          className="bg-brand-dark text-white font-display text-xs uppercase tracking-wider font-semibold px-4 py-2 hover:bg-zinc-800 transition-colors shrink-0"
                        >
                          + Nuevo Proyecto
                        </button>
                      </div>
                    </div>

                    {/* Proyectos Cards List */}
                    {filteredProyectos.length === 0 ? (
                      <div className="text-center py-20 bg-white border border-dashed border-brand-border space-y-4">
                        <IconFolder className="w-10 h-10 text-brand-muted mx-auto stroke-1" />
                        <div>
                          <h3 className="font-display text-base font-bold text-brand-text">
                            {proyectos.length === 0 ? 'No hay proyectos creados aún' : 'Sin resultados para esta búsqueda'}
                          </h3>
                          <p className="text-xs text-brand-muted font-sans max-w-sm mx-auto mt-1">
                            Crea un nuevo proyecto introduciendo el nombre, contacto, teléfono, LinkedIn y email.
                          </p>
                        </div>
                        <button 
                          onClick={handleOpenCreateProject}
                          className="bg-brand-dark text-white font-display text-xs uppercase tracking-wider font-semibold px-5 py-2.5 hover:bg-zinc-800 transition-colors inline-block"
                        >
                          + Crear Primer Proyecto
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredProyectos.map((proy) => (
                          <div key={proy.id} className="bg-white border border-brand-border p-6 space-y-4 hover:border-brand-dark/30 transition-colors">
                            
                            {/* Header & Actions Bar */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-brand-border pb-4">
                              <div>
                                <h3 className="font-display text-lg font-bold tracking-tight text-brand-text">
                                  {proy.nombre_proyecto}
                                </h3>
                                <span className="text-[10px] font-mono text-brand-muted block mt-0.5">
                                  CREADO EL: {new Date(proy.created_at).toLocaleDateString('es-ES')}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-2 self-end sm:self-auto">
                                <button
                                  onClick={() => setSelectedProjectId(proy.id)}
                                  className="bg-brand-dark text-white font-display text-xs uppercase tracking-wider font-semibold px-4 py-1.5 hover:bg-zinc-800 transition-colors flex items-center gap-1.5"
                                >
                                  <span>Gestionar Proyecto</span>
                                  <IconChevronRight className="w-3.5 h-3.5" />
                                </button>

                                <select
                                  value={proy.estado}
                                  onChange={(e) => handleChangeProyectoEstado(proy.id, e.target.value as any)}
                                  className={`text-xs font-display font-semibold uppercase tracking-wider px-3 py-1.5 border focus:outline-none rounded-none cursor-pointer ${
                                    proy.estado === 'Fase Gratis' ? 'bg-amber-50 text-amber-900 border-amber-300' :
                                    proy.estado === 'Fase Pago' ? 'bg-blue-50 text-blue-900 border-blue-300' :
                                    'bg-emerald-50 text-emerald-900 border-emerald-300'
                                  }`}
                                >
                                  <option value="Fase Gratis">FASE GRATIS</option>
                                  <option value="Fase Pago">FASE PAGO</option>
                                  <option value="Terminado">TERMINADO</option>
                                </select>

                                <button
                                  onClick={() => handleOpenEditProject(proy)}
                                  className="text-xs font-display font-semibold uppercase tracking-wider border border-brand-border px-3 py-1.5 hover:border-brand-dark transition-colors"
                                >
                                  Editar
                                </button>

                                <button
                                  onClick={() => handleDeleteProyecto(proy.id)}
                                  className="text-brand-muted hover:text-red-600 font-mono text-xs p-1"
                                  title="Eliminar proyecto"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>

                            {/* Contact Information Cards Bar */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-brand-bg p-4 border border-brand-border/60 text-xs font-sans">
                              <div>
                                <span className="font-display text-[10px] font-semibold uppercase tracking-wider text-brand-muted block">
                                  Persona de Contacto
                                </span>
                                <span className="font-semibold text-brand-text block mt-0.5">
                                  {proy.nombre_contacto || '— Sin especificar'}
                                </span>
                              </div>

                              <div>
                                <span className="font-display text-[10px] font-semibold uppercase tracking-wider text-brand-muted block">
                                  Teléfono
                                </span>
                                {proy.telefono ? (
                                  <a href={`tel:${proy.telefono}`} className="font-mono text-blue-700 hover:underline block mt-0.5 flex items-center gap-1">
                                    <IconPhone />
                                    <span>{proy.telefono}</span>
                                  </a>
                                ) : (
                                  <span className="text-brand-muted block mt-0.5">—</span>
                                )}
                              </div>

                              <div>
                                <span className="font-display text-[10px] font-semibold uppercase tracking-wider text-brand-muted block">
                                  Email
                                </span>
                                {proy.email ? (
                                  <a href={`mailto:${proy.email}`} className="font-mono text-blue-700 hover:underline block mt-0.5 truncate flex items-center gap-1">
                                    <IconMail />
                                    <span className="truncate">{proy.email}</span>
                                  </a>
                                ) : (
                                  <span className="text-brand-muted block mt-0.5">—</span>
                                )}
                              </div>

                              <div>
                                <span className="font-display text-[10px] font-semibold uppercase tracking-wider text-brand-muted block">
                                  LinkedIn
                                </span>
                                {proy.linkedin ? (
                                  <a 
                                    href={proy.linkedin.startsWith('http') ? proy.linkedin : `https://${proy.linkedin}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="font-mono text-blue-700 hover:underline block mt-0.5 truncate flex items-center gap-1"
                                  >
                                    <IconExternalLink />
                                    <span>Ver Perfil</span>
                                  </a>
                                ) : (
                                  <span className="text-brand-muted block mt-0.5">—</span>
                                )}
                              </div>
                            </div>

                            {/* Summary Pills Bar */}
                            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-brand-muted pt-1">
                              <span>CUENTAS: {proy.cuentas?.length || 0}</span>
                              <span>•</span>
                              <span>OBJETIVOS: {proy.objetivos_proyecto?.filter(o => o.completado).length || 0}/{proy.objetivos_proyecto?.length || 0}</span>
                              <span>•</span>
                              <span>OPCIÓN 1: {formatPrecioConIVA(proy.presupuesto?.opcion1_desarrollo ?? proy.presupuesto?.desarrollo)}</span>
                              <span>•</span>
                              <span>OPCIÓN 2: {formatPrecioConIVA(proy.presupuesto?.opcion2_desarrollo)}</span>
                              {proy.presupuesto?.google_doc_url && (
                                <>
                                  <span>•</span>
                                  <a
                                    href={proy.presupuesto.google_doc_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-700 hover:underline flex items-center gap-1 font-semibold"
                                  >
                                    <IconExternalLink className="w-3 h-3" />
                                    <span>DOC PRESUPUESTO</span>
                                  </a>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

              </div>
            )}

          </div>
        )}

      </Container>
    </div>
  )
}
