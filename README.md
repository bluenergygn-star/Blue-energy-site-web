# blue energy · site vitrine

Site d'une page, conforme à la maquette « Landing page » : accueil, promesse (Livré. Pesé. Sécurisé.), quatre étapes, application, dépôts, prix, questions, appel à l'action, pied de page.

Fichiers statiques sans dépendance (HTML, CSS, JavaScript) : ils s'hébergent partout.

## Avant la mise en ligne : `config.js`

Renseignez vos coordonnées dans `config.js`. Tant qu'un champ est vide, l'élément correspondant est masqué (aucun « [NUMÉRO] » n'apparaît sur le site).

| Champ | Effet sur le site |
|---|---|
| `whatsapp` | lien « Commandez sur WhatsApp », bouton « Commander », pied de page (format : `224620000000`) |
| `emergencyPhone` | « Appelez le … » dans l'encadré fuite de gaz (sinon, consignes de sécurité) |
| `email`, `rccm` | pied de page |
| `appStoreUrl`, `playStoreUrl` | boutons des stores (sinon, message « l'application arrive bientôt ») |
| `facebook`, `instagram`, `tiktok` | icônes « Suivez-nous » |

## Données en direct

Le site lit dans Supabase, en lecture publique :
- les **prix homologués** et les **consignes** (table `prices`), modifiables depuis le dashboard (Dépôts et stock → Prix homologués) ;
- la **liste des dépôts** avec leur stock de 6 kg et 12,5 kg (vue `v_sites`).

Si Supabase ne répond pas, le site affiche les valeurs par défaut.

## Mise en ligne

Déposez le contenu du dossier chez n'importe quel hébergeur de site statique :
- **Netlify** ou **Vercel** : glisser-déposer le dossier ;
- **hébergement classique** (cPanel, FTP) : envoyer les fichiers dans `public_html`.

Pour tester sur l'ordinateur, double-cliquez sur `index.html`.
