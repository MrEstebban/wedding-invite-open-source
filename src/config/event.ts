/**
 * Todo el contenido editable de la invitación vive aquí.
 * Cambia textos, fechas, lugares e imágenes sin tocar los componentes.
 * Las fechas usan ISO 8601 con zona horaria explícita para evitar sorpresas en el servidor.
 */

export type IconName = "kingdomHall" | "glasses";

export interface Venue {
  icon: IconName;
  time: string;
  title: string;
  place: string;
  address: string;
  mapUrl: string;
}

export interface EventConfig {
  locale: string;
  timeZone: string;
  couple: { partner1: string; partner2: string };
  /** Fecha y hora de la conferencia bíblica. */
  date: string;
  /** Último momento en que los invitados pueden confirmar o cambiar su respuesta. */
  rsvpDeadline: string;
  music: { src: string };
  images: { hero: string; quote: string, quote_2: string };
  quote: { text: string; author?: string };
  parents: { title: string; names: string[] }[];
  venues: Venue[];
  dressCode?: {
    title: string;
    note: string;
    reservedColors: { text: string; swatches: string[] };
    women: { label: string; image: string };
    men: { label: string; image: string };
  };
}

export const event: EventConfig = {
  locale: "es-CO",
  timeZone: "America/Bogota",
  couple: { partner1: "Tefy", partner2: "Mario" },
  date: "2027-01-23T20:00:00-06:00",
  rsvpDeadline: "2026-12-25T23:59:59-06:00",
  music: { src: "/audio/song.mpeg" },
  images: {
    hero: "/images/Foto_portada.jpg",
    quote: "/images/Frase_principal.jpg",
    quote_2: "/images/imagen_Texto_biblico.png",
  },
  quote: {
    text: "Cuando te das cuenta de que quieres pasar el resto de tu vida con alguien, deseas que el resto de tu vida comience cuanto antes.",
  },
  parents: [
    { title: "Padres de la novia", names: ["María López Hernández", "José Ramírez Torres"] },
    { title: "Padres del novio", names: ["Laura Gutiérrez Soto", "Miguel Ángel Díaz Ruiz"] },
  ],
  venues: [
    {
      icon: "kingdomHall",
      time: "02:00 pm",
      title: "Conferencia Bíblica",
      place: "Salón del Reino de los Testigos de Jehová",
      address: "Cl. 16 # 12A-03, Duitama, Boyacá",
      mapUrl: "https://maps.app.goo.gl/3566i6a7C4rEouUh8",
    },
    {
      icon: "glasses",
      time: "05:00 pm",
      title: "Recepción",
      place: "Por confirmar",
      address: "Por confirmar",
      mapUrl: "",
    },
  ],
  dressCode: {
    title: "Código de vestimenta",
    note: "Nos reservamos el blanco para la novia y el morado para el novio.",
    reservedColors: {
      text: "Te pedimos evitar el morado, el amarillo y cualquiera de sus tonos derivados.",
      swatches: ["#fff", "#4f2d7f", "#8c6bb8", "#bdb0d0", "#e5b62e", "#f7c932", "#fceea8"],
    },
    women: { label: "Mujeres: Vestido de cóctel (a la rodilla) o vestido de gala", image: "/images/dress-women3.png" },
    men: { label: "Hombres: traje, corbata opcional", image: "/images/dress-man.png" },
  },
};

export const coupleNames = `${event.couple.partner1} & ${event.couple.partner2}`;
