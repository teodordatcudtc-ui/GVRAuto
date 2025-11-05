# Ghid Modificări Rapide - GVR Auto Service

Acest ghid te ajută să modifici rapid elementele comune ale site-ului.

## 📞 Schimbă Numărul de Telefon

Numărul de telefon `0745998660` apare în mai multe locuri. Pentru a-l schimba, caută și înlocuiește în următoarele fișiere:

1. **`components/layout/Header.tsx`** - Link-ul "Sună acum" din header (linia ~50)
2. **`components/layout/Footer.tsx`** - Link-ul din secțiunea Contact (linia ~50)
3. **`components/sections/ContactPreview.tsx`** - Link-ul din preview (linia ~30)
4. **`components/sections/Hero.tsx`** - Link-ul din hero (linia ~60)
5. **`app/contact/page.tsx`** - Link-ul din pagina Contact (linia ~50)
6. **`app/programare/page.tsx`** - Link-ul din pagina Programare (linia ~400)
7. **`app/injectoare-pompe/page.tsx`** - Link-ul din CTA (linia ~200)

**Notă:** Actualizează și în `app/layout.tsx` JSON-LD Schema (linia ~80) pentru SEO.

## 🕐 Schimbă Orarul

Orarul apare în:

1. **`components/layout/Footer.tsx`** - Secțiunea Program (linia ~80)
2. **`app/contact/page.tsx`** - Secțiunea Program (linia ~80)
3. **`app/layout.tsx`** - JSON-LD Schema `openingHoursSpecification` (linia ~90)

Formatul JSON-LD:
```json
{
  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "opens": "08:00",
  "closes": "18:00"
}
```

## 📧 Schimbă Email-ul

Caută `contact@gvrauto.ro` în:
- `components/layout/Footer.tsx`
- `app/contact/page.tsx`
- `app/politica-confidentialitate/page.tsx`

## 📍 Schimbă Adresa

Adresa apare în:
- `components/layout/Footer.tsx`
- `app/contact/page.tsx`
- `app/layout.tsx` (JSON-LD Schema)
- `app/politica-confidentialitate/page.tsx`

## 🖼️ Adaugă Imagini în Galerie

1. Plasează imaginea în folderul `public/gallery/` (ex: `service-1.jpg`)
2. Editează `app/galerie/page.tsx`
3. Adaugă un nou obiect în array-ul `galleryItems`:

```typescript
{
  id: 7,
  title: 'Titlul imaginii',
  category: 'Camioane', // sau 'Injectoare', 'Diagnostic', 'Reparații'
  image: '/gallery/service-7.jpg',
  description: 'Descriere scurtă',
}
```

## ✏️ Modifică Conținutul unei Pagini

### Home Page
- **Hero:** `components/sections/Hero.tsx`
- **Despre noi:** `components/sections/AboutSection.tsx`
- **Servicii:** `components/sections/ServicesSection.tsx`
- **Galerie preview:** `components/sections/GalleryPreview.tsx`
- **Testimoniale:** `components/sections/TestimonialsSection.tsx`
- **Contact preview:** `components/sections/ContactPreview.tsx`

### Pagini specifice
- **Servicii:** `app/servicii/page.tsx`
- **Camioane:** `app/camioane/page.tsx`
- **Injectoare & Pompe:** `app/injectoare-pompe/page.tsx`
- **Programare:** `app/programare/page.tsx`
- **Galerie:** `app/galerie/page.tsx`
- **Blog:** `app/blog/page.tsx`
- **Contact:** `app/contact/page.tsx`

## 🔍 Modifică Meta Tags pentru SEO

Fiecare pagină are propriile meta tags în:
- `app/[nume-pagina]/page.tsx` - Export `metadata`
- `app/[nume-pagina]/layout.tsx` - Pentru paginile cu 'use client'

Exemplu:
```typescript
export const metadata: Metadata = {
  title: 'Titlul paginii',
  description: 'Descrierea pentru SEO',
  openGraph: {
    title: 'Titlul pentru social media',
    description: 'Descriere pentru social media',
  },
}
```

## 🎨 Modifică Culorile

Paleta de culori este definită în:
- **`tailwind.config.ts`** - Variabile de culori
- **`app/globals.css`** - Variabile CSS

Culori principale:
- Roșu primar: `#C8102E`
- Roșu închis: `#8B0E1A`
- Gri închis: `#1F2933`
- Gri deschis: `#F7F7F8`
- Accent metalic: `#B7B7B7`

## 📝 Adaugă Articol Blog

1. Editează `app/blog/page.tsx`
2. Adaugă un nou obiect în array-ul `blogPosts`
3. Creează fișierul `app/blog/[slug]/page.tsx` sau adaugă în object-ul `blogPosts` din `app/blog/[slug]/page.tsx`

## 🔧 Configurare Formular Programare

Formularul folosește Formspree sau un endpoint API custom. Configurare în:
- **`.env.local`** - Variabile de mediu:
  ```env
  NEXT_PUBLIC_FORMSPREE_ENDPOINT=your_endpoint
  # sau
  NEXT_PUBLIC_API_ENDPOINT=your_api_url
  ```

## 🗺️ Actualizează Harta Google Maps

Harta este embedded în `app/contact/page.tsx`. Pentru a actualiza:
1. Obține un nou iframe de la Google Maps
2. Înlocuiește iframe-ul existent (linia ~60)
3. **IMPORTANT:** Nu modifica coordonatele din JSON-LD Schema dacă locația este aceeași

## 📱 Testare Mobile

Pentru a testa pe mobile:
1. Rulează `npm run dev`
2. Deschide Chrome DevTools (F12)
3. Activează device toolbar (Ctrl+Shift+M)
4. Testează pe diferite dimensiuni de ecran

## 🚀 Deploy

După modificări:
1. Testează local: `npm run dev`
2. Build pentru producție: `npm run build`
3. Verifică erori: `npm run lint`
4. Commit și push pentru deploy automat (dacă folosești Vercel/Netlify)

---

**Notă:** După modificări majore, verifică că:
- Toate link-urile funcționează
- Imaginile se încarcă corect
- Formularul trimite date corect
- Meta tags sunt actualizate
- Site-ul este responsive pe mobile

