// Cada foto .webp de chingaza-media tiene dos tamaños: nombre.webp (hasta 2560 px) y nombre-1280.webp.
// El navegador elige el que necesita: el celular baja la de 1280 px y el computador la grande.
export function srcSetDe(src: string): string | undefined {
  if (!src.endsWith('.webp')) return undefined;
  return `${src.replace(/\.webp$/, '-1280.webp')} 1280w, ${src} 2560w`;
}
