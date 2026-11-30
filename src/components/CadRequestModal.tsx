import { useEffect, useState } from 'react';
import { X, Mail, MessageCircle } from 'lucide-react';
import {
  CONTACTO,
  buildMailtoHref,
  buildWhatsappHref,
} from '../data/contacto';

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
  const [format, setFormat] = useState<'DWG + PDF' | 'BIM / IFC' | 'Visita Técnica'>(
    defaultSubject === 'planos' ? 'DWG + PDF' : 'Visita Técnica'
  );
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setFormat(defaultSubject === 'planos' ? 'DWG + PDF' : 'Visita Técnica');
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

  const mailtoHref = buildMailtoHref({
    nombre: name,
    empresa: organization,
    formato: format,
    mensaje: notes,
  });

  const whatsappHref = buildWhatsappHref({
    nombre: name,
    empresa: organization,
    mensaje: notes,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Solicitud de planos y contacto SEM Ingeniería"
      className="fixed inset-0 z-[70] bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[580px] bg-white border border-borderLine p-6 md:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-borderLine">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-secondaryTxt block">
              {CONTACTO.empresa.toUpperCase()} · MOSQUERA, COLOMBIA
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

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="font-mono text-[11px] uppercase text-secondaryTxt block mb-1.5"
              >
                Nombre
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ing. Camilo Restrepo"
                className="w-full px-3.5 py-2.5 border border-borderLine bg-white text-ink font-sans text-sm focus:outline-none focus:border-ink"
              />
            </div>
            <div>
              <label
                htmlFor="contact-org"
                className="font-mono text-[11px] uppercase text-secondaryTxt block mb-1.5"
              >
                Empresa / Entidad
              </label>
              <input
                id="contact-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Operador de Red / E.S.P."
                className="w-full px-3.5 py-2.5 border border-borderLine bg-white text-ink font-sans text-sm focus:outline-none focus:border-ink"
              />
            </div>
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
            <label
              htmlFor="contact-notes"
              className="font-mono text-[11px] uppercase text-secondaryTxt block mb-1.5"
            >
              Mensaje
            </label>
            <textarea
              id="contact-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej. Detalle de cimentación en pedestales para sitios S-04 y S-08, o unifilar 12 kV / 630 kVA."
              className="w-full px-3.5 py-2.5 border border-borderLine bg-white text-ink font-sans text-sm focus:outline-none focus:border-ink resize-none"
            />
          </div>

          <div className="pt-2 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={mailtoHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-ink text-white font-mono text-xs uppercase tracking-wider hover:bg-accentYellow hover:text-ink transition-colors font-semibold text-center"
              >
                <Mail className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>Enviar por correo →</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-white text-ink border border-ink font-mono text-xs uppercase tracking-wider hover:bg-ink hover:text-white transition-colors font-semibold text-center"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-borderLine font-mono text-[11px] text-secondaryTxt">
              <a
                href={CONTACTO.correoHref}
                className="text-ink underline underline-offset-4 hover:text-secondaryTxt break-all"
              >
                {CONTACTO.correo}
              </a>
              <a
                href={CONTACTO.telefonoHref}
                className="text-ink underline underline-offset-4 hover:text-secondaryTxt tabular-nums shrink-0"
              >
                {CONTACTO.telefonoDisplay}
              </a>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
