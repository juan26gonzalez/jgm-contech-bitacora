'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  HardHat,
  Layers,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  MapPin,
  Ruler,
  Send,
  RefreshCw,
  Download,
  Printer,
  Search,
  Sun,
  FileText,
  WifiOff,
  ChevronDown,
  ChevronUp,
  Camera,
  X,
  Clock,
} from 'lucide-react';
import BitacoraShellHeader from '../components/BitacoraShellHeader';
import BitacoraSidebar from '../components/BitacoraSidebar';
import { useAppPreferences } from '../lib/i18n';
import {
  convertInputToMetric,
  convertQty,
  localizeActivity,
  localizeChapter,
  localizeRoomName,
  localizeWeather,
  localizeCrew,
  localizeBitacoraObservacion,
} from '../lib/units';
import {
  DEMO_SHOWCASE_PROJECT_ID,
  DEMO_SESSION_STORAGE_KEY,
  PROYECTO_DEMO_CONFIG,
  DEMO_CATALOGO_SHOWCASE,
  DEMO_BITACORA_ROWS,
} from '../lib/demoFieldData';
import LoginGateBitacora from '../components/LoginGateBitacora';
import TabCronograma from '../components/TabCronograma';
import TabPlanos from '../components/TabPlanos';
import ModuloCalidadConcreto from '../components/ModuloCalidadConcreto';
import ModuloMixersRemisiones from '../components/ModuloMixersRemisiones';
import ModuloComparativaCantidades from '../components/ModuloComparativaCantidades';
import ModuloAlmacenMateriales from '../components/ModuloAlmacenMateriales';
import ModuloSstCampo from '../components/ModuloSstCampo';
import CopilotoVozIA from '../components/CopilotoVozIA';
import ModalEvidenciaFoto from '../components/ModalEvidenciaFoto';
import ModalReporteEjecutivo from '../components/ModalReporteEjecutivo';
import { guardarEvidenciaEnDB, obtenerEvidenciasDeDB } from '../components/evidenciasDB';

// =============================================================================
// CONFIGURACIÓN DE SUPABASE (Variables de Entorno Next.js)
// =============================================================================
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const HAS_SUPABASE_CONFIG = Boolean(SUPABASE_URL && SUPABASE_KEY);

const supabase = HAS_SUPABASE_CONFIG
  ? createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;

// =============================================================================
// CONFIGURACIÓN DE PROYECTOS PROTOTIPO (SIN DATOS PRIVADOS NI DE TERCEROS)
// =============================================================================
const PROYECTOS_BITACORA = {
  proto_corporativo: {
    id: 'proto_corporativo',
    nombre: 'Edificio Modelo 3 Niveles',
    tituloBanner: 'EDIFICIO CORPORATIVO MODELO (3 NIVELES) — BIM 5D',
    subtitulo1Label: 'Contratista',
    subtitulo1Valor: 'JGM ConTech Engineering',
    subtitulo2Label: 'Supervisión',
    subtitulo2Valor: 'Interventoría Técnica ISO 19650',
    defaultFrente: 'Cimentación (Zapatas / Vigas / Foso)',
  },
  proto_residencial: {
    id: 'proto_residencial',
    nombre: 'Vivienda Prototipo BIM 1.1',
    tituloBanner: 'VIVIENDA PROTOTIPO MULTIFAMILIAR — MODELO BIM 1.1',
    subtitulo1Label: 'Contratante',
    subtitulo1Valor: 'Cliente Prototipo S.A.',
    subtitulo2Label: 'Dir. Técnica',
    subtitulo2Valor: 'DIRECCIÓN DE OBRA CIVIL',
    defaultFrente: 'Vivienda Prototipo - Estancia Principal',
  },
};

// =============================================================================
// CATÁLOGO HOMOLOGADO WBS (SIN EMOJIS • ADAPTADO A MÉTRICO / IMPERIAL)
// =============================================================================
const ACTIVIDADES_CATALOGO = [
  // Cimentación y Estructura
  { nombre: "Construcción de plantilla de concreto", capitulo: "CIMENTACIÓN Y ESTRUCTURA", unidad: "m³", meta: 15.00, desp: 5, proyectos: ['proto_corporativo'] },
  { nombre: "Concreto en zapatas y cimentación", capitulo: "CIMENTACIÓN Y ESTRUCTURA", unidad: "m³", meta: 3.50, desp: 7, proyectos: ['proto_corporativo'] },
  { nombre: "Concreto en columnas estructurales", capitulo: "CIMENTACIÓN Y ESTRUCTURA", unidad: "m³", meta: 2.80, desp: 7, proyectos: ['proto_corporativo'] },
  { nombre: "Concreto en vigas de amarre y aéreas", capitulo: "CIMENTACIÓN Y ESTRUCTURA", unidad: "m³", meta: 3.20, desp: 7, proyectos: ['proto_corporativo'] },
  // Mampostería
  { nombre: "Muros en mampostería de bloques de concreto", capitulo: "MAMPOSTERÍA Y CERRAMIENTOS", unidad: "m²", meta: 120.00, metaResidencial: 227.89, desp: 5, proyectos: ['proto_corporativo', 'proto_residencial'] },
  // Acabados
  { nombre: "Plantilla de concreto e=7cm (Base de piso)", capitulo: "ACABADOS Y REVESTIMIENTOS", unidad: "m²", meta: 110.00, desp: 5, proyectos: ['proto_residencial'] },
  { nombre: "Pañete y mortero de revoco en muros", capitulo: "ACABADOS Y REVESTIMIENTOS", unidad: "m²", meta: 240.00, metaResidencial: 455.78, desp: 7, proyectos: ['proto_corporativo', 'proto_residencial'] },
  { nombre: "Estuco y pintura vinílica en muros", capitulo: "ACABADOS Y REVESTIMIENTOS", unidad: "m²", meta: 240.00, metaResidencial: 455.78, desp: 5, proyectos: ['proto_corporativo', 'proto_residencial'] },
  { nombre: "Instalación de piso cerámico / enchape", capitulo: "ACABADOS Y REVESTIMIENTOS", unidad: "m²", meta: 80.00, metaResidencial: 110.00, desp: 7, proyectos: ['proto_corporativo', 'proto_residencial'] },
  { nombre: "Enchape de pared cerámica / porcelanato (Cocina/Baño)", capitulo: "ACABADOS Y REVESTIMIENTOS", unidad: "m²", meta: 45.00, desp: 8, proyectos: ['proto_residencial'] },
  { nombre: "Instalación de cielo raso", capitulo: "ACABADOS Y REVESTIMIENTOS", unidad: "m²", meta: 80.00, metaResidencial: 86.65, desp: 5, proyectos: ['proto_corporativo', 'proto_residencial'] },
  { nombre: "Instalación de aislamiento termoacústico Frescasa Eco 2-1/2\"", capitulo: "ACABADOS Y REVESTIMIENTOS", unidad: "m²", meta: 86.65, desp: 5, proyectos: ['proto_residencial'] },
  { nombre: "Instalación de guardaescobas", capitulo: "ACABADOS Y REVESTIMIENTOS", unidad: "ml", meta: 20.00, desp: 5, proyectos: ['proto_corporativo'] },
  // Cubiertas
  { nombre: "Montaje de cubierta en Eternit", capitulo: "CUBIERTAS", unidad: "m²", meta: 150.00, metaResidencial: 132.05, desp: 5, proyectos: ['proto_corporativo', 'proto_residencial'] },
  // Carpintería e Instalaciones
  { nombre: "Instalación de puertas y ventanas", capitulo: "CARPINTERÍA E INSTALACIONES", unidad: "und", meta: 10.00, metaResidencial: 8.00, desp: 0, proyectos: ['proto_corporativo', 'proto_residencial'] },
  { nombre: "Instalación de puertas interiores y baño", capitulo: "CARPINTERÍA E INSTALACIONES", unidad: "und", meta: 4.00, metaResidencial: 7.00, desp: 0, proyectos: ['proto_corporativo', 'proto_residencial'] },
  { nombre: "Instalación de aparatos sanitarios y lavaplatos", capitulo: "CARPINTERÍA E INSTALACIONES", unidad: "und", meta: 3.00, desp: 0, proyectos: ['proto_corporativo'] },
  { nombre: "Red de tubería hidrosanitaria PVC", capitulo: "CARPINTERÍA E INSTALACIONES", unidad: "ml", meta: 18.00, desp: 5, proyectos: ['proto_corporativo'] }
];

const DEMO_ACTIVIDADES_CATALOGO = DEMO_CATALOGO_SHOWCASE.map((item) => ({
  nombre: item.id,
  capitulo: item.capitulo,
  unidad: item.unidad,
  meta: item.cantidadPresupuesto,
  desp: 5,
  proyectos: [DEMO_SHOWCASE_PROJECT_ID],
}));

const MAP_DEMO_INITIAL_RECORDS = () =>
  DEMO_BITACORA_ROWS.map((row) => {
    const metaMatch = DEMO_CATALOGO_SHOWCASE.find((c) => c.id === row.actividad);
    return {
      id: row.id,
      fecha: row.fecha,
      actividad: row.actividad,
      unidad: metaMatch?.unidad || 'und',
      cantidad: row.cantidad_ejecutada,
      desperdicio: 5,
      clima: row.clima,
      cuadrilla: row.cuadrilla,
      observaciones: row.observaciones,
      foto: row.evidencia_foto,
      isDemoRow: true,
    };
  });

