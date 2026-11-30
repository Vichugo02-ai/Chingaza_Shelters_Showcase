import { useEffect, useState } from 'react';
import { X, MapPin, Mountain } from 'lucide-react';
import {
  SHELTER_SITES,
  type ShelterSector,
  type ShelterSite,
} from '../data/chingazaData';
import { TechnicalImage } from './TechnicalImage';

interface SiteCatalogModalProps {
  isOpen: boolean;
  initialSiteCode?: string;
  onClose: () => void;
  onSelectSite?: (site: ShelterSite) => void;
}

const SECTORS: ShelterSector[] = ['Todos', 'Norte', 'Central', 'Sur'];

export function SiteCatalogModal({
  isOpen,
  initialSiteCode = 'S-04',
  onClose,
  onSelectSite,
}: SiteCatalogModalProps) {
  const [sectorFilter, setSectorFilter] = useState<ShelterSector>('Todos');
  const [selectedCode, setSelectedCode] = useState<string>(initialSiteCode);

  useEffect(() => {
    setSelectedCode(initialSiteCode);
  }, [initialSiteCode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredSites =
    sectorFilter === 'Todos'
      ? SHELTER_SITES
      : SHELTER_SITES.filter((s) => s.sector === sectorFilter);

  const activeSite =
    SHELTER_SITES.find((s) => s.code === selectedCode) || SHELTER_SITES[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Catálogo de 19 Sitios en el Páramo de Chingaza"
      className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1200px] bg-white border border-borderLine flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-borderLine flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-secondaryTxt block">
              08 / DESPLIEGUE TERRITORIAL · 11,97 MVA TOTALES
            </span>
            <h3 className="font-display text-2xl font-medium text-ink tracking-tight mt-0.5">
              Red de 19 Shelters · Páramo de Chingaza
            </h3>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {SECTORS.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSectorFilter(sec)}
                className={`px-3 py-1.5 font-mono text-xs uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                  sectorFilter === sec
                    ? 'bg-ink text-white border-ink font-semibold'
                    : 'bg-white text-secondaryTxt border-borderLine hover:border-ink hover:text-ink'
                }`}
              >
                {sec}
              </button>
            ))}
            <button
              type="button"
              aria-label="Cerrar catálogo"
              onClick={onClose}
              className="w-9 h-9 bg-ink text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body: Split List + Active Site Inspector */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Site Grid */}
          <div className="lg:col-span-7 p-6 border-b lg:border-b-0 lg:border-r border-borderLine overflow-y-auto max-h-[60vh] lg:max-h-[68vh]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredSites.map((site) => {
                const isSelected = site.code === activeSite.code;
                return (
                  <button
                    key={site.code}
                    type="button"
                    onClick={() => {
                      setSelectedCode(site.code);
                      onSelectSite?.(site);
                    }}
                    className={`text-left p-4 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-ink text-white border-ink'
                        : 'bg-surfaceLow text-ink border-borderLine hover:border-ink'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isSelected ? 'text-accentYellow' : 'text-ink'
                        }`}
                      >
                        {site.code}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tabular-nums ${
                          isSelected ? 'text-white/70' : 'text-secondaryTxt'
                        }`}
                      >
                        {site.altitudeM.toLocaleString('es-CO')} m s.n.m.
                      </span>
                    </div>
                    <p className="font-display text-sm font-medium truncate">
                      {site.name}
                    </p>
                    <p
                      className={`font-mono text-[10px] mt-1 ${
                        isSelected ? 'text-white/60' : 'text-secondaryTxt'
                      }`}
                    >
                      Sector {site.sector} · {site.capacityKva} kVA
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Site Detail */}
          <div className="lg:col-span-5 p-6 bg-surfaceLow flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="relative w-full aspect-[16/9] bg-tenue border border-borderLine overflow-hidden">
                <TechnicalImage
                  src={activeSite.previewImg}
                  alt={`Emplazamiento ${activeSite.code} ${activeSite.name}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="technical-chip">
                    {activeSite.code} · SECTOR {activeSite.sector.toUpperCase()}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-display text-2xl font-medium text-ink">
                  {activeSite.code} · {activeSite.name}
                </h4>
                <p className="font-sans text-sm text-secondaryTxt mt-2 leading-relaxed">
                  {activeSite.environmentNote}
                </p>
              </div>

              <div className="divide-y divide-borderLine border-y border-borderLine bg-white px-4">
                <div className="py-3 flex items-center justify-between text-xs">
                  <span className="font-mono uppercase text-secondaryTxt flex items-center gap-1.5">
                    <Mountain className="w-3.5 h-3.5" /> Elevación
                  </span>
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    {activeSite.altitudeM.toLocaleString('es-CO')} m s.n.m.
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between text-xs">
                  <span className="font-mono uppercase text-secondaryTxt flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Coordenadas
                  </span>
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    {activeSite.coordinates}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between text-xs">
                  <span className="font-mono uppercase text-secondaryTxt">
                    Configuración eléctrica
                  </span>
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    {activeSite.capacityKva} kVA · {activeSite.voltageKv}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between text-xs">
                  <span className="font-mono uppercase text-secondaryTxt">
                    Módulo estándar
                  </span>
                  <span className="font-mono font-semibold text-ink">
                    8,00 × 3,00 m · +1,50 m
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="font-mono text-[11px] text-secondaryTxt uppercase">
                ESTÁNDAR IDÉNTICO EN LOS 19 SITIOS
              </span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-ink text-white font-mono text-xs uppercase hover:bg-black transition-colors cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
