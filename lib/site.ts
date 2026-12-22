export const SITE = {
  nombre: "La Marcelina Cabañas",
  telefono: "011 7135-6476",
  // Formato internacional de celular argentino (54 9 + área sin el 0).
  whatsapp: "5491171356476",
  direccion: "Calle 35, entre 1 y 2, Laguna de Lobos, Lobos, Buenos Aires (7240)",
  instagram: "https://www.instagram.com/lamarcelina_lobos/",
  facebook: "https://www.facebook.com/lamarcelinalobos/",
};

export const whatsappUrl = (mensaje: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensaje)}`;
