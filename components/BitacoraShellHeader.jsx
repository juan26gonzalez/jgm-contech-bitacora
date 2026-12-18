'use client';

import React, { useState } from 'react';
import {
  Building2,
  Camera,
  ChevronRight,
  ExternalLink,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Sparkles,
  Sun,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import { useAppPreferences } from '../lib/i18n';
import { findBitacoraActiveMeta } from '../lib/bitacoraNavigation';

const GERENCIA_APP_URL =
  process.env.NEXT_PUBLIC_GERENCIA_APP_URL || 'https://jagm2000-jgmcontech.vercel.app/';

export default function BitacoraShellHeader({
  activeTab,
  onChangeTab,
  isDemo,
  proyectoActualInfo,
  userEmail,
  onLogout,
  isOnline,
  offlineQueueCount,
  onSyncOffline,
  totalRegistros,
  hoyRegistros,
  totalFotos,
  wbsActivasCount,
  totalCatalogoCount,
  estamparGPS,
  onOpenMenuMobile,
  sidebarCollapsed = false,
  onToggleSidebarDesktop,
}) {
  const [guideOpen, setGuideOpen] = useState(false);
  const [tourStepIdx, setTourStepIdx] = useState(0);
  const {
    lang,
    setLang,
    currency,
    setCurrency,
    darkTheme,
    toggleTheme,
    rates,
    fxLive,
  } = useAppPreferences();

  const isEn = lang === 'en';
  const fxTooltip = fxLive
    ? `Live FX • 1 USD = $${rates.USD.toLocaleString('es-CO')} COP | 1 EUR = $${rates.EUR.toLocaleString('es-CO')} COP`
    : `Ref FX • 1 USD = $${rates.USD.toLocaleString('es-CO')} COP | 1 EUR = $${rates.EUR.toLocaleString('es-CO')} COP`;

  const { groupTitle, item: activeItem } = findBitacoraActiveMeta({
    isEn,
    isDemo,
    totalRegistros,
    activeTab,
  });
  const ActiveIcon = activeItem.icon;

  return (
    <header className="space-y-3 no-print">
      {/* Slim Utility & Breadcrumb Row */}
      <div className="topbar-utility flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-zinc-200/80">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onOpenMenuMobile}
            className="lg:hidden topbar-pill inline-flex items-center gap-1.5 bg-white hover:bg-zinc-100 border border-zinc-200 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-zinc-700"
          >
            <Menu className="w-3.5 h-3.5" />
            <span>{isEn ? 'Modules' : 'Módulos'}</span>
          </button>

          {onToggleSidebarDesktop && (
            <button
              type="button"
              onClick={onToggleSidebarDesktop}
              title={
                sidebarCollapsed
                  ? isEn
                    ? 'Show Sidebar'
                    : 'Mostrar panel lateral'
                  : isEn
                  ? 'Hide Sidebar'
                  : 'Ocultar panel lateral'
              }
              className="hidden lg:inline-flex topbar-pill items-center justify-center bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-600 p-1.5 rounded-lg transition-colors"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="w-3.5 h-3.5" />
              ) : (
                <PanelLeftClose className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          <div className="flex items-center gap-1.5 text-xs min-w-0">
            <span className="hidden sm:inline font-medium text-zinc-400">
              {groupTitle}
            </span>
            <ChevronRight className="hidden sm:inline w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-950 dark:text-zinc-100 truncate">
              <ActiveIcon className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="truncate">{activeItem.label}</span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {isDemo ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border bg-white border-zinc-200 text-zinc-700">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>Demo</span>
            </span>
          ) : !isOnline ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border bg-amber-50 border-amber-200 text-amber-800">
              <WifiOff className="w-3 h-3" />
              <span>{isEn ? `Offline (${offlineQueueCount})` : `Sin red (${offlineQueueCount})`}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border bg-white border-zinc-200 text-zinc-700">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>Live</span>
            </span>
          )}

          {offlineQueueCount > 0 && isOnline && !isDemo && (
            <button
              type="button"
              onClick={onSyncOffline}
              className="inline-flex items-center gap-1 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-semibold px-2 py-1 rounded-lg transition"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{offlineQueueCount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              const nextOpen = !guideOpen;
              setGuideOpen(nextOpen);
              if (nextOpen) {
                setTourStepIdx(0);
                onChangeTab?.('bitacora');
              }
            }}
            className={`inline-flex items-center gap-1.5 border text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-colors ${
              guideOpen
                ? 'bg-[#0A0A0A] border-[#0A0A0A] text-amber-400'
                : 'bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-700'
            }`}
          >
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>{isEn ? 'Guided Tour (8)' : 'Tour Guiado (8 pasos)'}</span>
          </button>

          <a
            href={GERENCIA_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex topbar-pill items-center gap-1 bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-700 text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-colors"
          >
            <Building2 className="w-3 h-3 text-zinc-500" />
            <span>{isEn ? 'BIM 5D App' : 'Gerencia BIM'}</span>
            <ExternalLink className="w-2.5 h-2.5 text-zinc-400" />
          </a>

          {/* Language & Metric System */}
          <div
            className="topbar-pill inline-flex items-center rounded-lg bg-white border border-zinc-200 p-0.5 text-[10px] font-semibold"
            title={
              isEn
                ? 'Language: English • Imperial Units (ft², yd³, ft, lb)'
                : 'Idioma: Español • Sistema Métrico SI (m², m³, ml, kg)'
            }
          >
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`px-2 py-0.5 rounded-md transition ${
                lang === 'es' ? 'bg-[#0A0A0A] text-white' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-0.5 rounded-md transition ${
                lang === 'en' ? 'bg-[#0A0A0A] text-white' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              EN
            </button>
            <span className="px-1.5 text-[9px] tabular-nums text-zinc-400 border-l border-zinc-200 ml-0.5">
              {isEn ? 'IMP' : 'SI'}
            </span>
          </div>

          {/* Currency Switcher */}
          <div
            className="topbar-pill inline-flex items-center rounded-lg bg-white border border-zinc-200 p-0.5 text-[10px] font-semibold"
            title={fxTooltip}
          >
            {['COP', 'USD', 'EUR'].map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`px-2 py-0.5 rounded-md transition ${
                  currency === curr
                    ? 'bg-amber-500 text-zinc-950 font-bold'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            title={darkTheme ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="topbar-pill inline-flex items-center justify-center bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-600 p-1.5 rounded-lg transition-colors"
          >
            {darkTheme ? (
              <Sun className="w-3.5 h-3.5 text-amber-500" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-zinc-600" />
            )}
          </button>

          {userEmail && !isDemo && (
            <span className="hidden md:inline-flex topbar-pill items-center gap-1 bg-white border border-zinc-200 text-zinc-600 text-[11px] font-medium px-2.5 py-1 rounded-lg">
              <User className="w-3 h-3" />
              <span>{userEmail.split('@')[0]}</span>
            </span>
          )}

          <button
            type="button"
            onClick={onLogout}
            className={`inline-flex items-center gap-1 border text-[11px] font-semibold px-2.5 py-1 rounded-lg transition ${
              isDemo
                ? 'bg-[#0A0A0A] hover:bg-zinc-800 border-[#0A0A0A] text-white'
                : 'bg-white hover:bg-rose-50 border-zinc-200 text-rose-600'
            }`}
          >
            <LogOut className="w-3 h-3" />
            <span>
              {isDemo ? (isEn ? 'Sign In' : 'Ingresar') : isEn ? 'Sign Out' : 'Salir'}
            </span>
          </button>
        </div>
      </div>

      {/* Obsidian + Amber Project Summary Banner */}
      <div className="steel-panel-dark rounded-2xl text-white px-5 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src="/logo-mark.png"
              alt="JGM ConTech"
              className="hidden sm:block w-11 h-11 rounded-xl border border-white/10 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-amber-400">
                <span>{isEn ? 'ISO 19650 FIELD LOG' : 'BITÁCORA • CAMPO BIM'}</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400 truncate">
                  {estamparGPS ? (isEn ? 'GPS Stamp ON' : 'Sello GPS Activo') : 'GPS OFF'}
                </span>
              </div>
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-white truncate mt-0.5">
                {proyectoActualInfo.tituloBanner}
              </h1>
              <p className="text-xs text-zinc-400 truncate mt-0.5">
                {proyectoActualInfo.subtitulo1Label}:{' '}
                <span className="text-zinc-200 font-medium">{proyectoActualInfo.subtitulo1Valor}</span>
                <span className="mx-2 text-zinc-600">·</span>
                {proyectoActualInfo.subtitulo2Label}:{' '}
                <span className="text-zinc-200 font-medium">{proyectoActualInfo.subtitulo2Valor}</span>
              </p>
            </div>
          </div>

          {/* 3 Minimalist Telemetry Readouts — Obsidian + Amber */}
          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2 text-center min-w-[92px]">
              <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                {isEn ? 'Logs' : 'Registros'}
              </div>
              <div className="text-lg font-bold tracking-tight text-white tabular-nums mt-0.5">
                {totalRegistros}
              </div>
              <div className="text-[10px] text-amber-400 font-medium">
                +{hoyRegistros} {isEn ? 'today' : 'hoy'}
              </div>
            </div>

            <div className="bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2 text-center min-w-[92px]">
              <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-400 flex items-center justify-center gap-1">
                <Camera className="w-3 h-3 text-amber-400" />
                {isEn ? 'Photos' : 'Fotos GPS'}
              </div>
              <div className="text-lg font-bold tracking-tight text-white tabular-nums mt-0.5">
                {totalFotos}
              </div>
              <div className="text-[10px] text-zinc-400 font-medium">
                {isEn ? 'Verified' : 'Evidencia'}
              </div>
            </div>

            <div className="bg-amber-500/12 border border-amber-500/30 rounded-xl px-3.5 py-2 text-center min-w-[96px]">
              <div className="text-[10px] font-medium uppercase tracking-wider text-amber-300/90">
                {isEn ? 'Active WBS' : 'Frentes WBS'}
              </div>
              <div className="text-lg font-bold tracking-tight text-amber-400 tabular-nums mt-0.5">
                {wbsActivasCount}/{totalCatalogoCount}
              </div>
              <div className="text-[10px] text-amber-200/75 font-medium">
                {isEn ? 'In progress' : 'En curso'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Sequential Field Guided Tour */}
      {guideOpen && (() => {
        const steps = [
          {
            num: 1,
            tab: 'bitacora',
            title: isEn ? 'Daily Site Capture & Voice AI Copilot' : 'Bitácora Diaria & Copiloto por Voz IA',
            what: isEn
              ? 'Engineers dictate or pick WBS activities in field, calculate dimensions (L x W x H), attach GPS-stamped photos and export PDF reports.'
              : 'Registra o dicta con voz avances diarios por frente WBS, calcula áreas/volúmenes con GPS y genera el Informe Oficial PDF al instante.',
            tryIt: isEn
              ? "Click a voice example pill like '4.5 m³ zapatas' or click any row's 'Ver Foto' / 'Informe PDF' button below."
              : "Pulsa un ejemplo rápido del Copiloto Voz o haz clic en 'Ver Foto' / 'Informe PDF' para probar el reporte.",
          },
          {
            num: 2,
            tab: 'cantidades',
            title: isEn ? 'Contract vs. Executed Quantities Variance' : 'Comparativa de Cantidades: Contratado vs. Ejecutado',
            what: isEn
              ? 'Every field entry automatically rolls up into chapter totals so site leadership catches over-runs or under-billed work early.'
              : 'Cada registro de bitácora suma automáticamente contra las cantidades contratadas, alertando mayores cantidades de obra.',
            tryIt: isEn
              ? 'Check percentage bars across chapters and see which WBS fronts are active vs. pending completion.'
              : 'Revisa las barras de cumplimiento por capítulo y qué frentes están al día o en sobrecosto físico.',
          },
          {
            num: 3,
            tab: 'cronograma',
            title: isEn ? '4D Construction Schedule & Milestones' : 'Cronograma 4D & Seguimiento de Plazo',
            what: isEn
              ? 'Maps WBS activities to time phases so site engineers align field logs directly with the master schedule.'
              : 'Vincula la bitácora diaria con las fases de programación temporal para vigilar atrasos en ruta crítica.',
            tryIt: isEn
              ? 'Inspect the active timeline bars and scheduled phase durations.'
              : 'Inspecciona la línea de tiempo por frentes de trabajo y duraciones planificadas.',
          },
          {
            num: 4,
            tab: 'planos',
            title: isEn ? 'Parametric Vector CAD Sheets (SVG) & Steel' : 'Planos Constructivos CAD (SVG) & Despiece Acero',
            what: isEn
              ? 'Renders crisp architectural & structural rebar drawings (NSR-10) directly in the browser, 1:1 synced with the 3D model.'
              : 'Visualiza 6 planos arquitectónicos y de despiece estructural NSR-10 en SVG de alta precisión sin abrir AutoCAD.',
            tryIt: isEn
              ? 'Switch between architectural/structural sheets and zoom into beam/column rebar details.'
              : 'Alterna entre los planos arquitectónicos y estructurales y haz zoom sobre el detalle de acero.',
          },
          {
            num: 5,
            tab: 'calidad',
            title: isEn ? 'Concrete Cylinder QA (NSR-10)' : 'Calidad & Cilindros de Concreto NSR-10',
            what: isEn
              ? "Tracks 7/14/28-day concrete cylinder break tests against design f'c strength targets to guarantee structural compliance."
              : "Audita ensayos de resistencia a compresión f'c a 7, 14 y 28 días, garantizando trazabilidad y cumplimiento normativo NSR-10.",
            tryIt: isEn
              ? "Review cylinder break % compliance and specimen traceability charts below."
              : "Revisa las gráficas de cumplimiento f'c y resultados por muestra de concreto.",
          },
          {
            num: 6,
            tab: 'mixers',
            title: isEn ? 'Ready-Mix Concrete Dispatch & Slump' : 'Mixers & Remisiones de Concreto Premezclado',
            what: isEn
              ? 'Controls concrete truck dispatches, m³ poured vs. ordered, slump tests and batch timestamps to prevent waste on site.'
              : 'Controla despachos de ollas mixer, volumen m³ recibido vs. pedido, asentamiento (Slump) y tiempos en obra.',
            tryIt: isEn
              ? 'Check verified mixer dispatches and rejection/slump alerts per pouring element.'
              : 'Inspecciona las remisiones de premezclado y validación técnica por elemento fundido.',
          },
          {
            num: 7,
            tab: 'almacen',
            title: isEn ? 'Site Warehouse, Inventory & Suppliers' : 'Almacén & Pañol, Compras y Proveedores',
            what: isEn
              ? 'Monitors site stock (rebar, cement, tools), warehouse inflows/outflows and supplier purchase logs under full custody.'
              : 'Controla entradas/salidas de materiales, herramientas en préstamo (pañol) y trazabilidad de proveedores.',
            tryIt: isEn
              ? 'Inspect current warehouse stock levels and active site material dispatches.'
              : 'Revisa inventarios actuales en bodega, movimientos y control de entregas a cuadrillas.',
          },
          {
            num: 8,
            tab: 'sst',
            title: isEn ? 'Field Safety HSE / SST Compliance' : 'Seguridad Industrial & SST (HSEQ) en Campo',
            what: isEn
              ? 'Documents daily safety briefings, PPE checks, work-at-height permits and incident zero-risk logs before site shifts start.'
              : 'Registra charlas diarias, entrega de EPP, permisos de trabajo en alturas y checklists preventivos SST.',
            tryIt: isEn
              ? 'Check active PPE/safety checklists and wrap up the complete field walkthrough.'
              : 'Inspecciona los registros preventivos HSEQ y finaliza tu recorrido por toda la suite de campo.',
          },
        ];
        const curr = steps[tourStepIdx] || steps[0];
        const jumpTo = (idx) => {
          setTourStepIdx(idx);
          onChangeTab?.(steps[idx].tab);
        };
        return (
          <div className="rounded-2xl border border-amber-500/40 bg-white dark:bg-[#111113] dark:border-amber-500/30 p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-[#0A0A0A] text-amber-400 text-[10px] font-bold uppercase tracking-wider tabular-nums">
                  {isEn ? `Step ${curr.num} / ${steps.length}` : `Paso ${curr.num} de ${steps.length}`}
                </span>
                <span className="text-xs font-bold text-zinc-950 dark:text-white">
                  {curr.title}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {steps.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    title={s.title}
                    className={`w-6 h-6 rounded-full text-[10px] font-bold tabular-nums transition-all ${
                      idx === tourStepIdx
                        ? 'bg-amber-500 text-zinc-950 scale-105'
                        : activeTab === s.tab
                        ? 'bg-amber-50 text-amber-800 border border-amber-300'
                        : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    {s.num}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setGuideOpen(false)}
                  className="ml-1 p-1 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100"
                  aria-label="Cerrar guía"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-xs">
              <div className="md:col-span-8 space-y-1">
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{curr.what}</p>
                <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  → {isEn ? 'What to try here:' : 'Qué probar ahora:'} {curr.tryIt}
                </p>
              </div>
              <div className="md:col-span-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={tourStepIdx === 0}
                  onClick={() => jumpTo(Math.max(0, tourStepIdx - 1))}
                  className="px-3 py-1.5 rounded-xl border border-zinc-200 text-zinc-700 dark:border-zinc-700 dark:text-zinc-200 font-semibold text-[11px] disabled:opacity-40 hover:bg-zinc-50"
                >
                  ← {isEn ? 'Back' : 'Anterior'}
                </button>
                {tourStepIdx < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => jumpTo(tourStepIdx + 1)}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-[11px]"
                  >
                    {isEn ? 'Next Step →' : 'Siguiente paso →'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setGuideOpen(false)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#0A0A0A] hover:bg-amber-500 hover:text-zinc-950 text-white font-bold text-[11px] transition-colors"
                  >
                    {isEn ? 'Finish Tour ✓' : 'Finalizar Tour ✓'}
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </header>
  );
}
