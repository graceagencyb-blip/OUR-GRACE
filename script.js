(() => {
  const WHATSAPP_NUMBER = '447533979613';
  const EMAIL_ADDRESS = 'graceagencyb@gmail.com';

  // 1. Preloader
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderPct = document.getElementById('preloader-pct');
  const preloaderModule = document.getElementById('preloader-module');
  const modules = [
    '[01/05] HERO VIDEO STREAM',
    '[02/05] WEB PLATFORMS',
    '[03/05] EMAIL MARKETING',
    '[04/05] BOOKING ENGINES',
    '[05/05] AUTOMATIONS ONLINE'
  ];

  let pct = 0;
  const loaderTimer = setInterval(() => {
    pct = Math.min(100, pct + 18);
    if (preloaderBar) preloaderBar.style.width = `${pct}%`;
    if (preloaderPct) preloaderPct.textContent = String(pct);
    const modIdx = Math.min(modules.length - 1, Math.floor((pct / 100) * modules.length));
    if (preloaderModule) preloaderModule.textContent = modules[modIdx];

    if (pct >= 100) {
      clearInterval(loaderTimer);
      setTimeout(() => {
        preloader?.classList.add('is-done');
        document.body.classList.remove('is-loading');
      }, 180);
    }
  }, 45);

  // 2. Hero Showreel Video Engine (60fps Canvas + Real WebM Recording)
  const reelCanvas = document.getElementById('hero-reel-canvas');
  const reelVideo = document.getElementById('hero-reel-video');
  const videoToggleBtn = document.getElementById('video-toggle-btn');
  const videoDownloadBtn = document.getElementById('video-download-btn');
  let videoPaused = false;
  let recordedBlobUrl = null;

  let mouseX = 0.5;
  let mouseY = 0.5;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
  }, { passive: true });

  if (videoToggleBtn) {
    videoToggleBtn.addEventListener('click', () => {
      videoPaused = !videoPaused;
      videoToggleBtn.textContent = videoPaused ? 'PLAY ▶' : 'PAUSE ❚❚';
      if (reelVideo && reelVideo.src) {
        if (videoPaused) reelVideo.pause();
        else reelVideo.play().catch(() => {});
      }
    });
  }

  if (reelCanvas) {
    const ctx = reelCanvas.getContext('2d');
    const W = reelCanvas.width;
    const H = reelCanvas.height;
    const nodes = Array.from({ length: 48 }, (_, i) => ({
      x: ((Math.sin(i * 12.9898) * 0.5 + 0.5) * W),
      y: ((Math.cos(i * 78.233) * 0.5 + 0.5) * H),
      r: (i % 3) + 1.8,
      cyan: i % 2 === 0
    }));

    let t = 0;
    function drawReel() {
      if (!videoPaused) {
        t += 0.012;
        ctx.fillStyle = '#050812';
        ctx.fillRect(0, 0, W, H);

        // Glowing cyan + indigo gradient nebula
        const gx = W * (0.3 + mouseX * 0.4) + Math.cos(t) * 60;
        const gy = H * (0.3 + mouseY * 0.4) + Math.sin(t * 0.8) * 40;
        const grad = ctx.createRadialGradient(gx, gy, 20, gx, gy, 420);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
        grad.addColorStop(0.5, 'rgba(99, 102, 241, 0.16)');
        grad.addColorStop(1, 'rgba(5, 8, 18, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // 3D perspective cyber grid floor
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
        ctx.lineWidth = 1;
        const horizon = H * 0.54;
        for (let i = -9; i <= 9; i++) {
          ctx.beginPath();
          ctx.moveTo(W / 2 + i * 26, horizon);
          ctx.lineTo(W / 2 + i * 150, H);
          ctx.stroke();
        }
        const shift = (t * 45) % 45;
        for (let y = horizon; y <= H; y += 22) {
          const prog = (y - horizon) / (H - horizon);
          const yy = horizon + Math.pow(prog, 1.3) * (H - horizon) + shift * prog * 0.35;
          if (yy <= H) {
            ctx.beginPath();
            ctx.moveTo(0, yy);
            ctx.lineTo(W, yy);
            ctx.stroke();
          }
        }

        // Rotating geometric rings
        ctx.save();
        ctx.translate(W / 2, H / 2 - 12);
        for (let ring = 0; ring < 3; ring++) {
          ctx.save();
          ctx.rotate(t * (ring % 2 === 0 ? 0.7 : -0.5) + ring * 0.9);
          ctx.scale(1.35, 0.65 + ring * 0.12);
          ctx.beginPath();
          ctx.arc(0, 0, 95 + ring * 55, 0, Math.PI * 2);
          ctx.strokeStyle = ring === 1 ? 'rgba(56, 189, 248, 0.65)' : 'rgba(129, 140, 248, 0.3)';
          ctx.lineWidth = ring === 1 ? 2.4 : 1.2;
          ctx.setLineDash(ring === 2 ? [12, 10] : []);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();

        // Connected network nodes
        const pts = nodes.map((n, idx) => ({
          ...n,
          px: (n.x + Math.sin(t * 1.4 + idx) * 26 + W) % W,
          py: (n.y + Math.cos(t * 1.1 + idx * 0.8) * 20 + H) % H
        }));
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const d = Math.hypot(pts[i].px - pts[j].px, pts[i].py - pts[j].py);
            if (d < 120) {
              ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 120) * 0.32})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(pts[i].px, pts[i].py);
              ctx.lineTo(pts[j].px, pts[j].py);
              ctx.stroke();
            }
          }
        }
        pts.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.cyan ? '#38bdf8' : '#818cf8';
          ctx.fill();
        });

        // Kinetic center title
        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 32px "Space Grotesk", sans-serif';
        ctx.fillText('GRACEMIDEX // SYSTEMS', W / 2, H / 2 - 8);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '700 14px "Space Mono", monospace';
        ctx.fillText('WEB DESIGN • EMAIL • BOOKING • AUTOMATION', W / 2, H / 2 + 24);
        ctx.restore();
      }
      requestAnimationFrame(drawReel);
    }
    drawReel();

    if (typeof reelCanvas.captureStream === 'function' && typeof MediaRecorder !== 'undefined') {
      try {
        const stream = reelCanvas.captureStream(30);
        const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
        const chunks = [];
        recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: 'video/webm' });
          if (blob.size > 0) {
            recordedBlobUrl = URL.createObjectURL(blob);
            if (reelVideo) {
              reelVideo.src = recordedBlobUrl;
              reelVideo.play().then(() => reelVideo.classList.add('ready')).catch(() => {});
            }
            if (videoDownloadBtn) {
              videoDownloadBtn.href = recordedBlobUrl;
              videoDownloadBtn.download = 'gracemidex-hero.webm';
              videoDownloadBtn.style.display = 'inline-flex';
            }
          }
        };
        recorder.start();
        setTimeout(() => { if (recorder.state === 'recording') recorder.stop(); }, 4000);
      } catch (_) {}
    }
  }

  // 3. Kinetic Word Cycler in Hero Headline
  const kineticEl = document.getElementById('kinetic-word');
  const words = ['Automation', 'Email Flows', 'Websites', 'Booking'];
  let wordIdx = 0;
  setInterval(() => {
    if (!kineticEl) return;
    kineticEl.style.opacity = '0';
    kineticEl.style.transform = 'translateY(8px)';
    setTimeout(() => {
      wordIdx = (wordIdx + 1) % words.length;
      kineticEl.textContent = words[wordIdx];
      kineticEl.style.opacity = '1';
      kineticEl.style.transform = 'translateY(0)';
    }, 240);
  }, 2400);

  // 4. Custom Magnetic Cursor + Spotlight + 3D Card Tilt
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let rx = 0, ry = 0, cx = 0, cy = 0;

  window.addEventListener('mousemove', (e) => {
    cx = e.clientX;
    cy = e.clientY;
    if (dot) { dot.style.left = `${cx}px`; dot.style.top = `${cy}px`; }
  }, { passive: true });

  function animateCursor() {
    rx += (cx - rx) * 0.2;
    ry += (cy - ry) * 0.2;
    if (ring) { ring.style.left = `${rx}px`; ring.style.top = `${ry}px`; }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll('a, button, input, select, textarea').forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (card.classList.contains('tilt-card')) {
        const rotateY = ((x / rect.width) - 0.5) * 4;
        const rotateX = ((y / rect.height) - 0.5) * -4;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      }
    });
    card.addEventListener('mouseleave', () => {
      if (card.classList.contains('tilt-card')) card.style.transform = '';
    });
  });

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  // 5. Header & Menu Overlay
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const menuOverlay = document.getElementById('menu-overlay');
  function setMenu(open) {
    menuOverlay?.classList.toggle('open', open);
    menuOverlay?.setAttribute('aria-hidden', String(!open));
    menuToggle?.setAttribute('aria-expanded', String(open));
  }
  menuToggle?.addEventListener('click', () => setMenu(true));
  menuClose?.addEventListener('click', () => setMenu(false));
  document.querySelectorAll('.menu-item').forEach((link) => link.addEventListener('click', () => setMenu(false)));

  // 6. Count-Up Numbers + Live Counting Time Text
  const countUps = new Set();
  function runCountUp(el) {
    if (countUps.has(el)) return;
    countUps.add(el);
    const target = Number(el.getAttribute('data-target') || 0);
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  document.querySelectorAll('#home .count-up').forEach(runCountUp);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        entry.target.querySelectorAll('.count-up').forEach(runCountUp);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  const counttimeEl = document.getElementById('counttime-display');
  const counttimePillEl = document.getElementById('counttime-pill-text');
  const liveHoursEl = document.getElementById('live-hours-saved');
  let remainingSeconds = (2 * 86400) + (14 * 3600) + (36 * 60) + 45;
  let liveHours = 12480;

  function updateTimers() {
    remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 3 * 86400;
    const d = Math.floor(remainingSeconds / 86400);
    const h = Math.floor((remainingSeconds % 86400) / 3600);
    const m = Math.floor((remainingSeconds % 3600) / 60);
    const s = remainingSeconds % 60;
    const pad = (n) => String(n).padStart(2, '0');
    const formatted = `${pad(d)}d : ${pad(h)}h : ${pad(m)}m : ${pad(s)}s`;
    if (counttimeEl) counttimeEl.textContent = formatted;
    if (counttimePillEl) counttimePillEl.textContent = `NEXT SLOT: ${formatted}`;

    liveHours += 1;
    if (liveHoursEl) liveHoursEl.textContent = liveHours.toLocaleString();
  }
  updateTimers();
  setInterval(updateTimers, 1000);

  // 7. About Comparison Toggle
  const compareTitle = document.getElementById('compare-title');
  const compareList = document.getElementById('compare-list');
  const compareData = {
    grace: {
      title: 'Full-Stack Growth Execution',
      items: [
        'Transparent pricing starting at <strong>£100 GBP</strong> per page or platform',
        'Website, email, booking &amp; automation connected seamlessly',
        'Mobile-first, fast-loading, conversion-engineered UI',
        'Direct WhatsApp &amp; Email communication with fast turnaround'
      ],
      icon: '✓'
    },
    others: {
      title: 'Fragmented & Slow Delivery',
      items: [
        'Hidden fees and unclear hourly billing surprises',
        'Website built without email capture, booking, or CRM sync',
        'Generic templates with slow load times and weak mobile UX',
        'Slow replies and zero post-launch automation support'
      ],
      icon: '✕'
    }
  };
  document.querySelectorAll('.toggle-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.toggle-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.getAttribute('data-compare');
      const data = compareData[key];
      if (compareTitle && compareList && data) {
        compareTitle.textContent = data.title;
        compareList.innerHTML = data.items
          .map((item) => `<li><span class="check ${key === 'grace' ? 'accent' : 'muted'}">${data.icon}</span> ${item}</li>`)
          .join('');
      }
    });
  });

  // 8. Multi-Service Picker, Website Pages (£100/page), £5 Consultation & Pop-Up Fashion Calculator
  const selectedPlatforms = new Set();
  const selectedPages = new Set();
  const selectedServices = new Set();
  let extraPages = 0;
  let hasConsultation = false;
  let displayedCalcTotal = 0;
  let calcPopDismissed = false;

  const stackCountEl = document.getElementById('stack-count');
  const stackTotalEl = document.getElementById('stack-total');
  const stackBookBtn = document.getElementById('stack-book-btn');
  const stackClearBtn = document.getElementById('stack-clear-btn');
  const extraPagesCountEl = document.getElementById('extra-pages-count');
  const pageMinusBtn = document.getElementById('page-minus-btn');
  const pagePlusBtn = document.getElementById('page-plus-btn');
  const consultToggleBtn = document.getElementById('consult-toggle-btn');

  // Pop-Up Calculator Elements
  const calcPopup = document.getElementById('calc-popup');
  const calcPopupTotalEl = document.getElementById('calc-popup-total');
  const calcPopupItemsEl = document.getElementById('calc-popup-items');
  const calcPopupClose = document.getElementById('calc-popup-close');
  const calcPopupBook = document.getElementById('calc-popup-book');
  const calcPopupEmail = document.getElementById('calc-popup-email');
  const calcFloatBtn = document.getElementById('calc-float-btn');

  function animateCalcNumber(targetVal) {
    if (!calcPopupTotalEl) return;
    const startVal = displayedCalcTotal;
    const startTime = performance.now();
    const duration = 380;
    function step(now) {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(startVal + (targetVal - startVal) * eased);
      calcPopupTotalEl.textContent = `£${val}`;
      if (p < 1) requestAnimationFrame(step);
      else displayedCalcTotal = targetVal;
    }
    requestAnimationFrame(step);
  }

  function getSelectionSummary() {
    const pageCount = selectedPages.size + extraPages;
    const platCount = selectedPlatforms.size;
    const svcCount = selectedServices.size;
    const pageCost = pageCount * 100;
    const platCost = platCount * 100;
    const svcCost = svcCount * 100;
    const consultCost = hasConsultation ? 5 : 0;
    const total = pageCost + platCost + svcCost + consultCost;

    const lines = [];
    if (svcCount > 0) {
      selectedServices.forEach((s) => lines.push({ label: `Service: ${s}`, price: '£100+' }));
    }
    if (pageCount > 0) {
      selectedPages.forEach((pg) => lines.push({ label: `Page: ${pg}`, price: '£100' }));
      if (extraPages > 0) lines.push({ label: `Extra Custom Pages (×${extraPages})`, price: `£${extraPages * 100}` });
    }
    if (platCount > 0) {
      selectedPlatforms.forEach((pl) => lines.push({ label: `Platform: ${pl}`, price: '£100+' }));
    }
    if (hasConsultation) {
      lines.push({ label: 'Strategy Consultation', price: '£5' });
    }

    const parts = [];
    if (svcCount > 0) parts.push(`${svcCount} service${svcCount === 1 ? '' : 's'} (£${svcCost}+)`);
    if (pageCount > 0) parts.push(`${pageCount} page${pageCount === 1 ? '' : 's'} (£${pageCost})`);
    if (platCount > 0) parts.push(`${platCount} platform${platCount === 1 ? '' : 's'} (£${platCost}+)`);
    if (hasConsultation) parts.push('Consultation (£5)');

    return { pageCount, platCount, svcCount, total, lines, summaryText: parts.join(' + ') };
  }

  function updateStackSummary(forceShowPopup = false) {
    const { pageCount, platCount, svcCount, total, lines, summaryText } = getSelectionSummary();
    const hasSelection = pageCount > 0 || platCount > 0 || svcCount > 0 || hasConsultation;
    if (extraPagesCountEl) extraPagesCountEl.textContent = String(extraPages);
    if (stackTotalEl) stackTotalEl.textContent = hasSelection ? `Total: £${total}+ GBP` : '£100+ / service or page';
    if (stackCountEl) {
      stackCountEl.textContent = hasSelection
        ? summaryText
        : 'Pick multiple services (£100+), website pages (£100/page), or £5 consultation';
    }
    if (stackBookBtn) {
      stackBookBtn.disabled = !hasSelection;
      stackBookBtn.textContent = hasSelection ? `BOOK PACKAGE (£${total}+) ↗` : 'BOOK SELECTED PACKAGE ↗';
    }
    if (consultToggleBtn) {
      consultToggleBtn.classList.toggle('selected', hasConsultation);
      consultToggleBtn.textContent = hasConsultation ? '✓ £5 CONSULTATION ADDED' : '+ ADD £5 CONSULTATION';
    }

    // Update Fashionable Pop-Up Calculator
    if (calcPopupItemsEl) {
      calcPopupItemsEl.innerHTML = lines.length
        ? lines.map((l) => `<div class="calc-line"><span>${l.label}</span><span>${l.price}</span></div>`).join('')
        : '<div class="calc-line"><span>No items selected yet</span><span>£0</span></div>';
    }
    animateCalcNumber(total);

    if (forceShowPopup) calcPopDismissed = false;
    if (calcPopup) {
      calcPopup.classList.toggle('is-open', hasSelection && !calcPopDismissed);
    }
  }

  document.querySelectorAll('.service-select-card').forEach((card) => {
    card.addEventListener('click', () => {
      const svc = card.getAttribute('data-multi-service');
      if (!svc) return;
      if (selectedServices.has(svc)) {
        selectedServices.delete(svc);
        card.classList.remove('selected');
      } else {
        selectedServices.add(svc);
        card.classList.add('selected');
      }
      updateStackSummary(true);
    });
  });

  consultToggleBtn?.addEventListener('click', () => {
    hasConsultation = !hasConsultation;
    updateStackSummary(true);
  });

  document.querySelectorAll('.page-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const pg = chip.getAttribute('data-page');
      if (!pg) return;
      if (selectedPages.has(pg)) {
        selectedPages.delete(pg);
        chip.classList.remove('selected');
      } else {
        selectedPages.add(pg);
        chip.classList.add('selected');
      }
      updateStackSummary(true);
    });
  });

  pageMinusBtn?.addEventListener('click', () => {
    if (extraPages > 0) {
      extraPages -= 1;
      updateStackSummary(true);
    }
  });
  pagePlusBtn?.addEventListener('click', () => {
    extraPages += 1;
    updateStackSummary(true);
  });

  document.querySelectorAll('.platform-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const plat = chip.getAttribute('data-platform');
      if (!plat) return;
      if (selectedPlatforms.has(plat)) {
        selectedPlatforms.delete(plat);
        chip.classList.remove('selected');
      } else {
        selectedPlatforms.add(plat);
        chip.classList.add('selected');
      }
      updateStackSummary(true);
    });
  });

  stackClearBtn?.addEventListener('click', () => {
    selectedPlatforms.clear();
    selectedPages.clear();
    selectedServices.clear();
    extraPages = 0;
    hasConsultation = false;
    document.querySelectorAll('.platform-chip, .page-chip, .service-select-card').forEach((c) => c.classList.remove('selected'));
    updateStackSummary(false);
  });

  calcPopupClose?.addEventListener('click', () => {
    calcPopDismissed = true;
    calcPopup?.classList.remove('is-open');
  });

  calcFloatBtn?.addEventListener('click', () => {
    calcPopDismissed = false;
    calcPopup?.classList.toggle('is-open');
  });

  function openPackageModal() {
    const { total, summaryText } = getSelectionSummary();
    const svcList = Array.from(selectedServices);
    const pagesList = Array.from(selectedPages);
    if (extraPages > 0) pagesList.push(`${extraPages} Extra Page(s)`);
    const platsList = Array.from(selectedPlatforms);
    const combined = [
      svcList.length ? `Services: ${svcList.join(', ')}` : '',
      pagesList.length ? `Pages: ${pagesList.join(', ')}` : '',
      platsList.length ? `Platforms: ${platsList.join(', ')}` : '',
      hasConsultation ? 'Includes £5 Strategy Consultation' : '',
      `Total: £${total}+`
    ].filter(Boolean).join(' | ');
    openModal(svcList[0] || 'Custom Package', combined, `Package Breakdown: ${summaryText} = £${total}+ GBP`);
  }

  stackBookBtn?.addEventListener('click', openPackageModal);
  calcPopupBook?.addEventListener('click', () => {
    const { total, summaryText } = getSelectionSummary();
    launchWhatsApp(`Hi GraceMidex! Here is my selected package:\n${summaryText}\n\nEstimated Total: £${total}+ GBP`);
  });
  calcPopupEmail?.addEventListener('click', () => {
    const { total, summaryText } = getSelectionSummary();
    launchEmail(`GraceMidex Package Estimate — £${total}+ GBP`, `Hi GraceMidex,\n\nSelected Items:\n${summaryText}\n\nEstimated Total: £${total}+ GBP`);
  });

  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      serviceCards.forEach((card) => {
        const match = cat === 'all' || card.getAttribute('data-category') === cat;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 8B. Realistic Full Website Demos (HTML & CSS) + Live Demo Lightbox
  const WEBSITE_DEMOS = {
    plumbing: {
      title: 'HydroFlow Plumbing & Heating — Live Website Concept',
      url: 'https://hydroflow-plumbing.gracemidex.demo',
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
        *{box-sizing:border-box;margin:0;padding:0;font-family:'Inter',system-ui,sans-serif}
        body{background:#f8fafc;color:#0f172a;line-height:1.5}
        nav{display:flex;justify-content:space-between;align-items:center;padding:18px 48px;background:#0f172a;color:#fff;position:sticky;top:0}
        .logo{font-weight:800;font-size:20px;letter-spacing:-.5px}.logo span{color:#38bdf8}
        .links{display:flex;gap:28px;font-size:14px;color:#cbd5e1}
        .btn{background:#0284c7;color:#fff;padding:11px 22px;border-radius:6px;font-weight:700;font-size:13px;display:inline-block;text-decoration:none}
        .hero{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;padding:64px 48px;background:linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%);color:#fff}
        .badge{display:inline-block;background:rgba(56,189,248,.2);color:#7dd3fc;padding:6px 14px;border-radius:99px;font-size:12px;font-weight:700;margin-bottom:16px}
        .hero h1{font-size:44px;line-height:1.08;margin-bottom:16px}
        .hero p{color:#cbd5e1;font-size:17px;margin-bottom:26px}
        .hero-art{background:#fff;border-radius:14px;padding:24px;color:#0f172a;box-shadow:0 24px 50px rgba(0,0,0,.35)}
        .sec{padding:56px 48px}
        .sec h2{font-size:30px;margin-bottom:10px}
        .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:28px}
        .card{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:24px;box-shadow:0 6px 18px rgba(15,23,42,.04)}
        .card h3{font-size:18px;margin:12px 0 8px}
        .card p{font-size:14px;color:#475569}
        .reviews{background:#e0f2fe;padding:48px;display:grid;grid-template-columns:1fr 1fr;gap:24px}
        .rev{background:#fff;padding:22px;border-radius:10px}
        footer{background:#090e1a;color:#94a3b8;padding:34px 48px;display:flex;justify-content:space-between;align-items:center;font-size:14px}
      </style></head><body>
        <nav><div class="logo">Hydro<span>Flow</span> Plumbing</div><div class="links"><span>Services</span><span>Emergency 24/7</span><span>Pricing</span><span>Reviews</span><span>Contact</span></div><a href="#book" class="btn">Book a Plumber</a></nav>
        <section class="hero">
          <div>
            <div class="badge">● 30-MINUTE EMERGENCY RESPONSE • GAS SAFE REGISTERED</div>
            <h1>Fast, Reliable Plumbing &amp; Boiler Repairs Done Right.</h1>
            <p>Transparent upfront quotes, zero callout fees, and certified engineers serving homes and businesses 24/7.</p>
            <div style="display:flex;gap:12px"><a href="#book" class="btn" style="background:#38bdf8;color:#0f172a">Book Online Now</a><a href="#services" class="btn" style="background:transparent;border:1px solid #64748b">Call 0800 555 0192</a></div>
          </div>
          <div class="hero-art">
            <svg viewBox="0 0 420 220" width="100%" style="border-radius:8px;background:linear-gradient(135deg,#e0f2fe,#bae6fd)">
              <rect x="28" y="28" width="160" height="164" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
              <circle cx="108" cy="86" r="34" fill="#0284c7" fill-opacity="0.15"/>
              <path d="M96 86h24M108 74v24" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <text x="108" y="148" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Boiler &amp; Pipe Care</text>
              <text x="108" y="168" text-anchor="middle" font-size="11" fill="#475569">Same-Day Engineers</text>
              <rect x="210" y="28" width="182" height="74" rx="8" fill="#0f172a"/>
              <text x="228" y="58" font-size="12" fill="#38bdf8" font-weight="700">NEXT AVAILABLE SLOT</text>
              <text x="228" y="82" font-size="18" fill="#fff" font-weight="700">Today • 14:30 PM</text>
              <rect x="210" y="116" width="182" height="76" rx="8" fill="#ffffff"/>
              <text x="228" y="146" font-size="14" font-weight="700" fill="#0f172a">★★★★★ 4.9 / 5</text>
              <text x="228" y="168" font-size="11" fill="#475569">Verified Local Homeowners</text>
            </svg>
          </div>
        </section>
        <section class="sec" id="services">
          <h2>Core Plumbing &amp; Heating Services</h2>
          <p style="color:#475569">Fixed pricing before work begins with a 12-month workmanship guarantee.</p>
          <div class="grid3">
            <div class="card"><strong style="color:#0284c7">01 • EMERGENCY</strong><h3>Burst Pipes &amp; Leak Repair</h3><p>Rapid thermal leak detection and copper or PEX pipe replacement to protect your property.</p></div>
            <div class="card"><strong style="color:#0284c7">02 • HEATING</strong><h3>Boiler Service &amp; Installs</h3><p>Annual safety checks, radiator balancing, and A-rated combi boiler upgrades.</p></div>
            <div class="card"><strong style="color:#0284c7">03 • REMODELING</strong><h3>Full Bathroom Fitting</h3><p>Complete tiling, walk-in showers, concealed cisterns, and underfloor heating.</p></div>
          </div>
        </section>
        <section class="reviews">
          <div class="rev"><p>“Arrived in 25 minutes when a pipe burst under our kitchen sink. Clean, polite, and reasonably priced.”</p><strong style="display:block;margin-top:10px">— David H., Homeowner</strong></div>
          <div class="rev"><p>“Installed our new combi boiler in one day and set up our smart thermostat cleanly.”</p><strong style="display:block;margin-top:10px">— Claire P., Property Manager</strong></div>
        </section>
        <footer id="book"><div><strong>HydroFlow Plumbing</strong> — Open 24/7</div><div>hello@hydroflow-concept.co.uk • Book Instant Engineer</div></footer>
      </body></html>`
    },
    coaching: {
      title: 'ElevatePath Life Coaching — Live Website Concept',
      url: 'https://elevatepath-coaching.gracemidex.demo',
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
        *{box-sizing:border-box;margin:0;padding:0;font-family:'Inter',system-ui,sans-serif}
        body{background:#faf8f5;color:#1c1917;line-height:1.55}
        nav{display:flex;justify-content:space-between;align-items:center;padding:20px 52px;background:#faf8f5;border-bottom:1px solid #e7e5e4}
        .logo{font-weight:700;font-size:20px;font-family:Georgia,serif}
        .links{display:flex;gap:28px;font-size:14px;color:#57534e}
        .btn{background:#1c1917;color:#fff;padding:12px 24px;border-radius:99px;font-weight:600;font-size:13px;text-decoration:none}
        .hero{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:center;padding:64px 52px}
        .hero h1{font-family:Georgia,serif;font-size:48px;line-height:1.08;margin-bottom:18px;color:#1c1917}
        .hero p{color:#57534e;font-size:17px;margin-bottom:28px}
        .portrait{background:linear-gradient(160deg,#fde68a,#f59e0b);border-radius:20px;padding:28px;color:#1c1917;min-height:300px;display:flex;flex-direction:column;justify-content:flex-end}
        .sec{padding:56px 52px;background:#fff}
        .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:28px}
        .card{background:#faf8f5;border:1px solid #e7e5e4;border-radius:14px;padding:26px}
        .about{display:grid;grid-template-columns:1fr 1fr;gap:36px;padding:56px 52px;background:#1c1917;color:#faf8f5}
        footer{padding:28px 52px;background:#0c0a09;color:#a8a29e;display:flex;justify-content:space-between;font-size:13px}
      </style></head><body>
        <nav><div class="logo">ElevatePath.</div><div class="links"><span>Programs</span><span>About</span><span>Client Stories</span><span>Book Call</span></div><a href="#cta" class="btn">Book Discovery Call</a></nav>
        <section class="hero">
          <div>
            <span style="font-size:12px;font-weight:700;letter-spacing:2px;color:#b45309">EXECUTIVE &amp; LIFE COACHING</span>
            <h1>Design a Purpose-Driven Life Without Burnout.</h1>
            <p>Practical mindset frameworks, weekly accountability, and career clarity coaching for ambitious professionals ready for their next chapter.</p>
            <a href="#cta" class="btn" style="background:#b45309">Start Your 90-Day Journey →</a>
          </div>
          <div class="portrait">
            <svg viewBox="0 0 360 180" width="100%" style="margin-bottom:14px">
              <circle cx="180" cy="68" r="36" fill="#1c1917" fill-opacity=".18"/>
              <circle cx="180" cy="64" r="24" fill="#fff7ed"/>
              <path d="M120 155c0-32 27-55 60-55s60 23 60 55" fill="#1c1917"/>
            </svg>
            <strong style="font-family:Georgia,serif;font-size:20px">Hannah Brooks, ICF Certified Coach</strong>
            <span style="font-size:13px;opacity:.85">Helping leaders reclaim focus, confidence &amp; balance</span>
          </div>
        </section>
        <section class="sec">
          <h2 style="font-family:Georgia,serif;font-size:32px">Coaching Programs</h2>
          <div class="grid3">
            <div class="card"><strong style="color:#b45309">01 / 1:1 PRIVATE</strong><h3 style="margin:10px 0">Executive Clarity</h3><p style="font-size:14px;color:#57534e">Bi-weekly 60-min deep dives, custom habit roadmap, and private voice support.</p></div>
            <div class="card"><strong style="color:#b45309">02 / ACCELERATOR</strong><h3 style="margin:10px 0">90-Day Career Pivot</h3><p style="font-size:14px;color:#57534e">Align your strengths, leadership narrative, and confident next-role transition.</p></div>
            <div class="card"><strong style="color:#b45309">03 / WORKSHOPS</strong><h3 style="margin:10px 0">Team Resilience</h3><p style="font-size:14px;color:#57534e">Interactive half-day workshops on sustainable performance and communication.</p></div>
          </div>
        </section>
        <section class="about">
          <div><span style="color:#f59e0b;font-size:12px;font-weight:700">ABOUT THE METHOD</span><h2 style="font-family:Georgia,serif;font-size:30px;margin:10px 0">Clarity First. Consistent Action Second.</h2><p style="color:#d6d3d1">Every coaching engagement pairs reflective strategy with measurable weekly commitments.</p></div>
          <div style="background:#292524;padding:24px;border-radius:12px"><p style="font-style:italic">“Working with Hannah transformed how I lead my team and set boundaries around my time.”</p><strong style="display:block;margin-top:12px;color:#fbbf24">— Rachel M., Creative Director</strong></div>
        </section>
        <footer id="cta"><span>ElevatePath Coaching Studio</span><span>Book a Free 20-Min Discovery Call</span></footer>
      </body></html>`
    },
    cleaning: {
      title: 'PureNest Cleaning Co. — Live Website Concept',
      url: 'https://purenest-cleaning.gracemidex.demo',
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
        *{box-sizing:border-box;margin:0;padding:0;font-family:'Inter',system-ui,sans-serif}
        body{background:#f0fdfa;color:#0f172a;line-height:1.5}
        nav{display:flex;justify-content:space-between;align-items:center;padding:18px 48px;background:#fff;border-bottom:1px solid #ccfbf1}
        .logo{font-weight:800;font-size:20px;color:#0f766e}
        .links{display:flex;gap:26px;font-size:14px;color:#475569}
        .btn{background:#0d9488;color:#fff;padding:11px 22px;border-radius:8px;font-weight:700;font-size:13px;text-decoration:none}
        .hero{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;padding:56px 48px;background:linear-gradient(135deg,#042f2e,#115e59);color:#fff}
        .hero h1{font-size:42px;line-height:1.08;margin-bottom:14px}
        .sec{padding:52px 48px;background:#fff}
        .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:26px}
        .price-card{border:1px solid #cbd5e1;border-radius:14px;padding:26px;background:#f8fafc}
        .price-card.pop{border:2px solid #0d9488;background:#f0fdfa}
        .price{font-size:32px;font-weight:800;color:#0f766e;margin:10px 0}
        footer{background:#042f2e;color:#99f6e4;padding:30px 48px;display:flex;justify-content:space-between;font-size:13px}
      </style></head><body>
        <nav><div class="logo">PureNest Cleaning</div><div class="links"><span>Home Cleaning</span><span>Office Care</span><span>Pricing</span><span>Reviews</span></div><a href="#quote" class="btn">Get Instant Quote</a></nav>
        <section class="hero">
          <div>
            <span style="background:rgba(45,212,191,.2);color:#5eead4;padding:5px 12px;border-radius:99px;font-size:12px;font-weight:700">ECO-FRIENDLY • DBS-CHECKED TEAMS</span>
            <h1>Spotless Homes &amp; Offices Without Lifting a Finger.</h1>
            <p style="color:#ccfbf1;margin-bottom:24px">Book vetted, insured cleaning specialists in 60 seconds with flexible weekly, bi-weekly, or deep-clean plans.</p>
            <a href="#quote" class="btn" style="background:#2dd4bf;color:#042f2e">Request Free Quote →</a>
          </div>
          <div style="background:#fff;color:#0f172a;padding:24px;border-radius:14px">
            <strong style="color:#0f766e;font-size:13px">QUICK ESTIMATE</strong>
            <h3 style="margin:6px 0 14px">Book Your Clean in 3 Steps</h3>
            <div style="display:grid;gap:10px;font-size:13px">
              <div style="padding:10px;background:#f0fdfa;border-radius:6px">1. Choose Home Size &amp; Frequency</div>
              <div style="padding:10px;background:#f0fdfa;border-radius:6px">2. Pick Preferred Arrival Window</div>
              <div style="padding:10px;background:#0d9488;color:#fff;border-radius:6px;text-align:center;font-weight:700">Instant Price Calculated ✓</div>
            </div>
          </div>
        </section>
        <section class="sec">
          <h2 style="font-size:30px">Transparent Cleaning Packages</h2>
          <div class="grid3">
            <div class="price-card"><strong>REGULAR HOME</strong><div class="price">£65<small style="font-size:14px;color:#475569"> / visit</small></div><p style="font-size:14px;color:#475569">Kitchen, bathrooms, bedrooms, dusting &amp; eco-safe floor care.</p></div>
            <div class="price-card pop"><strong>DEEP SPRING CLEAN</strong><div class="price">£140<small style="font-size:14px;color:#475569"> / flat rate</small></div><p style="font-size:14px;color:#475569">Inside appliances, skirting boards, limescale removal &amp; sanitizing.</p></div>
            <div class="price-card"><strong>OFFICE &amp; COMMERCIAL</strong><div class="price">£190<small style="font-size:14px;color:#475569"> / week</small></div><p style="font-size:14px;color:#475569">After-hours workspace, washroom &amp; reception upkeep.</p></div>
          </div>
          <div style="margin-top:28px;padding:20px;background:#f0fdfa;border-radius:10px;display:flex;justify-content:space-between;align-items:center">
            <span><strong>★★★★★ 4.9/5 Customer Rating</strong> — “Always punctual and our studio gleams every Monday morning.”</span>
            <a href="#quote" class="btn">Book Clean</a>
          </div>
        </section>
        <footer id="quote"><span>PureNest Cleaning Co. • Insured &amp; Eco-Certified</span><span>quotes@purenest-concept.co.uk</span></footer>
      </body></html>`
    },
    realestate: {
      title: 'CrownKey Estates — Live Website Concept',
      url: 'https://crownkey-estates.gracemidex.demo',
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
        *{box-sizing:border-box;margin:0;padding:0;font-family:'Inter',system-ui,sans-serif}
        body{background:#f8fafc;color:#0f172a;line-height:1.5}
        nav{display:flex;justify-content:space-between;align-items:center;padding:18px 48px;background:#0f172a;color:#fff}
        .logo{font-weight:700;font-size:20px;letter-spacing:.5px}.logo span{color:#eab308}
        .btn{background:#eab308;color:#0f172a;padding:10px 20px;border-radius:4px;font-weight:700;font-size:13px;text-decoration:none}
        .hero{padding:56px 48px;background:linear-gradient(120deg,#111827,#1e293b);color:#fff}
        .searchbar{margin-top:26px;background:#fff;color:#0f172a;padding:14px;border-radius:8px;display:grid;grid-template-columns:1.2fr 1fr 1fr auto;gap:12px;align-items:center}
        .field{padding:10px 14px;background:#f1f5f9;border-radius:4px;font-size:13px;color:#475569}
        .sec{padding:52px 48px}
        .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:24px}
        .prop{background:#fff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden}
        .prop-img{height:165px;display:flex;align-items:flex-end;padding:14px;color:#fff;font-weight:700}
        .prop-body{padding:20px}
        footer{background:#0f172a;color:#94a3b8;padding:28px 48px;display:flex;justify-content:space-between;font-size:13px}
      </style></head><body>
        <nav><div class="logo">CROWN<span>KEY</span> ESTATES</div><div style="display:flex;gap:24px;font-size:14px;color:#cbd5e1"><span>Buy</span><span>Rent</span><span>Valuations</span><span>Agents</span></div><a href="#enquire" class="btn">Book Valuation</a></nav>
        <section class="hero">
          <span style="color:#fde047;font-size:12px;font-weight:700;letter-spacing:1.5px">PRIME RESIDENTIAL &amp; COMMERCIAL</span>
          <h1 style="font-size:42px;max-width:680px;margin:10px 0">Find Architectural Homes Tailored to Your Lifestyle.</h1>
          <div class="searchbar">
            <div class="field">Location: London, Surrey &amp; Manchester</div>
            <div class="field">Property: Townhouse / Penthouse</div>
            <div class="field">Budget: £400k – £2.5M</div>
            <a href="#listings" class="btn">Search Homes</a>
          </div>
        </section>
        <section class="sec" id="listings">
          <h2 style="font-size:28px">Featured Property Listings</h2>
          <div class="grid3">
            <div class="prop">
              <div class="prop-img" style="background:linear-gradient(135deg,#1e3a8a,#3b82f6)">£1,150,000 • FOR SALE</div>
              <div class="prop-body"><h3>Kensington Glass Townhouse</h3><p style="font-size:13px;color:#475569;margin:6px 0 14px">4 Beds • 3 Baths • Private Courtyard</p><a href="#enquire" class="btn" style="background:#0f172a;color:#fff;display:block;text-align:center">Enquire / Book Viewing</a></div>
            </div>
            <div class="prop">
              <div class="prop-img" style="background:linear-gradient(135deg,#334155,#64748b)">£625,000 • NEW LISTING</div>
              <div class="prop-body"><h3>Riverside Sky Loft</h3><p style="font-size:13px;color:#475569;margin:6px 0 14px">2 Beds • 2 Baths • Balcony Terrace</p><a href="#enquire" class="btn" style="background:#0f172a;color:#fff;display:block;text-align:center">Enquire / Book Viewing</a></div>
            </div>
            <div class="prop">
              <div class="prop-img" style="background:linear-gradient(135deg,#064e3b,#10b981)">£485,000 • GARDEN HOME</div>
              <div class="prop-body"><h3>Oakridge Family Residence</h3><p style="font-size:13px;color:#475569;margin:6px 0 14px">3 Beds • 2 Baths • Double Garage</p><a href="#enquire" class="btn" style="background:#0f172a;color:#fff;display:block;text-align:center">Enquire / Book Viewing</a></div>
            </div>
          </div>
        </section>
        <footer id="enquire"><span>CrownKey Estates UK</span><span>Private Viewings Available 7 Days a Week</span></footer>
      </body></html>`
    },
    restaurant: {
      title: 'Saffron & Hearth Bistro — Live Website Concept',
      url: 'https://saffron-hearth.gracemidex.demo',
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
        *{box-sizing:border-box;margin:0;padding:0;font-family:'Inter',system-ui,sans-serif}
        body{background:#120d0b;color:#f5f5f4;line-height:1.55}
        nav{display:flex;justify-content:space-between;align-items:center;padding:20px 48px;border-bottom:1px solid rgba(251,146,60,.2)}
        .logo{font-family:Georgia,serif;font-size:22px;color:#fb923c}
        .btn{background:#ea580c;color:#fff;padding:11px 22px;border-radius:4px;font-weight:700;font-size:13px;text-decoration:none}
        .hero{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;padding:58px 48px;background:radial-gradient(circle at 75% 40%,rgba(234,88,12,.25),transparent 55%)}
        .hero h1{font-family:Georgia,serif;font-size:46px;line-height:1.06;margin-bottom:16px}
        .dish{background:#1c1411;border:1px solid rgba(251,146,60,.35);border-radius:14px;padding:28px;text-align:center}
        .sec{padding:52px 48px;background:#1a120f}
        .menu-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;margin-top:24px}
        .menu-item{display:flex;justify-content:space-between;padding:18px;background:#120d0b;border:1px solid rgba(255,255,255,.08)}
        .res-bar{margin:40px 48px;padding:28px;background:#ea580c;color:#fff;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px}
        footer{padding:28px 48px;background:#0a0706;color:#a8a29e;display:flex;justify-content:space-between;font-size:13px}
      </style></head><body>
        <nav><div class="logo">Saffron &amp; Hearth</div><div style="display:flex;gap:26px;font-size:14px;color:#d6d3d1"><span>Menu</span><span>Tasting</span><span>Private Dining</span><span>Location</span></div><a href="#reserve" class="btn">Reserve a Table</a></nav>
        <section class="hero">
          <div>
            <span style="color:#fb923c;font-size:12px;font-weight:700;letter-spacing:2px">WOOD-FIRED SEASONAL DINING</span>
            <h1>Crafted Over Open Flame, Served with Warmth.</h1>
            <p style="color:#d6d3d1;margin-bottom:26px">Locally sourced British produce, handmade pasta, and charcoal-grilled mains paired with curated wines.</p>
            <div style="display:flex;gap:12px"><a href="#reserve" class="btn">Book Table Online</a><a href="#menu" class="btn" style="background:transparent;border:1px solid #78716c">Explore Menu</a></div>
          </div>
          <div class="dish">
            <svg viewBox="0 0 260 150" width="100%">
              <ellipse cx="130" cy="80" rx="90" ry="48" fill="#29201c" stroke="#fb923c" stroke-width="2"/>
              <ellipse cx="130" cy="78" rx="64" ry="30" fill="#ea580c" fill-opacity=".35"/>
              <circle cx="115" cy="74" r="14" fill="#fb923c"/>
              <circle cx="148" cy="80" r="11" fill="#fde047"/>
            </svg>
            <strong style="font-family:Georgia,serif;font-size:18px;display:block;margin-top:8px">Chef’s 5-Course Tasting Experience</strong>
            <span style="font-size:13px;color:#d6d3d1">Wed – Sun • Evenings from 17:30</span>
          </div>
        </section>
        <section class="sec" id="menu">
          <h2 style="font-family:Georgia,serif;font-size:32px">Signature Menu Highlights</h2>
          <div class="menu-grid">
            <div class="menu-item"><div><strong>Charred Sea Bass &amp; Saffron Broth</strong><p style="font-size:13px;color:#a8a29e">Fennel purée, samphire, sourdough crisp</p></div><strong style="color:#fb923c">£26</strong></div>
            <div class="menu-item"><div><strong>28-Day Dry-Aged Ribeye</strong><p style="font-size:13px;color:#a8a29e">Bone marrow jus, rosemary roast potatoes</p></div><strong style="color:#fb923c">£34</strong></div>
            <div class="menu-item"><div><strong>Truffle Wild Mushroom Risotto</strong><p style="font-size:13px;color:#a8a29e">Aged parmesan crisp, herb oil</p></div><strong style="color:#fb923c">£21</strong></div>
            <div class="menu-item"><div><strong>Smoked Honey &amp; Fig Tart</strong><p style="font-size:13px;color:#a8a29e">Madagascar vanilla mascarpone</p></div><strong style="color:#fb923c">£11</strong></div>
          </div>
        </section>
        <div class="res-bar" id="reserve">
          <div><h3 style="font-family:Georgia,serif;font-size:24px">Reserve Your Evening Table</h3><span style="font-size:14px">Instant confirmation for parties of 2–12 guests</span></div>
          <a href="#reserve" class="btn" style="background:#120d0b;color:#fff">Confirm Reservation →</a>
        </div>
        <footer><span>42 Market Lane, Soho • Tue–Sun 12:00–23:00</span><span>reservations@saffronhearth-concept.co.uk</span></footer>
      </body></html>`
    }
  };

  function hydrateWebsitePreviews() {
    document.querySelectorAll('.preview-viewport').forEach((vp) => {
      const key = vp.getAttribute('data-demo-key');
      const iframe = vp.querySelector('iframe');
      if (key && WEBSITE_DEMOS[key] && iframe) {
        iframe.srcdoc = WEBSITE_DEMOS[key].html;
        const scale = vp.clientWidth / 1200;
        iframe.style.transform = `scale(${scale})`;
      }
    });
  }
  hydrateWebsitePreviews();
  window.addEventListener('resize', () => {
    document.querySelectorAll('.preview-viewport').forEach((vp) => {
      const iframe = vp.querySelector('iframe');
      if (iframe) iframe.style.transform = `scale(${vp.clientWidth / 1200})`;
    });
  });

  // Live Demo Modal
  const demoModal = document.getElementById('demo-modal');
  const demoModalTitle = document.getElementById('demo-modal-title');
  const demoModalUrl = document.getElementById('demo-modal-url');
  const demoIframe = document.getElementById('demo-iframe');
  const demoModalClose = document.getElementById('demo-modal-close');

  document.querySelectorAll('.view-demo-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-demo-key');
      const demo = WEBSITE_DEMOS[key];
      if (!demo) return;
      if (demoModalTitle) demoModalTitle.textContent = demo.title;
      if (demoModalUrl) demoModalUrl.textContent = demo.url;
      if (demoIframe) demoIframe.srcdoc = demo.html;
      demoModal?.classList.add('open');
      demoModal?.setAttribute('aria-hidden', 'false');
    });
  });
  function closeDemoModal() {
    demoModal?.classList.remove('open');
    demoModal?.setAttribute('aria-hidden', 'true');
  }
  demoModalClose?.addEventListener('click', closeDemoModal);
  demoModal?.addEventListener('click', (e) => { if (e.target === demoModal) closeDemoModal(); });

  // 9. Quote Modal & Contact Handlers
  const modal = document.getElementById('quote-modal');
  const modalClose = document.getElementById('modal-close');
  const mPlatform = document.getElementById('m-platform');
  const mDetails = document.getElementById('m-details');
  let selectedModalService = 'Website Design';

  function openModal(service, platform, prefillDetails) {
    if (service) {
      selectedModalService = service;
      document.querySelectorAll('.m-chip').forEach((c) => {
        c.classList.toggle('active', c.getAttribute('data-val') === service);
      });
    }
    if (mPlatform && platform !== undefined) mPlatform.value = platform;
    if (mDetails && prefillDetails !== undefined) mDetails.value = prefillDetails;
    modal?.classList.add('open');
    modal?.setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-service') || 'Website Design', ''));
  });
  document.querySelectorAll('.m-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.m-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      selectedModalService = chip.getAttribute('data-val') || 'Website Design';
    });
  });
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  function launchWhatsApp(text) {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }
  function launchEmail(subject, body) {
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  document.getElementById('modal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const plat = mPlatform?.value.trim() || 'Not specified';
    launchWhatsApp(`Hi GraceMidex! I want to book ${selectedModalService} (${plat}) starting at £100+.\n\nProject Goal: ${mDetails?.value.trim()}`);
    closeModal();
  });

  document.getElementById('modal-email-btn')?.addEventListener('click', () => {
    const plat = mPlatform?.value.trim() || 'Not specified';
    launchEmail(`Project Inquiry: ${selectedModalService} (${plat})`, `Hi GraceMidex,\n\nService: ${selectedModalService}\nPlatform/Pages: ${plat}\n\nDetails:\n${mDetails?.value.trim() || ''}`);
    closeModal();
  });

  const mainForm = document.getElementById('main-contact-form');
  const formFeedback = document.getElementById('form-feedback');
  mainForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name')?.value.trim();
    const email = document.getElementById('c-email')?.value.trim();
    const service = document.getElementById('c-service')?.value;
    const platform = document.getElementById('c-platform')?.value.trim() || 'Flexible';
    const message = document.getElementById('c-message')?.value.trim();
    launchWhatsApp(`Hi GraceMidex! My name is ${name} (${email}).\nService: ${service}\nPlatform(s): ${platform}\n\nProject Details:\n${message}`);
    if (formFeedback) formFeedback.textContent = 'Opening WhatsApp with your project brief...';
  });

  document.getElementById('send-email-btn')?.addEventListener('click', () => {
    const name = document.getElementById('c-name')?.value.trim() || 'Client';
    const email = document.getElementById('c-email')?.value.trim() || '';
    const service = document.getElementById('c-service')?.value;
    const platform = document.getElementById('c-platform')?.value.trim() || 'Flexible';
    const message = document.getElementById('c-message')?.value.trim() || '';
    launchEmail(`New Project Brief from ${name} — ${service}`, `Name: ${name}\nEmail: ${email}\nService: ${service}\nPlatform(s): ${platform}\n\nDetails:\n${message}`);
    if (formFeedback) formFeedback.textContent = 'Opening your email client to graceagencyb@gmail.com...';
  });

  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  }
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      try { await navigator.clipboard.writeText(val); showToast(`Copied: ${val}`); }
      catch (_) { showToast(val); }
    });
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
