# خطوط باهتة — Fading Strokes: Archiving Cairo’s Hand-Painted Identity

**Fading Strokes** is a static website (built with vanilla HTML, CSS, and JavaScript) that functions as a digital exhibition and fieldwork archive documenting Cairo’s vanishing hand-painted vernacular Arabic typography. Created for **CORE 2098: Selected Topics on Egypt (Fall 2026)** at **The American University in Cairo (AUC)** and submitted to **Dr. Yara Zidan**, the project explores a central guiding question:

> *How does the vanishing art of hand-painted street typography reflect the broader shift in Cairo’s visual and cultural identity?*

---

## Description

Through on-the-ground photography, archival comparisons, interactive maps, and four curatorial essays, this website documents the everyday Arabic lettering crafted by Cairo’s local *khattatin* (calligraphers) and sign painters. Rather than focusing solely on monumental mosques or museum pieces, the exhibition examines living street-level surfaces—wooden shopboards, reverse-painted glass transoms, restaurant menus, microbus windows, and revolutionary protest signs—contrasting traditional hand-crafted brushwork against modern mass-produced signage.

---

## Significance

* **Preserving Social History from Below:** Everyday shop signs and street lettering capture working-class artisans, neighborhood histories, and hand-lettering traditions that rarely enter formal archives before being painted over or torn down.
* **Protecting Urban & Cultural Identity:** Hand-brushed Arabic script gives Cairo’s streets their distinct visual voice, turning ordinary storefronts, cafés, and vehicles into culturally rooted neighborhood landmarks.
* **Addressing Contemporary Cultural Debates:** The project highlights the tension between low-cost commercial modernization and heritage preservation—showing how mass-produced plastic banners ("plastification"), standardized computer fonts, and English-dominated branding are gradually eroding local craft and sidelining Arabic in public spaces.

---

## Key Fieldwork Findings

1. **Historical Continuity from Stone to Street:** Fieldwork at the Museum of Islamic Art (Bab al-Khalq) and Al Qalam School (Al-Khalifa) demonstrates that the proportions and rhythmic modulation of classical Kufic, Thuluth, and Naskh inscriptions directly shaped the visual grammar of Cairo’s modern shopfronts.
2. **The "Plastification" of Historic Storefronts:** Across Downtown Cairo (*Wust El Balad*), surviving sculpted metal signs and hand-lettered glass transoms (such as Stephenson’s Pharmacy, Lotus Stationery, and A. Buccellati) are steadily being replaced by uniform, backlit flex-plastic banners that flatten neighborhood character.
3. **Linguistic & Visual Shifts in Cairo’s Dining Scene:** Comparing traditional spaces like El Fishawy Café with newer cafés and restaurants across Maadi and New Cairo reveals a clear generational shift away from hand-tiled and brushed Arabic menus toward English-first printed signage.
4. **Microbuses as Moving Folk Canvases:** While fixed commercial facades increasingly standardize, microbuses at hubs like Abdel Moneim Riad remain active mobile archives—carrying Quranic blessings, bold route numbers, and witty street aphorisms across the city, even as hand-brushed paint slowly transitions to machine-cut vinyl.
5. **Raw Handwriting as Political Archive:** Archival analysis of the January 25 (2011) and June 30 (2013) revolutions shows how protesters and street artists intentionally broke away from rigid classical proportions, using unpolished, urgent handwriting on cardboard signs and doorway murals to reclaim public squares as living political archives.

---

## Curatorial Entries

| :--- | :--- | :--- |
| *Continuity and Change in Ink and Stone: How Cairenes Use Calligraphy Then and Now* |
| *English Menus Over Arabic Calligraphy: Linguistic Shifts in Cairo’s Dining Scene* |
| *Moving Canvases: What Cairo’s Drivers Write on Their Vehicles* |
| *The Writing on the Wall: Calligraphy in the January 25 and June 30 Revolutions* |

---

## Site Structure & Running Locally

Because this is a static website with zero build dependencies, it can be hosted directly on GitHub Pages, Vercel, or Netlify, or viewed locally by opening `index.html` in any web browser.

```text
├── index.html              # Home page with interactive Painted vs. Printed wipe slider
├── statement.html          # Curatorial statement & interactive Before/After facade switchers
├── gallery.html            # Thematic digital exhibition gallery rooms
├── research.html           # Historical context, interactive Leaflet Cairo map & site explorer
├── entries.html            # Feed of all four curatorial essays
├── entry-mostafa.html      # Mostafa Sayed's individual entry
├── entry-mahmoud.html      # Mahmoud El-Badrawy's individual entry
├── entry-sabry.html        # Sabry El-Kaffas's individual entry
├── entry-adham.html        # Adham Said's individual entry
├── assets/
│   ├── styles.css          # Responsive styling & light/dark theme tokens
│   └── shared.js           # Wipe slider, Leaflet map, lightbox, facade switchers & likes
└── photos/                 # Fieldwork photography and archival images