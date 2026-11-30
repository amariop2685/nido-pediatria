import { site, pendiente } from "../config/site";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Ruta interna compatible con dominio propio y con base /<repo>. Siempre con barra final. */
export function url(path = "/"): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const [p, hash] = path.split("#");
  let limpio = p.startsWith("/") ? p : `/${p}`;
  if (!limpio.endsWith("/") && !/\.[a-z0-9]+$/i.test(limpio)) limpio += "/";
  return `${BASE}${limpio}${hash ? `#${hash}` : ""}`;
}

/** URL absoluta canónica (siempre en el dominio principal). */
export function absoluta(path = "/"): string {
  return new URL(url(path).replace(BASE, "") || "/", site.dominio).href;
}

/** Enlace a WhatsApp con mensaje según el origen. Si falta el número, devuelve un ancla pendiente. */
export function whatsappUrl(mensaje: string = site.whatsappMensaje): string {
  if (pendiente(site.whatsapp)) return "#pendiente-whatsapp";
  return `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
}

/** Enlace a la agenda online, con UTM solo si la agenda los acepta. */
export function agendaUrl(seccion: string): string {
  if (pendiente(site.agendaUrl)) return "#pendiente-agenda";
  if (!site.agendaAceptaUtm) return site.agendaUrl;
  const u = new URL(site.agendaUrl);
  u.searchParams.set("utm_source", "web");
  u.searchParams.set("utm_medium", "boton");
  u.searchParams.set("utm_campaign", seccion);
  return u.href;
}

export const telefonoUrl = () => (pendiente(site.whatsapp) ? "#pendiente-telefono" : `tel:+${site.whatsapp.replace(/\D/g, "")}`);

export const telefonoVisible = () => {
  if (pendiente(site.whatsapp)) return null;
  const n = site.whatsapp.replace(/\D/g, "");
  return `+${n.slice(0, 2)} ${n.slice(2, 3)} ${n.slice(3, 7)} ${n.slice(7)}`;
};

export const redesActivas = () =>
  (Object.entries(site.redes) as [keyof typeof site.redes, string][])
    .filter(([, v]) => !pendiente(v))
    .map(([red, href]) => ({ red, href }));

export const comunasTexto = () => {
  const c = site.comunas;
  return c.length > 1 ? `${c.slice(0, -1).join(", ")} y ${c[c.length - 1]}` : c[0];
};
