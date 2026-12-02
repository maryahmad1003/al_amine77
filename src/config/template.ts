/**
 * Configuration centrale du template de l'affiche.
 * Toutes les coordonnées de génération sont définies ici.
 * Aucune coordonnée ne doit être codée en dur ailleurs dans l'application.
 */

export const TEMPLATE_CONFIG = {
  /** Image de fond officielle (affiche complète, non modifiable) */
  background: "/assets/image.png",

  /** Dimensions natives de l'image de fond (px) */
  width: 591,
  height: 780,

  /** Zone circulaire réservée à la photo de l'utilisateur (coordonnées en px, base = width/height ci-dessus) */
  circle: {
    centerX: 181,
    centerY: 609,
    radius: 119,
  },

  /** La photo remplit le cercle sans marge blanche */
  safeInset: 0,
  /** Petit débord sous le contour pour masquer les franges dues au recadrage (px) */
  photoBleed: 2,

  /** Qualité d'export du PNG final */
  export: {
    mimeType: "image/png" as const,
    quality: 1,
    fileName: "ndioukeul_baye_cheikh_ahmed_tidiane_sy_al_amine.png",
  },
} as const;

export const EVENT_INFO = {
  editionLabel: "4ème édition",
  editionTitle: "Ndioukeul",
  eventName: "Ndioukeul Baye Cheikh Ahmed Tidiane Sy Al Amine",
  eventNameSecondary: "Baye Cheikh Ahmed Tidiane Sy Al Amine",
  date: "Samedi 12 décembre 2026",
  location: "Keur Massar Mtoa, côté terminus 71",
  time: "À partir de 18h",
  ctaText: "J'y serai",
  contactPhones: ["771998467", "776419201"],
  organizer: "Nouroul Bassare",
} as const;

/** Coordonnées relatives (en % de la largeur/hauteur du cercle) utilisées par le recadreur */
export const CROPPER_CONFIG = {
  cropShape: "round" as const,
  minZoom: 1,
  maxZoom: 3,
  zoomStep: 0.05,
  aspect: 1,
};

export const WHATSAPP_SHARE = {
  baseUrl: "https://wa.me/",
  defaultMessage: `Je serai présent(e) à la ${EVENT_INFO.editionLabel} ${EVENT_INFO.eventName} à ${EVENT_INFO.location} ! 🎉`,
};
