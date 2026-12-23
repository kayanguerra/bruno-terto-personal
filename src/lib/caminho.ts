/** Endereço interno que funciona na raiz do domínio e em subpasta (GitHub Pages). */
export const caminho = (rota = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + rota;
