# Refonte groupegaf.fr — Next.js

Site officiel de **GAF · Groupe À Fret** — commissionnaire de transport et organisme de formation aux métiers de la logistique.

Stack : **Next.js 15** (App Router) · **React 19** · **TypeScript** · **Tailwind CSS** · **Lucide icons** · **Resend** (envoi du formulaire de contact).

---

## 🚀 Démarrer en local

```bash
# 1. installer les dépendances
npm install

# 2. dupliquer le fichier d'env
cp .env.example .env.local
# (laisser RESEND_API_KEY vide en dev : les messages partiront dans la console)

# 3. lancer le dev
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

---

## 🏗 Build

```bash
npm run build
npm run start
```

---

## 🧱 Structure

```
app/
  page.tsx                          # Home
  transport/page.tsx                # Activité transport
  formations/page.tsx               # Catalogue formations
  rejoindre/
    page.tsx                        # Hub recrutement
    devenir-chauffeur/page.tsx
    devenir-sous-traitant/page.tsx
  contact/page.tsx                  # Formulaire de contact
  mentions-legales/page.tsx
  politique-de-confidentialite/page.tsx
  termes-et-conditions/page.tsx
  actions/contact.ts                # Server action (Resend)
  not-found.tsx
  sitemap.ts                        # /sitemap.xml
  robots.ts                         # /robots.txt
  manifest.ts                       # /manifest.webmanifest
  layout.tsx                        # Layout global (header + footer + SEO)
  globals.css                       # Tailwind + helpers
components/
  Header.tsx · Footer.tsx · Logo.tsx
  Hero.tsx · ClientsMarquee.tsx
  Section.tsx · PageHeader.tsx · Prose.tsx
  ServiceCard.tsx · ValueCard.tsx · EcoSection.tsx · CTA.tsx
  ContactForm.tsx
lib/
  content.ts                        # 🔑 Toute la copy / data du site
  utils.ts                          # cn() helper
```

> **Pour éditer un texte du site, va dans `lib/content.ts`.**

---

## 🎨 Design tokens

Définis dans `tailwind.config.ts` :

| Token | HEX | Usage |
| --- | --- | --- |
| `navy.800` | `#243040` | Couleur principale, fond hero, boutons |
| `navy.900` / `ink.900` | `#161922` | Footer, fond CTA très sombre |
| `accent.400` | `#78b742` | Vert d'accent (éco, CTA, liens hover) |
| `steel` | `#565969` | Texte courant |
| `navy.50` | `#f3f5f8` | Sections claires alternées |

Typo : **Montserrat** (chargée via `next/font/google`, variable `--font-montserrat`).

---

## ✉️ Formulaire de contact

Le formulaire utilise une **Server Action** (`app/actions/contact.ts`) qui :

1. Valide les champs + vérifie le honeypot.
2. Envoie via **Resend** si `RESEND_API_KEY` est défini.
3. À défaut, log le message dans la console serveur (dev only).

Variables d'environnement :

```env
RESEND_API_KEY=re_xxx
CONTACT_TO_EMAIL=contact@groupegaf.fr
CONTACT_FROM_EMAIL=contact@notifications.groupegaf.fr   # domaine vérifié dans Resend
NEXT_PUBLIC_SITE_URL=https://www.groupegaf.fr
```

> Sur Resend, vérifier le domaine `groupegaf.fr` (DKIM + SPF) pour que les emails atterrissent bien.

---

## 🌐 Déploiement

### 1. Push sur GitHub

```bash
git init -b main
git add .
git commit -m "feat: refonte du site GAF (Next.js)"
gh repo create groupegaf/refonte-gaf --private --source=. --remote=origin --push
# ou via l'UI GitHub puis :
# git remote add origin git@github.com:groupegaf/refonte-gaf.git
# git push -u origin main
```

### 2. Importer dans Vercel

1. [vercel.com/new](https://vercel.com/new) → Import du repo.
2. Framework : **Next.js** (détecté automatiquement).
3. Ajouter les **environment variables** listées au-dessus.
4. Deploy.

### 3. Brancher le domaine IONOS

Dans le dashboard IONOS → DNS de `groupegaf.fr`, créer :

| Type | Nom | Valeur |
| --- | --- | --- |
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

Puis dans Vercel → Project → Settings → Domains → ajouter `groupegaf.fr` **et** `www.groupegaf.fr` (configurer la redirection `www` ↔ apex selon ta préférence).

Vercel récupère et émet automatiquement le certificat Let's Encrypt — la propagation prend généralement < 30 minutes.

---

## ✅ Checklist post-déploiement

- [ ] Vérifier que les meta OG/Twitter affichent bien la bonne image (`/og.jpg`)
- [ ] Soumettre `https://www.groupegaf.fr/sitemap.xml` à la Google Search Console
- [ ] Vérifier le rendu Lighthouse (objectif : 95+ Performance, 100 SEO)
- [ ] Vérifier le formulaire de contact en prod (Resend configuré)
- [ ] Compléter dans `app/mentions-legales/page.tsx` : RCS, SIRET, TVA, capital, directeur de publication
- [ ] Remplacer le placeholder `/og.jpg`, `/favicon.ico`, `/apple-touch-icon.png`, `/icon-192.png`, `/icon-512.png`
