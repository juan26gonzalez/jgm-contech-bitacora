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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!onLogin) return;
    onLogin({ email, password });
  };

  return (
    <main
      className="min-h-screen relative overflow-hidden bg-[#0A0A0A] text-white flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundImage:
          'radial-gradient(circle at 18% 18%, rgba(245, 158, 11, 0.10), transparent 46%), linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 40px 40px, 40px 40px',
      }}
    >
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 rounded-2xl overflow-hidden shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] border border-white/10 bg-[#111113]/95 backdrop-blur-xl">
        {/* Left Minimalist Obsidian Brand Panel */}
        <div className="hidden md:flex md:col-span-6 flex-col justify-between p-9 bg-[#0D0D0F] border-r border-white/[0.08]">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-3">
                <img
                  src="/logo-mark.png"
                  alt="JGM ConTech"
                  className="w-11 h-11 rounded-xl shrink-0"
                />
                <div>
                  <div className="text-xs font-bold tracking-[0.18em] uppercase text-white">
                    JGM CONTECH
                  </div>
                  <div className="text-[11px] text-amber-400 font-medium tracking-tight">
                    {isEn ? 'Digital Field Log · ISO 19650' : 'Bitácora de Campo · ISO 19650'}
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center rounded-lg bg-white/[0.04] border border-white/10 p-0.5 text-[10px] font-semibold">
                <Globe className="w-3 h-3 text-zinc-400 ml-1.5 mr-1" />
                <button
                  type="button"
                  onClick={() => setLang('es')}
                  className={`px-2 py-0.5 rounded-md transition-colors ${
                    lang === 'es'
                      ? 'bg-white text-black'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  ES
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2 py-0.5 rounded-md transition-colors ${
                    lang === 'en'
                      ? 'bg-white text-black'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-white leading-snug">
                {isEn
                  ? 'Field Capture, Concrete QA & 4D Schedule Sync'
                  : 'Control Diario en Obra, Calidad NSR-10 y Avance 4D'}
              </h1>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {isEn
                  ? 'Engineered for site residents and QA inspectors: georeferenced logs, structural CAD sheets, and direct sync with BIM 5D.'
                  : 'Diseñada para residentes e interventoría: registros con sello GPS, planos estructurales CAD y sincronización directa con Gerencia BIM 5D.'}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-amber-400 shrink-0">
                  <Camera className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-white">
                    {isEn ? 'GPS Field Logs & Voice Dictation' : 'Bitácora con Sello GPS y Dictado por Voz'}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {isEn
                      ? 'Timestamped photographic evidence linked to WBS items.'
                      : 'Evidencia fotográfica georreferenciada vinculada a cada frente WBS.'}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-amber-400 shrink-0">
                  <ClipboardCheck className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-white">
                    {isEn ? 'NSR-10 Concrete QA & Structural CAD Sheets' : 'Calidad de Concreto NSR-10 y Planos CAD'}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {isEn
                      ? 'Cylinder compression curves, steel reinforcement sheets & RFI tracking.'
                      : 'Ensayos de cilindros a 7/28 días, planchas de acero y control de RFIs.'}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-amber-400 shrink-0">
                  <WifiOff className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-white">
                    {isEn ? 'Offline-First Site Operations' : 'Operación Offline-First en Obra'}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {isEn
                      ? 'Queue daily reports without signal and auto-sync when back online.'
                      : 'Captura en sótanos o frentes sin señal con sincronización automática.'}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-amber-400 shrink-0">
                  <Building2 className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-white">
                    {isEn ? 'Warehouse, Procurement & Supplier Control' : 'Control de Almacén, Compras y Proveedores'}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {isEn
                      ? 'Purchase orders, site inventory tracking, scheduling & progress reports.'
                      : 'Órdenes de compra, inventario en terreno, programación e informes.'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-[10.5px] text-zinc-400">
            <span>ISO 19650 · FIELD OPS</span>
            <span className="inline-flex items-center gap-1 text-amber-400 font-semibold">
              <HardHat className="w-3.5 h-3.5" />
              {isEn ? 'Site Command' : 'Control de Campo'}
            </span>
          </div>
        </div>

        {/* Right Executive Access Panel */}
        <div className="md:col-span-6 bg-white text-zinc-950 p-5 sm:p-8 flex flex-col justify-center space-y-4">
          {/* Mobile-only compact header */}
          <div className="flex md:hidden items-center justify-between gap-2 pb-3.5 border-b border-zinc-200/80">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/logo-mark.png"
                alt="JGM ConTech"
                className="w-10 h-10 rounded-xl border border-black/10 shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[10px] font-bold tracking-[0.14em] uppercase text-amber-600">
                  JGM ConTech · {isEn ? 'FIELD' : 'CAMPO'}
                </div>
                <h1 className="text-base font-extrabold text-[#0A0A0A] leading-tight">
                  {isEn ? 'Digital Field Log' : 'Bitácora de Obra'}
                </h1>
              </div>
            </div>
            <div className="inline-flex items-center rounded-xl bg-zinc-100 border border-zinc-200 p-0.5 text-[11px] font-bold shrink-0">
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`px-2.5 py-1.5 rounded-lg transition-colors ${
                  lang === 'es' ? 'bg-[#0A0A0A] text-white' : 'text-zinc-600'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1.5 rounded-lg transition-colors ${
                  lang === 'en' ? 'bg-[#0A0A0A] text-white' : 'text-zinc-600'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Interactive Demo Showcase Box */}
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
              <span>{isEn ? 'BIM 5D Field Sandbox' : 'Modo Demo Interactivo'}</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                {isEn ? 'Read-Only' : 'Solo Lectura'}
              </span>
            </div>

            <button
              type="button"
              onClick={onEnterDemo}
              className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-[0.99] text-zinc-950 font-extrabold text-sm transition-all flex items-center justify-center gap-2 shadow-xs"
            >
              <Play className="w-4 h-4 fill-current" />
              {isEn ? 'Explore Interactive Demo' : 'Explorar Demo Interactivo'}
            </button>

            <p className="text-[11.5px] text-zinc-600 text-center leading-relaxed">
              {isEn
                ? '2-Storey RC Frame + Balcony showcase: field logs, NSR-10 QA, 6 BIM/Rebar sheets & 4D schedule.'
                : 'Proyecto Pórtico 2 Niveles + Balcón: bitácora, cilindros NSR-10, 6 planos c/ acero y cronograma 4D.'}
            </p>
          </div>

          {!cloudConfigured && (
            <button
              type="button"
              onClick={() => setShowCorporateForm((prev) => !prev)}
              className="w-full flex items-center justify-center gap-1.5 py-1 text-[11px] font-semibold text-zinc-500 hover:text-zinc-950 transition-colors"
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
            <form onSubmit={handleSubmit} className="pt-2 border-t border-zinc-100 space-y-3">
              <div className="space-y-0.5">
                <h2 className="text-sm font-bold text-zinc-950">
                  {isEn ? 'Corporate Sign In' : 'Inicio de Sesión Corporativo'}
                </h2>
                <p className="text-[11px] text-zinc-500">
                  {isEn
                    ? 'Authorized site residents & QA inspectors.'
                    : 'Acceso exclusivo para residentes e interventoría autorizada.'}
                </p>
              </div>

              {!cloudConfigured && (
                <p className="text-[11px] text-zinc-500 text-center bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2">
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
                <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
                  {isEn ? 'Corporate Email' : 'Correo Corporativo'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="usuario@jgmcontech.com"
                    autoComplete="email"
                    className="w-full min-h-[44px] rounded-xl border border-zinc-200 bg-zinc-50/70 focus:bg-white pl-9 pr-3 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
                  {isEn ? 'Password' : 'Contraseña'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full min-h-[44px] rounded-xl border border-zinc-200 bg-zinc-50/70 focus:bg-white pl-9 pr-10 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-700"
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
                className="w-full min-h-[46px] rounded-xl bg-[#0A0A0A] hover:bg-neutral-800 text-white py-3 px-4 text-sm font-bold transition active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50"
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

          <div className="pt-3.5 border-t border-zinc-200/80 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                ISO 19650 · Supabase RLS
              </span>
              <div className="inline-flex items-center gap-3 shrink-0">
                <a
                  href={GERENCIA_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-zinc-900 hover:text-amber-600 transition-colors"
                >
                  <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isEn ? 'BIM 5D' : 'Gerencia BIM'}</span>
                </a>
                <a
                  href={ACTAS_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-zinc-900 hover:text-sky-600 transition-colors"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-sky-500" />
                  <span>{isEn ? 'Site Acts' : 'Actas'}</span>
                </a>
              </div>
            </div>
            <p className="text-[10.5px] font-medium text-zinc-400 text-center">
              {isEn
                ? '© 2026 Juan González Mendoza · JGM ConTech. All rights reserved.'
                : '© 2026 Juan González Mendoza · JGM ConTech. Todos los derechos reservados.'}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
