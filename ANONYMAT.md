# Rester anonyme

Vous voulez que personne ne sache qui est derrière les articles. C'est possible
en grande partie, mais pas totalement, et il vaut mieux savoir où est la limite
avant de publier que de la découvrir après.

Il y a **trois cercles**, du plus facile au plus difficile.

---

## Cercle 1 — Les lecteurs : anonymat solide

Un visiteur ordinaire du site ne peut rien apprendre sur vous. C'est déjà en
place :

- les articles sont signés « La rédaction » / « The newsroom » / « La redacción » ;
- aucune page « À propos » nominative, aucun courriel de contact ;
- le code du site ne contient ni votre nom ni votre adresse (vérifié).

**Ce qui reste à surveiller, et qui est de votre ressort :**

- **Les photos.** Un fichier photo contient souvent, de façon invisible, la date,
  le modèle d'appareil et **les coordonnées GPS du lieu de prise de vue**. Une
  photo prise avec votre téléphone peut donner votre adresse. Avant de publier
  une image à vous : faites un clic droit → Propriétés → Détails →
  « Supprimer les propriétés et les informations personnelles ». Ou dites-le-moi,
  je peux nettoyer les fichiers du dossier `public/images/`.
- **Les détails d'un texte.** « Mon quartier », « l'école de ma fille », une
  anecdote personnelle : ce sont ces détails qui identifient, pas la technique.
- **Ne réutilisez pas** une photo, un logo ou un texte déjà publié sous votre nom
  ailleurs : une recherche d'image inversée fait le lien en quelques secondes.

---

## Cercle 2 — GitHub, Vercel, le registraire : anonymat correct, avec de la rigueur

Ces entreprises, elles, sauront. Mais elles ne publient rien, et on peut limiter
ce qu'elles relient à vous.

**La signature des enregistrements — déjà corrigé.** Chaque modification du site
est signée d'un nom et d'une adresse. C'était « Idalmis
&lt;icarrerasrios@gmail.com&gt; » ; c'est maintenant « Redaction
&lt;redaction@users.noreply.github.com&gt; », et l'ancienne version a été effacée
avant tout envoi. Rien n'est parti en ligne entre-temps.

**Le compte GitHub : créez-en un nouveau.** Celui que vous avez déjà est relié à
votre adresse habituelle, peut-être à votre vrai nom, à vos autres projets et à
vos contacts. Pour ce site, il faut un compte à part :

1. une adresse courriel dédiée, créée pour l'occasion (Proton Mail, par exemple) ;
2. un nom d'utilisateur qui ne reprend rien de vos autres comptes ;
3. dans **Settings → Emails**, cochez **Keep my email addresses private** et
   **Block command line pushes that expose my email** ;
4. GitHub vous donne alors une adresse `12345678+pseudo@users.noreply.github.com` :
   donnez-la-moi, je l'inscris à la place du réglage provisoire.
5. Le dépôt doit être **privé**.

**Vercel : connectez-vous avec ce nouveau compte GitHub**, jamais avec l'ancien.
Un compte Vercel relié à vos deux projets fait le lien entre eux.

**Le nom de domaine.** Tous les registraires sérieux offrent la « protection des
données WHOIS » — souvent gratuite, parfois quelques dollars. Sans elle, votre
nom, votre adresse postale et votre téléphone sont **publics et consultables par
n'importe qui**. Avec elle, c'est le registraire qui apparaît. Vérifiez que
l'option est active avant de payer.

> Si le domaine vous inquiète, sachez que le site marche très bien sur une adresse
> `…vercel.app`, qui ne demande aucune donnée personnelle. Vous pouvez commencer
> comme ça et ajouter un domaine plus tard.

---

## Cercle 3 — Une enquête sérieuse : ne comptez pas là-dessus

Il faut le dire clairement.

- GitHub, Vercel et le registraire **connaissent** l'adresse courriel, l'adresse
  IP de connexion et, pour le domaine, le moyen de paiement. Sur décision de
  justice, ils les communiquent.
- Le **paiement** du domaine porte votre nom, même si le WHOIS est masqué.
- Votre **adresse IP** est enregistrée à chaque connexion. Un VPN ou le navigateur
  Tor la masque ; sans cela, votre fournisseur d'accès vous identifie.
- Le **style d'écriture** et le choix des sujets peuvent suffire à quelqu'un qui
  vous connaît.

Autrement dit : ces mesures protègent contre un lecteur curieux, un concurrent,
un employeur, un voisin. Elles ne protègent pas contre un État déterminé.

**Si la question est votre sécurité physique ou celle de vos proches**, ne vous
fiez pas à ce document : ce sujet dépasse ce que je peux garantir. Des
organisations font ce travail pour de vrai — Reporters sans frontières, le
Committee to Protect Journalists, l'Electronic Frontier Foundation — et elles
donnent des conseils adaptés à votre situation précise. Parlez-leur avant de
publier.

---

## Récapitulatif

| | État |
| --- | --- |
| Signature des enregistrements | ✅ neutralisée, rien n'est parti |
| Nom de l'auteur sur le site | ✅ « La rédaction » |
| Nom ou adresse dans le code | ✅ aucun |
| Compte GitHub dédié | ⬜ à créer par vous |
| Dépôt privé | ⬜ à cocher à la création |
| Protection WHOIS du domaine | ⬜ à vérifier avant l'achat |
| Photos nettoyées de leurs données | ⬜ à faire avant chaque publication |

---

## Et l'éditeur `/admin` ?

Il écrit avec **votre** clé d'accès GitHub, donc sous le compte GitHub utilisé.
Si vous suivez le cercle 2, c'est le compte dédié : rien ne vous relie. Si vous
utilisez par commodité votre ancien compte, tout le reste devient inutile.
