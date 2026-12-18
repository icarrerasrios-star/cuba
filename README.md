# Actualités de Cuba — mode d'emploi

Un site d'articles et de nouvelles sur Cuba, en **français, anglais et espagnol**,
avec un **éditeur en ligne** pour écrire et publier depuis le navigateur.

- Technique : Next.js 16 + TypeScript + Tailwind CSS
- Contenu : fichiers Markdown dans `content/fr/`, `content/en/`, `content/es/`
- Éditeur : Sveltia CMS, page `/admin`
- Hébergement visé : Vercel (gratuit) + votre nom de domaine

---

## 1. Où sont rangés les articles ? (il n'y a pas de base de données)

C'est la question importante, alors voici la réponse en clair.

Chaque article est **un fichier texte**. Ces fichiers vivent dans votre **dépôt
GitHub**, qui est à la fois le coffre-fort et l'historique du site.

```
Vous écrivez dans /admin  →  l'éditeur enregistre le fichier sur GitHub
                          →  Vercel le voit et refabrique le site
                          →  en ligne 1 à 2 minutes plus tard
```

Ce que cela veut dire concrètement :

- **Rien ne se perd.** GitHub garde chaque version de chaque article. Une
  suppression accidentelle se rattrape.
- **Rien à sauvegarder.** Le dossier sur votre ordinateur, GitHub et Vercel ont
  chacun une copie complète.
- **Rien à entretenir.** Pas de base de données à mettre à jour, pas de serveur à
  surveiller, pas de faille de sécurité à corriger dans un panneau d'administration.
- **Vous n'êtes prisonnière de personne.** Si Vercel ou GitHub cessaient de vous
  convenir, vos articles restent de simples fichiers `.md`, lisibles partout.

La contrepartie : les articles ne sont pas « en direct ». Entre le moment où vous
cliquez sur Publier et celui où le texte est visible, il s'écoule **une à deux
minutes**, le temps que le site soit refabriqué.

> **Vous publiez sous le couvert de l'anonymat ?** Lisez
> [ANONYMAT.md](ANONYMAT.md) **avant** de créer les comptes de l'étape 3 : le
> compte GitHub et le nom de domaine se choisissent différemment, et c'est
> difficile à rattraper après coup.

---

## 2. Ce qu'il faut pour être en ligne

| Quoi | Pourquoi | Coût |
| --- | --- | --- |
| Compte **GitHub** | Range les articles et les images | Gratuit |
| Compte **Vercel** | Fabrique et sert le site au public | Gratuit |
| **Nom de domaine** | `actualites-cuba.com` au lieu de `…vercel.app` | ~20 à 25 $ CA par an |

Pas d'autre frais. Le certificat de sécurité (le cadenas `https`) est fourni et
renouvelé automatiquement par Vercel.

> **À savoir :** l'offre gratuite de Vercel (« Hobby ») est réservée à un usage
> **non commercial**. Si le site affiche un jour de la publicité ou vend quoi que
> ce soit, il faudra passer à l'offre payante (environ 20 $ US par mois).

---

## 3. Mise en ligne, étape par étape

### a) Mettre le projet sur GitHub

1. Créez un compte sur <https://github.com>.
2. Créez un dépôt **privé** vide, nommé par exemple `actualites-cuba`.
3. Dans PowerShell, ouvert sur le dossier du projet :

```powershell
cd C:\Users\USER\Downloads\news-pays; git add .; git commit -m "Premier jet du site"
```

Puis recopiez les deux lignes que GitHub affiche à l'écran
(`git remote add origin …` et `git push -u origin main`).

### b) Publier sur Vercel

1. Créez un compte sur <https://vercel.com>, **en vous connectant avec GitHub**.
2. **Add New → Project**, choisissez le dépôt, cliquez **Deploy**.
   Vercel reconnaît Next.js tout seul : ne touchez à aucun réglage.

Une minute plus tard le site est en ligne, à une adresse du type
`actualites-cuba.vercel.app`.

### c) Brancher votre nom de domaine

1. Achetez le domaine où vous voulez (Namecheap, OVH, Hover, Google Domains…).
   Vous l'achetez vous-même : je ne fais aucun achat à votre place.
2. Dans Vercel : **Settings → Domains → Add**, tapez votre domaine.
3. Vercel affiche deux ou trois lignes de réglage (`A`, `CNAME`). Recopiez-les
   telles quelles dans l'espace « DNS » du vendeur du domaine.
4. Comptez de 10 minutes à quelques heures pour que ça prenne effet.

### d) Dernier réglage

Ouvrez `site.config.ts` et remplacez la ligne `url:` par votre vraie adresse :

```ts
url: "https://actualites-cuba.com",
```

