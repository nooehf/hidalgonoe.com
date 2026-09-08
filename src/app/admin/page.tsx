"use client"
import React, { useState, useEffect, useMemo } from 'react'
import Container from '@/components/ui/container'
import Link from 'next/link'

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

export default function AdminPanel() {
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  
  // Navigation Tabs: 'borme' | 'proyectos'
  const [activeTab, setActiveTab] = useState<'borme' | 'proyectos'>('borme')
  // Sub-tab under Proyectos: 'objetivos' | 'listado'
  const [proyectosSubTab, setProyectosSubTab] = useState<'objetivos' | 'listado'>('objetivos')

  // BORME State
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [provinciasList, setProvinciasList] = useState<string[]>([])
  const [selectedProvincia, setSelectedProvincia] = useState<string>('')
  const [constituciones, setConstituciones] = useState<any[]>([])
  const [loadingProvincias, setLoadingProvincias] = useState(false)
  const [loadingConstituciones, setLoadingConstituciones] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  // Objetivos (Leads / Targets) state persisted in localStorage
  const [objetivos, setObjetivos] = useState<Objetivo[]>([])
  const [objetivosFilterEstado, setObjetivosFilterEstado] = useState<string>('TODOS')
  const [objetivosSearch, setObjetivosSearch] = useState<string>('')

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  // Load auth session and saved Objetivos on client mount
  useEffect(() => {
    fetch('/api/auth')
      .then(res => res.json())
      .then(data => {
        if (data.authenticated) {
          setIsAuthenticated(true)
          loadProvinciasForDate(date)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))

    try {
      const saved = localStorage.getItem('nh_admin_objetivos')
      if (saved) {
        setObjetivos(JSON.parse(saved))
      }
    } catch (e) {}
  }, [])

  // Sync Objetivos to localStorage whenever updated
  const updateObjetivos = (newObjetivos: Objetivo[]) => {
    setObjetivos(newObjetivos)
    try {
      localStorage.setItem('nh_admin_objetivos', JSON.stringify(newObjetivos))
    } catch (e) {}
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
  const handleDeleteObjetivo = (id: string) => {
    const updated = objetivos.filter(o => o.id !== id)
    updateObjetivos(updated)
    showToast('Objetivo eliminado')
  }

  // Update notes of an Objetivo
  const handleUpdateNotas = (id: string, notas: string) => {
    const updated = objetivos.map(o => o.id === id ? { ...o, notas } : o)
    updateObjetivos(updated)
  }

  const filteredConstituciones = constituciones.filter(item => {
    if (!searchTerm) return true
    const term = searchTerm.toLowerCase()
    return (
      item.empresa_nombre?.toLowerCase().includes(term) ||
      item.texto_constitucion?.toLowerCase().includes(term)
    )
  })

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

  // Counts by status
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
              onClick={() => setActiveTab('borme')}
              className={`flex-1 md:flex-none px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-wider transition-colors ${
                activeTab === 'borme'
                  ? 'bg-brand-dark text-white'
                  : 'text-brand-muted hover:text-brand-text bg-transparent'
              }`}
            >
              🔍 Prospectos (BORME)
            </button>

            <button
              onClick={() => setActiveTab('proyectos')}
              className={`flex-1 md:flex-none px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'proyectos'
                  ? 'bg-brand-dark text-white'
                  : 'text-brand-muted hover:text-brand-text bg-transparent'
              }`}
            >
              <span>📁 Proyectos</span>
              {objetivos.length > 0 && (
                <span className={`text-[10px] font-mono px-1.5 py-0.2 ${
                  activeTab === 'proyectos' ? 'bg-white text-brand-dark font-bold' : 'bg-brand-dark/10 text-brand-dark font-bold'
                }`}>
                  {objetivos.length}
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
                    className="bg-brand-dark text-white px-5 py-2.5 font-display text-xs uppercase tracking-wider font-semibold hover:bg-zinc-800 disabled:opacity-50 transition-colors whitespace-nowrap rounded-none"
                  >
                    {loadingProvincias ? 'Consultando...' : 'Consultar Fecha'}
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
                    className={`px-3.5 py-2 text-xs font-display font-semibold uppercase tracking-wider transition-colors ${
                      selectedProvincia === 'ALL'
                        ? 'bg-brand-dark text-white'
                        : 'bg-brand-bg text-brand-text border border-brand-border hover:border-brand-dark'
                    }`}
                  >
                    🌐 TODAS LAS PROVINCIAS ({provinciasList.length})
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
                    <div className="bg-white border border-brand-border p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                      <input
                        type="text"
                        placeholder="Buscar por empresa u objeto social..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full sm:w-96 border border-brand-border bg-brand-bg text-brand-text px-3 py-2 text-xs font-sans focus:outline-none focus:border-brand-dark rounded-none"
                      />
                      <div className="text-xs font-mono text-brand-muted">
                        ENCONTRADAS: {filteredConstituciones.length}
                      </div>
                    </div>

                    {filteredConstituciones.length === 0 ? (
                      <div className="text-center py-16 text-brand-muted bg-white border border-dashed border-brand-border font-sans text-xs">
                        No se encontraron actos de constitución inscritos para la selección actual.
                      </div>
                    ) : (
                      filteredConstituciones.map((item, index) => {
                        const targetObj = objetivos.find(o => o.empresa_nombre === item.empresa_nombre && o.fecha === item.fecha)
                        
                        return (
                          <div key={index} className="bg-white border border-brand-border p-6 space-y-4 hover:border-brand-dark/30 transition-colors">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                              <div>
                                <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-brand-text">
                                  {item.empresa_nombre}
                                </h3>
                                <span className="inline-block mt-1 font-mono text-[10px] border border-brand-border px-2 py-0.5 text-brand-muted uppercase">
                                  PROVINCIA: {item.provincia || 'DESCONOCIDA'}
                                </span>
                              </div>

                              <button
                                onClick={() => handleToggleObjetivo(item)}
                                className={`text-xs font-display font-semibold uppercase tracking-wider px-4 py-2 border transition-all shrink-0 ${
                                  targetObj
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                    : 'bg-brand-dark text-white border-brand-dark hover:bg-zinc-800'
                                }`}
                              >
                                {targetObj ? `✓ EN OBJETIVOS (${targetObj.estado.toUpperCase()})` : '🎯 AÑADIR A OBJETIVOS'}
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
                  <span>🎯 OBJETIVOS</span>
                  <span className="font-mono text-[10px] px-1.5 border border-current">
                    {objetivos.length}
                  </span>
                </button>

                <button
                  onClick={() => setProyectosSubTab('listado')}
                  className={`px-4 py-2 text-xs font-display font-semibold uppercase tracking-wider transition-colors ${
                    proyectosSubTab === 'listado'
                      ? 'bg-brand-dark text-white'
                      : 'text-brand-muted hover:text-brand-text'
                  }`}
                >
                  📁 PROYECTOS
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

                          <div className="flex items-center gap-3 self-end sm:self-auto">
                            <span className="font-display text-xs font-semibold uppercase tracking-wider text-brand-muted">
                              ESTADO:
                            </span>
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
              <div className="bg-white border border-brand-border p-8 space-y-6">
                <div className="flex justify-between items-center border-b border-brand-border pb-4">
                  <h3 className="font-display text-lg font-bold tracking-tight text-brand-text">
                    Listado de Proyectos
                  </h3>
                  <button className="bg-brand-dark text-white font-display text-xs uppercase tracking-wider font-semibold px-4 py-2 hover:bg-zinc-800 transition-colors">
                    + Nuevo Proyecto
                  </button>
                </div>

                <div className="py-16 text-center border border-dashed border-brand-border space-y-2">
                  <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted block">
                    Gestión de Proyectos
                  </span>
                  <p className="text-xs text-brand-muted font-sans max-w-sm mx-auto">
                    Próximamente podrás añadir y organizar aquí tus proyectos activos y entregables.
                  </p>
                </div>
              </div>
            )}

          </div>
        )}

      </Container>
    </div>
  )
}
