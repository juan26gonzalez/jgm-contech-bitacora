'use client';

import React, { useState, useMemo } from 'react';
import {
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Search,
  Filter,
  Flame,
  ChevronRight,
  ArrowUpRight,
  Download,
  Info,
  CalendarDays,
  Target,
  X
} from 'lucide-react';
import { useAppPreferences } from '../lib/i18n';
import {
  DEMO_SHOWCASE_PROJECT_ID,
  DEMO_CATALOGO_SHOWCASE,
  CRONOGRAMA_DEMO_SHOWCASE
} from '../lib/demoFieldData';
import {
  convertQty,
  convertUnitLabel,
  localizeChapter,
  localizeCrew,
  localizeActivity
} from '../lib/units';

// =============================================================================
// CATÁLOGO BASE DEL CRONOGRAMA 4D (EDIFICIO MODELO 3 NIVELES - PROTOTIPO)
// Alineado con MS Project, Revit y Presupuesto Base de Referencia
// =============================================================================
export const CRONOGRAMA_BASE = [
  {
    id: "ACT-01",
    wbs: "1.1",
    nombre: "Localización, trazado y replanteo",
    capitulo: "PRELIMINARES",
    inicio: "2026-10-15",
    fin: "2026-10-20",
    duracionDias: 5,
    meta: 180.00,
    unidad: "m²",
    pesoPct: 2.0,
    rutaCritica: true,
    responsable: "Topografía / Residente"
  },
  {
    id: "ACT-02",
    wbs: "1.2",
    nombre: "Demolición y retiro de material (plantillas, muros)",
    capitulo: "PRELIMINARES",
    inicio: "2026-10-18",
    fin: "2026-10-26",
    duracionDias: 8,
    meta: 48.68,
    unidad: "m³",
    pesoPct: 3.5,
    rutaCritica: true,
    responsable: "Cuadrilla Demolición"
  },
  {
    id: "ACT-03",
    wbs: "2.1",
    nombre: "Construcción de plantilla de concreto",
    capitulo: "CIMENTACIÓN Y ESTRUCTURA",
    inicio: "2026-10-25",
    fin: "2026-11-03",
    duracionDias: 9,
    meta: 15.00,
    unidad: "m³",
    pesoPct: 5.0,
    rutaCritica: true,
    responsable: "Oficial Estructuras"
  },
  {
    id: "ACT-04",
    wbs: "2.2",
    nombre: "Concreto en zapatas y cimentación",
    capitulo: "CIMENTACIÓN Y ESTRUCTURA",
    inicio: "2026-10-28",
    fin: "2026-11-08",
    duracionDias: 11,
    meta: 3.50,
    unidad: "m³",
    pesoPct: 8.0,
    rutaCritica: true,
    responsable: "Cuadrilla Concretos"
  },
  {
    id: "ACT-05",
    wbs: "2.3",
    nombre: "Concreto en vigas de amarre y aéreas",
    capitulo: "CIMENTACIÓN Y ESTRUCTURA",
    inicio: "2026-11-04",
    fin: "2026-11-15",
    duracionDias: 11,
    meta: 3.20,
    unidad: "m³",
    pesoPct: 7.5,
    rutaCritica: true,
    responsable: "Cuadrilla Concretos"
  },
  {
    id: "ACT-06",
    wbs: "2.4",
    nombre: "Concreto en columnas estructurales",
    capitulo: "CIMENTACIÓN Y ESTRUCTURA",
    inicio: "2026-11-08",
    fin: "2026-11-20",
    duracionDias: 12,
    meta: 2.80,
    unidad: "m³",
    pesoPct: 9.0,
    rutaCritica: true,
    responsable: "Cuadrilla Concretos"
  },
  {
    id: "ACT-07",
    wbs: "3.1",
    nombre: "Muros en mampostería de bloques de concreto",
    capitulo: "MAMPOSTERÍA Y CERRAMIENTOS",
    inicio: "2026-11-16",
    fin: "2026-12-05",
    duracionDias: 19,
    meta: 120.00,
    unidad: "m²",
    pesoPct: 14.0,
    rutaCritica: false,
    responsable: "Cuadrilla Pegadores"
  },
  {
    id: "ACT-08",
    wbs: "4.1",
    nombre: "Montaje de cubierta en Eternit",
    capitulo: "CUBIERTAS",
    inicio: "2026-11-25",
    fin: "2026-12-10",
    duracionDias: 15,
    meta: 150.00,
    unidad: "m²",
    pesoPct: 10.0,
    rutaCritica: true,
    responsable: "Especialista Cubiertas"
  },
  {
    id: "ACT-09",
    wbs: "5.1",
    nombre: "Red de tubería hidrosanitaria PVC",
    capitulo: "CARPINTERÍA E INSTALACIONES",
    inicio: "2026-11-28",
    fin: "2026-12-12",
    duracionDias: 14,
    meta: 18.00,
    unidad: "ml",
    pesoPct: 6.0,
    rutaCritica: false,
    responsable: "Técnico Hidrosanitario"
  },
  {
    id: "ACT-10",
    wbs: "6.1",
    nombre: "Pañete y mortero de revoco en muros",
    capitulo: "ACABADOS Y REVESTIMIENTOS",
    inicio: "2026-12-04",
    fin: "2026-12-22",
    duracionDias: 18,
    meta: 240.00,
    unidad: "m²",
    pesoPct: 11.0,
    rutaCritica: false,
    responsable: "Cuadrilla Pañetadores"
  },
  {
    id: "ACT-11",
    wbs: "6.2",
    nombre: "Instalación de cielo raso",
    capitulo: "ACABADOS Y REVESTIMIENTOS",
    inicio: "2026-12-12",
    fin: "2026-12-28",
    duracionDias: 16,
    meta: 80.00,
    unidad: "m²",
    pesoPct: 7.0,
    rutaCritica: false,
    responsable: "Cuadrilla Drywall"
  },
  {
    id: "ACT-12",
    wbs: "6.3",
    nombre: "Instalación de piso cerámico / enchape",
    capitulo: "ACABADOS Y REVESTIMIENTOS",
    inicio: "2026-12-18",
    fin: "2027-01-05",
    duracionDias: 18,
    meta: 80.00,
    unidad: "m²",
    pesoPct: 8.0,
    rutaCritica: false,
    responsable: "Enchapadores"
  },
  {
    id: "ACT-13",
    wbs: "6.4",
    nombre: "Estuco y pintura vinílica en muros",
    capitulo: "ACABADOS Y REVESTIMIENTOS",
    inicio: "2026-12-26",
    fin: "2027-01-10",
    duracionDias: 15,
    meta: 240.00,
    unidad: "m²",
    pesoPct: 4.0,
    rutaCritica: false,
    responsable: "Pintores"
  },
  {
    id: "ACT-14",
    wbs: "6.5",
    nombre: "Instalación de guardaescobas",
    capitulo: "ACABADOS Y REVESTIMIENTOS",
    inicio: "2027-01-02",
    fin: "2027-01-08",
    duracionDias: 6,
    meta: 20.00,
    unidad: "ml",
    pesoPct: 1.0,
    rutaCritica: false,
    responsable: "Enchapadores"
  },
  {
    id: "ACT-15",
    wbs: "7.1",
    nombre: "Instalación de puertas y ventanas",
    capitulo: "CARPINTERÍA E INSTALACIONES",
    inicio: "2027-01-04",
    fin: "2027-01-12",
    duracionDias: 8,
    meta: 10.00,
    unidad: "und",
    pesoPct: 2.0,
    rutaCritica: false,
    responsable: "Carpintería Metálica"
  },
  {
    id: "ACT-16",
    wbs: "7.2",
    nombre: "Instalación de puertas interiores y baño",
    capitulo: "CARPINTERÍA E INSTALACIONES",
    inicio: "2027-01-06",
    fin: "2027-01-12",
    duracionDias: 6,
    meta: 4.00,
    unidad: "und",
    pesoPct: 0.5,
    rutaCritica: false,
    responsable: "Carpintería Madera"
  },
  {
    id: "ACT-17",
    wbs: "7.3",
    nombre: "Instalación de aparatos sanitarios y lavaplatos",
    capitulo: "CARPINTERÍA E INSTALACIONES",
    inicio: "2027-01-08",
    fin: "2027-01-14",
    duracionDias: 6,
    meta: 3.00,
    unidad: "und",
    pesoPct: 0.5,
    rutaCritica: false,
    responsable: "Plomería / Acabados"
  }
];

