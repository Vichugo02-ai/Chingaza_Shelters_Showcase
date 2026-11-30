import { useEffect, useState, type FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

interface CadRequestModalProps {
  isOpen: boolean;
  defaultSubject?: 'planos' | 'contacto';
  onClose: () => void;
}

export function CadRequestModal({
  isOpen,
  defaultSubject = 'planos',
  onClose,
}: CadRequestModalProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState<'DWG + PDF' | 'BIM / IFC' | 'Visita Técnica'>(
    defaultSubject === 'planos' ? 'DWG + PDF' : 'Visita Técnica'
  );
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFormat(defaultSubject === 'planos' ? 'DWG + PDF' : 'Visita Técnica');
    setSubmitted(false);
    setError(null);
  }, [defaultSubject, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Por favor ingrese su nombre completo y correo electrónico.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Ingrese un correo electrónico válido (ej. ingeniero@empresa.com).');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Solicitud de planos y contacto SEM Ingeniería"
      className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[580px] bg-white border border-borderLine p-6 md:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-borderLine">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-secondaryTxt block">
              SEM INGENIERÍA S.A.S. · BOGOTÁ D.C.
            </span>
            <h3 className="font-display text-2xl font-medium text-ink mt-1">
              {defaultSubject === 'planos'
                ? 'Solicitar Planos Constructivos Estándar'
                : 'Contacto Técnico · Programa Chingaza'}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Cerrar formulario"
            onClick={onClose}
            className="w-9 h-9 border border-borderLine flex items-center justify-center text-ink hover:bg-tenue transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 text-ink mx-auto" strokeWidth={1.5} />
            <div className="space-y-2">
              <h4 className="font-display text-xl font-medium text-ink">
                Solicitud registrada correctamente
              </h4>
              <p className="font-sans text-sm text-secondaryTxt max-w-md mx-auto leading-relaxed">
                Nuestro equipo de ingeniería enviará el paquete <strong className="text-ink">{format}</strong> y la ficha de homologación PNN Chingaza a <strong className="text-ink">{email}</strong>.
              </p>
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-ink text-white font-mono text-xs uppercase hover:bg-black transition-colors cursor-pointer"
              >
                Volver al proyecto
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-[11px] uppercase text-secondaryTxt block mb-1.5">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ing. Camilo Restrepo"
                  className="w-full px-3.5 py-2.5 border border-borderLine bg-white text-ink font-sans text-sm focus:outline-none focus:border-ink"
                  required
                />
              </div>
              <div>
                <label className="font-mono text-[11px] uppercase text-secondaryTxt block mb-1.5">
                  Entidad / Empresa
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Operador de Red / E.S.P."
                  className="w-full px-3.5 py-2.5 border border-borderLine bg-white text-ink font-sans text-sm focus:outline-none focus:border-ink"
                />
              </div>
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase text-secondaryTxt block mb-1.5">
                Correo electrónico *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@organizacion.com.co"
                className="w-full px-3.5 py-2.5 border border-borderLine bg-white text-ink font-sans text-sm focus:outline-none focus:border-ink"
                required
              />
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase text-secondaryTxt block mb-1.5">
                Documentación requerida
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['DWG + PDF', 'BIM / IFC', 'Visita Técnica'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFormat(opt)}
                    className={`py-2 px-3 font-mono text-[11px] uppercase border transition-colors cursor-pointer ${
                      format === opt
                        ? 'bg-ink text-white border-ink font-semibold'
                        : 'bg-surfaceLow text-ink border-borderLine hover:border-ink'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase text-secondaryTxt block mb-1.5">
                Sitio o consulta específica (opcional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej. Detalle de cimentación en pedestales para sitios S-04 y S-08, o unifilar 12 kV / 630 kVA."
                className="w-full px-3.5 py-2.5 border border-borderLine bg-white text-ink font-sans text-sm focus:outline-none focus:border-ink resize-none"
              />
            </div>

            {error && (
              <p className="font-mono text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                {error}
              </p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-secondaryTxt">
                Contacto directo: <a href="mailto:info@sem.com.co" className="text-ink underline">info@sem.com.co</a>
              </span>
              <button
                type="submit"
                className="px-6 py-3 bg-ink text-white font-mono text-xs uppercase tracking-wider hover:bg-accentYellow hover:text-ink transition-colors cursor-pointer font-semibold"
              >
                Enviar solicitud →
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
