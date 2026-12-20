# Guide de mise en ligne gratuite : Pantheon.io (WordPress) + Vercel (Next.js)

Ce guide explique comment déployer votre site paroissial gratuitement avec **Pantheon.io** pour l'administration WordPress et **Vercel** pour le site public Next.js.

---

## Étape 1 — Mettre WordPress en ligne sur Pantheon.io (Sandbox gratuit)

1. Connectez-vous sur [https://dashboard.pantheon.io](https://dashboard.pantheon.io).
2. Cliquez sur **Create New Site** → choisissez **WordPress** → nommez votre site (ex. `paroisse-amadahome`) → terminez la création de l'environnement **Dev**.
3. Dans l'onglet **Dev** de Pantheon, passez temporairement **Connection Mode** sur **SFTP** (pour pouvoir installer le thème et les plugins depuis l'interface WordPress).
4. Ouvrez **Visit Development Site** et terminez l'installation initiale de WordPress (choisissez le français et un mot de passe solide).
5. Dans l'administration WordPress de Pantheon (`https://dev-VOTRE-SITE.pantheonsite.io/wp-admin`) :
   - Allez dans **Extensions → Ajouter** et installez + activez ces 3 extensions :
     1. **WPGraphQL**
     2. **Advanced Custom Fields (ACF)**
     3. **WPGraphQL for ACF**
   - Allez dans **Apparence → Thèmes → Ajouter → Téléverser un thème**, choisissez le fichier local `deploy-exports/paroisse-headless-theme.zip`, installez-le puis **Activez** le thème **Paroisse Headless**.
   - Allez dans **Réglages → Permaliens**, sélectionnez **Titre de la publication** puis cliquez sur **Enregistrer** (indispensable pour que `/graphql` fonctionne).
6. *(Optionnel — importer vos données locales déjà créées)* :
   - Dans Pantheon (**Dev → Database / Files → Import**), importez `deploy-exports/paroisse-wordpress-db.sql` (Database) et `deploy-exports/paroisse-uploads.zip` (Files), ou ressaisissez directement les prêtres/communautés dans WordPress.
   - Si vous importez la base `.sql`, pensez à vérifier que l'URL du site dans **Réglages → Général** reste bien `https://dev-VOTRE-SITE.pantheonsite.io`.
7. Dans Pantheon (**Dev → Code**), cliquez sur **Commit** pour sauvegarder le thème et les plugins ajoutés en SFTP, puis repassez en mode **Git**.
8. Vérifiez que GraphQL répond en ouvrant :
   `https://dev-VOTRE-SITE.pantheonsite.io/graphql`

---

## Étape 2 — Pousser le code sur GitHub

Créez un nouveau dépôt vide sur [https://github.com/new](https://github.com/new) (ex. `paroisse-amadahome`), puis lancez dans ce dossier :

```powershell
git remote add origin https://github.com/VOTRE_COMPTE/paroisse-amadahome.git
git push -u origin main
```

---

## Étape 3 — Déployer le site public sur Vercel (gratuit)

1. Allez sur [https://vercel.com/new](https://vercel.com/new) et importez votre dépôt GitHub `paroisse-amadahome`.
2. Réglez **Root Directory** sur : `frontend`
3. Ajoutez les **Environment Variables** :
   - `WORDPRESS_API_URL` = `https://dev-VOTRE-SITE.pantheonsite.io/graphql`
   - `WORDPRESS_REVALIDATE_SECONDS` = `300`
   - *(Optionnel)* `NEXT_PUBLIC_YOUTUBE_LIVE_URL` = lien de votre direct YouTube
   - *(Optionnel)* `CONTACT_WEBHOOK_URL` = lien Formspree/webhook pour recevoir les messages de contact
4. Cliquez sur **Deploy** !

Votre site public sera en ligne en HTTPS (`https://paroisse-amadahome.vercel.app`) et se mettra automatiquement à jour à chaque modification dans WordPress (toutes les 5 minutes max).
