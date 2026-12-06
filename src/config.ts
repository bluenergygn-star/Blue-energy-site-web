/*
 * blue energy · réglages du site
 * Un champ vide masque l'élément correspondant (bouton, lien, ligne de pied de page).
 */
export const SITE = {
  // Numéro WhatsApp Business, format international sans + ni espaces
  whatsapp: "224627552943",
  // Numéro d'urgence fuite affiché sur le site (ex. "+224 620 00 00 00")
  emergencyPhone: "",
  email: "bluenergygn@gmail.com",
  rccm: "",
  // Liens des stores (vides tant que l'application n'est pas publiée)
  appStoreUrl: "",
  playStoreUrl: "",
  facebook: "",
  instagram: "",
  tiktok: "",
};

/** Base Supabase : prix et dépôts lus en direct (lecture publique). */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://igishvuawizdccavbtwx.supabase.co";
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "sb_publishable_t_8gCw8tWY74hW2oCMPiNA_Ezb9Cnf3";

export function displayPhone(p: string): string {
  const d = p.replace(/\D/g, "");
  if (d.startsWith("224") && d.length === 12) {
    return `+224 ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8, 10)} ${d.slice(10)}`;
  }
  return p;
}

export const WHATSAPP_URL = SITE.whatsapp
  ? `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Bonjour blue energy, je voudrais commander du gaz.")}`
  : "";
