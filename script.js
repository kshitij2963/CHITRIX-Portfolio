(() => {
  'use strict';

  const STUDIO_EMAIL = 'hellochitrix@gmail.com';

  const CONCEPT_BRIEFS = {
    vana: {
      kicker: 'CONCEPT STUDY 01 · BRAND & WEB UI',
      title: 'Vana & Veda Botanicals',
      brief:
        'Design an apothecary brand world and digital flagship for a slow-crafted botanical skincare line rooted in classical Indian herbology without feeling dated.',
      approach:
        'Paired an engraved crest and tactile serif typography with a calm editorial storefront—balancing storytelling, clear ingredient clarity, and lightweight conversion.',
      disciplines: 'Brand Identity · Packaging · Web UI / UX',
      deliverables: 'Visual Crest, Label System, Responsive Storefront Concept',
      scopeValue: 'Brand & Story',
    },
    lekha: {
      kicker: 'CONCEPT STUDY 02 · DIGITAL CRAFT',
      title: 'Lekha Editorial Reader',
      brief:
        'Explore how long-form web essays and archival journals can feel as restful and memorable as reading from warm cotton paper.',
      approach:
        'Engineered a keyboard-first reader interface concept with margin annotation drawers, optical typography scales, and zero visual clutter across mobile and desktop.',
      disciplines: 'Product UI / UX · Web Development · Typography',
      deliverables: 'Design System, Interactive Prototype, Reader Architecture',
      scopeValue: 'Web & App Build',
    },
    arthpulse: {
      kicker: 'CONCEPT STUDY 03 · DATA & CLARITY',
      title: 'ArthPulse Margin Ledger',
      brief:
        'Turn fragmented retail sales, discount, and stock spreadsheets into a single Monday-morning decision view for growing independent brands.',
      approach:
        'Structured a layered Power BI model highlighting contribution margin, slow-moving SKUs, and channel momentum—framed in plain language rather than dense jargon.',
      disciplines: 'Data Analytics · Power BI · Data Storytelling',
      deliverables: 'KPI Hierarchy, Executive Summary View, Weekly Action Playbook',
      scopeValue: 'Data & Power BI',
    },
  };

  /* ------------------------------------------------------------------ */
  /* 1. Mobile Navigation                                               */
  /* ------------------------------------------------------------------ */
  function initNavigation() {
    const menuButton = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('.site-header nav');
    if (!menuButton || !navigation) return;

    const closeMenu = () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    };

    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      navigation.classList.toggle('is-open', !open);
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
        closeMenu();
        menuButton.focus();
      }
    });

    // Scrolled header chrome + hairline brass progress bar
    const header = document.querySelector('.site-header');
    const progressBar = document.querySelector('.ink-progress');
    let ticking = false;

    const updateScrollChrome = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 48);
      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
      }
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateScrollChrome);
        }
      },
      { passive: true }
    );
    updateScrollChrome();

    // Highlight active section link as visitor scrolls
    if ('IntersectionObserver' in window) {
      const navLinks = Array.from(navigation.querySelectorAll('a[href^="#"]'));
      const sectionMap = new Map();
      navLinks.forEach((link) => {
        const id = link.getAttribute('href').slice(1);
        const sec = document.getElementById(id);
        if (sec) sectionMap.set(sec, link);
      });

      const activeObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navLinks.forEach((a) => a.classList.remove('is-active'));
              const activeLink = sectionMap.get(entry.target);
              if (activeLink) activeLink.classList.add('is-active');
            }
          });
        },
        { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
      );
      sectionMap.forEach((_, sec) => activeObserver.observe(sec));
    }
  }

  /* ------------------------------------------------------------------ */
  /* 2. Image Fallback Guard                                            */
  /* ------------------------------------------------------------------ */
  function initImageFallbacks() {
    document.querySelectorAll('.hero-photo, .practice-photo, .person-photo').forEach((img) => {
      const markFallback = () => {
        img.hidden = true;
        if (img.parentElement) img.parentElement.classList.add('is-fallback');
      };
      if (img.complete && img.naturalWidth === 0) {
        markFallback();
      } else {
        img.addEventListener('error', markFallback, { once: true });
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* 3. Section Scroll Reveals                                          */
  /* ------------------------------------------------------------------ */
  function initScrollReveals() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------ */
  /* 4. Literal Quill-Writing Reveal Engine                             */
  /* ------------------------------------------------------------------ */
  function createQuillCursor(theme) {
    const wrap = document.createElement('span');
    wrap.className = 'quill-cursor';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    wrap.innerHTML =
      '<span class="quill-ink-bead"></span>' +
      '<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '  <path d="M15 26 C18 16.5, 25 8.5, 37.5 2.5 C34.5 14.5, 27.5 23.5, 16.5 30.5 Z" fill="var(--nib-fill)" fill-opacity="0.22" stroke="var(--nib-stroke)" stroke-width="1.35" stroke-linejoin="round"/>' +
      '  <path d="M2 37 L9 23.5 L15.5 26 L16.5 31.5 L2 37 Z" fill="var(--nib-fill)" stroke="var(--nib-stroke)" stroke-width="1.25" stroke-linejoin="round"/>' +
      '  <path d="M2 37 L12.5 27.2 M12.5 27.2 Q24 16 37.5 2.5" stroke="var(--nib-slit)" stroke-width="1.2" stroke-linecap="round"/>' +
      '  <circle cx="12.6" cy="27.2" r="1.45" fill="var(--nib-slit)"/>' +
      '</svg>';
    return wrap;
  }

  function hasWrappedVisualLines(lineEl) {
    const range = document.createRange();
    range.selectNodeContents(lineEl);
    const rects = Array.from(range.getClientRects()).filter((r) => r.width > 1 && r.height > 1);
    if (rects.length <= 1) return false;
    const rows = new Set(rects.map((r) => Math.round(r.top / 12)));
    return rows.size > 1;
  }

  function splitWrappedLine(lineEl) {
    if (!hasWrappedVisualLines(lineEl)) {
      return [lineEl];
    }

    // Wrap individual words inside their original parent elements so <em> styling stays intact.
    const textNodes = [];
    const walker = document.createTreeWalker(lineEl, NodeFilter.SHOW_TEXT);
    let current;
    while ((current = walker.nextNode())) {
      if (current.nodeValue && current.nodeValue.trim().length > 0) {
        textNodes.push(current);
      }
    }

    textNodes.forEach((node) => {
      const parent = node.parentNode;
      const inEm = parent && parent.tagName === 'EM';
      const tokens = node.nodeValue.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      tokens.forEach((tok) => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) {
          frag.appendChild(document.createTextNode(tok));
        } else {
          const span = document.createElement('span');
          span.className = 'q-tok';
          span.dataset.em = inEm ? '1' : '0';
          span.textContent = tok;
          frag.appendChild(span);
        }
      });
      parent.replaceChild(frag, node);
    });

    const tokEls = Array.from(lineEl.querySelectorAll('.q-tok'));
    if (!tokEls.length) return [lineEl];

    const groups = [];
    tokEls.forEach((tok) => {
      const rect = tok.getBoundingClientRect();
      const lastGroup = groups[groups.length - 1];
      if (!lastGroup || Math.abs(rect.top - lastGroup.top) > Math.max(8, rect.height * 0.45)) {
        groups.push({ top: rect.top, items: [tok] });
      } else {
        lastGroup.items.push(tok);
      }
    });

    if (groups.length <= 1) return [lineEl];

    // Rebuild lineEl cleanly as stacked .q-vline fragments.
    lineEl.textContent = '';
    const vLines = [];
    groups.forEach((group, groupIndex) => {
      const vLine = document.createElement('span');
      vLine.className = 'q-vline';
      group.items.forEach((tok, idx) => {
        if (idx > 0) vLine.appendChild(document.createTextNode(' '));
        if (tok.dataset.em === '1') {
          const em = document.createElement('em');
          em.textContent = tok.textContent;
          vLine.appendChild(em);
        } else {
          vLine.appendChild(document.createTextNode(tok.textContent));
        }
      });
      lineEl.appendChild(vLine);
      if (groupIndex < groups.length - 1) {
        lineEl.appendChild(document.createTextNode(' '));
      }
      vLines.push(vLine);
    });

    return vLines;
  }

  function animateQuillBlock(block) {
    if (block.dataset.quillStarted === '1') return;
    block.dataset.quillStarted = '1';

    const originalHTML = block.innerHTML;
    const rawLines = Array.from(block.querySelectorAll('.quill-line'));
    if (!rawLines.length) {
      block.classList.add('quill-done');
      return;
    }

    const targets = [];
    rawLines.forEach((line) => {
      splitWrappedLine(line).forEach((segment) => targets.push(segment));
    });

    targets.forEach((el) => {
      el.style.clipPath = 'inset(-20% 100% -24% -4%)';
    });
    block.classList.add('quill-ready');

    const cursor = createQuillCursor(block.dataset.quillTheme);
    block.appendChild(cursor);

    const isHero = block.hasAttribute('data-quill-hero');
    const durations = targets.map((el) => {
      const chars = el.textContent.trim().length;
      const msPerChar = isHero ? 56 : 36;
      return Math.min(isHero ? 1020 : 800, Math.max(isHero ? 640 : 480, chars * msPerChar));
    });

    const liftGapMs = 110;
    const easeInOut = (t) => 0.5 - Math.cos(Math.PI * t) / 2;

    let lineIndex = 0;
    let phase = 'write';
    let phaseStart = performance.now();

    const positionNib = (x, y, tiltDeg) => {
      cursor.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-5%, -92.5%) rotate(${tiltDeg.toFixed(2)}deg)`;
    };

    const getLineMetrics = (el) => {
      const bRect = block.getBoundingClientRect();
      const lRect = el.getBoundingClientRect();
      return {
        startX: lRect.left - bRect.left,
        width: Math.max(12, lRect.width),
        baseY: lRect.top - bRect.top + lRect.height * 0.67,
        chars: Math.max(4, el.textContent.trim().length),
      };
    };

    const initialMetrics = getLineMetrics(targets[0]);
    positionNib(initialMetrics.startX, initialMetrics.baseY, -4);
    cursor.classList.add('is-active');

    const tick = (now) => {
      if (phase === 'write') {
        const el = targets[lineIndex];
        const duration = durations[lineIndex];
        const rawT = Math.min(1, (now - phaseStart) / duration);
        const eased = easeInOut(rawT);
        // Subtle organic cadence modulation without reversing progress
        const progress = Math.min(1, Math.max(0, eased + 0.012 * Math.sin(eased * Math.PI * 3)));

        el.style.clipPath = `inset(-20% ${((1 - progress) * 100).toFixed(2)}% -24% -4%)`;

        const m = getLineMetrics(el);
        const nibX = m.startX + progress * m.width;
        const strokes = Math.max(4, m.chars * 0.72);
        const bobY = Math.sin(progress * Math.PI * strokes) * 2.5;
        const tilt = Math.cos(progress * Math.PI * strokes) * 4.2;

        positionNib(nibX, m.baseY + bobY, tilt);

        if (rawT >= 1) {
          el.style.clipPath = 'inset(-20% -4% -24% -4%)';
          if (lineIndex < targets.length - 1) {
            phase = 'hop';
            phaseStart = now;
          } else {
            cursor.classList.remove('is-active');
            window.setTimeout(() => {
              cursor.remove();
              block.innerHTML = originalHTML;
              block.classList.remove('quill-ready');
              block.classList.add('quill-done');
            }, 200);
            return;
          }
        }
      } else if (phase === 'hop') {
        const prev = getLineMetrics(targets[lineIndex]);
        const next = getLineMetrics(targets[lineIndex + 1]);
        const hopT = Math.min(1, (now - phaseStart) / liftGapMs);
        const smooth = easeInOut(hopT);

        const fromX = prev.startX + prev.width;
        const curX = fromX + (next.startX - fromX) * smooth;
        const arcLift = -Math.sin(hopT * Math.PI) * 12;
        const curY = prev.baseY + (next.baseY - prev.baseY) * smooth + arcLift;

        positionNib(curX, curY, -8 * Math.sin(hopT * Math.PI));

        if (hopT >= 1) {
          lineIndex += 1;
          phase = 'write';
          phaseStart = now;
        }
      }

      window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);
  }

  function initQuillWriting(heroDelayMs = 140) {
    const blocks = Array.from(document.querySelectorAll('[data-quill]'));
    if (!blocks.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      blocks.forEach((b) => b.classList.add('quill-done'));
      return;
    }

    const fontsReady =
      document.fonts && document.fonts.ready
        ? Promise.race([document.fonts.ready, new Promise((r) => window.setTimeout(r, 500))])
        : Promise.resolve();

    fontsReady.then(() => {
      const heroBlock = blocks.find((b) => b.hasAttribute('data-quill-hero'));
      if (heroBlock) {
        const startHero = () => animateQuillBlock(heroBlock);
        const curtain = document.getElementById('intro-curtain');
        if (heroDelayMs === 'on-intro-done' && curtain && !curtain.classList.contains('is-done') && !curtain.classList.contains('is-removed')) {
          document.addEventListener('chitrix:intro-done', startHero, { once: true });
          window.setTimeout(startHero, 2600);
        } else {
          window.setTimeout(startHero, typeof heroDelayMs === 'number' ? heroDelayMs : 220);
        }
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateQuillBlock(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );

      blocks.forEach((b) => {
        if (!b.hasAttribute('data-quill-hero')) {
          observer.observe(b);
        }
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* 5. Selected Practice Concept Modal                                 */
  /* ------------------------------------------------------------------ */
  function initConceptModal() {
    const modal = document.getElementById('concept-modal');
    if (!modal) return;

    const kickerEl = document.getElementById('modal-kicker');
    const titleEl = document.getElementById('modal-title');
    const briefEl = document.getElementById('modal-brief');
    const approachEl = document.getElementById('modal-approach');
    const disciplinesEl = document.getElementById('modal-disciplines');
    const deliverablesEl = document.getElementById('modal-deliverables');
    const closeBtn = document.getElementById('modal-close');
    const modalCta = document.getElementById('modal-cta');

    let lastTrigger = null;
    let activeScope = '';

    const closeModal = () => {
      if (typeof modal.close === 'function' && modal.open) {
        modal.close();
      } else {
        modal.removeAttribute('open');
      }
      if (lastTrigger) lastTrigger.focus();
    };

    document.querySelectorAll('[data-concept]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const data = CONCEPT_BRIEFS[btn.dataset.concept];
        if (!data) return;

        lastTrigger = btn;
        activeScope = data.scopeValue;
        kickerEl.textContent = data.kicker;
        titleEl.textContent = data.title;
        briefEl.textContent = data.brief;
        approachEl.textContent = data.approach;
        disciplinesEl.textContent = data.disciplines;
        deliverablesEl.textContent = data.deliverables;

        if (typeof modal.showModal === 'function') {
          modal.showModal();
        } else {
          modal.setAttribute('open', '');
        }
      });
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });

    modalCta.addEventListener('click', () => {
      closeModal();
      if (activeScope) {
        const matchingBox = document.querySelector(`.scope-chip input[value="${activeScope}"]`);
        if (matchingBox) matchingBox.checked = true;
      }
      window.setTimeout(() => {
        const nameInput = document.getElementById('contact-name');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 420);
    });
  }

  /* ------------------------------------------------------------------ */
  /* 6. Copy Helpers & Project Inquiry Form                             */
  /* ------------------------------------------------------------------ */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to textarea fallback
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  function initContactActions() {
    const copyEmailBtn = document.querySelector('.copy-email-btn');
    const copyStatus = document.querySelector('.copy-status');
    if (copyEmailBtn && copyStatus) {
      copyEmailBtn.addEventListener('click', async () => {
        const ok = await copyText(copyEmailBtn.dataset.copy || STUDIO_EMAIL);
        copyStatus.textContent = ok ? 'Copied to clipboard.' : `Copy failed — use ${STUDIO_EMAIL}`;
        window.setTimeout(() => {
          copyStatus.textContent = '';
        }, 3000);
      });
    }

    document.querySelectorAll('[data-focus-form]').forEach((link) => {
      link.addEventListener('click', () => {
        window.setTimeout(() => {
          const nameInput = document.getElementById('contact-name');
          if (nameInput) nameInput.focus({ preventScroll: true });
        }, 480);
      });
    });

    const form = document.getElementById('project-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const briefInput = document.getElementById('contact-brief');
    const feedback = document.getElementById('form-feedback');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackSub = document.getElementById('feedback-sub');
    const copyBriefBtn = document.getElementById('copy-brief-btn');
    const gmailLink = document.getElementById('gmail-compose-link');

    let lastFormattedBrief = '';

    [nameInput, emailInput, briefInput].forEach((input) => {
      input.addEventListener('input', () => input.classList.remove('is-invalid'));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const brief = briefInput.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      let firstInvalid = null;
      if (!name) {
        nameInput.classList.add('is-invalid');
        firstInvalid = firstInvalid || nameInput;
      }
      if (!emailValid) {
        emailInput.classList.add('is-invalid');
        firstInvalid = firstInvalid || emailInput;
      }
      if (!brief) {
        briefInput.classList.add('is-invalid');
        firstInvalid = firstInvalid || briefInput;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const selectedScopes = Array.from(form.querySelectorAll('input[name="scope"]:checked')).map(
        (box) => box.value
      );
      const scopeText = selectedScopes.length ? selectedScopes.join(', ') : 'General Inquiry';

      const subject = `Project Inquiry (${scopeText}) — ${name}`;
      const bodyLines = [
        `Name: ${name}`,
        `Reply Email: ${email}`,
        `Areas of Interest: ${scopeText}`,
        '',
        'Project Brief:',
        brief,
      ];
      const body = bodyLines.join('\n');
      lastFormattedBrief = `To: ${STUDIO_EMAIL}\nSubject: ${subject}\n\n${body}`;

      const mailtoHref = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(STUDIO_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      gmailLink.href = gmailHref;
      feedbackTitle.textContent = `Ready to send to ${STUDIO_EMAIL}`;
      feedbackSub.textContent =
        'Your email app should open with this brief pre-filled. If you use webmail, open directly in Gmail or copy the formatted brief below.';
      feedback.hidden = false;

      window.location.href = mailtoHref;
    });

    copyBriefBtn.addEventListener('click', async () => {
      if (!lastFormattedBrief) return;
      const ok = await copyText(lastFormattedBrief);
      copyBriefBtn.textContent = ok ? 'Brief copied ✓' : 'Select & copy manually';
      window.setTimeout(() => {
        copyBriefBtn.textContent = 'Copy project brief';
      }, 2800);
    });
  }

  /* ------------------------------------------------------------------ */
  /* 7. Opening Folio Curtain                                           */
  /* ------------------------------------------------------------------ */
  function initIntroCurtain() {
    const curtain = document.getElementById('intro-curtain');
    if (!curtain) {
      document.dispatchEvent(new CustomEvent('chitrix:intro-done'));
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      curtain.classList.add('is-removed');
      document.dispatchEvent(new CustomEvent('chitrix:intro-done'));
      return;
    }

    let finished = false;
    const dismiss = () => {
      if (finished) return;
      finished = true;
      curtain.classList.add('is-done');
      document.dispatchEvent(new CustomEvent('chitrix:intro-done'));
      window.setTimeout(() => curtain.classList.add('is-removed'), 1000);
    };

    const autoTimer = window.setTimeout(dismiss, 1850);
    const skipBtn = document.getElementById('intro-skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        window.clearTimeout(autoTimer);
        dismiss();
      });
    }
    curtain.addEventListener('click', (event) => {
      if (event.target === curtain) {
        window.clearTimeout(autoTimer);
        dismiss();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !finished) {
        window.clearTimeout(autoTimer);
        dismiss();
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* 8. Custom Brass Nib Cursor & Ink Ripples                           */
  /* ------------------------------------------------------------------ */
  function initCustomCursor() {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nib = document.getElementById('cursor-nib');
    const ring = document.getElementById('cursor-ring');
    if (!finePointer || reducedMotion || !nib || !ring) return;

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let onLight = false;

    const interactiveSelector = 'a, button, label, .scope-chip, [data-concept], summary';
    const darkSelector = '.hero, .studio-ribbon, .contact, footer, .intro-curtain, .site-header';

    const updateTone = (el) => {
      onLight = !(el && el.closest(darkSelector));
      nib.classList.toggle('on-light', onLight);
      ring.classList.toggle('on-light', onLight);
    };

    document.addEventListener(
      'mousemove',
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!visible) {
          visible = true;
          ringX = targetX;
          ringY = targetY;
          nib.classList.add('is-visible');
          ring.classList.add('is-visible');
        }
        nib.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;
        const hovered = document.elementFromPoint(targetX, targetY);
        updateTone(hovered);
        ring.classList.toggle('is-hovering', Boolean(hovered && hovered.closest(interactiveSelector)));
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      visible = false;
      nib.classList.remove('is-visible');
      ring.classList.remove('is-visible');
    });

    document.addEventListener('mousedown', (event) => {
      ring.classList.add('is-pressed');
      const ripple = document.createElement('span');
      ripple.className = 'ink-ripple' + (onLight ? ' on-light' : '');
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 680);
    });

    document.addEventListener('mouseup', () => {
      ring.classList.remove('is-pressed');
    });

    const animateRing = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
      window.requestAnimationFrame(animateRing);
    };
    window.requestAnimationFrame(animateRing);
  }

  /* ------------------------------------------------------------------ */
  /* 9. Ambient Background Video Control                                */
  /* ------------------------------------------------------------------ */
  function initAmbientVideos() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const videos = Array.from(document.querySelectorAll('.hero-video, .contact-video'));
    if (!videos.length) return;

    videos.forEach((video) => {
      if (reducedMotion) {
        video.remove();
        return;
      }

      const markReady = () => video.classList.add('is-ready');
      if (video.readyState >= 2) {
        markReady();
      } else {
        video.addEventListener('canplay', markReady, { once: true });
      }
      video.addEventListener('error', () => video.remove(), { once: true });

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Silently fall back to poster/static image if autoplay is blocked.
        });
      }
    });

    if ('IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const v = entry.target;
            if (!v.isConnected) return;
            if (entry.isIntersecting) {
              const p = v.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            } else {
              v.pause();
            }
          });
        },
        { threshold: 0.05 }
      );
      videos.forEach((v) => videoObserver.observe(v));
    }
  }

  /* ------------------------------------------------------------------ */
  /* 10. Scroll Parallax & Ornament Rule Draws                          */
  /* ------------------------------------------------------------------ */
  function initParallaxAndOrnaments() {
    const ornaments = document.querySelectorAll('.ornament');
    if (ornaments.length && 'IntersectionObserver' in window) {
      const oObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-inview');
              oObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      ornaments.forEach((el) => oObserver.observe(el));
    } else {
      ornaments.forEach((el) => el.classList.add('is-inview'));
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const heroMedia = document.querySelector('.hero-image');
    const practicePhoto = document.querySelector('.practice-photo');
    let ticking = false;

    const updateParallax = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      if (heroMedia && y < window.innerHeight * 1.2) {
        heroMedia.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
      }
      if (practicePhoto && practicePhoto.parentElement) {
        const rect = practicePhoto.parentElement.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (rect.top - window.innerHeight * 0.5) * -0.06;
          practicePhoto.style.transform = `scale(1.06) translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      }
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  /* ------------------------------------------------------------------ */
  /* Bootstrap                                                          */
  /* ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initImageFallbacks();
    initAmbientVideos();
    initScrollReveals();
    initParallaxAndOrnaments();
    initQuillWriting('on-intro-done');
    initIntroCurtain();
    initCustomCursor();
    initConceptModal();
    initContactActions();
  });
})();
