'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Camera,
  ChevronDown,
  ClipboardCheck,
  Eye,
  EyeOff,
  Globe,
  HardHat,
  Lock,
  Mail,
  Play,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { useAppPreferences } from '../lib/i18n';

const GERENCIA_APP_URL =
  process.env.NEXT_PUBLIC_GERENCIA_APP_URL || 'https://jagm2000-jgmcontech.vercel.app';
const ACTAS_APP_URL =
  process.env.NEXT_PUBLIC_ACTAS_APP_URL || 'https://jagm2000-jgmcontech-actas-vecindad.vercel.app';

export default function LoginGateBitacora({
  onLogin,
  onEnterDemo,
  loadingAuth = false,
  authError = '',
  cloudConfigured = true,
}) {
  const { lang, setLang } = useAppPreferences();
  const isEn = lang === 'en';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showCorporateForm, setShowCorporateForm] = useState(cloudConfigured);
  const [showTour, setShowTour] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!onLogin) return;
    onLogin({ email, password });
  };

  return (
    <main
      className="min-h-screen relative overflow-hidden bg-[#0B1F3A] text-white flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundImage:
          'radial-gradient(circle at 18% 20%, rgba(245, 158, 11, 0.22), transparent 45%), radial-gradient(circle at 85% 80%, rgba(37, 99, 235, 0.16), transparent 45%), linear-gradient(rgba(148, 163, 184, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.07) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 100% 100%, 36px 36px, 36px 36px',
      }}
    >
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden shadow-[0_25px_70px_-15px_rgba(3,10,24,0.8)] border border-amber-500/25 bg-[#0F294D]/80 backdrop-blur-xl">
        {/* Left Corporate Blueprint Brand Panel */}
        <div className="hidden md:flex md:col-span-6 flex-col justify-between p-9 bg-gradient-to-br from-[#0F294D] via-[#0B1F3A] to-[#261D10] border-r border-slate-800/80">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-3">
                <img
                  src="/logo-mark.png"
                  alt="JGM ConTech"
                  className="w-12 h-12 rounded-xl shadow-md shrink-0"
                />
                <div>
                  <div className="text-xs font-extrabold tracking-widest uppercase text-amber-400">
                    JGM ConTech
                  </div>
                  <div className="text-[11px] text-white font-semibold">
                    {isEn ? 'Digital Field Log · ISO 19650' : 'Bitácora de Campo · ISO 19650'}
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center rounded-lg bg-white/10 border border-white/15 p-0.5 text-[10px] font-bold">
                <Globe className="w-3 h-3 text-amber-300 ml-1.5 mr-1" />
                <button
                  type="button"
                  onClick={() => setLang('es')}
                  className={`px-2 py-0.5 rounded-md transition-colors ${
                    lang === 'es'
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  ES
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2 py-0.5 rounded-md transition-colors ${
                    lang === 'en'
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-white leading-snug">
                {isEn
                  ? 'Field Capture, Concrete QA & 4D Schedule Sync'
                  : 'Control Diario en Obra, Calidad NSR-10 y Avance 4D'}
              </h1>
              <p className="text-xs text-blue-100/80 leading-relaxed">
                {isEn
                  ? 'Engineered for site residents and QA inspectors: georeferenced logs, structural CAD sheets, and direct sync with BIM 5D.'
                  : 'Diseñada para residentes e interventoría: registros con sello GPS, planos estructurales CAD y sincronización directa con Gerencia BIM 5D.'}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-amber-950/90 border border-amber-400/30 text-amber-300 shrink-0">
                  <Camera className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-bold text-white">
                    {isEn ? 'GPS Field Logs & Voice Dictation' : 'Bitácora con Sello GPS y Dictado por Voz'}
                  </div>
                  <div className="text-[11px] text-blue-200/75">
                    {isEn
                      ? 'Timestamped photographic evidence linked to WBS items.'
                      : 'Evidencia fotográfica georreferenciada vinculada a cada frente WBS.'}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-amber-950/90 border border-amber-400/30 text-amber-300 shrink-0">
                  <ClipboardCheck className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-bold text-white">
                    {isEn ? 'NSR-10 Concrete QA & Structural CAD Sheets' : 'Calidad de Concreto NSR-10 y Planos CAD'}
                  </div>
                  <div className="text-[11px] text-blue-200/75">
                    {isEn
                      ? 'Cylinder compression curves, steel reinforcement sheets & RFI tracking.'
                      : 'Ensayos de cilindros a 7/28 días, planchas de acero y control de RFIs.'}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-amber-950/90 border border-amber-400/30 text-amber-300 shrink-0">
                  <WifiOff className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-bold text-white">
                    {isEn ? 'Offline-First Site Operations' : 'Operación Offline-First en Obra'}
                  </div>
                  <div className="text-[11px] text-blue-200/75">
                    {isEn
                      ? 'Queue daily reports without signal and auto-sync when back online.'
                      : 'Captura en sótanos o frentes sin señal con sincronización automática.'}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-amber-950/90 border border-amber-400/30 text-amber-300 shrink-0">
                  <Building2 className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-bold text-white">
                    {isEn ? 'Warehouse, Procurement & Supplier Control' : 'Control de Almacén, Compras y Proveedores'}
                  </div>
                  <div className="text-[11px] text-blue-200/75">
                    {isEn
                      ? 'Purchase orders, site inventory tracking, scheduling & progress reports.'
                      : 'Órdenes de compra, inventario en terreno, programación e informes.'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between text-[10.5px] text-blue-200/75">
            <span>ISO 19650 · FIELD OPS</span>
            <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
              <HardHat className="w-3.5 h-3.5" />
              {isEn ? 'Site Command' : 'Control de Campo'}
            </span>
          </div>
        </div>

        {/* Right Executive Access Panel */}
        <div className="md:col-span-6 bg-white text-slate-900 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          {/* Mobile-only compact header */}
          <div className="flex md:hidden items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/logo-mark.png"
                alt="JGM ConTech"
                className="w-10 h-10 rounded-xl shadow-sm shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[10px] font-extrabold tracking-widest uppercase text-amber-700">
                  JGM ConTech · {isEn ? 'FIELD' : 'CAMPO'}
                </div>
                <h1 className="text-sm font-extrabold text-slate-900 truncate">
                  {isEn ? 'Digital Field Log' : 'Bitácora de Obra'}
                </h1>
              </div>
            </div>
            <div className="inline-flex items-center rounded-lg bg-slate-100 border border-slate-200 p-0.5 text-[10px] font-bold shrink-0">
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`px-2 py-0.5 rounded-md ${
                  lang === 'es' ? 'bg-[#0B1F3A] text-white' : 'text-slate-600'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 rounded-md ${
                  lang === 'en' ? 'bg-[#0B1F3A] text-white' : 'text-slate-600'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Interactive Demo Showcase Box */}
          <div className="rounded-2xl border border-amber-200/90 bg-amber-50/70 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-amber-900">
              <span>{isEn ? 'BIM 5D Field Sandbox' : 'Modo Demo Interactivo'}</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                {isEn ? 'Read-Only' : 'Solo Lectura'}
              </span>
            </div>

            <button
              type="button"
              onClick={onEnterDemo}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              {isEn ? 'Explore Interactive Demo' : 'Explorar Demo Interactivo'}
            </button>

            <p className="text-[11px] text-slate-600 text-center leading-relaxed">
              {isEn
                ? '2-Storey RC Frame + Balcony showcase: field logs, NSR-10 QA, 6 BIM/Rebar sheets & 4D schedule.'
                : 'Proyecto Pórtico 2 Niveles + Balcón: bitácora, cilindros NSR-10, 6 planos c/ acero y cronograma 4D.'}
            </p>
          </div>

          {/* 30-Second Quick Tour */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowTour((v) => !v)}
              className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-100/80 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#0B1F3A]">
                <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                {isEn ? 'New here? 30-second tour' : '¿Nuevo aquí? Tour de 30 seg'}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                  showTour ? 'rotate-180' : ''
                }`}
              />
            </button>

            {showTour && (
              <div className="px-3.5 pb-3 pt-1 border-t border-slate-200/80 space-y-2 text-[11px] text-slate-600">
                <div className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-amber-600 text-white text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <p className="leading-snug">
                    <strong className="text-slate-900">
                      {isEn ? 'Launch Interactive Demo:' : 'Abre el Demo Interactivo:'}
                    </strong>{' '}
                    {isEn
                      ? 'Click above to open the 2-storey RC frame showcase without creating an account.'
                      : 'Pulsa arriba para explorar el proyecto Pórtico 2 Niveles sin registrarte.'}
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-amber-600 text-white text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <p className="leading-snug">
                    <strong className="text-slate-900">
                      {isEn ? 'Track logs, stores & NSR-10 QA:' : 'Audita bitácora, almacén y NSR-10:'}
                    </strong>{' '}
                    {isEn
                      ? 'Inspect daily WBS field notes, supplier inventory, and concrete cylinder break tests.'
                      : 'Revisa registros diarios WBS, control de almacén/proveedores y ensayos de concreto.'}
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-amber-600 text-white text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <p className="leading-snug">
                    <strong className="text-slate-900">
                      {isEn ? 'Browse 6 SVG CAD sheets:' : 'Consulta 6 planos CAD con acero:'}
                    </strong>{' '}
                    {isEn
                      ? 'Verify interactive rebar detailing and 4D schedule links ready for site export.'
                      : 'Navega despieces estructurales interactivos y exporta actas técnicas de obra.'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {!cloudConfigured && (
            <button
              type="button"
              onClick={() => setShowCorporateForm((prev) => !prev)}
              className="w-full flex items-center justify-center gap-1.5 py-1 text-[11px] font-semibold text-slate-500 hover:text-slate-900 transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>
                {isEn
                  ? 'Private Engineer Sign In'
                  : '¿Acceso corporativo privado? Iniciar sesión'}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  showCorporateForm ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}

          {showCorporateForm && (
            <form onSubmit={handleSubmit} className="pt-2 border-t border-slate-100 space-y-3">
              <div className="space-y-0.5">
                <h2 className="text-sm font-extrabold text-slate-900">
                  {isEn ? 'Corporate Sign In' : 'Inicio de Sesión Corporativo'}
                </h2>
                <p className="text-[11px] text-slate-500">
                  {isEn
                    ? 'Authorized site residents & QA inspectors.'
                    : 'Acceso exclusivo para residentes e interventoría autorizada.'}
                </p>
              </div>

              {!cloudConfigured && (
                <p className="text-[11px] text-slate-500 text-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                  {isEn
                    ? 'Public demo deployment without Supabase credentials. Use Interactive Demo above.'
                    : 'Instancia demostrativa sin credenciales de Supabase. Usa el Demo Interactivo arriba.'}
                </p>
              )}

              {authError && (
                <div className="flex items-start gap-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold p-2.5 rounded-xl">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  {isEn ? 'Corporate Email' : 'Correo Corporativo'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="usuario@jgmcontech.com"
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white pl-9 pr-3 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  {isEn ? 'Password' : 'Contraseña'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white pl-9 pr-9 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 focus:outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loadingAuth || !cloudConfigured}
                className="w-full rounded-xl bg-[#0B1F3A] hover:bg-amber-600 text-white py-2.5 px-4 text-xs font-extrabold transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>
                  {loadingAuth
                    ? isEn
                      ? 'Verifying...'
                      : 'Verificando...'
                    : isEn
                    ? 'Sign In'
                    : 'Iniciar Sesión'}
                </span>
                {!loadingAuth && <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </form>
          )}

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              ISO 19650 · Supabase RLS
            </span>
            <div className="inline-flex items-center gap-3 shrink-0">
              <a
                href={GERENCIA_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#0B1F3A] hover:text-emerald-700 transition-colors"
              >
                <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isEn ? 'BIM 5D' : 'Gerencia BIM'}</span>
              </a>
              <a
                href={ACTAS_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#0B1F3A] hover:text-blue-700 transition-colors"
              >
                <ClipboardCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>{isEn ? 'Site Acts' : 'Actas'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
