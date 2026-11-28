import { useState, useEffect } from 'react';
import PageHero from '../components/PageHero';

const BASE = import.meta.env.BASE_URL;
const cafeterosLogoUrl = `${BASE}assets/opt/cafeteros-logo-192.webp`;

const teamLogoMap: Record<string, string> = {
  caribes: `${BASE}media/logos/caribes.webp`,
  plataneros: `${BASE}media/logos/plataneros.webp`,
  gigantes: `${BASE}media/logos/gigantes.webp`,
  patriotas: `${BASE}media/logos/patriotas.webp`,
  adjuntas: `${BASE}media/logos/adjuntas.webp`,
  naranjito: `${BASE}media/logos/naranjito.webp`,
};

const TeamLogo = ({ logoKey, name }: { logoKey: string | null; name: string }) => {
  const src = logoKey ? teamLogoMap[logoKey] : cafeterosLogoUrl;
  return (
    <div
      className="rounded-full overflow-hidden bg-white/5 flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12"
      style={{ boxShadow: '0 0 0 1.5px rgba(245,197,24,0.5)' }}
    >
      <img src={src} alt={name} className="w-full h-full object-cover" loading="lazy" decoding="async" />
    </div>
  );
};




type Partido = {
  id: string;
  numero: string;
  serie: 'final' | 'semifinal';
  serieLabel: string;
  equipoLocal: string;
  equipoLocalCorto: string;
  equipoLocalLogoKey: string | null;
  equipoVisitante: string;
  equipoVisitanteCorto: string;
  equipoVisitanteLogoKey: string | null;
  resultado: string;
  ganador: 'local' | 'visitante';
  fecha: string;
  youtubeId: string;
  esCampeonato: boolean;
  contexto?: string;
};

type Tab = 'temporada' | 'final';

const temporadaData: Partido[] = [
  {
    id: 'temp-corozal', numero: 'Jornada 12', serie: 'semifinal', serieLabel: 'Temporada Regular',
    equipoLocal: 'Plataneros de Corozal', equipoLocalCorto: 'COROZAL', equipoLocalLogoKey: 'plataneros',
    equipoVisitante: 'Cafeteros de Yauco', equipoVisitanteCorto: 'YAUCO', equipoVisitanteLogoKey: null,
    resultado: '', ganador: 'local', fecha: '28 de noviembre, 2026',
    youtubeId: 'f1mee8brZUw', esCampeonato: false,
  },
  {
    id: 'temp-lares', numero: 'Jornada 11', serie: 'semifinal', serieLabel: 'Temporada Regular',
    equipoLocal: 'Cafeteros de Yauco', equipoLocalCorto: 'YAUCO', equipoLocalLogoKey: null,
    equipoVisitante: 'Patriotas de Lares', equipoVisitanteCorto: 'LARES', equipoVisitanteLogoKey: 'patriotas',
    resultado: '3-1', ganador: 'local', fecha: '25 de noviembre, 2026',
    youtubeId: 'F1DwwtS8BtQ', esCampeonato: false,
  },
  {
    id: 'temp-carolina', numero: 'Jornada 10', serie: 'semifinal', serieLabel: 'Temporada Regular',
    equipoLocal: 'Gigantes de Carolina', equipoLocalCorto: 'CAROLINA', equipoLocalLogoKey: 'gigantes',
    equipoVisitante: 'Cafeteros de Yauco', equipoVisitanteCorto: 'YAUCO', equipoVisitanteLogoKey: null,
    resultado: '3-1', ganador: 'visitante', fecha: '21 de noviembre, 2026',
    youtubeId: 'w0FhcmV5VSQ', esCampeonato: false,
  },
  {
    id: 'temp-adjuntas', numero: 'Jornada 9', serie: 'semifinal', serieLabel: 'Temporada Regular',
    equipoLocal: 'Cafeteros de Yauco', equipoLocalCorto: 'YAUCO', equipoLocalLogoKey: null,
    equipoVisitante: 'Gigantes de Adjuntas', equipoVisitanteCorto: 'ADJUNTAS', equipoVisitanteLogoKey: 'adjuntas',
    resultado: '3-1', ganador: 'local', fecha: '19 de noviembre, 2026',
    youtubeId: '6dD5jyBejao', esCampeonato: false,
  },
];

