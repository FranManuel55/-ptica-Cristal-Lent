# Óptica Cristal Lent - Landing Page

Landing page de alta conversión para Óptica Cristal Lent, desarrollada con Astro 4+ y Tailwind CSS.

## 🚀 Inicio rápido

```bash
npm install
npm run dev
```

Visita `http://localhost:4321` para ver el sitio en desarrollo.

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── layout/       # Navbar, Footer, FloatingWhatsApp, BackToTop
│   ├── sections/     # Hero, Features, About, Services, Gallery, Reviews, FAQ, Contact, CTAFinal
│   └── ui/           # Button, Card, Container, Heading
├── content/
│   ├── reviews/      # Reseñas de Google Maps (JSON)
│   ├── faq/          # Preguntas frecuentes (JSON)
│   └── services/     # Servicios (JSON)
├── data/
│   └── siteConfig.ts # Configuración centralizada
├── layouts/
│   └── Layout.astro  # Layout principal con SEO
├── pages/
│   └── index.astro   # Página principal
└── styles/
    └── globals.css   # Estilos globales y componentes Tailwind
```

## 🔧 Personalización

### Datos de contacto y WhatsApp

Editar `src/data/siteConfig.ts`:

```typescript
whatsapp: {
  number: '5492610000000',  // Tu número real
  message: 'Hola! Vi su web...',
},
email: 'tu@email.com',
locations: [
  {
    name: 'Sucursal Ciudad',
    address: 'Dirección completa',
    coordinates: { lat: -32.890831, lng: -68.8409619 },
    phone: '+54 9 261 000 0000',
  },
],
googleRating: 4.8,
reviewCount: 127,
```

### Logo

Reemplazar placeholder en:
- `src/components/layout/Navbar.astro` (línea con "PLACEHOLDER: Logo")
- `src/components/layout/Footer.astro`

### Imágenes

- **Hero:** Editar `src/components/sections/Hero.astro`
- **Galería:** Editar `src/components/sections/Gallery.astro`
- **Sobre nosotros:** Editar `src/components/sections/About.astro`

### Reseñas de Google

Editar los archivos en `src/content/reviews/*.json` con reseñas reales.

### FAQ

Editar los archivos en `src/content/faq/*.json` con las preguntas reales.

### Servicios

Editar los archivos en `src/content/services/*.json` con los servicios reales.

### Colores y tipografía

Editar `tailwind.config.mjs` para cambiar colores, fuentes o animaciones.

## 🎨 Paleta de colores

| Color | Hex | Uso |
|-------|-----|-----|
| Primary | `#dfeaf4` | Fondos claros, secciones alternadas |
| Secondary | `#415286` | Textos principales, footer |
| Accent | `#91c0b9` | CTAs, elementos destacados |

## 🚀 Deploy

### Vercel

```bash
npm run build
```

Subir la carpeta `dist` a Vercel o conectar el repositorio.

### Netlify

```bash
npm run build
```

Subir la carpeta `dist` a Netlify.

## 📊 SEO y Analytics

El layout incluye:
- Meta tags Open Graph y Twitter Cards
- JSON-LD LocalBusiness (verificar coordenadas y horarios)
- Sitemap automático (`/sitemap-index.xml`)

### Google Analytics 4

Configurar en `src/data/siteConfig.ts`:
```typescript
analytics: {
  ga4: 'G-XXXXXXXXXX',
}
```

### Meta Pixel

Agregar el script del Pixel en `src/layouts/Layout.astro`.

## ✅ Checklist antes de producción

- [ ] Reemplazar número de WhatsApp real
- [ ] Reemplazar email real
- [ ] Actualizar coordenadas de Google Maps
- [ ] Agregar logo de la óptica
- [ ] Agregar fotos reales (hero, galería, about)
- [ ] Actualizar reseñas con datos reales
- [ ] Actualizar FAQ con preguntas reales
- [ ] Configurar GA4 y Meta Pixel
- [ ] Verificar rating y cantidad de reseñas en Google