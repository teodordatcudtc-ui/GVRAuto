# GVR Auto Service - Site Web

Site web complet funcțional pentru GVR Auto Service, orientat către servicii pentru camioane și autoturisme.

## Tehnologii

- **Next.js 14** - Framework React cu App Router
- **TypeScript** - Tipizare statică
- **Tailwind CSS** - Stilizare
- **Framer Motion** - Animații
- **React Hook Form** - Gestionare formulare
- **Zod** - Validare formulare

## Instalare

1. **Instalează dependențele:**

```bash
npm install
```

2. **Configurează variabilele de mediu:**

Creează un fișier `.env.local` în rădăcina proiectului (vezi `.env.example` pentru referință):

```env
NEXT_PUBLIC_FORMSPREE_ENDPOINT=your_formspree_endpoint
# sau
NEXT_PUBLIC_API_ENDPOINT=your_api_endpoint
NEXT_PUBLIC_CONTACT_EMAIL=contact@gvrauto.ro
```

3. **Rulează serverul de dezvoltare:**

```bash
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000) în browser.

## Comenzi Disponibile

- `npm run dev` - Pornește serverul de dezvoltare
- `npm run build` - Construiește aplicația pentru producție
- `npm start` - Pornește serverul de producție (după build)
- `npm run lint` - Rulează ESLint
- `npm run format` - Formatează codul cu Prettier

## Structura Proiectului

```
├── app/                    # Pagini și layout-uri (App Router)
│   ├── page.tsx           # Pagina Home
│   ├── layout.tsx         # Layout principal
│   ├── servicii/          # Pagina Servicii
│   ├── camioane/          # Pagina Camioane
│   ├── injectoare-pompe/  # Pagina Injectoare & Pompe
│   ├── programare/        # Pagina Programare
│   ├── galerie/           # Pagina Galerie
│   ├── blog/              # Pagina Blog
│   ├── contact/           # Pagina Contact
│   └── ...
├── components/            # Componente reutilizabile
│   ├── layout/           # Header, Footer
│   ├── sections/        # Secțiuni pentru pagini
│   ├── ui/              # Componente UI (Button, Card)
│   └── icons/           # Iconuri SVG
├── public/              # Fișiere statice
└── ...
```

## Ghid Modificări Rapide

### Schimbă numărul de telefon

Editează în următoarele fișiere:
- `components/layout/Header.tsx` - Link-ul din header
- `components/layout/Footer.tsx` - Link-ul din footer
- `components/sections/ContactPreview.tsx` - Link-ul din preview
- `app/contact/page.tsx` - Link-ul din pagina Contact
- `app/programare/page.tsx` - Link-ul din pagina Programare

Caută `0745998660` și înlocuiește cu noul număr.

### Schimbă orarul

Editează în:
- `components/layout/Footer.tsx` - Orarul din footer
- `app/contact/page.tsx` - Orarul din pagina Contact
- `app/layout.tsx` - JSON-LD Schema (openingHoursSpecification)

### Adaugă o imagine în galerie

1. Plasează imaginea în `public/gallery/`
2. Editează `app/galerie/page.tsx` și adaugă un nou obiect în array-ul `galleryItems`

### Modifică conținutul unei pagini

Conținutul principal este în:
- `app/[nume-pagina]/page.tsx` - Pagina principală
- `components/sections/[nume-sectiune].tsx` - Secțiuni reutilizabile

### Modifică meta tags pentru SEO

Editează `export const metadata` în fiecare pagină (`app/[nume-pagina]/page.tsx`).

## Deploy

### Vercel (Recomandat)

1. Conectează repository-ul la Vercel
2. Configurează variabilele de mediu în setările proiectului
3. Deploy automat la fiecare push

### Alte platforme

Aplicația poate fi deployată pe orice platformă care suportă Next.js:
- Netlify
- AWS
- Azure
- Servers proprii (Node.js)

## Optimizări Recomandate

1. **Imagini:** Adaugă imagini reale în `public/gallery/` și înlocuiește placeholder-urile
2. **OG Image:** Adaugă o imagine optimă pentru Open Graph în `public/og-image.jpg`
3. **Analytics:** Adaugă Google Analytics sau alte servicii de tracking
4. **Formspree:** Configurează Formspree sau un endpoint API pentru formularul de programare

## Support

Pentru întrebări sau probleme, contactează:
- Email: contact@gvrauto.ro
- Telefon: 0745998660