const partidosData: Partido[] = [
  {
    id: 'final-5', numero: 'Juego 5', serie: 'final', serieLabel: 'Serie Final',
    equipoLocal: 'Cafeteros de Yauco', equipoLocalCorto: 'YAUCO', equipoLocalLogoKey: null,
    equipoVisitante: 'Caribes de San Sebastián', equipoVisitanteCorto: 'SAN SEBASTIÁN', equipoVisitanteLogoKey: 'caribes',
    resultado: '2-3', ganador: 'visitante', fecha: '22 de enero, 2026',
    youtubeId: 'RxmvKjlE6uk', esCampeonato: true, contexto: 'CAMPEONATO',
  },
  {
    id: 'final-4', numero: 'Juego 4', serie: 'final', serieLabel: 'Serie Final',
    equipoLocal: 'Cafeteros de Yauco', equipoLocalCorto: 'YAUCO', equipoLocalLogoKey: null,
    equipoVisitante: 'Caribes de San Sebastián', equipoVisitanteCorto: 'SAN SEBASTIÁN', equipoVisitanteLogoKey: 'caribes',
    resultado: '3-1', ganador: 'local', fecha: '20 de enero, 2026',
    youtubeId: 'DmSWs9uJIH8', esCampeonato: false,
  },
  {
    id: 'final-3', numero: 'Juego 3', serie: 'final', serieLabel: 'Serie Final',
    equipoLocal: 'Cafeteros de Yauco', equipoLocalCorto: 'YAUCO', equipoLocalLogoKey: null,
    equipoVisitante: 'Caribes de San Sebastián', equipoVisitanteCorto: 'SAN SEBASTIÁN', equipoVisitanteLogoKey: 'caribes',
    resultado: '3-1', ganador: 'local', fecha: '18 de enero, 2026',
    youtubeId: 'UDEYHpwK2LE', esCampeonato: false,
  },
  {
    id: 'final-2', numero: 'Juego 2', serie: 'final', serieLabel: 'Serie Final',
    equipoLocal: 'Cafeteros de Yauco', equipoLocalCorto: 'YAUCO', equipoLocalLogoKey: null,
    equipoVisitante: 'Caribes de San Sebastián', equipoVisitanteCorto: 'SAN SEBASTIÁN', equipoVisitanteLogoKey: 'caribes',
    resultado: '3-0', ganador: 'local', fecha: '16 de enero, 2026',
    youtubeId: 'UxgrXXt3q9g', esCampeonato: false,
  },
  {
    id: 'final-1', numero: 'Juego 1', serie: 'final', serieLabel: 'Serie Final',
    equipoLocal: 'Cafeteros de Yauco', equipoLocalCorto: 'YAUCO', equipoLocalLogoKey: null,
    equipoVisitante: 'Caribes de San Sebastián', equipoVisitanteCorto: 'SAN SEBASTIÁN', equipoVisitanteLogoKey: 'caribes',
    resultado: '2-3', ganador: 'visitante', fecha: '14 de enero, 2026',
    youtubeId: 'toVNnFBDUlE', esCampeonato: false,
  },
];


