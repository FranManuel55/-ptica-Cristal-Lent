export const siteConfig = {
  name: 'Óptica Cristal Lent',
  description: 'Tu óptica de confianza en Mendoza. Lentes de prescripción, sunglasses, control de visión y más.',
  url: 'https://optica_cristal_lent.com',
  
  whatsapp: {
    // PLACEHOLDER: Reemplazar con el número real de WhatsApp
    number: '5492610000000',
    message: 'Hola! Vi su web y me gustaría obtener más información.',
    get link() {
      return `https://wa.me/${this.number}?text=${encodeURIComponent(this.message)}`;
    }
  },

  email: 'contacto@optica_cristal_lent.com',
  
  locations: [
    {
      name: 'Sucursal Ciudad',
      address: '9 de Julio 1062, Ciudad, Mendoza, Argentina',
      coordinates: { lat: -32.890831, lng: -68.8409619 },
      phone: '+54 9 261 000 0000',
    },
    {
      name: 'Sucursal Maipú',
      address: 'Mariano Moreno esquina Independencia, Maipú, Mendoza, Argentina',
      coordinates: { lat: -33.005714, lng: -68.6540344 },
      phone: '+54 9 261 000 0000',
    }
  ],

  social: {
    instagram: 'https://www.instagram.com/optica_cristal_lent/',
    facebook: 'https://www.facebook.com/people/Óptica-Cristal-Lent/100063505213437/',
  },

  // PLACEHOLDER: Rating real de Google Maps
  googleRating: 4.8,
  reviewCount: 127,

  businessHours: {
    monday: '9:00 - 13:00, 16:00 - 20:00',
    tuesday: '9:00 - 13:00, 16:00 - 20:00',
    wednesday: '9:00 - 13:00, 16:00 - 20:00',
    thursday: '9:00 - 13:00, 16:00 - 20:00',
    friday: '9:00 - 13:00, 16:00 - 20:00',
    saturday: '9:00 - 13:00',
    sunday: 'Cerrado',
  },

  // PLACEHOLDER: Meta Pixel, GA4, GTM
  analytics: {
    ga4: 'G-XXXXXXXXXX',
    metaPixel: '000000000000000',
    gtm: 'GTM-XXXXXXX',
  }
};

export type SiteConfig = typeof siteConfig;