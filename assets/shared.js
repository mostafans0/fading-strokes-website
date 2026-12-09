{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  /* ==================== 1. HOME PAGE: PAINTED <-> PRINTED WIPE SLIDER ==================== */
  const stage = document.getElementById('stage');
  const wipe = document.getElementById('wipe');
  if (stage && wipe) {
    const setWipe = v => {
      stage.style.setProperty('--x', v + '%');
      wipe.style.setProperty('--x', v + '%');
    };
    wipe.addEventListener('input', () => setWipe(wipe.value));
    setWipe(wipe.value);
  }

  /* ==================== 2. HOME PAGE: AMBIENT BACKGROUND VIDEO ==================== */
  const startAmbientVideos = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('video[data-video-src]').forEach(v => {
      if (v.dataset.loaded) return;
      v.dataset.loaded = '1';
      const src = document.createElement('source');
      src.src = v.dataset.videoSrc;
      src.type = 'video/mp4';
      v.appendChild(src);
      v.load();
      const p = v.play();
      if (p && p.catch) p.catch(() => { });
    });
  };
  if (document.querySelector('video[data-video-src]')) {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(startAmbientVideos, { timeout: 1500 });
    } else {
      window.addEventListener('load', () => setTimeout(startAmbientVideos, 200));
    }
  }

  /* ==================== 3. CURATORIAL STATEMENT: BEFORE / AFTER SWITCHERS ==================== */
  document.querySelectorAll('[data-ba-card]').forEach(card => {
    card.addEventListener('click', ev => {
      const btn = ev.target.closest('.ba-thumb');
      if (!btn) return;
      const side = btn.dataset.side;
      const slot = card.querySelector(`.ba-slot[data-ba-slot="${side}"]`);
      if (slot) {
        const img = slot.querySelector('img');
        const sub = slot.querySelector('.ba-sub');
        if (img && btn.dataset.src) img.src = btn.dataset.src;
        if (sub && btn.dataset.sub) sub.textContent = btn.dataset.sub;
      }
      card.querySelectorAll(`.ba-thumb[data-side="${side}"]`).forEach(b => {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      const note = card.querySelector('.ba-view-note');
      if (note && btn.dataset.note) note.textContent = btn.dataset.note;
    });
  });

  /* ==================== 4. RESEARCH PAGE: LEAFLET CAIRO MAP & SITE EXPLORER ==================== */
  const siteStage = document.getElementById('siteStage');
  const mapEl = document.getElementById('cairoMap');

  if (siteStage) {
    const siteStops = [
      {
        num: '١',
        where: 'Bab al-Khalq',
        title: 'Museum of Islamic Art',
        coords: [30.0446671, 31.2526837],
        summary: 'Monumental carved stone, wood, and ceramic inscriptions trace how classical Kufic, Thuluth, and Naskh scripts established Cairo’s public visual grammar centuries before modern street signs.',
        tags: ['Carved Stone & Wood', 'Classical Kufic & Thuluth', 'Civic Inscriptions'],
        synthesis: [
          { label: 'Visual Observation', title: 'Architectural permanence of script', text: 'Stone lintels, wooden cenotaphs, and ceramic panels show how Arabic lettering historically functioned as a civic anchor—designed to weather centuries rather than a single commercial season.' },
          { label: 'Typographic Lineage', title: 'From mosque frieze to shopboard', text: 'The thick-and-thin rhythmic modulation of Thuluth and geometric Kufic seen in the museum galleries directly informs the proportions later painted onto Cairo’s wooden storefronts.' }
        ],
        media: [
          {
            type: 'image',
            src: 'photos/museum_of_Islamic_Art8.webp',
            badge: 'Carved Stone · Photo 1',
            title: 'Monumental Relief Kufic Stone Inscription',
            note: 'Six horizontal registers of high-relief Kufic lettering carved in stone, showing how public architectural inscriptions in Cairo established the visual grammar later adapted onto street-level shop boards.'
          },
          {
            type: 'image',
            src: 'photos/museum_of_Islamic_Art6.webp',
            badge: 'Manuscript Illumination · Photo 2',
            title: 'Illuminated Qur’an Frontispiece Medallion (Shamsa)',
            note: 'Gold-leaf and lapis-blue manuscript page framing ornamental Arabic title calligraphy inside a central scalloped medallion surrounded by floral arabesques and four corner roundels.'
          },
          {
            type: 'image',
            src: 'photos/museum_of_Islamic_Art9.webp',
            badge: 'Classical Scripts · Photo 3',
            title: 'Illuminated Hilyah Panel (Thuluth & Naskh)',
            note: 'A classical multi-script composition pairing monumental Thuluth in the upper Basmalah and lower verse banner with finely proportioned Naskh inside the central circular medallion.'
          }
        ]
      },
      {
        num: '٢',
        where: 'Al-Khalifa · Darb al-Labbana',
        title: 'Al Qalam School',
        coords: [30.032512, 31.2577518],
        summary: 'Tucked beside Sultan Hassan and Al-Rifa‘i, Al Qalam School keeps traditional qalam trimming, dot-proportion measurement, and disciplined script apprenticeship alive in historic Cairo.',
        tags: ['Working Studio', 'Qalam & Ink Craft', 'Living Apprenticeship'],
        synthesis: [
          { label: 'Studio Craft', title: 'Discipline of the dot & reed pen', text: 'Observing students measure letter height with rhombic ink dots (nuqat) reveals why hand-painted street signs carry visual balance that computer-stretched fonts lack.' },
          { label: 'Material Culture', title: 'Tools built for the hand', text: 'Trimmed bamboo and Handam pens, silk-lined inkwells, and handmade exemplar sheets show that calligraphy relies on tactile calibration between wrist pressure, nib cut, and surface.' }
        ],
        media: [
          {
            type: 'image',
            src: 'photos/WhatsApp-Image-2019-08-09-at-2.20.00-PM-1.jpeg.jpg',
            fallback: 'photos/01.jpg',
            badge: 'Studio Session · Photo 1',
            title: 'Calligraphy Workshop at Al Qalam School',
            note: 'Students and instructors practicing classical letterforms surrounded by framed calligraphic works.'
          },
          {
            type: 'image',
            src: 'photos/image_6e9b25.jpg',
            fallback: 'photos/02.jpg',
            badge: 'Close-Up · Photo 2',
            title: 'Drafting Geometric Kufic & Script Proportions',
            note: 'Measuring dot-grid proportions by hand on paper—the foundational discipline behind street lettering.'
          },
          {
            type: 'image',
            src: 'photos/qalam3.webp',
            badge: 'Consultation Circle · Photo 3',
            title: 'Artist Consultation Session & Discussion Circle (Photo courtesy of Al Qalam School)',
            note: 'The consultation sessions offer a golden opportunity for students and learners to meet leading artists, see their creative works and their unique and rich artistic experience, and benefit from their sound and inspiring experience and guidance through discussion circles.'
          }
        ]
      },
      {
        num: '٣',
        where: 'Wust El Balad',
        title: 'Downtown storefronts',
        coords: [30.0495739, 31.2442764],
        summary: 'Along Talaat Harb, Kasr El Nil, and Emad el-Din, historic sculpted metal signs and hand-painted glass transoms stand side by side with standardized plastic box banners.',
        tags: ['Hand-Painted Transoms', 'Sculpted Metal', 'Plastification Contrast'],
        synthesis: [
          { label: 'Urban Contrast', title: 'Layered craft vs. "plastification"', text: 'Comparing surviving facades like Lotus Stationery and A. Buccellati against their monochrome plastic replacements exposes how uniform box signs flatten neighbourhood character.' },
          { label: 'Materiality', title: 'Glass transoms, enamel & sculpted metal', text: 'Older Downtown shops combined reverse-painted glass transoms, hand-brushed sub-listings, and raised metal Arabic-Latin typography tailored to each building’s architecture.' }
        ],
        media: [
          {
            type: 'image',
            src: 'photos/lotusOld3.jpeg',
            badge: 'Surviving Craft · Photo 1',
            title: 'Lotus Stationery Facade (Kasr El Nil St.)',
            note: 'Original sculpted metal Arabic sign and hand-painted glass transom before plastic replacement.'
          },
          {
            type: 'image',
            src: 'photos/buccellatiOld1.jpeg',
            badge: 'Historic Facade · Photo 2',
            title: 'A. Buccellati (Midan Mustafa Kamel)',
            note: 'Bilingual sculpted lettering paired with a hand-painted surveyor emblem before facade standardization.'
          },
          {
            type: 'image',
            src: 'photos/curaSt2.webp',
            badge: 'Surviving Craft · Photo 3',
            title: 'Stephenson’s Pharmacy (أجزاخانة ستيفنسون — Wust El Balad)',
            note: 'Preserved Downtown apothecary storefront pairing a raised bilingual upper fascia (“أجزاخانة ستيفنسون / STEPHENSON’S PHARMACY”) with a finely hand-lettered glass transom above the wooden doorway and gilded window signage.'
          }
        ]
      },
      {
        num: '٤',
        where: 'Downtown · Talaat Harb',
        title: 'Cinema districts',
        coords: [30.0517133, 31.2413869],
        summary: 'Downtown’s classic movie palaces once turned public squares into open-air galleries through monumental hand-painted posters and illuminated geometric Arabic blade signs.',
        tags: ['Streamline Moderne Blade Signs', 'Hand-Painted Posters', 'Open-Air Galleries'],
        synthesis: [
          { label: 'Architectural Signage', title: 'Vertical Kufic-inspired blade signs', text: 'Theatres like Cinema Metro integrated stacked geometric Arabic lettering directly into their Streamline Moderne facades, anchoring the streetscape day and night.' },
          { label: 'Visual Erasure', title: 'From brushed billboards to vinyl prints', text: 'Monumental hand-painted film posters once brought expressive brushwork and sweeping yellow Arabic titles to Downtown squares—now replaced by disposable printed vinyl.' }
        ],
        media: [
          {
            type: 'image',
            src: 'photos/04.jpg',
            badge: 'Theatre Facade · Photo 1',
            title: 'Cinema Metro Illuminated Blade Sign',
            note: 'Stacked geometric Arabic lettering on Talaat Harb Street anchoring Downtown’s theatrical identity.'
          },
          {
            type: 'image',
            src: 'photos/05.jpg',
            badge: 'Poster Archive · Photo 2',
            title: 'Hand-Painted Cinema Poster (1957)',
            note: 'Sweeping yellow hand-lettered Arabic title and brushed portraits before vinyl printing took over.'
          },
          {
            type: 'image',
            src: 'photos/cinema3.webp',
            badge: 'Archival Facade · Photo 3',
            title: 'Cinema Diana Palace & Hand-Painted Bilingual Billboard (Downtown Cairo)',
            note: 'Archival street view of Diana Palace showing a monumental hand-painted billboard above its curved marquee, pairing English portraiture with a full-width strip of hand-lettered Arabic calligraphy (“جاك بيني ماري مارتن فريد ألن روتشستر في حب جارك”).'
          }
        ]
      },
      {
        num: '٥',
        where: 'Abdel Moneim Riad',
        title: 'Microbus hubs',
        coords: [30.0496, 31.23192],
        summary: 'At Cairo’s busiest transit hubs, microbuses operate as moving canvases—carrying hand-painted Quranic blessings, route numbers, and expressive street slang across the city.',
        tags: ['Moving Canvases', 'Quranic Blessings', 'Street Slang & Route Art'],
        synthesis: [
          { label: 'Living Vernacular', title: 'Calligraphy on the move', text: 'While fixed shopfronts increasingly switch to printed plastic, microbuses remain an active folk canvas where hand-lettered scripts travel across every Cairo district.' },
          { label: 'Bending the Rules', title: 'Faith, humour, and street identity', text: 'Rear windows and side panels pair protective Quranic phrases and prayers with playful, rule-bending slang (Falemban, 2021) and bold hand-painted route numbers.' }
        ],
        media: [
          {
            type: 'image',
            src: 'photos/micro5.png',
            badge: 'Rear Window · Photo 1',
            title: '“الفهمان تعبان والدنيا للعبيط جنه” (Street Aphorism)',
            note: 'Angled white vinyl-cut Arabic proverb on a tinted microbus rear window (“The one who understands is exhausted, and the world is paradise for the naive”), turning daily Cairo traffic into a shared philosophical commentary.'
          },
          {
            type: 'image',
            src: 'photos/micro6.png',
            badge: 'Rear Window · Photo 2',
            title: '“اللي باعك بيعه واللي مباعكش بيعه برضو” (Street Humour)',
            note: 'Diagonal white lettering stacked across a Volkswagen van window (“Sell the one who sold you out—and the one who hasn’t sold you out, sell them too; precaution is a duty”), blending dark street humour with bold typographic hierarchy.'
          },
          {
            type: 'image',
            src: 'photos/micro7.png',
            badge: 'Cabin Visor · Photo 3',
            title: '“شايل هم بكره ليه ما يمكن ربنا يخدك” (Interior Plaque)',
            note: 'A blue-and-white rectangular cabin sign mounted above the windshield facing passengers (“Why carry tomorrow’s worries when God might take you today?”), pairing fatalistic Egyptian wit with clean civic-sign framing.'
          }
        ]
      }
    ];

    let activeStop = 0;
    let activeFilter = 'all';
    let lbItems = [];
    let lbIdx = 0;

    const stopPills = [...document.querySelectorAll('.stop-pill[data-stop]')];
    const prevStopBtn = document.getElementById('prevStop');
    const nextStopBtn = document.getElementById('nextStop');
    const resetMapBtn = document.getElementById('resetMapView');
    const lb = document.getElementById('mediaLb');
    const lbMedia = document.getElementById('lbMedia');
    const lbMeta = document.getElementById('lbMeta');
    const lbTitle = document.getElementById('lbTitle');
    const lbNote = document.getElementById('lbNote');

    /* Initialize Leaflet Map if Leaflet library loaded */
    let leafletMap = null;
    let leafletMarkers = [];
    let progressPolyline = null;
    let allBounds = null;

    if (mapEl && typeof L !== 'undefined') {
      leafletMap = L.map('cairoMap', { scrollWheelZoom: false });

      // Label-free basemaps (no street names): a contrast-boosted gray map, plus satellite
      const grayMap = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors',
        maxNativeZoom: 16,
        maxZoom: 18,
        className: 'cairo-tiles'
      }).addTo(leafletMap);

      const satMap = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community',
        maxZoom: 18
      });

      L.control.layers({ 'Map': grayMap, 'Satellite': satMap }, null, { position: 'topright', collapsed: false }).addTo(leafletMap);

      const latLngs = siteStops.map(s => s.coords);
      allBounds = L.latLngBounds(latLngs);

      // Full route dashed line
      L.polyline(latLngs, {
        color: '#1d3c9e',
        weight: 4,
        opacity: 0.55,
        dashArray: '9, 7'
      }).addTo(leafletMap);

      // Active route progress line
      progressPolyline = L.polyline([latLngs[0]], {
        color: '#d8322a',
        weight: 5,
        opacity: 0.95
      }).addTo(leafletMap);

      // Secondary hub connector (Ramses <-> Abdel Moneim Riad)
      const hubStop = siteStops[4];
      if (hubStop && hubStop.secondaryHub) {
        L.polyline([hubStop.coords, hubStop.secondaryHub.coords], {
          color: '#1d3c9e',
          weight: 2.5,
          opacity: 0.65,
          dashArray: '4, 5'
        }).addTo(leafletMap);

        const satIcon = L.divIcon({
          className: 'cairo-pin-wrap',
          html: '<div class="cairo-pin-sat" title="Abdel Moneim Riad Microbus Hub">٥ب</div>',
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });
        L.marker(hubStop.secondaryHub.coords, { icon: satIcon })
          .addTo(leafletMap)
          .bindPopup(`<div class="map-pop-kicker">Stop ٥ · Satellite Hub</div><div class="map-pop-title">${esc(hubStop.secondaryHub.label)}</div><p class="map-pop-desc">Paired with Ramses Square as Cairo’s central microbus calligraphy hub.</p>`)
          .on('click', () => selectStop(4, false));
      }

      // Create numbered markers for all 5 stops
      siteStops.forEach((s, idx) => {
        const makeIcon = active => L.divIcon({
          className: 'cairo-pin-wrap',
          html: `<div class="cairo-pin${active ? ' is-active' : ''}">${esc(s.num)}</div>`,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
          popupAnchor: [0, -20]
        });

        const marker = L.marker(s.coords, { icon: makeIcon(idx === 0) })
          .addTo(leafletMap)
          .bindPopup(`
            <div class="map-pop-kicker">Stop ${esc(s.num)} · ${esc(s.where)}</div>
            <div class="map-pop-title">${esc(s.title)}</div>
            <p class="map-pop-desc">${esc(s.summary)}</p>
          `);

        marker.on('click', () => selectStop(idx, false));
        marker._makeIcon = makeIcon;
        leafletMarkers.push(marker);
      });

      leafletMap.fitBounds(allBounds, { padding: [46, 46] });
      leafletMarkers[0].openPopup();

      if (resetMapBtn) {
        resetMapBtn.addEventListener('click', () => {
          leafletMap.flyToBounds(allBounds, { padding: [46, 46], duration: 0.7 });
        });
      }
    }

    const renderSiteStage = (flyMap = false) => {
      const s = siteStops[activeStop];

      stopPills.forEach((pill, idx) => {
        pill.setAttribute('aria-selected', idx === activeStop ? 'true' : 'false');
      });
      if (prevStopBtn) prevStopBtn.disabled = activeStop === 0;
      if (nextStopBtn) nextStopBtn.disabled = activeStop === siteStops.length - 1;

      if (leafletMap && leafletMarkers.length) {
        leafletMarkers.forEach((m, idx) => {
          m.setIcon(m._makeIcon(idx === activeStop));
        });
        if (progressPolyline) {
          progressPolyline.setLatLngs(siteStops.slice(0, activeStop + 1).map(st => st.coords));
        }
        if (flyMap) {
          leafletMap.flyTo(s.coords, 15, { duration: 0.75 });
        }
        leafletMarkers[activeStop].openPopup();
      }

      const hasVideo = s.media.some(m => m.type === 'video');
      const hasImage = s.media.some(m => m.type === 'image');
      if (activeFilter === 'video' && !hasVideo) activeFilter = 'all';
      if (activeFilter === 'image' && !hasImage) activeFilter = 'all';

      const visible = s.media.filter(m => activeFilter === 'all' || m.type === activeFilter);
      lbItems = visible;

      siteStage.innerHTML = `
        <div class="site-head">
          <div>
            <div class="site-kicker">Stop ${esc(s.num)} of ٥ · ${esc(s.where)}</div>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.summary)}</p>
          </div>
          <div class="site-tags">${s.tags.map(t => `<span class="site-tag">${esc(t)}</span>`).join('')}</div>
        </div>

        <div class="site-synth">
          <div class="synth-head">
            <h4>Field observations &amp; visual synthesis</h4>
            <span>Site-specific findings for Stop ${esc(s.num)} (${esc(s.title)})</span>
          </div>
          <div class="synth-grid">
            ${s.synthesis.map(item => `
              <div class="synth-card">
                <span class="synth-label">${esc(item.label)}</span>
                <h5>${esc(item.title)}</h5>
                <p>${esc(item.text)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="site-toolbar">
          <div class="filter-pills" role="group" aria-label="Filter site media">
            <button type="button" class="pill" data-filter="all" aria-pressed="${activeFilter === 'all'}">All media (${s.media.length})</button>
            ${hasImage ? `<button type="button" class="pill" data-filter="image" aria-pressed="${activeFilter === 'image'}">Photos (${s.media.filter(m => m.type === 'image').length})</button>` : ''}
            ${hasVideo ? `<button type="button" class="pill" data-filter="video" aria-pressed="${activeFilter === 'video'}">Videos (${s.media.filter(m => m.type === 'video').length})</button>` : ''}
          </div>
          <span class="site-count">Click any photo or video to inspect full-screen</span>
        </div>
        <div class="site-grid">
          ${visible.map((m, i) => `
            <figure class="media-card">
              <div class="media-thumb" role="button" tabindex="0" data-lb-idx="${i}" aria-label="Inspect ${esc(m.title)}">
                <span class="media-badge">${esc(m.badge)}</span>
                <div class="media-zoom">${m.type === 'video' ? '▶ Play clip' : 'Expand ↗'}</div>
                ${m.type === 'video'
          ? `<video src="${esc(m.src)}" muted playsinline preload="metadata" ${m.poster ? `poster="${esc(m.poster)}"` : ''} onerror="this.outerHTML='<div class=&quot;none&quot;><div><b>Video Slot</b>Clip coming soon</div></div>'"></video>`
          : `<img decoding="async" src="${esc(m.src)}" alt="${esc(m.title)}" loading="lazy" ${m.fallback ? `onerror="if(!this.dataset.tried){this.dataset.tried=1;this.src='${esc(m.fallback)}';}else{this.outerHTML='<div class=&quot;none&quot;><div><b>Photo Slot</b>Photo coming soon</div></div>';}"` : `onerror="this.outerHTML='<div class=&quot;none&quot;><div><b>Photo Slot</b>Photo coming soon</div></div>'"`}>`
        }
              </div>
              <figcaption>
                <b>${esc(m.title)}</b>
                <span>${esc(m.note)}</span>
              </figcaption>
            </figure>
          `).join('')}
        </div>
      `;
    };

    const selectStop = (idx, flyMap = true) => {
      activeStop = idx;
      activeFilter = 'all';
      renderSiteStage(flyMap);
    };

    const openLb = idx => {
      if (!lb || !lbItems.length) return;
      lbIdx = (idx + lbItems.length) % lbItems.length;
      const item = lbItems[lbIdx];
      const s = siteStops[activeStop];
      lbMeta.textContent = `Stop ${s.num} · ${s.title} (${lbIdx + 1} of ${lbItems.length})`;
      lbTitle.textContent = item.title;
      lbNote.textContent = item.note;
      if (item.type === 'video') {
        lbMedia.innerHTML = `<video controls autoplay playsinline ${item.poster ? `poster="${esc(item.poster)}"` : ''}><source src="${esc(item.src)}" type="video/mp4"></video>`;
      } else {
        lbMedia.innerHTML = `<img src="${esc(item.src)}" alt="${esc(item.title)}" ${item.fallback ? `onerror="if(!this.dataset.tried){this.dataset.tried=1;this.src='${esc(item.fallback)}';}"` : ''}>`;
      }
      lb.classList.add('open');
    };

    const closeLb = () => {
      if (!lb) return;
      lb.classList.remove('open');
      lbMedia.innerHTML = '';
    };

    stopPills.forEach(pill => {
      pill.addEventListener('click', () => selectStop(Number(pill.dataset.stop), true));
    });
    if (prevStopBtn) prevStopBtn.addEventListener('click', () => { if (activeStop > 0) selectStop(activeStop - 1, true); });
    if (nextStopBtn) nextStopBtn.addEventListener('click', () => { if (activeStop < siteStops.length - 1) selectStop(activeStop + 1, true); });

    siteStage.addEventListener('click', ev => {
      const pill = ev.target.closest('.pill[data-filter]');
      if (pill) { activeFilter = pill.dataset.filter; renderSiteStage(false); return; }
      const thumb = ev.target.closest('.media-thumb[data-lb-idx]');
      if (thumb) openLb(Number(thumb.dataset.lbIdx));
    });
    siteStage.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        const thumb = ev.target.closest('.media-thumb[data-lb-idx]');
        if (thumb) { ev.preventDefault(); openLb(Number(thumb.dataset.lbIdx)); }
      }
    });

    if (lb) {
      document.getElementById('lbClose').addEventListener('click', closeLb);
      document.getElementById('lbPrev').addEventListener('click', () => openLb(lbIdx - 1));
      document.getElementById('lbNext').addEventListener('click', () => openLb(lbIdx + 1));
      lb.addEventListener('click', ev => { if (ev.target === lb) closeLb(); });
      document.addEventListener('keydown', ev => {
        if (!lb.classList.contains('open')) return;
        if (ev.key === 'Escape') closeLb();
        if (ev.key === 'ArrowLeft') openLb(lbIdx - 1);
        if (ev.key === 'ArrowRight') openLb(lbIdx + 1);
      });
    }

    renderSiteStage(false);
  }

  /* ==================== 5. ENTRIES PAGE: SOCIAL POST LIKES & SHARE ==================== */
  document.querySelectorAll('[data-like-btn]').forEach(btn => {
    const id = btn.dataset.likeBtn;
    const key = 'fs_like_' + id;
    const label = btn.querySelector('.like-label');
    const sync = liked => {
      btn.setAttribute('aria-pressed', liked ? 'true' : 'false');
      if (label) label.textContent = liked ? 'Liked' : 'Like';
    };
    sync(localStorage.getItem(key) === '1');
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('aria-pressed') !== 'true';
      localStorage.setItem(key, next ? '1' : '0');
      sync(next);
    });
  });

  document.querySelectorAll('.post-more[data-share-url]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const fullUrl = new URL(btn.dataset.shareUrl, window.location.href).href;
      try {
        await navigator.clipboard.writeText(fullUrl);
        const orig = btn.textContent;
        btn.textContent = '✓';
        setTimeout(() => { btn.textContent = orig; }, 1400);
      } catch (_) { }
    });
  });
}