const Partidos = () => {
  const [activeTab, setActiveTab] = useState<Tab>('temporada');
  const [videoModalId, setVideoModalId] = useState<string | null>(null);

  const openVideoModal = (youtubeId: string) => {
    if (youtubeId.startsWith('PLACEHOLDER')) return;
    setVideoModalId(youtubeId);
  };
  const closeVideoModal = () => setVideoModalId(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') closeVideoModal(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    if (videoModalId) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [videoModalId]);

  return (
    <div className="min-h-screen -mt-14 bg-[#0a0a0a]">
      <PageHero title="Partidos" goldWord="Partidos" subtitle={activeTab === 'temporada' ? 'Temporada 2026-2027' : 'Revive la serie final'} />

      <div className="px-5 lg:px-10 max-w-[1200px] lg:mx-auto mt-4 mb-6 flex justify-center">
        <div className="inline-flex gap-1.5 p-1 rounded-full" style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
          <button
            type="button"
            onClick={() => setActiveTab('temporada')}
            className="px-5 py-2 rounded-full text-[11px] lg:text-[12px] font-bold uppercase tracking-wider transition-all duration-200 border-0 cursor-pointer"
            style={{
              backgroundColor: activeTab === 'temporada' ? 'rgba(255, 215, 0, 0.15)' : 'transparent',
              color: activeTab === 'temporada' ? '#FFD700' : 'rgba(255, 255, 255, 0.4)',
            }}
          >
            2026-2027
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('final')}
            className="px-5 py-2 rounded-full text-[11px] lg:text-[12px] font-bold uppercase tracking-wider transition-all duration-200 border-0 cursor-pointer"
            style={{
              backgroundColor: activeTab === 'final' ? 'rgba(255, 215, 0, 0.15)' : 'transparent',
              color: activeTab === 'final' ? '#FFD700' : 'rgba(255, 255, 255, 0.4)',
            }}
          >
            Serie Final 2025
          </button>
        </div>
      </div>

      {/* LISTA */}
      <div className="px-5 lg:px-10 pb-12 lg:pb-20 max-w-[1000px] lg:mx-auto">
        <div className="flex flex-col gap-3">
          {(activeTab === 'temporada' ? temporadaData : partidosData).map((partido, index) => {
            const isPlaceholder = partido.youtubeId.startsWith('PLACEHOLDER');
            return (
              <button
                key={partido.id}
                type="button"
                onClick={() => openVideoModal(partido.youtubeId)}
                disabled={isPlaceholder}
                style={{ animation: `fadeInUp 0.4s ease-out ${index * 0.06}s both` }}
                className={`group relative w-full flex items-center gap-3 lg:gap-5 bg-[#111111] rounded-2xl p-3 lg:p-4 border border-[#222222] transition-all duration-300 overflow-hidden text-left ${
                  isPlaceholder
                    ? 'opacity-70 cursor-not-allowed'
                    : 'hover:bg-[#161616] hover:border-[#F5C518]/60 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(245,197,24,0.15)] cursor-pointer'
                }`}
              >
                {/* Shimmer effect al hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F5C518]/8 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* THUMBNAIL (más pequeño) */}
                <div className="relative flex-shrink-0 w-[100px] h-[56px] lg:w-[120px] lg:h-[68px] rounded-xl overflow-hidden bg-[#0a0a0a]">
                  {isPlaceholder ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#F5C518" opacity="0.4">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  ) : (
                    <>
                      <img
                        src={`https://img.youtube.com/vi/${partido.youtubeId}/mqdefault.jpg`}
                        alt={`${partido.numero}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        width={120}
                        height={68}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-[#F5C518] flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="#000000">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                      {partido.esCampeonato && (
                        <div className="absolute top-1 left-1 bg-[#F5C518] text-black text-[8px] font-black px-1 py-0.5 rounded uppercase tracking-wider flex items-center gap-0.5">
                          🏆
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* INFO CENTRAL */}
                <div className="flex-1 min-w-0 relative z-10">
                  {/* Serie + número + contexto */}
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-[#F5C518] text-[10px] lg:text-[11px] font-black uppercase tracking-widest">
                      {partido.numero}
                    </span>
                    <span className="text-white/20 text-[10px]">·</span>
                    <span className="text-white/50 text-[10px] lg:text-[11px] uppercase tracking-wider">
                      {partido.serieLabel}
                    </span>
                    {partido.contexto && (
                      <>
                        <span className="text-white/20 text-[10px]">·</span>
                        <span className="text-[#F5C518] text-[9px] lg:text-[10px] font-bold uppercase tracking-wider bg-[#F5C518]/10 px-1.5 py-0.5 rounded">
                          {partido.contexto}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Nombres completos (protagonista) */}
                  <div className="flex items-center gap-2.5 lg:gap-3">
                    <TeamLogo logoKey={partido.equipoLocalLogoKey} name={partido.equipoLocal} />
                    <span className="text-white/40 text-[11px] lg:text-xs font-normal">vs.</span>
                    <TeamLogo logoKey={partido.equipoVisitanteLogoKey} name={partido.equipoVisitante} />
                  </div>



                  {/* Fecha */}
                  <p className="text-white/40 text-[10px] lg:text-[11px] mt-1.5">
                    {partido.fecha}
                  </p>
                </div>

                {/* CHEVRON DERECHA */}
                <div className="hidden md:flex flex-shrink-0 items-center gap-2 opacity-60 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[#F5C518] text-xs font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                    Ver partido
                  </span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F5C518" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* MODAL */}
      {videoModalId && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md px-3 md:px-6"
          style={{ animation: 'modalFadeIn 0.25s ease-out both' }}
          role="dialog"
          aria-modal="true"
          aria-label="Video del partido"
          onKeyDown={(e) => { if (e.key === 'Escape') closeVideoModal(); }}
        >
          <button
            type="button"
            onClick={closeVideoModal}
            aria-label="Cerrar video"
            className="absolute inset-0 w-full h-full cursor-default"
            tabIndex={-1}
          />
          <div
            className="relative w-full max-w-5xl z-10"
            style={{ animation: 'modalScaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both' }}
          >
            <button
              type="button"
              onClick={closeVideoModal}
              aria-label="Cerrar video"
              autoFocus
              className="absolute -top-12 right-2 md:-top-14 md:right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-gold hover:text-black text-white flex items-center justify-center transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="relative w-full rounded-2xl overflow-hidden bg-black ring-1 ring-gold/30 shadow-[0_0_60px_rgba(255,215,0,0.15)]" style={{ paddingTop: '56.25%' }}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoModalId}?autoplay=1`}
                title="Video del partido"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Partidos;