// =============================================================================
// CRONOGRAMA 4D — VIVIENDA PROTOTIPO BIM 1.1
// =============================================================================
export const CRONOGRAMA_PROTOTIPO_RESIDENCIAL = [
  {
    id: "CM-1.1",
    wbs: "1.1",
    nombre: "Muros en mampostería de bloques de concreto",
    capitulo: "MAMPOSTERÍA Y CERRAMIENTOS",
    inicio: "2026-11-02",
    fin: "2026-11-16",
    duracionDias: 14,
    meta: 227.89,
    unidad: "m²",
    pesoPct: 16.0,
    rutaCritica: true,
    responsable: "Cuadrilla Mampostería",
    matchKeys: ["mamposteria", "bloque", "muros en mamposteria"]
  },
  {
    id: "CM-1.2",
    wbs: "1.2",
    nombre: "Pañete y mortero de revoco en muros",
    capitulo: "ACABADOS Y REVESTIMIENTOS",
    inicio: "2026-11-10",
    fin: "2026-11-26",
    duracionDias: 16,
    meta: 455.78,
    unidad: "m²",
    pesoPct: 16.0,
    rutaCritica: true,
    responsable: "Cuadrilla Pañete",
    matchKeys: ["panete", "pañete", "revoco"]
  },
  {
    id: "CM-2.1",
    wbs: "2.1",
    nombre: "Plantilla de concreto e=7cm (Base de piso)",
    capitulo: "ACABADOS Y REVESTIMIENTOS",
    inicio: "2026-11-14",
    fin: "2026-11-26",
    duracionDias: 12,
    meta: 110.00,
    unidad: "m²",
    pesoPct: 7.0,
    rutaCritica: true,
    responsable: "Cuadrilla Pisos",
    matchKeys: ["plantilla", "solado"]
  },
  {
    id: "CM-2.2",
    wbs: "2.2",
    nombre: "Instalación de piso cerámico / enchape",
    capitulo: "ACABADOS Y REVESTIMIENTOS",
    inicio: "2026-11-22",
    fin: "2026-12-07",
    duracionDias: 15,
    meta: 110.00,
    unidad: "m²",
    pesoPct: 12.0,
    rutaCritica: true,
    responsable: "Enchapadores",
    matchKeys: ["piso ceramico", "porcelanato", "enchape"]
  },
  {
    id: "CM-2.3",
    wbs: "2.3",
    nombre: "Enchape de pared cerámica / porcelanato (Cocina/Baño)",
    capitulo: "ACABADOS Y REVESTIMIENTOS",
    inicio: "2026-11-25",
    fin: "2026-12-06",
    duracionDias: 11,
    meta: 45.00,
    unidad: "m²",
    pesoPct: 5.0,
    rutaCritica: false,
    responsable: "Enchapadores",
    matchKeys: ["enchape de pared", "enchape pared"]
  },
  {
    id: "CM-3.1",
    wbs: "3.1",
    nombre: "Instalación de cielo raso",
    capitulo: "CIELOS RASOS Y AISLAMIENTO",
    inicio: "2026-11-28",
    fin: "2026-12-12",
    duracionDias: 14,
    meta: 86.65,
    unidad: "m²",
    pesoPct: 7.0,
    rutaCritica: true,
    responsable: "Cuadrilla Drywall",
    matchKeys: ["cielo raso", "cielorraso"]
  },
  {
    id: "CM-3.2",
    wbs: "3.2",
    nombre: "Instalación de aislamiento termoacústico Frescasa Eco 2-1/2\"",
    capitulo: "CIELOS RASOS Y AISLAMIENTO",
    inicio: "2026-11-30",
    fin: "2026-12-13",
    duracionDias: 13,
    meta: 86.65,
    unidad: "m²",
    pesoPct: 4.0,
    rutaCritica: false,
    responsable: "Cuadrilla Aislamiento",
    matchKeys: ["frescasa", "aislamiento", "fibra de vidrio", "termoacustico"]
  },
  {
    id: "CM-4.1",
    wbs: "4.1",
    nombre: "Estuco y pintura vinílica en muros",
    capitulo: "ACABADOS Y REVESTIMIENTOS",
    inicio: "2026-12-04",
    fin: "2026-12-19",
    duracionDias: 15,
    meta: 455.78,
    unidad: "m²",
    pesoPct: 12.0,
    rutaCritica: false,
    responsable: "Cuadrilla Pintura",
    matchKeys: ["estuco", "pintura", "vinilica"]
  },
  {
    id: "CM-5.1",
    wbs: "5.1",
    nombre: "Instalación de puertas interiores y baño",
    capitulo: "CARPINTERÍA E INSTALACIONES",
    inicio: "2026-12-10",
    fin: "2026-12-18",
    duracionDias: 8,
    meta: 7.00,
    unidad: "und",
    pesoPct: 5.0,
    rutaCritica: false,
    responsable: "Carpintería Madera",
    matchKeys: ["puertas interiores", "puertas"]
  },
  {
    id: "CM-5.2",
    wbs: "5.2",
    nombre: "Instalación de puertas y ventanas",
    capitulo: "CARPINTERÍA E INSTALACIONES",
    inicio: "2026-12-12",
    fin: "2026-12-20",
    duracionDias: 8,
    meta: 8.00,
    unidad: "und",
    pesoPct: 4.0,
    rutaCritica: false,
    responsable: "Carpintería Aluminio",
    matchKeys: ["ventanas", "ventaneria", "puertas y ventanas"]
  },
  {
    id: "CM-6.1",
    wbs: "6.1",
    nombre: "Montaje de cubierta en Eternit",
    capitulo: "CUBIERTAS",
    inicio: "2026-11-18",
    fin: "2026-12-03",
    duracionDias: 15,
    meta: 132.05,
    unidad: "m²",
    pesoPct: 12.0,
    rutaCritica: true,
    responsable: "Cuadrilla Cubiertas",
    matchKeys: ["cubierta", "eternit", "teja"]
  }
];