export default function Home() {
  const {
    lang,
    formatQty,
    unitLabel,
  } = useAppPreferences();

  // Proyecto Activo ('proto_corporativo' | 'proto_residencial' | 'demo_showcase')
  const [proyectoActivo, setProyectoActivo] = useState('proto_corporativo');
  const [isDemo, setIsDemo] = useState(false);

  // Pestaña Activa ('bitacora', 'cronograma', 'planos')
  const [activeTab, setActiveTab] = useState('bitacora');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderActivityLabel = (rawText) => {
    const localized = localizeActivity(rawText, lang);
    const match = localized.match(/^\[(BIM_TAKEOFF|MSPROJECT_SYNC)\]\s*(.*)$/i);
    if (!match) return <span>{localized}</span>;
    const tag = match[1].toUpperCase() === 'MSPROJECT_SYNC' ? '4D' : 'BIM';
    return (
      <span>
        <span className="inline-block mr-1.5 align-middle px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono text-[9.5px] font-bold uppercase tracking-wider">
          {tag}
        </span>
        <span className="align-middle">{match[2]}</span>
      </span>
    );
  };

  // Estado de Autenticación
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Estado del Formulario
  const [fecha, setFecha] = useState('');
  const [ubicacionFrente, setUbicacionFrente] = useState('Cimentación (Zapatas / Vigas / Foso)');
  const [actividadSeleccionada, setActividadSeleccionada] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [desperdicio, setDesperdicio] = useState(5);
  const [clima, setClima] = useState('Soleado');
  const [cuadrilla, setCuadrilla] = useState('');
  const [observaciones, setObservaciones] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculadora dimensional
  const [showCalc, setShowCalc] = useState(false);
  const [calcLargo, setCalcLargo] = useState('');
  const [calcAncho, setCalcAncho] = useState('');
  const [calcAlto, setCalcAlto] = useState('');
  const [calcPiezas, setCalcPiezas] = useState(1);

  // Datos y filtros
  const [registros, setRegistros] = useState([]);
  const [loadingRegistros, setLoadingRegistros] = useState(false);
  const [filtroTexto, setFiltroTexto] = useState('');
  const [filtroFecha, setFiltroFecha] = useState('todos'); // 'todos', 'hoy', 'semana'
  const [filtroSoloFotos, setFiltroSoloFotos] = useState(false);

  // Red y Modo Offline
  const [isOnline, setIsOnline] = useState(true);
  const [offlineQueue, setOfflineQueue] = useState([]);

  // Evidencias Fotográficas y Reportes
  const [fotoPreview, setFotoPreview] = useState(null);
  const [fotoInfo, setFotoInfo] = useState(null);
  const [evidenciasFotos, setEvidenciasFotos] = useState({});
  const [selectedEvidencia, setSelectedEvidencia] = useState(null);
  const [showReporteModal, setShowReporteModal] = useState(false);
  const [estamparGPS, setEstamparGPS] = useState(true);

  // Copiloto de Voz
  const handleDatosVoz = (datos) => {
    if (datos.cantidad) setCantidad(datos.cantidad);
    if (datos.actividad) setActividadSeleccionada(datos.actividad);
    if (datos.desperdicio !== undefined) setDesperdicio(datos.desperdicio);
    if (datos.clima) setClima(datos.clima);
    if (datos.cuadrilla) setCuadrilla(datos.cuadrilla);
    if (datos.observaciones) setObservaciones(datos.observaciones);
  };

  // Obtener geolocalización actual (o coordenadas de referencia por defecto)
  const obtenerCoordenadasGPS = () => {
    return new Promise((resolve) => {
      if (typeof window !== 'undefined' && 'geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            resolve({
              lat: pos.coords.latitude.toFixed(4),
              lon: pos.coords.longitude.toFixed(4),
              alt: pos.coords.altitude ? Math.round(pos.coords.altitude) : 18
            });
          },
          () => {
            resolve({ lat: '10.9878', lon: '-74.7889', alt: 18 });
          },
          { timeout: 3500 }
        );
      } else {
        resolve({ lat: '10.9878', lon: '-74.7889', alt: 18 });
      }
    });
  };

  // ===========================================================================
  // EFECTOS INICIALES & MODO DEMO SANDBOX
  // ===========================================================================
  const enterDemoSession = () => {
    try {
      localStorage.setItem(DEMO_SESSION_STORAGE_KEY, 'true');
    } catch {}
    setIsDemo(true);
    setUser({ id: 'demo-readonly', email: 'guest.demo@jgmcontech.com', isDemo: true });
    setProyectoActivo(DEMO_SHOWCASE_PROJECT_ID);
    setUbicacionFrente('Zona A — Pórticos & Cimentación');
    setRegistros(MAP_DEMO_INITIAL_RECORDS());
    setLoginError('');
    setLoadingAuth(false);
  };

  useEffect(() => {
    setFecha(new Date().toISOString().split('T')[0]);

    let authSubscription = null;

    if (supabase) {
      // Verificar sesión inicial Supabase vs Demo Sandbox
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          try {
            localStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
            const savedProj = localStorage.getItem('jgm_bitacora_proyecto_activo');
            if (savedProj === 'proto_corporativo' || savedProj === 'proto_residencial') {
              setProyectoActivo(savedProj);
              setUbicacionFrente(PROYECTOS_BITACORA[savedProj].defaultFrente);
            }
          } catch {}
          setIsDemo(false);
          setUser(session.user);
          setLoadingAuth(false);
        } else {
          let isDemoSaved = false;
          try {
            isDemoSaved = localStorage.getItem(DEMO_SESSION_STORAGE_KEY) === 'true';
          } catch {}
          if (isDemoSaved) {
            enterDemoSession();
          } else {
            setUser(null);
            setIsDemo(false);
            setLoadingAuth(false);
          }
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          try {
            localStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
          } catch {}
          setIsDemo(false);
          setUser(session.user);
        } else {
          let isDemoSaved = false;
          try {
            isDemoSaved = localStorage.getItem(DEMO_SESSION_STORAGE_KEY) === 'true';
          } catch {}
          if (!isDemoSaved) {
            setUser(null);
            setIsDemo(false);
          }
        }
        setLoadingAuth(false);
      });
      authSubscription = subscription;
    } else {
      let isDemoSaved = false;
      try {
        isDemoSaved = localStorage.getItem(DEMO_SESSION_STORAGE_KEY) === 'true';
      } catch {}
      if (isDemoSaved) {
        enterDemoSession();
      } else {
        setUser(null);
        setIsDemo(false);
        setLoadingAuth(false);
      }
    }

    // Control de red offline/online
    setIsOnline(navigator.onLine);
    const handleOnline = () => {
      setIsOnline(true);
      sincronizarColaOffline();
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const colaGuardada = JSON.parse(localStorage.getItem('jgm_offline_queue') || '[]');
    setOfflineQueue(colaGuardada);

    obtenerEvidenciasDeDB().then((dbEvidencias) => {
      try {
        const localFotos = JSON.parse(localStorage.getItem('jgm_evidencias_fotos') || '{}');
        const combinadas = { ...localFotos, ...dbEvidencias };
        setEvidenciasFotos(combinadas);
      } catch (e) {
        setEvidenciasFotos(dbEvidencias || {});
      }
    });

    return () => {
      if (authSubscription) authSubscription.unsubscribe();
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Cargar datos cuando el usuario real esté autenticado (Demo usa sandbox local)
  useEffect(() => {
    if (supabase && user && !isDemo) {
      cargarRegistros();

      const channel = supabase
        .channel('jgm_realtime_bitacora')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'bitacora_obra' }, () => {
          cargarRegistros(true);
        })
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [user, isDemo]);

  // ===========================================================================
  // MÉTODOS DE BASE DE DATOS Y AUTENTICACIÓN
  // ===========================================================================
  const handleLogin = async (credsOrEvent) => {
    let emailVal = '';
    let passVal = '';
    if (credsOrEvent?.preventDefault) {
      credsOrEvent.preventDefault();
    } else if (credsOrEvent) {
      emailVal = credsOrEvent.email || '';
      passVal = credsOrEvent.password || '';
    }
    if (!supabase) {
      setLoginError(
        lang === 'en'
          ? 'Supabase env vars are not configured. Launch Interactive Demo Sandbox above.'
          : 'Variables Supabase no configuradas en esta instancia. Usa el Demo Interactivo arriba.'
      );
      return;
    }
    setIsLoggingIn(true);
    setLoginError('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: emailVal.trim(),
        password: passVal,
      });
      if (error) throw error;
      try {
        localStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
      } catch {}
      setIsDemo(false);
      setProyectoActivo('proto_corporativo');
      setUbicacionFrente(PROYECTOS_BITACORA.proto_corporativo.defaultFrente);
      setUser(data.user);
    } catch (err) {
      setLoginError(err.message || (lang === 'en' ? 'Sign in failed' : 'Error al iniciar sesión'));
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (isDemo) {
      try {
        localStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
      } catch {}
      setIsDemo(false);
      setUser(null);
      setRegistros([]);
      return;
    }
    const msg = lang === 'en' ? 'Do you want to sign out?' : '¿Deseas cerrar tu sesión?';
    if (confirm(msg)) {
      if (supabase) await supabase.auth.signOut();
      setUser(null);
    }
  };

  const cargarRegistros = async (silencioso = false) => {
    if (isDemo) {
      setRegistros(MAP_DEMO_INITIAL_RECORDS());
      return;
    }
    if (!supabase) return;
    if (!silencioso) setLoadingRegistros(true);
    try {
      const { data, error } = await supabase
        .from('bitacora_obra')
        .select('*')
        .order('id', { ascending: false });

      if (error) throw error;
      setRegistros(data || []);
    } catch (err) {
      console.error('Error al cargar registros:', err);
    } finally {
      if (!silencioso) setLoadingRegistros(false);
    }
  };

  // ===========================================================================
  // CÁLCULOS REACTIVOS Y AISLAMIENTO POR PROYECTO
  // ===========================================================================
  const proyectoActualInfo = useMemo(() => {
    if (isDemo || proyectoActivo === DEMO_SHOWCASE_PROJECT_ID) {
      return {
        id: DEMO_SHOWCASE_PROJECT_ID,
        nombre: PROYECTO_DEMO_CONFIG.nombre,
        tituloBanner:
          lang === 'en'
            ? '2-STOREY RC FRAME RESIDENCE + BALCONY — ISO 19650 BIM 5D'
            : 'RESIDENCIAL PÓRTICO 2 NIVELES + BALCÓN — SHOWCASE BIM 5D',
        subtitulo1Label: lang === 'en' ? 'Client' : 'Contratante',
        subtitulo1Valor: PROYECTO_DEMO_CONFIG.cliente,
        subtitulo2Label: lang === 'en' ? 'Engineering' : 'Ingeniería',
        subtitulo2Valor: lang === 'en' ? 'JGM ConTech Engineering Team' : 'Equipo de Ingeniería JGM ConTech',
        defaultFrente: 'Zona A — Pórticos & Cimentación',
      };
    }
    return PROYECTOS_BITACORA[proyectoActivo] || PROYECTOS_BITACORA.proto_corporativo;
  }, [isDemo, proyectoActivo, lang]);

  const handleCambiarProyecto = (nextId) => {
    if (isDemo) return;
    if (!PROYECTOS_BITACORA[nextId]) return;
    setProyectoActivo(nextId);
    setUbicacionFrente(PROYECTOS_BITACORA[nextId].defaultFrente);
    setActividadSeleccionada('');
    try {
      localStorage.setItem('jgm_bitacora_proyecto_activo', nextId);
    } catch {}
  };

  const registrosDelProyecto = useMemo(() => {
    if (isDemo || proyectoActivo === DEMO_SHOWCASE_PROJECT_ID) {
      return registros;
    }
    return registros.filter((r) => {
      const actRaw = String(r.actividad || '');
      const actTxt = actRaw.toLowerCase();
      if (actTxt.includes('msproject_sync')) return false;

      if (proyectoActivo === 'proto_residencial') {
        return actTxt.includes('[proto_residencial]') || actTxt.includes('bim_takeoff');
      }
      return !actTxt.includes('[proto_residencial]');
    });
  }, [registros, proyectoActivo, isDemo]);

  const actividadesDisponiblesProyecto = useMemo(() => {
    if (isDemo || proyectoActivo === DEMO_SHOWCASE_PROJECT_ID) {
      return DEMO_ACTIVIDADES_CATALOGO;
    }
    return ACTIVIDADES_CATALOGO.filter(
      (a) => !a.proyectos || a.proyectos.includes(proyectoActivo)
    );
  }, [proyectoActivo, isDemo]);

  const mapaAcumulados = useMemo(() => {
    const mapa = {};
    registrosDelProyecto.forEach((r) => {
      const cant = parseFloat(r.cantidad) || 0;
      mapa[r.actividad] = (mapa[r.actividad] || 0) + cant;
    });
    return mapa;
  }, [registrosDelProyecto]);

  const actividadInfo = useMemo(() => {
    return actividadesDisponiblesProyecto.find((a) => a.nombre === actividadSeleccionada);
  }, [actividadSeleccionada, actividadesDisponiblesProyecto]);

  // Auto-ajustar desperdicio sugerido al elegir actividad
  const handleSelectActividad = (e) => {
    const val = e.target.value;
    setActividadSeleccionada(val);
    const info = actividadesDisponiblesProyecto.find((a) => a.nombre === val);
    if (info) {
      setDesperdicio(info.desp);
    }
  };

  // Cálculos de alerta en tiempo real
  const esResidencialProyecto = proyectoActivo === 'proto_residencial';
  const esResidencialFrente = ubicacionFrente.startsWith('Vivienda Prototipo - ');
  const residencialRoomTag = esResidencialFrente
    ? ubicacionFrente.replace('Vivienda Prototipo - ', '').trim()
    : '';
  const acumuladoActual = useMemo(() => {
    if (!actividadSeleccionada) return 0;
    if (esResidencialProyecto) {
      return registrosDelProyecto.reduce((acc, r) => {
        const act = String(r.actividad || '');
        if (act.includes('BIM_TAKEOFF')) return acc;
        if (act.includes(actividadSeleccionada)) {
          return acc + (parseFloat(r.cantidad) || 0);
        }
        return acc;
      }, 0);
    }
    return mapaAcumulados[actividadSeleccionada] || 0;
  }, [actividadSeleccionada, esResidencialProyecto, mapaAcumulados, registrosDelProyecto]);

  const unidadActividad = actividadInfo?.unidad || 'und';
  const metaActual =
    esResidencialProyecto && actividadInfo?.metaResidencial !== undefined
      ? actividadInfo.metaResidencial
      : actividadInfo?.meta || 0;
  const cantidadInputNum = parseFloat(cantidad) || 0;
  const cantidadNum = convertInputToMetric(cantidadInputNum, unidadActividad, lang);
  const totalProyectado = acumuladoActual + cantidadNum;
  const pctProyectado = metaActual > 0 ? (totalProyectado / metaActual) * 100 : 0;
  const isOverBudget = metaActual > 0 && totalProyectado > metaActual;
  const excesoCantidad = totalProyectado - metaActual;

  // Calculadora dimensional reactiva (m en ES / ft en EN -> calcula en unidad visual activa)
  useEffect(() => {
    const l = parseFloat(calcLargo) || 0;
    const a = parseFloat(calcAncho) || 0;
    const h = parseFloat(calcAlto) || 0;
    const p = parseInt(calcPiezas) || 1;

    let total = 0;
    if (l > 0 && a > 0 && h > 0) {
      total = l * a * h * p;
      // En EN (ft * ft * ft = ft3), si la actividad es m3/yd3 convertimos a yd3 (1 yd3 = 27 ft3)
      if (lang === 'en' && (unidadActividad === 'm³' || unidadActividad === 'm3')) {
        total = total / 27;
      }
    } else if (l > 0 && a > 0 && h === 0) {
      total = l * a * p;
    } else if (l > 0 && a === 0 && h === 0) {
      total = l * p;
    }

    if (total > 0) {
      setCantidad(total.toFixed(2));
    }
  }, [calcLargo, calcAncho, calcAlto, calcPiezas, lang, unidadActividad]);

  // Función robusta de compresión de imagen compatible con celulares + Estampado Forense GPS
  const comprimirImagen = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const rawData = event.target.result;
        const img = new Image();
        img.onload = async () => {
          try {
            const maxWidth = 800;
            const maxHeight = 600;
            let width = img.width;
            let height = img.height;

            if (width > height) {
              if (width > maxWidth) {
                height = Math.round((height * maxWidth) / width);
                width = maxWidth;
              }
            } else {
              if (height > maxHeight) {
                width = Math.round((width * maxHeight) / height);
                height = maxHeight;
              }
            }

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            if (estamparGPS) {
              const gps = await obtenerCoordenadasGPS();
              const ahora = new Date();
              const locale = lang === 'en' ? 'en-US' : 'es-CO';
              const fechaStr = ahora.toLocaleDateString(locale);
              const horaStr = ahora.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' });

              const bannerHeight = Math.max(52, Math.round(height * 0.13));
              const bannerY = height - bannerHeight;

              ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
              ctx.fillRect(0, bannerY, width, bannerHeight);

              ctx.fillStyle = '#10b981';
              ctx.fillRect(0, bannerY, width, 3);

              const fontSize = Math.max(9, Math.round(width * 0.022));
              ctx.font = `bold ${fontSize}px sans-serif`;
              ctx.fillStyle = '#ffffff';

              const line1Left = `GPS ${gps.lat}° N, ${gps.lon}° W • ALT: ${lang === 'en' ? Math.round(gps.alt * 3.28084) + 'ft' : gps.alt + 'm'}`;
              const line2Left = `${fechaStr} ${horaStr} • JGM CONTECH`;
              ctx.fillText(line1Left, 12, bannerY + fontSize + 6);

              ctx.font = `normal ${fontSize - 1}px sans-serif`;
              ctx.fillStyle = '#94a3b8';
              ctx.fillText(line2Left, 12, bannerY + (fontSize * 2) + 12);

              if (width > 440) {
                ctx.font = `bold ${fontSize - 1}px sans-serif`;
                ctx.fillStyle = '#38bdf8';
                const line1Right = String(proyectoActualInfo.nombre || 'PROJECT SITE').toUpperCase().slice(0, 32);
                const line2Right = `${proyectoActualInfo.subtitulo1Valor} • ISO 19650`.slice(0, 38);
                const m1 = ctx.measureText(line1Right);
                const m2 = ctx.measureText(line2Right);
                ctx.fillText(line1Right, width - m1.width - 12, bannerY + fontSize + 6);
                ctx.font = `normal ${fontSize - 2}px sans-serif`;
                ctx.fillStyle = '#cbd5e1';
                ctx.fillText(line2Right, width - m2.width - 12, bannerY + (fontSize * 2) + 12);
              }
            }

            const dataUrl = canvas.toDataURL('image/jpeg', 0.65);
            const approxKb = Math.round((dataUrl.length * 3) / 4 / 1024);
            resolve({ dataUrl, kb: approxKb });
          } catch (e) {
            console.warn('Canvas compresión omitida, usando raw:', e);
            resolve({ dataUrl: rawData, kb: Math.round(file.size / 1024) });
          }
        };
        img.onerror = () => {
          resolve({ dataUrl: rawData, kb: Math.round(file.size / 1024) });
        };
        img.src = rawData;
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  };

  const handleFotoSeleccionada = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const res = await comprimirImagen(file);
    if (res && res.dataUrl) {
      setFotoPreview(res.dataUrl);
      setFotoInfo({
        nombre: file.name,
        kb: res.kb
      });
    }
  };

  const handleAdjuntarFotoARegistroExistente = async (recordId, file) => {
    if (!file) return;
    const res = await comprimirImagen(file);
    if (!res || !res.dataUrl) return;

    const reg = registros.find(r => r.id === recordId) || {};
    const evidenciaActualizada = {
      id: recordId,
      fecha: reg.fecha || new Date().toISOString().split('T')[0],
      actividad: reg.actividad || 'Actividad de Obra',
      unidad: reg.unidad || 'und',
      cantidad: reg.cantidad || 0,
      desperdicio: reg.desperdicio || 0,
      ubicacion: reg.ubicacion || 'Frente Principal',
      foto: res.dataUrl
    };

    const nuevasEvidencias = {
      ...evidenciasFotos,
      [recordId]: evidenciaActualizada,
      [String(recordId)]: evidenciaActualizada
    };
    setEvidenciasFotos(nuevasEvidencias);

    if (!isDemo) {
      await guardarEvidenciaEnDB(evidenciaActualizada);
      try {
        localStorage.setItem('jgm_evidencias_fotos', JSON.stringify(nuevasEvidencias));
      } catch (e) {
        console.warn('Límite en localStorage:', e);
      }
    }

    alert(
      lang === 'en'
        ? 'Photo successfully linked to field activity.'
        : 'Fotografía vinculada exitosamente a la actividad.'
    );
  };

  // ===========================================================================
  // ENVÍO DE DATOS (DEMO SANDBOX / ONLINE SUPABASE / OFFLINE)
  // ===========================================================================
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!actividadSeleccionada) {
      alert(lang === 'en' ? 'Please select a construction activity.' : 'Seleccione una actividad de obra.');
      return;
    }
    if (isNaN(cantidadNum) || cantidadNum <= 0) {
      alert(lang === 'en' ? 'Enter a valid quantity greater than zero.' : 'Ingrese una cantidad válida mayor a cero.');
      return;
    }

    const actividadFinal =
      esResidencialFrente
        ? `[proto_residencial] [${residencialRoomTag}] ${actividadSeleccionada}`
        : esResidencialProyecto
        ? `[proto_residencial] ${actividadSeleccionada}`
        : actividadSeleccionada;

    const payload = {
      fecha: fecha,
      actividad: actividadFinal,
      unidad: actividadInfo?.unidad || 'und',
      cantidad: Number(cantidadNum.toFixed(4)),
      desperdicio: parseFloat(desperdicio) || 0
    };

    const evidenciaCompleta = {
      fecha: payload.fecha,
      actividad: payload.actividad,
      unidad: payload.unidad,
      cantidad: payload.cantidad,
      desperdicio: payload.desperdicio,
      proyectoId: proyectoActivo,
      ubicacion: ubicacionFrente,
      clima: clima,
      cuadrilla: cuadrilla,
      observaciones: observaciones,
      foto: fotoPreview
    };

    // Sandbox Demo (nunca escribe en Supabase ni localStorage de producción)
    if (isDemo) {
      const demoId = Date.now();
      const newDemoRow = {
        ...payload,
        id: demoId,
        ubicacion: ubicacionFrente,
        clima,
        cuadrilla: cuadrilla || (lang === 'en' ? 'Showcase Demo Crew' : 'Cuadrilla Demo'),
        observaciones: observaciones || ubicacionFrente,
        foto: fotoPreview || null,
        isDemoRow: true,
      };
      setRegistros((prev) => [newDemoRow, ...prev]);
      if (fotoPreview || observaciones || cuadrilla) {
        setEvidenciasFotos((prev) => ({
          ...prev,
          [demoId]: { ...evidenciaCompleta, id: demoId },
        }));
      }
      limpiarFormulario();
      alert(
        lang === 'en'
          ? `DEMO SANDBOX: Local preview log added (${formatQty(payload.cantidad, payload.unidad)} ${unitLabel(payload.unidad)}) without writing to cloud database.`
          : `SANDBOX DEMO: Registro simulado en memoria local (${formatQty(payload.cantidad, payload.unidad)} ${unitLabel(payload.unidad)}), sin modificar Supabase.`
      );
      return;
    }

    // Modo Offline
    if (!navigator.onLine || !supabase) {
      const offlineId = `off-${Date.now()}`;
      const nuevaCola = [...offlineQueue, { ...payload, id: offlineId, ...evidenciaCompleta }];
      setOfflineQueue(nuevaCola);
      localStorage.setItem('jgm_offline_queue', JSON.stringify(nuevaCola));
      
      if (fotoPreview) {
        const itemEv = { ...evidenciaCompleta, id: offlineId };
        const nuevasEvidencias = { ...evidenciasFotos, [offlineId]: itemEv };
        setEvidenciasFotos(nuevasEvidencias);
        await guardarEvidenciaEnDB(itemEv);
        try {
          localStorage.setItem('jgm_evidencias_fotos', JSON.stringify(nuevasEvidencias));
        } catch (e) {}
      }

      limpiarFormulario();
      alert(
        lang === 'en'
          ? 'OFFLINE MODE: Entry & photo backed up on device. Will sync when online.'
          : 'MODO OFFLINE: Registro y foto guardados en tu dispositivo. Se sincronizarán al recuperar señal.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const { data, error } = await supabase.from('bitacora_obra').insert([payload]).select();
      if (error) throw error;

      const recordId = data && data[0] ? data[0].id : Date.now();
      const itemEv = { ...evidenciaCompleta, id: recordId };

      if (fotoPreview || observaciones || cuadrilla) {
        const nuevasEvidencias = {
          ...evidenciasFotos,
          [recordId]: itemEv,
          [String(recordId)]: itemEv
        };
        setEvidenciasFotos(nuevasEvidencias);
        await guardarEvidenciaEnDB(itemEv);
        try {
          localStorage.setItem('jgm_evidencias_fotos', JSON.stringify(nuevasEvidencias));
        } catch (e) {
          console.warn('Límite de almacenamiento alcanzado:', e);
        }
      }

      await cargarRegistros(true);
      limpiarFormulario();
      alert(
        lang === 'en'
          ? `Entry saved cleanly! ${localizeActivity(payload.actividad, lang)}: ${formatQty(payload.cantidad, payload.unidad)} ${unitLabel(payload.unidad)}`
          : `Registro y evidencia guardados exitosamente.\n${payload.actividad}: ${formatQty(payload.cantidad, payload.unidad)} ${unitLabel(payload.unidad)}`
      );
    } catch (err) {
      console.error('Error al registrar:', err);
      const offlineId = `off-${Date.now()}`;
      const nuevaCola = [...offlineQueue, { ...payload, id: offlineId, ...evidenciaCompleta }];
      setOfflineQueue(nuevaCola);
      localStorage.setItem('jgm_offline_queue', JSON.stringify(nuevaCola));
      limpiarFormulario();
      alert(
        lang === 'en'
          ? 'Unstable connection: Entry & photo backed up locally on device.'
          : 'Conexión inestable: Se respaldó en tu dispositivo con la foto adjunta.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const sincronizarColaOffline = async () => {
    if (isDemo || !supabase) return;
    const cola = JSON.parse(localStorage.getItem('jgm_offline_queue') || '[]');
    if (cola.length === 0) return;

    const registrosCompatibles = cola.map(c => ({
      fecha: c.fecha,
      actividad: c.actividad,
      unidad: c.unidad,
      cantidad: c.cantidad,
      desperdicio: c.desperdicio
    }));

    try {
      const { error } = await supabase.from('bitacora_obra').insert(registrosCompatibles);
      if (!error) {
        localStorage.removeItem('jgm_offline_queue');
        setOfflineQueue([]);
        await cargarRegistros(true);
        alert(
          lang === 'en'
            ? `Synced ${cola.length} pending offline log(s).`
            : `Sincronizados ${cola.length} registro(s) pendientes offline.`
        );
      }
    } catch (e) {
      console.error('Error sincronizando cola offline:', e);
    }
  };

  const limpiarFormulario = () => {
    setCantidad('');
    setCalcLargo('');
    setCalcAncho('');
    setCalcAlto('');
    setObservaciones('');
    setCuadrilla('');
    setFotoPreview(null);
    setFotoInfo(null);
  };

  // ===========================================================================
  // FILTRADO Y EXPORTACIÓN
  // ===========================================================================
  const registrosFiltrados = useMemo(() => {
    const hoyStr = new Date().toISOString().split('T')[0];
    const busq = filtroTexto.toLowerCase();

    const colaDelProyecto = isDemo
      ? []
      : offlineQueue
          .filter((item) => {
            if (item.proyectoId) return item.proyectoId === proyectoActivo;
            const txt = String(item.actividad || '').toLowerCase();
            return proyectoActivo === 'proto_residencial'
              ? txt.includes('[proto_residencial]')
              : !txt.includes('[proto_residencial]');
          })
          .map((item) => ({ ...item, isOffline: true, id: item.id || `off-${Math.random()}` }));

    const todos = [...colaDelProyecto, ...registrosDelProyecto];

    return todos.filter((item) => {
      const localizedAct = localizeActivity(item.actividad || '', lang).toLowerCase();
      const coincide =
        (item.actividad || '').toLowerCase().includes(busq) ||
        localizedAct.includes(busq) ||
        (item.fecha || '').toLowerCase().includes(busq);
      if (!coincide) return false;

      if (filtroFecha === 'hoy') return item.fecha === hoyStr;
      if (filtroFecha === 'semana') {
        const diff = (new Date() - new Date(item.fecha)) / (1000 * 60 * 60 * 24);
        if (diff > 7) return false;
      }
      if (filtroSoloFotos) {
        const ev =
          evidenciasFotos[item.id] ||
          evidenciasFotos[String(item.id)] ||
          evidenciasFotos[item.created_at];
        const hasPhoto = Boolean(item.foto || ev?.foto || ev?.fotoSrc);
        if (!hasPhoto) return false;
      }
      return true;
    });
  }, [registrosDelProyecto, offlineQueue, proyectoActivo, filtroTexto, filtroFecha, filtroSoloFotos, evidenciasFotos, isDemo, lang]);

  const exportarCSV = () => {
    if (registrosDelProyecto.length === 0) {
      alert(lang === 'en' ? 'No records available to export.' : 'No hay datos de este proyecto para exportar.');
      return;
    }
    let csv =
      lang === 'en'
        ? '\uFEFFDate,Activity,Unit,Net Qty,Waste (%)\n'
        : '\uFEFFFecha,Actividad,Unidad,Cantidad,Desperdicio (%)\n';
    registrosDelProyecto.forEach((r) => {
      const actOut = localizeActivity(r.actividad, lang).replace(/"/g, '""');
      const unitOut = unitLabel(r.unidad);
      const qtyOut = convertQty(r.cantidad, r.unidad, lang).toFixed(2);
      csv += `"${r.fecha}","${actOut}","${unitOut}",${qtyOut},${r.desperdicio || 0}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Bitacora_${proyectoActivo}_${lang.toUpperCase()}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  // ===========================================================================
  // RENDERIZADO: PANTALLA DE LOGIN O APLICACIÓN PRINCIPAL
  // ===========================================================================
  if (loadingAuth) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0A0A0A] text-white">
        <div className="flex items-center gap-3">
          <HardHat className="h-8 w-8 animate-bounce text-amber-400" />
          <span className="text-sm font-semibold tracking-wide text-zinc-200">
            {lang === 'en' ? 'Loading JGM ConTech...' : 'Cargando JGM ConTech...'}
          </span>
        </div>
      </div>
    );
  }

  // VISTA 1: LOGIN SEGURO + ACCESO DEMO INTERACTIVO
  if (!user) {
    return (
      <LoginGateBitacora
        onLogin={handleLogin}
        onEnterDemo={enterDemoSession}
        loadingAuth={isLoggingIn}
        authError={loginError}
        cloudConfigured={HAS_SUPABASE_CONFIG}
      />
    );
  }

  const hoyStrTelemetry = new Date().toISOString().split('T')[0];
  const hoyRegistrosCount = registrosDelProyecto.filter((r) => r.fecha === hoyStrTelemetry).length;
  const totalFotosCount = registrosDelProyecto.filter((r) => {
    const ev = evidenciasFotos[r.id] || evidenciasFotos[String(r.id)] || evidenciasFotos[r.created_at];
    return Boolean(r.foto || ev?.foto || ev?.fotoSrc);
  }).length;
  const wbsActivasCount = Math.min(
    actividadesDisponiblesProyecto.length,
    Object.keys(mapaAcumulados).length
  );

  // VISTA 2: APLICACIÓN PRINCIPAL (SIDEBAR MINIMALISTA + WORKSTATION ANCHO COMPLETO)
  return (
    <div className="min-h-screen flex bg-transparent">
      <BitacoraSidebar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        isDemo={isDemo}
        proyectoActivo={proyectoActivo}
        onCambiarProyecto={handleCambiarProyecto}
        totalRegistros={registrosDelProyecto.length}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        collapsed={sidebarCollapsed}
      />

      <main className="flex-1 min-w-0 p-4 sm:p-5 lg:p-6 max-w-[1440px] mx-auto w-full space-y-4">
      
      {/* BANNER OFFLINE */}
      {(!isOnline || offlineQueue.length > 0) && !isDemo && (
        <div className="flex items-center justify-between rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs font-semibold text-amber-800 no-print">
          <div className="flex items-center gap-2">
            <WifiOff className="h-4 w-4" />
            <span>
              {!isOnline
                ? lang === 'en'
                  ? 'Offline Mode: Entries are saved locally on your device and will upload once online.'
                  : 'Modo Sin Conexión: Los registros se respaldan en tu dispositivo y subirán a Supabase al recuperar señal.'
                : lang === 'en'
                ? `Syncing ${offlineQueue.length} queued record(s) to cloud...`
                : `Sincronizando ${offlineQueue.length} registro(s) pendientes con Supabase...`}
            </span>
          </div>
          <span className="rounded-full bg-amber-200 px-2.5 py-0.5 text-amber-900 font-bold">
            {offlineQueue.length} {lang === 'en' ? 'queued' : 'en cola'}
          </span>
        </div>
      )}

      {/* ENCABEZADO OFICIAL DE IMPRESIÓN */}
      <div className="hidden print-only mb-6 border-b-2 border-[#0A0A0A] pb-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/logo-mark.png" alt="JGM ConTech" className="w-10 h-10 rounded-lg border border-zinc-200" />
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-amber-600">JGM CONTECH • BITÁCORA DE CAMPO</div>
              <h2 className="text-lg font-bold uppercase text-zinc-950 leading-tight">
                {lang === 'en' ? 'Official Daily Field Log & Site Report' : 'Acta y Memoria de Bitácora Diaria de Obra'}
              </h2>
            </div>
          </div>
          <div className="text-right text-[11px] text-zinc-600">
            <div className="font-semibold text-zinc-950">{proyectoActualInfo.tituloBanner}</div>
            <div>
              {proyectoActualInfo.subtitulo1Label}: {proyectoActualInfo.subtitulo1Valor} • {proyectoActualInfo.subtitulo2Label}: {proyectoActualInfo.subtitulo2Valor}
            </div>
          </div>
        </div>
      </div>

      {/* CABECERA MINIMALISTA */}
      <BitacoraShellHeader
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        isDemo={isDemo}
        proyectoActivo={proyectoActivo}
        proyectoActualInfo={proyectoActualInfo}
        onCambiarProyecto={handleCambiarProyecto}
        userEmail={user?.email}
        onLogout={handleLogout}
        isOnline={isOnline}
        offlineQueueCount={offlineQueue.length}
        onSyncOffline={sincronizarColaOffline}
        totalRegistros={registrosDelProyecto.length}
        hoyRegistros={hoyRegistrosCount}
        totalFotos={totalFotosCount}
        wbsActivasCount={wbsActivasCount}
        totalCatalogoCount={actividadesDisponiblesProyecto.length}
        estamparGPS={estamparGPS}
        onOpenMenuMobile={() => setMobileMenuOpen(true)}
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebarDesktop={() => setSidebarCollapsed((prev) => !prev)}
      />

      {/* VISTA 1: BITÁCORA DE CAPTURA (WORKSTATION DUAL-COLUMN ANCHO COMPLETO) */}
      {activeTab === 'bitacora' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* COLUMNA IZQUIERDA (5 COLS EN DESKTOP): ESTACIÓN DE CAPTURA RÁPIDA */}
          <div className="xl:col-span-5 rounded-2xl steel-card p-5 no-print">
            
            <div className="flex items-center justify-between gap-2 mb-3.5 pb-3 border-b border-zinc-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#0A0A0A] text-amber-400 flex items-center justify-center shrink-0">
                  <FileText className="h-3.5 w-3.5" />
                </div>
                <h2 className="text-sm font-semibold tracking-tight text-zinc-950">
                  {lang === 'en' ? 'Daily Field Progress Capture' : 'Captura Diaria de Avance en Campo'}
                </h2>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-zinc-50 text-zinc-500 border border-zinc-200">
                {lang === 'en' ? 'Imperial (US)' : 'Métrico (SI)'}
              </span>
            </div>

            {/* COPILOTO DE INTELIGENCIA ARTIFICIAL POR VOZ */}
            <CopilotoVozIA onDatosDetectados={handleDatosVoz} isDemo={isDemo} />

            {/* FORMULARIO REACT */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                <Calendar className="h-3.5 w-3.5 text-slate-500" />
                {lang === 'en' ? 'Execution Date' : 'Fecha de Ejecución'}
              </label>
              <input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                <MapPin className="h-3.5 w-3.5 text-slate-500" />
                {isDemo
                  ? lang === 'en'
                    ? 'Work Zone / BIM Area'
                    : 'Zona / Área BIM de Obra'
                  : esResidencialProyecto
                  ? lang === 'en'
                    ? 'Zone / Room (Residential Prototype)'
                    : 'Zona / Habitación (Prototipo BIM)'
                  : lang === 'en'
                  ? 'Level / Work Front'
                  : 'Nivel / Frente de Obra'}
              </label>
              <select
                value={ubicacionFrente}
                onChange={(e) => setUbicacionFrente(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800"
              >
                {isDemo ? (
                  <optgroup label={lang === 'en' ? 'PÓRTICO 2N + BALCONY — BIM ZONES' : 'PÓRTICO 2N + BALCÓN — ZONAS BIM'}>
                    <option value="Zona A — Pórticos & Cimentación">{localizeRoomName('Zona A — Pórticos & Cimentación', lang)}</option>
                    <option value="Zona B — Envolvente & Acabados">{localizeRoomName('Zona B — Envolvente & Acabados', lang)}</option>
                    <option value="Sala">{localizeRoomName('Sala', lang)}</option>
                    <option value="Comedor">{localizeRoomName('Comedor', lang)}</option>
                    <option value="Cocina">{localizeRoomName('Cocina', lang)}</option>
                    <option value="Habitación Principal">{localizeRoomName('Habitación Principal', lang)}</option>
                    <option value="Balcón">{localizeRoomName('Balcón', lang)}</option>
                    <option value="Zona C — Cubierta & Carpintería">{localizeRoomName('Zona C — Cubierta & Carpintería', lang)}</option>
                    <option value="Zona General — Obra Completa">{localizeRoomName('Zona General — Obra Completa', lang)}</option>
                  </optgroup>
                ) : esResidencialProyecto ? (
                  <optgroup label={lang === 'en' ? 'RESIDENTIAL PROTOTYPE — ZONES & ROOMS (BIM 1.1)' : 'VIVIENDA PROTOTIPO — ZONAS Y ESPACIOS (BIM 1.1)'}>
                    <option value="Vivienda Prototipo - Estancia Principal">Prototipo — {localizeRoomName('Habitación Principal', lang)}</option>
                    <option value="Vivienda Prototipo - Habitación 1">Prototipo — {localizeRoomName('Habitación 1', lang)}</option>
                    <option value="Vivienda Prototipo - Habitación 2">Prototipo — {localizeRoomName('Habitación 2', lang)}</option>
                    <option value="Vivienda Prototipo - Habitación 3">Prototipo — {localizeRoomName('Habitación 3', lang)}</option>
                    <option value="Vivienda Prototipo - Estudio / Oficina">Prototipo — {localizeRoomName('Estudio / Oficina', lang)}</option>
                    <option value="Vivienda Prototipo - Habitación Huésped">Prototipo — {localizeRoomName('Habitación Huésped', lang)}</option>
                    <option value="Vivienda Prototipo - Sala">Prototipo — {localizeRoomName('Sala', lang)}</option>
                    <option value="Vivienda Prototipo - Cocina">Prototipo — {localizeRoomName('Cocina', lang)}</option>
                    <option value="Vivienda Prototipo - Baño 1">Prototipo — {localizeRoomName('Baño 1', lang)}</option>
                    <option value="Vivienda Prototipo - Acceso Principal">Prototipo — {lang === 'en' ? 'Main Entrance' : 'Acceso Principal'}</option>
                    <option value="Vivienda Prototipo - General">{lang === 'en' ? 'Prototype — General (Full Unit)' : 'Prototipo — General (Toda la vivienda)'}</option>
                  </optgroup>
                ) : (
                  <optgroup label={lang === 'en' ? 'GENERAL WORK FRONTS / CORPORATE PROTOTYPE' : 'FRENTES GENERALES / EDIFICIO 3 NIVELES'}>
                    <option value="Cimentación (Zapatas / Vigas / Foso)">{lang === 'en' ? 'Foundations (Footings / Grade Beams / Pit)' : 'Cimentación (Zapatas / Vigas / Foso)'}</option>
                    <option value="1er Piso (Ejes A1-C2)">{lang === 'en' ? '1st Floor (Grid A1-C2)' : '1er Piso (Ejes A1-C2)'}</option>
                    <option value="2do Piso (Entrepiso Nivel +3.00)">{lang === 'en' ? '2nd Floor (Structural Deck +3.00)' : '2do Piso (Entrepiso Nivel +3.00)'}</option>
                    <option value="3er Piso">{lang === 'en' ? '3rd Floor' : '3er Piso'}</option>
                    <option value="Azotea / Cubierta / Foso">{lang === 'en' ? 'Roof Deck / Slab' : 'Azotea / Cubierta / Foso'}</option>
                    <option value="General de Obra">{lang === 'en' ? 'General Site Work' : 'General de Obra'}</option>
                  </optgroup>
                )}
              </select>
              {esResidencialProyecto && !isDemo && (
                <p className="mt-1.5 text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-2 py-1">
                  {lang === 'en' ? 'Sync tag:' : 'Etiqueta BIM:'}{' '}
                  <code>{esResidencialFrente ? `[proto_residencial] [${residencialRoomTag}]` : '[proto_residencial]'}</code>
                </p>
              )}
            </div>
          </div>

          {/* SELECTOR DE ACTIVIDAD */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              <FileText className="h-3.5 w-3.5 text-slate-500" />
              {lang === 'en' ? `Work Activity (${proyectoActualInfo.nombre})` : `Actividad de Obra (${proyectoActualInfo.nombre})`}
            </label>
            <select
              value={actividadSeleccionada}
              onChange={handleSelectActividad}
              required
              className="w-full rounded-lg border border-zinc-200 px-3 py-2.5 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium text-zinc-950"
            >
              <option value="" disabled>
                {lang === 'en'
                  ? `Select an activity from ${proyectoActualInfo.nombre}...`
                  : `Seleccione una actividad de ${proyectoActualInfo.nombre}...`}
              </option>
              {Array.from(new Set(actividadesDisponiblesProyecto.map((a) => a.capitulo))).map((cap) => (
                <optgroup key={cap} label={localizeChapter(cap, lang)}>
                  {actividadesDisponiblesProyecto
                    .filter((a) => a.capitulo === cap)
                    .map((a) => {
                      const metaItem =
                        esResidencialProyecto && a.metaResidencial !== undefined
                          ? a.metaResidencial
                          : a.meta;
                      return (
                        <option key={a.nombre} value={a.nombre}>
                          {localizeActivity(a.nombre, lang)} ({unitLabel(a.unidad)} • {lang === 'en' ? 'Target' : 'Meta'}: {formatQty(metaItem, a.unidad)})
                        </option>
                      );
                    })}
                </optgroup>
              ))}
            </select>
          </div>

          {/* 1. SEMÁFORO Y CONTROL DE SOBRECOSTO */}
          {actividadSeleccionada && (
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <div className="flex justify-between items-center text-xs font-semibold text-zinc-700 mb-2">
                <span>
                  {lang === 'en' ? 'Cumulative Executed:' : 'Acumulado Ejecutado:'}{' '}
                  <strong className="text-zinc-950 tabular-nums">
                    {formatQty(acumuladoActual, unidadActividad)} {unitLabel(unidadActividad)}
                  </strong>{' '}
                  {lang === 'en' ? 'of' : 'de'} <span className="tabular-nums">{formatQty(metaActual, unidadActividad)} {unitLabel(unidadActividad)}</span>
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-bold tabular-nums ${
                    pctProyectado > 100
                      ? 'bg-rose-100 text-rose-800'
                      : pctProyectado >= 85
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-zinc-900 text-white'
                  }`}
                >
                  {pctProyectado.toFixed(1)}%
                </span>
              </div>

              {/* BARRA DE PROGRESO */}
              <div className="w-full bg-zinc-200 h-2 rounded-full overflow-hidden mb-3">
                <div
                  className={`h-full transition-all duration-300 rounded-full ${
                    pctProyectado > 100
                      ? 'bg-rose-600'
                      : pctProyectado >= 85
                      ? 'bg-amber-500'
                      : 'bg-[#0A0A0A]'
                  }`}
                  style={{ width: `${Math.min(pctProyectado, 100)}%` }}
                />
              </div>

              {/* ALERTA DE MAYOR CANTIDAD */}
              {isOverBudget ? (
                <div className="flex items-start gap-2 rounded-lg bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-800">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
                  <div>
                    <strong>{lang === 'en' ? 'OVERRUN / CHANGE ORDER ALERT:' : 'ALERTA DE MAYOR CANTIDAD / ADICIONAL:'}</strong>{' '}
                    {lang === 'en' ? 'Projected total' : 'Totalizará'}{' '}
                    <strong className="tabular-nums">
                      {formatQty(totalProyectado, unidadActividad)} {unitLabel(unidadActividad)} ({pctProyectado.toFixed(1)}%)
                    </strong>
                    . {lang === 'en' ? 'Exceeds contracted target by' : 'Supera la meta contratada en'} +{formatQty(excesoCantidad, unidadActividad)} {unitLabel(unidadActividad)}.
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700">
                  <CheckCircle2 className="h-4 w-4 text-amber-500" />
                  <span>
                    {lang === 'en'
                      ? `Within contract: ${formatQty(metaActual - totalProyectado, unidadActividad)} ${unitLabel(unidadActividad)} remaining.`
                      : `Dentro de contrato: Quedarán ${formatQty(metaActual - totalProyectado, unidadActividad)} ${unitLabel(unidadActividad)} por ejecutar.`}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* CALCULADORA DIMENSIONAL OPCIONAL */}
          <div>
            <button
              type="button"
              onClick={() => setShowCalc(!showCalc)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 hover:text-zinc-950 border border-dashed border-zinc-300 px-3 py-1.5 rounded-lg hover:bg-zinc-50 transition"
            >
              <Ruler className="h-3.5 w-3.5" />
              {showCalc
                ? lang === 'en'
                  ? 'Hide Field Dimension Calculator'
                  : 'Ocultar Calculadora Dimensional'
                : lang === 'en'
                ? 'Calculate field dimensions? (L × W × H)'
                : '¿Calcular dimensiones en campo? (Largo × Ancho × Alto)'}
              {showCalc ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>

            {showCalc && (
              <div className="mt-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {lang === 'en' ? 'Length (ft)' : 'Largo (m)'}
                    </label>
                    <input
                      type="number"
                      step="any"
                      min="0"
                      value={calcLargo}
                      onChange={(e) => setCalcLargo(e.target.value)}
                      placeholder="0.00"
                      className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {lang === 'en' ? 'Width (ft)' : 'Ancho (m)'}
                    </label>
                    <input
                      type="number"
                      step="any"
                      min="0"
                      value={calcAncho}
                      onChange={(e) => setCalcAncho(e.target.value)}
                      placeholder="0.00"
                      className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {lang === 'en' ? 'Height / Thick (ft)' : 'Alto/Espesor (m)'}
                    </label>
                    <input
                      type="number"
                      step="any"
                      min="0"
                      value={calcAlto}
                      onChange={(e) => setCalcAlto(e.target.value)}
                      placeholder="0.00"
                      className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {lang === 'en' ? 'No. Elements' : 'Nº Piezas'}
                    </label>
                    <input
                      type="number"
                      step="1"
                      min="1"
                      value={calcPiezas}
                      onChange={(e) => setCalcPiezas(e.target.value)}
                      className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CANTIDAD NETA Y DESPERDICIO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                <Layers className="h-3.5 w-3.5 text-amber-500" />
                {lang === 'en'
                  ? `Net Executed Today (${unitLabel(unidadActividad)})`
                  : `Cantidad Neta Ejecutada Hoy (${unitLabel(unidadActividad)})`}
              </label>
              <input
                type="number"
                step="any"
                min="0.0001"
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                placeholder={lang === 'en' ? 'e.g. 15.50' : 'Ej. 15.50'}
                inputMode="decimal"
                required
                className="w-full rounded-lg border border-zinc-200 px-3 py-2.5 text-base font-bold text-zinc-950 tabular-nums focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                {lang === 'en' ? 'Estimated Waste Allowance (%)' : 'Desperdicio Estimado (%)'}
              </label>
              <input
                type="number"
                step="any"
                min="0"
                max="100"
                value={desperdicio}
                onChange={(e) => setDesperdicio(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800"
              />
            </div>
          </div>

          {/* CONDICIONES DIARIAS (CLIMA Y CUADRILLA) */}
          <div className="rounded-xl border border-slate-200 p-4 bg-slate-50/50 space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Sun className="h-3.5 w-3.5 text-amber-500" />{' '}
              {lang === 'en' ? 'Site Weather & Quality Conditions' : 'Condiciones de Obra y Control de Calidad'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  {lang === 'en' ? 'Weather' : 'Clima'}
                </label>
                <select
                  value={clima}
                  onChange={(e) => setClima(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                >
                  <option value="Soleado">{lang === 'en' ? 'Clear / Sunny (Normal)' : 'Soleado (Normal)'}</option>
                  <option value="Nublado">{lang === 'en' ? 'Overcast / Cloudy' : 'Nublado'}</option>
                  <option value="Lluvia Ligera">{lang === 'en' ? 'Light Drizzle' : 'Lluvia Ligera'}</option>
                  <option value="Lluvia Fuerte / Suspensión">{lang === 'en' ? 'Heavy Rain (Standby)' : 'Lluvia Fuerte (Suspensión)'}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  {lang === 'en' ? 'Field Crew / Labor' : 'Personal / Cuadrilla'}
                </label>
                <input
                  type="text"
                  value={cuadrilla}
                  onChange={(e) => setCuadrilla(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g. 1 Lead Tech + 2 Helpers' : 'Ej. 1 Oficial + 2 Ayudantes'}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                {lang === 'en' ? 'Technical Observations' : 'Observaciones Técnicas'}
              </label>
              <textarea
                value={observaciones}
                onChange={(e) => setObservaciones(e.target.value)}
                rows={2}
                placeholder={
                  lang === 'en'
                    ? 'e.g. Slump 5 in verified, pour completed at 3:30 PM...'
                    : 'Ej. Slump 5 pulgadas, vaciado terminado a las 3:30 PM...'
                }
                className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-normal"
              />
            </div>
          </div>

          {/* SECCIÓN DE REGISTRO FOTOGRÁFICO DE OBRA CON ESTAMPADO FORENSE GPS */}
          <div className="rounded-xl border border-zinc-200 p-4 bg-zinc-50/50 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-zinc-800 uppercase tracking-wider flex items-center gap-1.5">
                <Camera className="h-4 w-4 text-amber-500" />{' '}
                {lang === 'en' ? 'Forensic Photo Documentation' : 'Registro Fotográfico Forense'}
              </h3>
              <label className="inline-flex items-center gap-1.5 cursor-pointer text-[10px] font-semibold text-zinc-700 bg-white border border-zinc-200 px-2.5 py-1 rounded-lg hover:bg-zinc-50 transition">
                <input
                  type="checkbox"
                  checked={estamparGPS}
                  onChange={(e) => setEstamparGPS(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-zinc-300 text-amber-500 focus:ring-amber-500 accent-amber-500"
                />
                <MapPin className="h-3 w-3 text-amber-500" />
                <span>
                  {lang === 'en'
                    ? 'Stamp GPS Coordinates & Forensic Date'
                    : 'Estampar Coordenadas GPS y Fecha Forense'}
                </span>
              </label>
            </div>

            {!fotoPreview ? (
              <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-zinc-300 rounded-xl bg-white hover:bg-zinc-50 cursor-pointer transition group">
                <Camera className="h-7 w-7 text-zinc-400 group-hover:text-amber-500 mb-1.5 transition-colors" />
                <span className="text-xs font-semibold text-zinc-700">
                  {lang === 'en' ? 'Take photo or upload site evidence' : 'Tomar foto o subir evidencia'}
                </span>
                <span className="text-[10px] text-zinc-400 mt-0.5">
                  {lang === 'en'
                    ? 'JPG / PNG automatically compressed for mobile upload'
                    : 'JPG, PNG optimizado automáticamente para celular'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFotoSeleccionada}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-zinc-200">
                <div className="relative h-16 w-16 rounded-lg overflow-hidden border border-zinc-200 shrink-0 bg-[#0A0A0A]">
                  <img src={fotoPreview} alt="Preview" className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0 text-xs">
                  <div className="flex items-center gap-1.5 text-zinc-900 font-semibold">
                    <CheckCircle2 className="h-3.5 w-3.5 text-amber-500" />{' '}
                    {lang === 'en' ? 'Photo ready to attach' : 'Foto lista para adjuntar'}
                  </div>
                  <p className="text-[11px] text-zinc-500 truncate mt-0.5">
                    {fotoInfo?.nombre || (lang === 'en' ? 'Field photo' : 'Foto de campo')} • {fotoInfo?.kb || 50} KB ({lang === 'en' ? 'compressed' : 'comprimida'})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => { setFotoPreview(null); setFotoInfo(null); }}
                  className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition"
                  title={lang === 'en' ? 'Remove photo' : 'Eliminar foto'}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* BOTÓN ENVIAR */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-[#0A0A0A] py-3.5 text-sm font-semibold text-white hover:bg-amber-500 hover:text-zinc-950 active:scale-[0.99] transition disabled:bg-zinc-400 flex items-center justify-center gap-2"
          >
            <Send className="h-4 w-4" />
            {isDemo
              ? lang === 'en'
                ? 'Simulate Entry in Demo Sandbox'
                : 'Simular Registro en Sandbox Demo'
              : isSubmitting
              ? lang === 'en'
                ? 'Syncing with Supabase...'
                : 'Sincronizando con Supabase...'
              : lang === 'en'
              ? 'Submit Entry to Cloud Database'
              : 'Enviar a Base de Datos (Supabase)'}
          </button>
        </form>

      </div>

      {/* COLUMNA DERECHA (7 COLS EN DESKTOP): HISTORIAL EN VIVO Y EXPORTES */}
      <div className="xl:col-span-7 rounded-2xl steel-card p-5">
        
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5 pb-3 border-b border-zinc-100 no-print">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#0A0A0A] text-amber-400 flex items-center justify-center shrink-0">
              <FileText className="h-3.5 w-3.5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-zinc-950">
                {isDemo
                  ? lang === 'en'
                    ? `Demo Field Log Entries (${registrosFiltrados.length})`
                    : `Registros Demo de Obra (${registrosFiltrados.length})`
                  : lang === 'en'
                  ? `Cloud Field Records (${registrosFiltrados.length})`
                  : `Registros en la Nube (${registrosFiltrados.length})`}
              </h2>
              <p className="text-[11px] text-zinc-500">
                {isDemo
                  ? lang === 'en'
                    ? 'ISO 19650 local interactive showcase'
                    : 'Historial local interactivo ISO 19650'
                  : lang === 'en'
                  ? 'Synced in PostgreSQL'
                  : 'Sincronizado en PostgreSQL'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => cargarRegistros()}
              title={lang === 'en' ? 'Reload' : 'Recargar'}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 hover:bg-zinc-50 transition"
            >
              <RefreshCw className="h-3.5 w-3.5" /> {lang === 'en' ? 'Reload' : 'Recargar'}
            </button>
            <button
              onClick={() => setShowReporteModal(true)}
              className="inline-flex items-center gap-1 rounded-lg bg-amber-500 hover:bg-amber-400 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-950 transition"
            >
              <FileText className="h-3.5 w-3.5" /> {lang === 'en' ? 'Report PDF' : 'Informe PDF'}
            </button>
            <button
              onClick={exportarCSV}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 hover:bg-zinc-50 transition"
            >
              <Download className="h-3.5 w-3.5" /> CSV
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 rounded-lg bg-[#0A0A0A] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-zinc-800 transition"
            >
              <Printer className="h-3.5 w-3.5 text-amber-400" /> {lang === 'en' ? 'Print' : 'Imprimir'}
            </button>
          </div>
        </div>

        {/* FILTROS Y BUSCADOR */}
        <div className="flex flex-wrap gap-2.5 mb-4 no-print">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-400" />
            <input
              type="text"
              value={filtroTexto}
              onChange={(e) => setFiltroTexto(e.target.value)}
              placeholder={lang === 'en' ? 'Filter by activity or date...' : 'Buscar por actividad o fecha...'}
              className="w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-3 py-1.5 text-xs"
            />
          </div>

          <div className="flex flex-wrap gap-1">
            {[
              { id: 'todos', label: lang === 'en' ? 'All' : 'Todos' },
              { id: 'hoy', label: lang === 'en' ? 'Today' : 'Hoy' },
              { id: 'semana', label: lang === 'en' ? '7 Days' : 'Semana' },
            ].map((tipo) => (
              <button
                key={tipo.id}
                type="button"
                onClick={() => setFiltroFecha(tipo.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filtroFecha === tipo.id
                    ? 'bg-[#0A0A0A] text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {tipo.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setFiltroSoloFotos((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition border ${
                filtroSoloFotos
                  ? 'bg-amber-500 text-zinc-950 border-amber-500'
                  : 'bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50'
              }`}
              title={lang === 'en' ? 'Show only entries with photo evidence' : 'Mostrar solo registros con evidencia fotográfica'}
            >
              <Camera className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'With Photo' : 'Con Foto'}</span>
            </button>
          </div>
        </div>

        {/* 1. VISTA MÓVIL: TARJETAS RESPONSIVAS DE REGISTRO (CELULAR) */}
        <div className="block md:hidden space-y-3">
          {loadingRegistros ? (
            <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 rounded-xl">
              {lang === 'en' ? 'Querying cloud records...' : 'Consultando registros en Supabase...'}
            </div>
          ) : registrosFiltrados.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 rounded-xl">
              {lang === 'en' ? 'No records match current filter.' : 'No hay registros disponibles con el filtro actual.'}
            </div>
          ) : (
            registrosFiltrados.map((item) => {
              const ev = evidenciasFotos[item.id] || evidenciasFotos[String(item.id)] || evidenciasFotos[item.created_at];
              const tieneFoto = Boolean(item.foto || ev?.foto || ev?.fotoSrc);
              const fotoUrl = item.foto || ev?.foto || ev?.fotoSrc;

              return (
                <div 
                  key={item.id} 
                  className="rounded-xl steel-subcard p-3.5 space-y-2.5"
                >
                  {/* Cabecera Tarjeta Móvil */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-zinc-950 flex items-center gap-1.5 tabular-nums">
                      <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                      {item.fecha || '-'}
                    </span>

                    {item.isOffline ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                        <Clock className="h-3 w-3" /> Offline
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-md bg-zinc-100 border border-zinc-200 px-2 py-0.5 text-[10px] font-semibold text-zinc-700">
                        <CheckCircle2 className="h-3 w-3 text-amber-500" /> {isDemo ? (lang === 'en' ? 'Demo QA' : 'Demo OK') : lang === 'en' ? 'Synced' : 'Nube OK'}
                      </span>
                    )}
                  </div>

                  {/* Actividad */}
                  <div>
                    <h3 className="text-xs font-semibold text-zinc-950 leading-snug">
                      {renderActivityLabel(item.actividad)}
                    </h3>
                    {item.observaciones && (
                      <p className="text-[11px] text-zinc-500 mt-1">
                        {localizeBitacoraObservacion(item.observaciones, lang)}
                      </p>
                    )}
                  </div>

                  {/* Métricas: Cantidad y Desperdicio */}
                  <div className="flex items-center justify-between bg-zinc-50 p-2 rounded-lg text-xs border border-zinc-200/70">
                    <div>
                      <span className="text-[10px] text-zinc-400 block uppercase font-semibold">
                        {lang === 'en' ? 'Executed' : 'Ejecutado'}
                      </span>
                      <strong className="text-zinc-950 font-bold tabular-nums">
                        {formatQty(item.cantidad, item.unidad)} {unitLabel(item.unidad)}
                      </strong>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-zinc-400 block uppercase font-semibold">
                        {lang === 'en' ? 'Waste' : 'Desperdicio'}
                      </span>
                      <span className="text-zinc-700 font-semibold tabular-nums">{item.desperdicio || 0}%</span>
                    </div>
                  </div>

                  {/* Evidencia Fotográfica en Móvil */}
                  <div className="pt-1 flex items-center justify-between border-t border-zinc-100">
                    {tieneFoto ? (
                      <div className="flex items-center gap-2">
                        <img 
                          src={fotoUrl} 
                          alt="Miniatura" 
                          className="h-10 w-10 rounded-lg object-cover border border-zinc-200 shrink-0" 
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedEvidencia({
                              ...item,
                              ...ev,
                              foto: fotoUrl
                            });
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-semibold text-xs border border-amber-200 transition"
                        >
                          <Camera className="h-3.5 w-3.5 text-amber-600" /> {lang === 'en' ? 'View Evidence' : 'Ver Evidencia'}
                        </button>
                      </div>
                    ) : (
                      <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-dashed border-zinc-300 text-zinc-600 hover:bg-zinc-50 font-semibold text-xs cursor-pointer transition">
                        <Camera className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{lang === 'en' ? '+ Attach Photo' : '+ Adjuntar Foto'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          capture="environment"
                          onChange={(e) => handleAdjuntarFotoARegistroExistente(item.id, e.target.files[0])}
                          className="hidden"
                        />
                      </label>
                    )}

                    <span className="text-[10px] text-zinc-400 tabular-nums">
                      ID #{item.id}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* 2. VISTA ESCRITORIO: TABLA COMPLETA (MD EN ADELANTE) */}
        <div className="hidden md:block overflow-x-auto rounded-xl border border-zinc-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-50 text-zinc-500 uppercase font-semibold text-[10px] tracking-[0.08em] border-b border-zinc-200">
              <tr>
                <th className="py-2.5 px-2.5 whitespace-nowrap">{lang === 'en' ? 'Date' : 'Fecha'}</th>
                <th className="py-2.5 px-2.5">{lang === 'en' ? 'Work Activity' : 'Actividad de Obra'}</th>
                <th className="py-2.5 px-2 whitespace-nowrap">{lang === 'en' ? 'Unit' : 'Und'}</th>
                <th className="py-2.5 px-2.5 text-right whitespace-nowrap">{lang === 'en' ? 'Net Qty' : 'Cant.'}</th>
                <th className="py-2.5 px-2 text-center whitespace-nowrap">{lang === 'en' ? 'Waste' : 'Desp.'}</th>
                <th className="py-2.5 px-2.5 text-center whitespace-nowrap">{lang === 'en' ? 'Evidence' : 'Evidencia'}</th>
                <th className="py-2.5 px-2.5 text-center whitespace-nowrap">{lang === 'en' ? 'Status' : 'Estado'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loadingRegistros ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    {lang === 'en' ? 'Querying cloud records...' : 'Consultando registros en Supabase...'}
                  </td>
                </tr>
              ) : registrosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    {lang === 'en' ? 'No records available.' : 'No hay registros disponibles.'}
                  </td>
                </tr>
              ) : (
                registrosFiltrados.map((item) => {
                  const ev = evidenciasFotos[item.id] || evidenciasFotos[String(item.id)] || evidenciasFotos[item.created_at];
                  const tieneFoto = Boolean(item.foto || ev?.foto || ev?.fotoSrc);
                  const fotoUrl = item.foto || ev?.foto || ev?.fotoSrc;

                  return (
                    <tr key={item.id} className="hover:bg-zinc-50/70 transition">
                      <td className="py-2.5 px-2.5 font-semibold text-zinc-950 whitespace-nowrap tabular-nums">
                        {item.fecha || '-'}
                      </td>
                      <td className="py-2.5 px-2.5 text-zinc-800 font-medium">
                        <div>{renderActivityLabel(item.actividad)}</div>
                        {item.observaciones && (
                          <div className="text-[11px] text-zinc-500 mt-0.5">
                            {localizeBitacoraObservacion(item.observaciones, lang)}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-2 whitespace-nowrap">
                        <span className="rounded bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 font-semibold text-zinc-700 text-[10px]">
                          {unitLabel(item.unidad)}
                        </span>
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-bold text-zinc-950 whitespace-nowrap tabular-nums">
                        {formatQty(item.cantidad, item.unidad)}
                      </td>
                      <td className="py-2.5 px-2 text-center text-zinc-500 whitespace-nowrap tabular-nums">
                        {item.desperdicio || 0}%
                      </td>
                      <td className="py-2.5 px-2.5 text-center whitespace-nowrap">
                        {tieneFoto ? (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedEvidencia({
                                ...item,
                                ...ev,
                                foto: fotoUrl
                              });
                            }}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-800 font-semibold text-[10px] border border-amber-200 transition whitespace-nowrap"
                          >
                            <Camera className="h-3 w-3 shrink-0 text-amber-600" /> {lang === 'en' ? 'View' : 'Ver Foto'}
                          </button>
                        ) : (
                          <label className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-dashed border-zinc-300 hover:border-amber-400 hover:bg-amber-50/40 text-zinc-500 font-semibold text-[10px] cursor-pointer transition whitespace-nowrap">
                            <Camera className="h-3 w-3 shrink-0" /> {lang === 'en' ? '+ Photo' : '+ Foto'}
                            <input
                              type="file"
                              accept="image/*"
                              capture="environment"
                              onChange={(e) => handleAdjuntarFotoARegistroExistente(item.id, e.target.files[0])}
                              className="hidden"
                            />
                          </label>
                        )}
                      </td>
                      <td className="py-2.5 px-2.5 text-center whitespace-nowrap">
                        {item.isOffline ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 whitespace-nowrap">
                            <Clock className="h-3 w-3 shrink-0" /> Offline
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-md bg-zinc-100 border border-zinc-200 px-2 py-0.5 text-[10px] font-semibold text-zinc-700 whitespace-nowrap">
                            <CheckCircle2 className="h-3 w-3 shrink-0 text-amber-500" /> {isDemo ? (lang === 'en' ? 'Demo OK' : 'Demo OK') : lang === 'en' ? 'Synced' : 'Nube OK'}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* FIRMAS DE IMPRESIÓN (SOLO PDF) */}
        <div className="hidden print-only mt-16 pt-8 border-t flex justify-between text-xs">
          <div className="text-center">
            <p className="border-t border-slate-400 w-48 mx-auto pt-1 font-bold">{proyectoActualInfo.subtitulo1Valor}</p>
            <p className="text-slate-500">{proyectoActualInfo.subtitulo1Label}</p>
          </div>
          <div className="text-center">
            <p className="border-t border-slate-400 w-48 mx-auto pt-1 font-bold">{proyectoActualInfo.subtitulo2Valor}</p>
            <p className="text-slate-500">{proyectoActualInfo.subtitulo2Label}</p>
          </div>
        </div>

      </div>
      </div>
      )}

      {/* VISTA 2: CRONOGRAMA DE OBRA (4D) */}
      {activeTab === 'cronograma' && (
        <TabCronograma registros={registrosDelProyecto} proyectoActivo={proyectoActivo} isDemo={isDemo} />
      )}

      {/* VISTA 3: PLANOS CONSTRUCTIVOS */}
      {activeTab === 'planos' && (
        <TabPlanos proyectoActivo={proyectoActivo} isDemo={isDemo} />
      )}

      {/* VISTA 4: CONTROL DE CALIDAD Y ROTURA DE CILINDROS (NSR-10) */}
      {activeTab === 'calidad' && (
        <ModuloCalidadConcreto registros={registrosDelProyecto} isDemo={isDemo} />
      )}

      {/* VISTA 5: CONTROL DE RECEPCIÓN DE MIXERS Y REMISIONES (NTC 3318) */}
      {activeTab === 'mixers' && (
        <ModuloMixersRemisiones registros={registrosDelProyecto} isDemo={isDemo} />
      )}

      {/* VISTA 6: COMPARATIVA DE CANTIDADES CONTRATADAS VS EJECUTADAS */}
      {activeTab === 'cantidades' && (
        <ModuloComparativaCantidades registros={registrosDelProyecto} proyectoActivo={proyectoActivo} isDemo={isDemo} />
      )}

      {/* VISTA 7: ALMACÉN DE MATERIALES EN OBRA Y CONTROL KARDEX */}
      {activeTab === 'almacen' && (
        <ModuloAlmacenMateriales isDemo={isDemo} />
      )}

      {/* VISTA 8: SEGURIDAD Y SALUD EN EL TRABAJO EN CAMPO (SST / HSE) */}
      {activeTab === 'sst' && (
        <ModuloSstCampo
          proyectoActivo={proyectoActivo}
          proyectoInfo={proyectoActualInfo}
          isDemo={isDemo}
        />
      )}

      {/* MODAL DE EVIDENCIA FOTOGRÁFICA */}
      {selectedEvidencia && (
        <ModalEvidenciaFoto
          evidencia={selectedEvidencia}
          isDemo={isDemo}
          proyectoInfo={proyectoActualInfo}
          onClose={() => setSelectedEvidencia(null)}
        />
      )}

      {/* MODAL DE REPORTE EJECUTIVO Y ACTA OFICIAL (PDF) */}
      {showReporteModal && (
        <ModalReporteEjecutivo
          registros={registrosFiltrados}
          evidenciasFotos={evidenciasFotos}
          isDemo={isDemo}
          proyectoInfo={proyectoActualInfo}
          onClose={() => setShowReporteModal(false)}
        />
      )}

      <footer className="mt-8 pt-4 pb-3 border-t border-zinc-200/80 text-center space-y-1 no-print">
        <p className="text-[11px] font-bold text-zinc-700">
          © 2026 Juan González Mendoza · JGM ConTech · Todos los derechos reservados.
        </p>
        <p className="text-[10.5px] text-zinc-500">
          {isDemo
            ? lang === 'en'
              ? 'JGM ConTech • ISO 19650 BIM 4D/5D Field Operations Showcase'
              : 'JGM ConTech • Plataforma Showcase de Control de Obra BIM 4D/5D'
            : lang === 'en'
            ? 'JGM ConTech • Civil Project Controls & Field Operations'
            : 'JGM ConTech • Sistema de Control de Obra Civil'}
        </p>
      </footer>

      </main>
    </div>
  );
}