Sans ça, les aperçus de partage sur Facebook et WhatsApp pointeront au mauvais
endroit. Puis renvoyez le tout :

```powershell
git add .; git commit -m "Adresse du site"; git push
```

---

## 4. Brancher l'éditeur en ligne (`/admin`)

À faire **une seule fois**, après la mise en ligne.

### a) Indiquer votre dépôt

Dans `public/admin/config.yml`, à la ligne `repo:` :

```yaml
repo: VOTRE-COMPTE/actualites-cuba
```

(votre nom d'utilisateur GitHub, une barre oblique, le nom du dépôt)

### b) Créer votre clé d'accès

1. Sur GitHub : **Settings → Developer settings → Personal access tokens →
   Fine-grained tokens → Generate new token**.
2. **Repository access** : seulement le dépôt du site.
3. **Permissions → Repository permissions → Contents : Read and write**.
4. Choisissez une date d'expiration (un an, par exemple) et générez.
5. **Copiez la clé tout de suite** : GitHub ne la réaffichera jamais.

> Cette clé vaut un mot de passe. Conservez-la dans votre gestionnaire de mots de
> passe, ne l'envoyez par courriel à personne, et ne la mettez jamais dans un
> fichier du projet. Si vous la perdez ou la divulguez, supprimez-la sur GitHub et
> générez-en une autre : rien d'autre n'est à refaire.

### c) Se connecter

Allez sur `votre-domaine.com/admin`, cliquez **Se connecter avec un jeton d'accès**
et collez la clé. Le navigateur s'en souvient : c'est à faire une fois par
appareil.

---

## 5. Écrire un article

### Avec l'éditeur (le plus simple)

Rendez-vous sur `/admin`. En local pendant les essais :
<http://localhost:3000/admin/index.html>.

À gauche, trois collections : **Articles (français)**, **Articles (English)**,
**Artículos (español)**. Cliquez sur l'une d'elles, puis sur **Nouveau**.

Le formulaire demande : titre, date, rubrique, résumé, image, description de
l'image, auteur, puis le texte avec une barre d'outils (gras, italique, liens,
images). Cliquez sur **Enregistrer** : l'article part sur GitHub et le site se
refait tout seul.

> **Important :** l'éditeur enregistre chaque langue séparément. Un article écrit
> en français n'apparaît pas automatiquement en espagnol — il faut le créer dans
> chaque collection où vous le voulez.

**Pour écrire depuis votre ordinateur sans rien mettre en ligne :** ouvrez
<http://localhost:3000/admin/index.html> dans **Chrome ou Edge** et cliquez
**Travailler avec un dépôt local**, puis choisissez le dossier du projet.
L'éditeur écrit alors directement dans vos fichiers, sans compte ni connexion.
(Firefox et Safari ne savent pas faire cela.)

### Avec les fichiers (si vous préférez)

Un article = un fichier `.md` dans `content/fr/`, `content/en/` ou `content/es/`.
Copiez le gabarit `_modele.md` présent dans chaque dossier, renommez la copie, et
remplissez-la.

Le nom du fichier devient l'adresse de l'article :

```
content/fr/tourisme-saison-haute.md  →  votre-domaine.com/fr/article/tourisme-saison-haute
```

Nom de fichier : **minuscules, tirets à la place des espaces, pas d'accents**.

L'en-tête, entre deux lignes de `---` :

| Champ | Obligatoire | Remarque |
| --- | --- | --- |
| `title` | oui | Entre guillemets. |
| `date` | oui | Format `AAAA-MM-JJ`. Sert à trier : le plus récent en premier. |
| `category` | oui | `politique`, `economie`, `societe` ou `culture`. |
| `excerpt` | recommandé | 1 à 2 phrases. Repris par Google et Facebook. |
| `image` | non | Voir la section 7. |
| `imageAlt` | non | Décrit l'image. |
| `author` | non | Si absent : « La rédaction ». |

Puis le texte : `##` pour un titre de section, `-` pour une puce, `**gras**`,
`*italique*`, `[texte](adresse)` pour un lien, `>` pour une citation. Et surtout :
**une ligne vide entre deux paragraphes**.

> Les fichiers dont le nom commence par un **tiret bas** (`_brouillon.md`) ne sont
> jamais publiés. Pratique pour les textes en cours.

---

## 6. Les trois langues

Les versions d'un même article doivent porter **le même nom de fichier** :

```
content/fr/tourisme-saison-haute.md   ← français
content/en/tourisme-saison-haute.md   ← anglais
content/es/tourisme-saison-haute.md   ← espagnol
```

C'est ce qui permet aux boutons de langue, en haut à droite, de basculer d'une
version à l'autre en restant sur le même article. **Si le fichier n'existe pas dans
la langue demandée, le bouton mène à une page « 404 ».**

Rien ne vous oblige à traduire tout : un article peut n'exister qu'en espagnol.
Sachez simplement que le bouton ne trouvera rien dans les autres langues.

La langue d'accueil est le français : l'adresse `votre-domaine.com` renvoie vers
`/fr`. Pour mettre l'espagnol en premier, changez `/fr` en `/es` dans
`next.config.mjs`.

---

## 7. Les images

Depuis l'éditeur, glissez simplement l'image dans le champ prévu : elle est
rangée toute seule au bon endroit.

À la main, déposez le fichier dans `public/images/`, puis écrivez
`image: "/images/ma-photo.jpg"` (le chemin commence par `/images/`, **sans**
`public`).

Conseils :
- largeur d'environ **1200 pixels**, idéale pour l'aperçu Facebook / WhatsApp / X ;
- moins de 300 Ko par image, sinon le site devient lent ;
- `.jpg` pour les photos, `.png` ou `.svg` pour les logos et schémas ;
- **n'utilisez que des images dont vous avez le droit de vous servir.**

Les trois images livrées (`budget.svg`, `transport.svg`, `og-defaut.svg`) sont des
exemples à remplacer. `og-defaut.svg` est l'image de partage utilisée quand un
article n'a pas d'image à lui.

---

## 8. Google et les réseaux sociaux

Rien à faire, c'est automatique : titre et description par page, grand aperçu avec
image sur Facebook / WhatsApp / LinkedIn / X, `sitemap.xml`, `robots.txt`, liens
`hreflang` entre les trois langues, et données structurées « article de presse »
pour Google Actualités.

La seule chose à ne pas oublier : la vraie adresse du site dans `url`
(`site.config.ts`). Voir l'étape 3d.

---

## 9. Travailler sur votre ordinateur

Double-cliquez sur **`LANCER_LE_SITE.bat`**, puis ouvrez <http://localhost:3000>.
Chaque fichier enregistré met la page à jour aussitôt. Pour arrêter : `Ctrl + C`.

Avant une mise en ligne, vous pouvez vérifier que tout tient debout :

```powershell
cd C:\Users\USER\Downloads\news-pays; npm run build
```

**Si cette commande finit sans erreur, la publication se passera bien.** Sinon, le
message indique le fichier fautif — le plus souvent un en-tête d'article mal fermé
(il manque une ligne `---`) ou un guillemet oublié dans le `title`.

---

## 10. Où se trouve quoi

```
news-pays/
├─ site.config.ts        ← pays, nom du site, rubriques, adresse  (à modifier)
├─ content/
│  ├─ fr/*.md            ← articles en français                   (à modifier)
│  ├─ en/*.md            ← articles en anglais                    (à modifier)
│  └─ es/*.md            ← articles en espagnol                   (à modifier)
├─ public/
│  ├─ images/            ← vos images                             (à modifier)
│  └─ admin/config.yml   ← réglages de l'éditeur (ligne "repo")    (à modifier)
│
├─ app/                  ← les pages du site                      (technique)
│  ├─ [locale]/layout.tsx            en-tête, menu, pied de page
│  ├─ [locale]/page.tsx              page d'accueil
│  ├─ [locale]/article/[slug]/       page d'un article
│  ├─ [locale]/categorie/[category]/ page d'une rubrique
│  ├─ globals.css                    couleurs et mise en forme
│  ├─ sitemap.ts / robots.ts         référencement Google
│  └─ components/                    carte d'article, boutons de langue
├─ lib/                  ← lecture des fichiers Markdown          (technique)
└─ package.json          ← liste des outils installés             (technique)
```

Au quotidien, vous ne touchez qu'aux quatre premiers blocs — et avec l'éditeur, à
aucun.

---

## 11. Les couleurs

Dans `app/globals.css`, tout en haut :

```css
--color-brand: #0f3d5c;        /* bleu foncé de l'en-tête */
--color-brand-light: #1d6b9e;  /* bleu des liens */
--color-accent: #b3261e;       /* rouge des rubriques */
```

Changez les codes, enregistrez, la page se met à jour aussitôt.

---

## 12. Et plus tard ?

Faciles à ajouter quand le besoin se fera sentir : une barre de recherche, un flux
RSS, une infolettre (Buttondown, Mailchimp), des commentaires (Giscus), ou des
comptes séparés pour plusieurs rédacteurs.

---

*Les six articles livrés (deux par langue) sont des exemples destinés à montrer la
mise en forme. Ils ne contiennent aucune information réelle sur Cuba : effacez-les
avant de publier les vôtres.*