export default function TabCronograma({ registros = [], proyectoActivo = 'proto_corporativo', isDemo = false }) {
  const { lang, formatQty, unitLabel } = useAppPreferences();
  const demoMode = isDemo || proyectoActivo === DEMO_SHOWCASE_PROJECT_ID;

  const [filtroTexto, setFiltroTexto] = useState('');
  const [filtroCapitulo, setFiltroCapitulo] = useState('todos');
  const [filtroEstado, setFiltroEstado] = useState('todos');
  const [selectedActividad, setSelectedActividad] = useState(null);

  const cronogramaSource = useMemo(() => {
    if (demoMode) {
      const normKey = (s) =>
        String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      return CRONOGRAMA_DEMO_SHOWCASE.filter((t) => !t.esResumen).map((t) => {
        const catMatch = DEMO_CATALOGO_SHOWCASE.find((c) =>
          (t.matchKeywords || []).some((k) => normKey(c.id).includes(normKey(k)))
        );
        const duracionDias = Math.max(
          1,
          Math.round((new Date(t.fin).getTime() - new Date(t.inicio).getTime()) / (1000 * 60 * 60 * 24))
        );
        return {
          id: t.id,
          wbs: t.wbs,
          nombre: t.actividad,
          capitulo: t.fase,
          inicio: t.inicio,
          fin: t.fin,
          duracionDias,
          meta: catMatch?.cantidadPresupuesto || 100,
          unidad: catMatch?.unidad || 'und',
          pesoPct: t.peso,
          rutaCritica: Boolean(t.critica),
          responsable: 'Northbridge Field Crew',
          matchKeys: t.matchKeywords || [],
        };
      });
    }
    return proyectoActivo === 'proto_residencial' ? CRONOGRAMA_PROTOTIPO_RESIDENCIAL : CRONOGRAMA_BASE;
  }, [demoMode, proyectoActivo]);

  // Fecha actual de referencia de obra
  const fechaHoy = useMemo(() => new Date().toISOString().split('T')[0], []);

  // Fechas globales del proyecto
  const fechaInicioGlobal = demoMode
    ? "2026-10-24"
    : proyectoActivo === 'proto_residencial'
    ? "2026-11-02"
    : "2026-10-15";
  const fechaFinGlobal = demoMode
    ? "2026-12-01"
    : proyectoActivo === 'proto_residencial'
    ? "2026-12-22"
    : "2027-01-15";

  const fechaFinLabel = demoMode
    ? (lang === 'en' ? 'Dec 01, 2026' : '01 Dic 2026')
    : proyectoActivo === 'proto_residencial'
    ? (lang === 'en' ? 'Dec 22, 2026' : '22 Dic 2026')
    : (lang === 'en' ? 'Jan 15, 2027' : '15 Ene 2027');

  // Calcular el progreso real a partir de la bitácora
  const cronogramaConDatos = useMemo(() => {
    const norm = (s) =>
      String(s || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    const msPorDia = 1000 * 60 * 60 * 24;
    const tHoy = new Date(fechaHoy).getTime();

    return cronogramaSource.map((item) => {
      const targetNorm = norm(item.nombre);
      const keys = (item.matchKeys || [targetNorm]).map(norm);
      const isCieloItem = item.id === 'CM-3.1' || item.id === 'ACT-11';
      const isEnchapePiso = item.id === 'CM-2.2';

      const ejecutado = registros.reduce((acc, reg) => {
        const raw = String(reg.actividad || '');
        if (!demoMode && raw.toLowerCase().includes('bim_takeoff')) return acc;
        const regNorm = norm(raw);
        if (isCieloItem && (regNorm.includes('frescasa') || regNorm.includes('aislamiento'))) {
          return acc;
        }
        if (isEnchapePiso && (regNorm.includes('pared') || regNorm.includes('enchape pared'))) {
          return acc;
        }
        const matches = regNorm.includes(targetNorm) || keys.some((k) => k && regNorm.includes(k));
        const qtyVal = parseFloat(reg.cantidad ?? reg.cantidad_ejecutada ?? 0) || 0;
        return matches ? acc + qtyVal : acc;
      }, 0);
      const pctReal = item.meta > 0 ? (ejecutado / item.meta) * 100 : 0;

      // Cálculo del porcentaje programado a la fecha de hoy
      const tInicio = new Date(item.inicio).getTime();
      const tFin = new Date(item.fin).getTime();
      let pctProgramado = 0;

      if (tHoy <= tInicio) {
        pctProgramado = 0;
      } else if (tHoy >= tFin) {
        pctProgramado = 100;
      } else {
        const totalDur = (tFin - tInicio) / msPorDia;
        const transcurrido = (tHoy - tInicio) / msPorDia;
        pctProgramado = Math.min(100, Math.max(0, (transcurrido / totalDur) * 100));
      }

      // Desviación y estado de semáforo
      const desviacion = pctReal - pctProgramado;
      let estado = 'por_iniciar';
      let estadoLabel = lang === 'en' ? 'Not Started' : 'Por Iniciar';
      let colorClass = 'bg-zinc-100 text-zinc-600 border-zinc-200';
      let dotColor = 'bg-zinc-400';

      if (pctReal >= 100) {
        estado = 'completada';
        estadoLabel = lang === 'en' ? 'Completed' : 'Completada';
        colorClass = 'bg-amber-50 text-amber-900 border-amber-300';
        dotColor = 'bg-amber-500';
      } else if (pctReal > 0 || pctProgramado > 0) {
        if (desviacion >= -5) {
          estado = 'en_tiempo';
          estadoLabel = lang === 'en' ? 'On Schedule' : 'Al Día / En Tiempo';
          colorClass = 'bg-zinc-100 text-zinc-900 border-zinc-300';
          dotColor = 'bg-[#0A0A0A]';
        } else if (desviacion >= -15) {
          estado = 'en_atencion';
          estadoLabel = lang === 'en' ? 'Moderate Alert' : 'Alerta Moderada';
          colorClass = 'bg-amber-50 text-amber-800 border-amber-200';
          dotColor = 'bg-amber-500';
        } else {
          estado = 'retrasada';
          estadoLabel = lang === 'en' ? 'Delayed (Critical)' : 'Atrasada (Ruta Crítica)';
          colorClass = 'bg-rose-50 text-rose-800 border-rose-200';
          dotColor = 'bg-rose-600 animate-pulse';
        }
      }

      return {
        ...item,
        nombreDisp: localizeActivity(item.nombre, lang),
        capituloDisp: localizeChapter(item.capitulo, lang),
        responsableDisp: demoMode
          ? (lang === 'en' ? 'Northbridge Field Crew' : 'Cuadrilla de Campo Northbridge')
          : localizeCrew(item.responsable, lang),
        ejecutado,
        pctReal,
        pctProgramado,
        desviacion,
        estado,
        estadoLabel,
        colorClass,
        dotColor
      };
    });
  }, [cronogramaSource, registros, fechaHoy, demoMode, lang]);

  // KPIs Generales del Proyecto
  const kpis = useMemo(() => {
    let pesoTotal = 0;
    let sumaRealPonderada = 0;
    let sumaProgPonderada = 0;

    cronogramaConDatos.forEach((item) => {
      pesoTotal += item.pesoPct;
      sumaRealPonderada += (Math.min(item.pctReal, 100) * item.pesoPct) / 100;
      sumaProgPonderada += (item.pctProgramado * item.pesoPct) / 100;
    });

    const factor = pesoTotal > 0 ? 100 / pesoTotal : 1;
    const globalReal = (sumaRealPonderada * factor);
    const globalProg = (sumaProgPonderada * factor);
    const spi = globalProg > 0 ? (globalReal / globalProg) : 1;

    // Fechas y días
    const dInicio = new Date(fechaInicioGlobal);
    const dFin = new Date(fechaFinGlobal);
    const dHoy = new Date(fechaHoy);
    const msPorDia = 1000 * 60 * 60 * 24;
    const duracionTotal = Math.round((dFin - dInicio) / msPorDia);
    const diasTranscurridos = Math.max(0, Math.round((dHoy - dInicio) / msPorDia));
    const diasRestantes = Math.max(0, Math.round((dFin - dHoy) / msPorDia));

    return {
      globalReal,
      globalProg,
      spi,
      duracionTotal,
      diasTranscurridos,
      diasRestantes,
      actividadesCriticas: cronogramaConDatos.filter(a => a.rutaCritica && a.pctReal < 100).length
    };
  }, [cronogramaConDatos, fechaHoy, fechaInicioGlobal, fechaFinGlobal]);

  // Lista de capítulos únicos para selector
  const capitulos = useMemo(() => {
    const setCap = new Set(cronogramaSource.map(a => a.capitulo));
    return ['todos', ...Array.from(setCap)];
  }, [cronogramaSource]);

  // Filtrado de actividades
  const actividadesFiltradas = useMemo(() => {
    const q = filtroTexto.toLowerCase();
    return cronogramaConDatos.filter((item) => {
      const matchTexto =
        !q ||
        item.nombre.toLowerCase().includes(q) ||
        item.nombreDisp.toLowerCase().includes(q) ||
        item.wbs.toLowerCase().includes(q) ||
        item.responsable.toLowerCase().includes(q) ||
        item.responsableDisp.toLowerCase().includes(q);
      const matchCap = filtroCapitulo === 'todos' || item.capitulo === filtroCapitulo;
      const matchEst = filtroEstado === 'todos' ||
                        (filtroEstado === 'critica' && item.rutaCritica) ||
                        item.estado === filtroEstado;
      return matchTexto && matchCap && matchEst;
    });
  }, [cronogramaConDatos, filtroTexto, filtroCapitulo, filtroEstado]);

  // Función para exportar cronograma
  const exportarCronogramaCSV = () => {
    const headers = lang === 'en'
      ? ["WBS", "Activity", "Chapter", "Start", "Finish", "Duration_Days", "Target", "Unit", "Actual_Qty", "Actual_Progress_%", "Planned_Progress_%", "Status", "Critical_Path"]
      : ["WBS", "Actividad", "Capitulo", "Inicio", "Fin", "Duracion_Dias", "Meta", "Unidad", "Ejecutado_Real", "Avance_Real_%", "Avance_Prog_%", "Estado", "Ruta_Critica"];
    const rows = cronogramaConDatos.map(a => [
      `"${a.wbs}"`,
      `"${a.nombreDisp}"`,
      `"${a.capituloDisp}"`,
      a.inicio,
      a.fin,
      a.duracionDias,
      convertQty(a.meta, a.unidad, lang).toFixed(2),
      `"${convertUnitLabel(a.unidad, lang)}"`,
      convertQty(a.ejecutado, a.unidad, lang).toFixed(2),
      a.pctReal.toFixed(2),
      a.pctProgramado.toFixed(2),
      `"${a.estadoLabel}"`,
      a.rutaCritica ? (lang === 'en' ? "YES" : "SI") : "NO"
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `JGM_Schedule_4D_${fechaHoy}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* 1. TARJETA CABECERA DE CONTROL DE CRONOGRAMA */}
      <div className="rounded-2xl steel-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-100">
          <div>
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-[#0A0A0A] text-amber-400 border border-white/10 shrink-0">
                <CalendarDays className="h-5 w-5" />
              </span>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-950">
                {lang === 'en' ? 'Project Schedule & 4D Control' : 'Cronograma de Obra y Control 4D'} — {demoMode ? 'Residencial Pórtico 2N + Balcón' : proyectoActivo === 'proto_residencial' ? 'Vivienda Prototipo BIM 1.1' : 'Edificio Modelo 3 Niveles'}
              </h2>
            </div>
            <p className="text-xs text-zinc-500 mt-1.5">
              {lang === 'en'
                ? `Field Control Platform • Live Sync with Daily Field Log & MS Project (${cronogramaSource.length} activities)`
                : `Plataforma del Residente de Obra • Sincronización en Tiempo Real con Bitácora y MS Project (${cronogramaSource.length} actividades)`}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={exportarCronogramaCSV}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 transition"
            >
              <Download className="h-3.5 w-3.5" /> {lang === 'en' ? 'Export Schedule (CSV)' : 'Exportar Cronograma (CSV)'}
            </button>
          </div>
        </div>

        {/* 2. KPIS EJECUTIVOS DEL RESIDENTE */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
          {/* KPI 1: Avance Real */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
            <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-500 mb-1 uppercase tracking-wider">
              <span>{lang === 'en' ? 'ACTUAL PHYSICAL PROGRESS' : 'AVANCE FÍSICO REAL'}</span>
              <TrendingUp className="h-4 w-4 text-amber-500" />
            </div>
            <div className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums">
              {kpis.globalReal.toFixed(1)}%
            </div>
            <div className="mt-2 w-full bg-zinc-200 h-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 transition-all duration-500 rounded-full"
                style={{ width: `${Math.min(kpis.globalReal, 100)}%` }}
              />
            </div>
            <span className="text-[11px] text-zinc-500 mt-1.5 block tabular-nums">
              {lang === 'en' ? 'Planned to date:' : 'Programado a hoy:'} <strong className="text-zinc-800">{kpis.globalProg.toFixed(1)}%</strong>
            </span>
          </div>

          {/* KPI 2: Índice de Desempeño SPI */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
            <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-500 mb-1 uppercase tracking-wider">
              <span>{lang === 'en' ? 'SPI INDEX (4D)' : 'ÍNDICE SPI (4D)'}</span>
              <Target className="h-4 w-4 text-zinc-700" />
            </div>
            <div className={`text-2xl font-bold tracking-tight tabular-nums ${kpis.spi >= 0.98 ? 'text-zinc-950' : kpis.spi >= 0.85 ? 'text-amber-600' : 'text-rose-600'}`}>
              {kpis.spi.toFixed(2)}
            </div>
            <div className="mt-1 text-xs font-semibold text-zinc-700">
              {kpis.spi >= 1.0
                ? (lang === 'en' ? 'Optimal pace / On track' : 'Ritmo óptimo / Al día')
                : kpis.spi >= 0.88
                ? (lang === 'en' ? 'Moderate schedule variance' : 'Variación moderada')
                : (lang === 'en' ? 'Recovery plan required' : 'Requiere plan de choque')}
            </div>
            <span className="text-[11px] text-zinc-500 block tabular-nums">
              {kpis.globalReal >= kpis.globalProg
                ? (lang === 'en' ? 'Positive net schedule lead' : 'Adelanto neto positivo')
                : `${lang === 'en' ? 'Variance:' : 'Desvío:'} ${(kpis.globalReal - kpis.globalProg).toFixed(1)}%`}
            </span>
          </div>

          {/* KPI 3: Plazos y Días */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
            <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-500 mb-1 uppercase tracking-wider">
              <span>{lang === 'en' ? 'CONTRACT DURATION' : 'PLAZO CONTRACTUAL'}</span>
              <Clock className="h-4 w-4 text-zinc-600" />
            </div>
            <div className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums">
              {kpis.diasTranscurridos} <span className="text-sm font-semibold text-zinc-400">/ {kpis.duracionTotal} {lang === 'en' ? 'days' : 'días'}</span>
            </div>
            <div className="mt-1 text-xs font-semibold text-zinc-700 tabular-nums">
              {lang === 'en' ? 'Remaining:' : 'Quedan'} <strong>{kpis.diasRestantes} {lang === 'en' ? 'days' : 'días'}</strong> {lang === 'en' ? 'to completion' : 'de ejecución'}
            </div>
            <span className="text-[11px] text-zinc-500 block tabular-nums">
              {lang === 'en' ? 'Finish:' : 'Término:'} <strong className="text-zinc-800">{fechaFinLabel}</strong>
            </span>
          </div>

          {/* KPI 4: Ruta Crítica */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
            <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-500 mb-1 uppercase tracking-wider">
              <span>{lang === 'en' ? 'CRITICAL PATH' : 'RUTA CRÍTICA'}</span>
              <Flame className="h-4 w-4 text-rose-600" />
            </div>
            <div className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums">
              {kpis.actividadesCriticas} <span className="text-sm font-semibold text-zinc-400">{lang === 'en' ? 'active' : 'activas'}</span>
            </div>
            <div className="mt-1 text-xs font-semibold text-rose-600">
              {lang === 'en' ? 'Daily priority tracking' : 'Monitoreo diario prioritario'}
            </div>
            <span className="text-[11px] text-zinc-500 block">
              {demoMode
                ? (lang === 'en' ? 'Structure, Plaster & Envelope' : 'Estructura, Pañete y Envolvente')
                : (lang === 'en' ? 'Foundations & Roofing' : 'Cimentación y Cubierta')}
            </span>
          </div>
        </div>
      </div>

      {/* 3. BARRA DE FILTROS Y BÚSQUEDA */}
      <div className="rounded-xl steel-card p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder={lang === 'en' ? 'Search activity, WBS or crew...' : 'Buscar por actividad, WBS o responsable...'}
              value={filtroTexto}
              onChange={(e) => setFiltroTexto(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-zinc-200 bg-white text-xs text-zinc-900 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div>
            <select
              value={filtroCapitulo}
              onChange={(e) => setFiltroCapitulo(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-xs text-zinc-700 focus:border-amber-500 focus:outline-none"
            >
              <option value="todos">{lang === 'en' ? 'All WBS Chapters' : 'Todos los Capítulos'}</option>
              {capitulos.filter(c => c !== 'todos').map(c => (
                <option key={c} value={c}>{localizeChapter(c, lang)}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-zinc-200 bg-white text-xs text-zinc-700 focus:border-amber-500 focus:outline-none"
            >
              <option value="todos">{lang === 'en' ? 'All Schedule Statuses' : 'Todos los Estados'}</option>
              <option value="critica">{lang === 'en' ? 'Critical Path Only' : 'En Ruta Crítica'}</option>
              <option value="en_tiempo">{lang === 'en' ? 'On Schedule / On Track' : 'Al Día / En Tiempo'}</option>
              <option value="en_atencion">{lang === 'en' ? 'Moderate Alert' : 'Alerta Moderada'}</option>
              <option value="retrasada">{lang === 'en' ? 'Delayed' : 'Atrasada'}</option>
              <option value="completada">{lang === 'en' ? 'Completed' : 'Completada'}</option>
              <option value="por_iniciar">{lang === 'en' ? 'Not Started' : 'Por Iniciar'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* 4. TABLA INTERACTIVA DE GANTT / CRONOGRAMA */}
      <div className="rounded-2xl steel-card overflow-hidden">
        <div className="p-4 bg-[#0A0A0A] text-white border-b border-amber-500/30 flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {lang === 'en'
                ? `WBS Breakdown • Actual vs Planned Progress (${actividadesFiltradas.length} activities)`
                : `Desglose WBS • Avance Real vs Programado (${actividadesFiltradas.length} actividades)`}
            </span>
          </div>
          <span className="text-[11px] text-zinc-400">
            {lang === 'en' ? 'Baseline:' : 'Línea base:'} <span className="text-zinc-200 font-medium">{demoMode ? 'PÓRTICO 2N + BALCÓN • ISO 19650' : proyectoActivo === 'proto_residencial' ? 'VIVIENDA PROTOTIPO BIM 1.1' : 'EDIFICIO MODELO 3 NIVELES - PROTOTIPO'}</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-700">
            <thead className="bg-zinc-50 text-[10px] sm:text-[11px] font-semibold text-zinc-500 uppercase tracking-wider border-b border-zinc-200">
              <tr>
                <th className="py-3 px-4">WBS</th>
                <th className="py-3 px-4">{lang === 'en' ? 'Construction Activity' : 'Actividad Constructiva'}</th>
                <th className="py-3 px-4">{lang === 'en' ? 'Dates (Start - Finish)' : 'Fechas (Inicio - Fin)'}</th>
                <th className="py-3 px-4 text-center">{lang === 'en' ? 'Duration' : 'Duración'}</th>
                <th className="py-3 px-4 text-right">{lang === 'en' ? 'Built / Target' : 'Ejecutado / Meta'}</th>
                <th className="py-3 px-4 text-center">{lang === 'en' ? '4D Progress (Actual vs Plan)' : 'Avance 4D (Real vs Prog)'}</th>
                <th className="py-3 px-4 text-center">{lang === 'en' ? 'Status' : 'Semáforo'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {actividadesFiltradas.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-zinc-400">
                    {lang === 'en' ? 'No activities matched the selected filters.' : 'No se encontraron actividades con los filtros seleccionados.'}
                  </td>
                </tr>
              ) : (
                actividadesFiltradas.map((act) => (
                  <tr
                    key={act.id}
                    onClick={() => setSelectedActividad(act)}
                    className="hover:bg-zinc-50/80 cursor-pointer transition"
                  >
                    {/* WBS */}
                    <td className="py-3 px-4 font-bold text-zinc-950 tabular-nums">
                      <div className="flex items-center gap-1.5">
                        <span>{act.wbs}</span>
                        {act.rutaCritica && (
                          <span title={lang === 'en' ? 'Critical Path' : 'Ruta Crítica'}>
                            <Flame className="h-3 w-3 text-rose-600" />
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Nombre y Capítulo */}
                    <td className="py-3 px-4">
                      <div className="font-semibold text-zinc-950">{act.nombreDisp}</div>
                      <div className="text-[11px] text-zinc-500">{act.capituloDisp} • {act.responsableDisp}</div>
                    </td>

                    {/* Fechas */}
                    <td className="py-3 px-4 whitespace-nowrap text-[11px] tabular-nums">
                      <div className="font-semibold text-zinc-800">{act.inicio}</div>
                      <div className="text-zinc-400">{lang === 'en' ? 'to' : 'al'} {act.fin}</div>
                    </td>

                    {/* Duración */}
                    <td className="py-3 px-4 text-center font-semibold text-zinc-800 tabular-nums">
                      {act.duracionDias} d
                    </td>

                    {/* Ejecutado / Meta */}
                    <td className="py-3 px-4 text-right tabular-nums">
                      <div className="font-bold text-zinc-950">
                        {formatQty(act.ejecutado, act.unidad, 2)} {unitLabel(act.unidad)}
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        {lang === 'en' ? 'of' : 'de'} {formatQty(act.meta, act.unidad, 2)} {unitLabel(act.unidad)}
                      </div>
                    </td>

                    {/* Barra de Progreso 4D */}
                    <td className="py-3 px-4 w-48">
                      <div className="flex justify-between text-[11px] font-semibold mb-1 tabular-nums">
                        <span className="text-zinc-950">{lang === 'en' ? 'Actual:' : 'Real:'} {act.pctReal.toFixed(1)}%</span>
                        <span className="text-zinc-400">{lang === 'en' ? 'Plan:' : 'Prog:'} {act.pctProgramado.toFixed(1)}%</span>
                      </div>
                      <div className="relative w-full bg-zinc-200 h-2 rounded-full overflow-hidden">
                        {/* Barra Programada (Gris guía) */}
                        <div
                          className="absolute top-0 bottom-0 bg-zinc-400/45 rounded-full"
                          style={{ width: `${Math.min(act.pctProgramado, 100)}%` }}
                        />
                        {/* Barra Real (Obsidian / Amber) */}
                        <div
                          className={`relative h-full rounded-full transition-all duration-300 ${
                            act.pctReal >= 100
                              ? 'bg-amber-500'
                              : act.pctReal >= act.pctProgramado
                              ? 'bg-[#0A0A0A]'
                              : 'bg-amber-400'
                          }`}
                          style={{ width: `${Math.min(act.pctReal, 100)}%` }}
                        />
                      </div>
                    </td>

                    {/* Semáforo Badge */}
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${act.colorClass}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${act.dotColor}`} />
                        {act.estadoLabel}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. MODAL DE FICHA TÉCNICA DE ACTIVIDAD (AL HACER CLIC) */}
      {selectedActividad && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl steel-card p-6 shadow-2xl">
            <div className="flex justify-between items-start pb-3 border-b border-zinc-100 mb-4">
              <div>
                <span className="text-xs font-bold text-amber-600 uppercase tabular-nums">WBS {selectedActividad.wbs}</span>
                <h3 className="text-lg font-bold tracking-tight text-zinc-950">{selectedActividad.nombreDisp}</h3>
                <p className="text-xs text-zinc-500">{selectedActividad.capituloDisp}</p>
              </div>
              <button
                onClick={() => setSelectedActividad(null)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                aria-label={lang === 'en' ? 'Close' : 'Cerrar'}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-zinc-50 p-3 rounded-xl border border-zinc-200 tabular-nums">
                <div>
                  <span className="text-zinc-500 block">{lang === 'en' ? 'Start Date:' : 'Fecha Inicio:'}</span>
                  <strong className="text-zinc-950">{selectedActividad.inicio}</strong>
                </div>
                <div>
                  <span className="text-zinc-500 block">{lang === 'en' ? 'Finish Date:' : 'Fecha Terminación:'}</span>
                  <strong className="text-zinc-950">{selectedActividad.fin}</strong>
                </div>
                <div>
                  <span className="text-zinc-500 block">{lang === 'en' ? 'Contract Duration:' : 'Duración Contractual:'}</span>
                  <strong className="text-zinc-950">{selectedActividad.duracionDias} {lang === 'en' ? 'calendar days' : 'días calendario'}</strong>
                </div>
                <div>
                  <span className="text-zinc-500 block">{lang === 'en' ? 'Critical Path:' : 'Ruta Crítica:'}</span>
                  <strong className={selectedActividad.rutaCritica ? 'text-rose-600 font-bold' : 'text-zinc-700'}>
                    {selectedActividad.rutaCritica
                      ? (lang === 'en' ? 'YES (Zero Float)' : 'SÍ (Holgura Cero)')
                      : (lang === 'en' ? 'NO (With Float)' : 'NO (Con Holgura)')}
                  </strong>
                </div>
              </div>

              <div className="bg-zinc-50 p-3 rounded-xl border border-zinc-200">
                <span className="text-zinc-500 block mb-1">{lang === 'en' ? 'Assigned Field Crew:' : 'Responsable en Obra:'}</span>
                <strong className="text-zinc-950 text-sm">{selectedActividad.responsableDisp}</strong>
                <span className="text-zinc-500 block mt-2 mb-1">{lang === 'en' ? 'Schedule Weight:' : 'Incidencia en el Presupuesto (Peso):'}</span>
                <strong className="text-zinc-950 tabular-nums">{selectedActividad.pesoPct}% {lang === 'en' ? 'of project total' : 'del total de obra'}</strong>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-amber-900">{lang === 'en' ? 'Quantity Tracking:' : 'Control de Cantidades:'}</span>
                  <span className="font-bold text-amber-950 tabular-nums">{selectedActividad.pctReal.toFixed(1)}%</span>
                </div>
                <p className="text-amber-800 text-[11px] tabular-nums">
                  {lang === 'en' ? (
                    <>Logged <strong>{formatQty(selectedActividad.ejecutado, selectedActividad.unidad, 2)} {unitLabel(selectedActividad.unidad)}</strong> of contracted target <strong>{formatQty(selectedActividad.meta, selectedActividad.unidad, 2)} {unitLabel(selectedActividad.unidad)}</strong>.</>
                  ) : (
                    <>Se han registrado <strong>{formatQty(selectedActividad.ejecutado, selectedActividad.unidad, 2)} {unitLabel(selectedActividad.unidad)}</strong> de una meta contratada de <strong>{formatQty(selectedActividad.meta, selectedActividad.unidad, 2)} {unitLabel(selectedActividad.unidad)}</strong>.</>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setSelectedActividad(null)}
                className="rounded-lg bg-[#0A0A0A] hover:bg-amber-500 hover:text-zinc-950 px-4 py-2 text-xs font-semibold text-white transition"
              >
                {lang === 'en' ? 'Close Sheet' : 'Cerrar Ficha'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
