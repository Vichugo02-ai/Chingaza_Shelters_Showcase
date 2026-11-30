export const CONTACTO = {
  empresa: 'SEM Ingeniería S.A.S.',
  telefonoDisplay: '+57 314 206 34 35',
  telefonoHref: 'tel:+573142063435',
  whatsappHref: 'https://wa.me/573142063435',
  correo: 'asistente.comercial@semingenieria.com.co',
  correoHref: 'mailto:asistente.comercial@semingenieria.com.co',
  direccion: 'Calle 7 Cr 13a-81, Mosquera, Colombia',
  mapaHref: 'https://maps.app.goo.gl/KKDTsmXnemeyxj188',
  linkedinHref: 'https://co.linkedin.com/company/sem-ingenier%C3%ADa-sas',
  sitioWebDisplay: 'semingenieria.com.co',
  sitioWebHref: 'https://semingenieria.com.co/',
  asuntoCorreo: 'Programa 19 shelters Chingaza',
} as const;

export function buildMailtoHref(params: {
  nombre?: string;
  empresa?: string;
  mensaje?: string;
  formato?: string;
}): string {
  const lines = [
    params.nombre?.trim() ? `Nombre: ${params.nombre.trim()}` : null,
    params.empresa?.trim() ? `Empresa: ${params.empresa.trim()}` : null,
    params.formato?.trim() ? `Documentación de interés: ${params.formato.trim()}` : null,
    params.mensaje?.trim() ? `\nMensaje:\n${params.mensaje.trim()}` : null,
  ].filter(Boolean);

  const subject = encodeURIComponent(CONTACTO.asuntoCorreo);
  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:${CONTACTO.correo}?subject=${subject}${body ? `&body=${body}` : ''}`;
}

export function buildWhatsappHref(params: {
  nombre?: string;
  empresa?: string;
  mensaje?: string;
}): string {
  const parts = [
    `Hola SEM Ingeniería, escribo por el ${CONTACTO.asuntoCorreo}.`,
    params.nombre?.trim() ? `Nombre: ${params.nombre.trim()}.` : null,
    params.empresa?.trim() ? `Empresa: ${params.empresa.trim()}.` : null,
    params.mensaje?.trim() ? params.mensaje.trim() : null,
  ].filter(Boolean);

  return `${CONTACTO.whatsappHref}?text=${encodeURIComponent(parts.join(' '))}`;
}
