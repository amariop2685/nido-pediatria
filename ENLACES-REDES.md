# Enlaces con UTM para redes

Úsalos tal cual: así Google Analytics distingue de dónde llega cada visita. La página `/enlaces/` es la de tipo "link in bio" (no aparece en Google).

| Dónde | Enlace |
|---|---|
| Bio de Instagram | `https://nidopediatria.cl/enlaces/?utm_source=instagram&utm_medium=bio&utm_campaign=perfil` |
| Bio de TikTok | `https://nidopediatria.cl/enlaces/?utm_source=tiktok&utm_medium=bio&utm_campaign=perfil` |
| Sitio web de la página de Facebook | `https://nidopediatria.cl/?utm_source=facebook&utm_medium=perfil&utm_campaign=perfil` |
| Sticker de enlace en historias de Instagram | `https://nidopediatria.cl/?utm_source=instagram&utm_medium=historia&utm_campaign=historias` |
| Publicaciones de Facebook | `https://nidopediatria.cl/?utm_source=facebook&utm_medium=publicacion&utm_campaign=organico` |
| Perfil de WhatsApp Business | `https://nidopediatria.cl/?utm_source=whatsapp&utm_medium=perfil&utm_campaign=perfil` |
| Google Business Profile (campo "Sitio web") | `https://nidopediatria.cl/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |

## Enlaces directos a un servicio

Para una historia o publicación sobre un tema concreto, cambia la ruta y el `utm_campaign`:

```
https://nidopediatria.cl/servicios/control-sano-a-domicilio/?utm_source=instagram&utm_medium=historia&utm_campaign=control_sano
https://nidopediatria.cl/servicios/nutricion-infantil/?utm_source=instagram&utm_medium=historia&utm_campaign=nutricion
```

**Para campañas pagadas en Meta o TikTok, enlaza a Inicio, `/la-doctora/` o `/zona-de-atencion/`**, no a las páginas de servicio. Por las políticas de Meta para salud, los píxeles no se cargan en las páginas de servicio, así que esas visitas no se medirían como conversión.

## Reglas

- Todo en minúsculas, sin acentos ni espacios (usa `_`).
- No pongas nunca un diagnóstico, una condición ni datos del niño en un `utm_*`.
