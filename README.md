# blue energy · site vitrine (Next.js)

Site d'une page conforme à la maquette « Landing page ». Next.js 15, sans autre dépendance.

Les **prix homologués**, les **consignes** et la **liste des dépôts avec leur stock** sont lus dans Supabase côté serveur. La page est régénérée toutes les 5 minutes : un prix changé dans le dashboard apparaît sur le site 5 minutes plus tard au plus. Si Supabase ne répond pas, le site affiche les valeurs par défaut.

## Lancer en local

Prérequis : Node.js 18.18 ou plus récent.

```bash
cd site_web_nextjs
npm install
npm run dev        # http://localhost:3000
```

## Vos coordonnées : `src/config.ts`

| Champ | Effet |
|---|---|
| `whatsapp` | « Commandez sur WhatsApp », bouton « Commander », pied de page (déjà rempli : 224627552943) |
| `email` | pied de page (déjà rempli : bluenergygn@gmail.com) |
| `emergencyPhone` | « Appelez le … » dans l'encadré fuite de gaz |
| `rccm` | pied de page |
| `appStoreUrl`, `playStoreUrl` | boutons des stores (sinon : « l'application arrive bientôt ») |
| `facebook`, `instagram`, `tiktok` | colonne « Suivez-nous » (masquée si tout est vide) |

Un champ vide masque l'élément : aucun « [NUMÉRO] » n'apparaît.

## Mise en ligne sur Vercel

1. Mettez le dossier sur GitHub, puis importez-le sur vercel.com (ou `npx vercel` dans le dossier).
2. Ajoutez les variables d'environnement `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` (valeurs dans `.env.local`).
3. Déployez, puis reliez votre nom de domaine dans les réglages du projet Vercel.

## Structure

```
src/app/page.tsx        la page (sections, chargement des prix et des dépôts)
src/app/layout.tsx      titre, description, polices
src/app/globals.css     styles
src/components/         menu, étapes, questions, boutons des stores, illustration
src/lib/data.ts         lecture Supabase
src/config.ts           vos coordonnées
public/img/             écrans de l'application, logo
```
"# Blue-energy-site-web" 
