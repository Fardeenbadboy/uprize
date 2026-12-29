/* =====================================================================
   UPRIZE (uprize.in) — Minimal, Calm Interactivity
   ===================================================================== */
(function () {
  const D = window.UPRIZE_DATA;
  const waLink = msg => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(msg)}`;

  // Contact bindings
  document.getElementById('yearNow').textContent = new Date().getFullYear();
  document.getElementById('missionText').textContent = D.mission;
  document.getElementById('officeAddr').textContent = D.address;
  document.getElementById('bigEmail').textContent = D.email + ' ↗';
  document.getElementById('bigEmail').href = 'mailto:' + D.email;
  document.getElementById('phone1').textContent = D.phoneDisplay1;
  document.getElementById('phone1').href = 'tel:' + D.phoneRaw1;
  document.getElementById('phone2').textContent = D.phoneDisplay2;
  document.getElementById('phone2').href = 'tel:' + D.phoneRaw2;
  document.getElementById('heroCall').href = 'tel:' + D.phoneRaw1;
  document.getElementById('igLink').href = D.socials.instagram;
  document.getElementById('liLink').href = D.socials.linkedin;
  document.getElementById('careersLink').href = 'mailto:' + D.careersEmail;

  const baseWa = waLink(`Hi ${D.brand}, I'd like to discuss marketing for my business.`);
  document.getElementById('heroWa').href = baseWa;
  document.getElementById('fabWa').href = baseWa;

  // Scroll UI
  const header = document.getElementById('siteHeader');
  const line = document.getElementById('scrollLine');
  const fab = document.getElementById('fabWa');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 32);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    line.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    const nearEnd = max > 0 && (max - y) < 220;
    fab.classList.toggle('visible', y > 460 && !nearEnd);
  }, { passive: true });

  // Mobile drawer
  const drawer = document.getElementById('mobileDrawer');
  document.getElementById('menuBtn').onclick = () => drawer.classList.add('open');
  document.getElementById('drawerClose').onclick = () => drawer.classList.remove('open');
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));

  // Hero quiet slide cycle
  let sIdx = 0;
  function showSlide(i) {
    sIdx = (i + D.heroSlides.length) % D.heroSlides.length;
    const s = D.heroSlides[sIdx];
    const tEl = document.getElementById('heroTitle');
    const pEl = document.getElementById('heroPlain');
    tEl.classList.remove('slide-in');
    pEl.classList.remove('slide-in');
    void tEl.offsetWidth;
    document.getElementById('heroKicker').textContent = s.kicker;
    tEl.innerHTML = s.title;
    pEl.textContent = s.plain;
    tEl.classList.add('slide-in');
    pEl.classList.add('slide-in');
    document.getElementById('slideNum').textContent = `${s.num} / 05`;
    document.getElementById('pagerFill').style.width = ((sIdx + 1) / D.heroSlides.length * 100) + '%';
  }
  let timer = setInterval(() => showSlide(sIdx + 1), 6000);
  const reset = () => { clearInterval(timer); timer = setInterval(() => showSlide(sIdx + 1), 6000); };
  document.getElementById('prevSlide').onclick = () => { showSlide(sIdx - 1); reset(); };
  document.getElementById('nextSlide').onclick = () => { showSlide(sIdx + 1); reset(); };

  // Honest Founding-Studio Pillars
  document.getElementById('pillarsGrid').innerHTML = D.pillars.map(p =>
    `<div class="pillar"><strong>${p.value}<span>${p.suffix}</span></strong><p>${p.simple}</p></div>`
  ).join('');

  // 3D Studio Tabs
  const toolTabs = document.getElementById('toolTabs');
  const shortLabels = { analytics: 'Ads', camera: 'Videos', brand: 'Design', globe: 'Website' };
  toolTabs.innerHTML = D.tools3d.map((t, i) =>
    `<button type="button" class="tab-item ${i === 0 ? 'active' : ''}" data-tool="${t.id}">${shortLabels[t.id] || t.label}</button>`
  ).join('');
  toolTabs.querySelectorAll('.tab-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const obj = D.tools3d.find(x => x.id === btn.dataset.tool);
      if (!obj) return;
      toolTabs.querySelectorAll('.tab-item').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('toolTitle').textContent = obj.title;
      document.getElementById('toolSimple').textContent = obj.simple;
      if (window.UPRIZE_SET_3D_TOOL) window.UPRIZE_SET_3D_TOOL(obj.id);
    });
  });

  // Concept Showcase (Uniform 3x2 grid)
  function renderGallery(cat = 'All') {
    const list = cat === 'All' ? D.works : D.works.filter(w => w.category === cat);
    const grid = document.getElementById('galleryGrid');
    grid.innerHTML = list.map(w => `
      <article class="g-card" data-id="${w.id}">
        <div class="g-img"><img src="${w.img}" alt="${w.title}" /></div>
        <div class="g-meta">
          <h3>${w.title}</h3>
          <span>${w.category}</span>
        </div>
        <div class="g-tag">${w.tag}</div>
      </article>
    `).join('');

    grid.querySelectorAll('.g-card').forEach(card => {
      card.addEventListener('click', () => {
        const w = D.works.find(x => x.id === card.dataset.id);
        if (!w) return;
        document.getElementById('mImg').src = w.img;
        document.getElementById('mCat').textContent = `${w.category} · ${w.tag}`;
        document.getElementById('mTitle').textContent = w.title;
        document.getElementById('mDesc').textContent = w.desc;
        document.getElementById('mWa').href = waLink(`Hi ${D.brand}, I'm interested in the "${w.title}" style for my business.`);
        document.getElementById('workModal').classList.add('open');
      });
    });
  }
  renderGallery();
  document.querySelectorAll('#workTabs .tab-item').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#workTabs .tab-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.cat);
    });
  });

  const modal = document.getElementById('workModal');
  document.getElementById('mClose').onclick = () => modal.classList.remove('open');
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.remove('open'); });

  // Clean 11-Service Editorial Accordion
  const svcList = document.getElementById('svcList');
  svcList.innerHTML = D.services.map((s, i) => `
    <article class="svc-row ${i === 0 ? 'open' : ''}" data-aud="${s.audience.join(',')}">
      <div class="svc-head">
        <span class="svc-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="svc-simple">${s.simple}</span>
        <span class="svc-official">${s.name}</span>
        <span class="svc-plus">+</span>
      </div>
      <div class="svc-detail">
        <p>${s.full}</p>
        <a class="svc-ask" href="${waLink(`Hi ${D.brand}, I want to ask about ${s.simple}.`)}" target="_blank" rel="noopener">Ask on WhatsApp →</a>
      </div>
    </article>
  `).join('');

  svcList.querySelectorAll('.svc-row').forEach(row => {
    row.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      row.classList.toggle('open');
    });
  });

  document.querySelectorAll('#audTabs .tab-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.aud;
      document.querySelectorAll('#audTabs .tab-item').forEach(b => b.classList.toggle('active', b === btn));
      svcList.querySelectorAll('.svc-row').forEach(r => {
        if (mode === 'all') { r.classList.remove('dim'); return; }
        r.classList.toggle('dim', !r.dataset.aud.split(',').includes(mode));
      });
    });
  });

  // 3 Steps
  document.getElementById('stepsGrid').innerHTML = D.steps.map(s =>
    `<div class="step"><div class="step-num">${s.num}</div><h3>${s.title}</h3><p>${s.desc}</p></div>`
  ).join('');

  // Minimal Contact Form
  const toast = document.getElementById('formToast');
  document.getElementById('sendWaBtn').addEventListener('click', () => {
    const n = document.getElementById('fName').value.trim() || 'Client';
    const p = document.getElementById('fPhone').value.trim();
    const m = document.getElementById('fMsg').value.trim();
    window.open(waLink(`Hi ${D.brand}, I'm ${n}.${p ? ' Phone: ' + p + '.' : ''}${m ? ' ' + m : ''}`), '_blank', 'noopener');
    toast.style.display = 'block';
    toast.textContent = 'Opening WhatsApp...';
  });
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    toast.style.display = 'block';
    toast.textContent = 'Thank you! We will call you back soon.';
  });

  // Quiet scroll reveals
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
