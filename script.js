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
              if (isHero) {
                const em = block.querySelector('em');
                if (em) em.classList.add('shiny-accent');
              }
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
  /* 10. Lenis Smooth Scroll + GSAP ScrollTrigger Choreography          */
  /* ------------------------------------------------------------------ */
  function initMotionEngine() {
    const ornaments = document.querySelectorAll('.ornament');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (reducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      ornaments.forEach((el) => el.classList.add('is-inview'));
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // A) Lenis Smooth Inertia Scrolling synced with GSAP Ticker
    let lenis = null;
    if (typeof Lenis !== 'undefined') {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);

      // Pause/resume Lenis when concept modal opens/closes
      const modal = document.getElementById('concept-modal');
      if (modal) {
        const modalObserver = new MutationObserver(() => {
          if (modal.open) lenis.stop();
          else lenis.start();
        });
        modalObserver.observe(modal, { attributes: true, attributeFilter: ['open'] });
      }

      // Smooth anchor navigation via Lenis
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
          const id = anchor.getAttribute('href');
          if (!id || id === '#') return;
          const target = document.querySelector(id);
          if (!target) return;
          event.preventDefault();
          lenis.scrollTo(target, { offset: id === '#home' ? 0 : -68, duration: 1.1 });
        });
      });

      // Scroll-velocity responsive Studio Ribbon marquee (React Bits ScrollVelocity inspired)
      const ribbonTrack = document.querySelector('.ribbon-track');
      if (ribbonTrack) {
        ribbonTrack.style.animation = 'none';
        let offset = 0;
        let baseSpeed = 0.72;
        let currentSkew = 0;
        let velocityBoost = 0;

        lenis.on('scroll', (e) => {
          const v = Math.max(-28, Math.min(28, e.velocity || 0));
          velocityBoost = v * 0.14;
        });

        gsap.ticker.add(() => {
          const halfWidth = ribbonTrack.scrollWidth / 2;
          if (!halfWidth) return;
          if (ribbonTrack.matches(':hover')) {
            velocityBoost *= 0.85;
            currentSkew *= 0.85;
          } else {
            offset -= baseSpeed + Math.abs(velocityBoost);
            if (offset <= -halfWidth) offset += halfWidth;
            currentSkew += (Math.max(-5, Math.min(5, velocityBoost * 1.1)) - currentSkew) * 0.12;
            velocityBoost *= 0.9;
          }
          ribbonTrack.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0) skewX(${currentSkew.toFixed(2)}deg)`;
        });
      }
    }

    // B) Hero Scroll-Scrubbed Parallax & Depth
    gsap.to('.hero-image', {
      yPercent: 14,
      scale: 1.05,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to('.hero-copy', {
      y: -46,
      opacity: 0.25,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom 25%',
        scrub: true,
      },
    });

    gsap.to('.ink-seal', {
      rotation: 36,
      y: -24,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // C) Story: Word-by-word Ink Text Reveal (Magic UI / Motion Primitives style)
    const largeCopy = document.querySelector('.manifesto-copy .large-copy');
    if (largeCopy) {
      const wrapWords = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          node.nodeValue.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement('span');
              span.className = 'split-word';
              span.textContent = part;
              frag.appendChild(span);
            }
          });
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          Array.from(node.childNodes).forEach(wrapWords);
        }
      };
      wrapWords(largeCopy);
      const words = largeCopy.querySelectorAll('.split-word');
      gsap.fromTo(
        words,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: largeCopy,
            start: 'top 86%',
            end: 'bottom 52%',
            scrub: 0.6,
          },
        }
      );
    }

    // Story ornament rule outward draw
    ornaments.forEach((orn) => {
      ScrollTrigger.create({
        trigger: orn,
        start: 'top 88%',
        once: true,
        onEnter: () => orn.classList.add('is-inview'),
      });
    });

    // D) The Minds: Subtle inner silhouette parallax inside each plate
    document.querySelectorAll('.portrait .person-photo').forEach((photo) => {
      gsap.fromTo(
        photo,
        { yPercent: -5, scale: 1.09 },
        {
          yPercent: 5,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: photo.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    // E) Selected Practice: Sketchbook parallax + rotating wax stamp
    const practicePhoto = document.querySelector('.practice-photo');
    if (practicePhoto && practicePhoto.parentElement) {
      gsap.fromTo(
        practicePhoto,
        { yPercent: -7, scale: 1.1 },
        {
          yPercent: 7,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: practicePhoto.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    const workStamp = document.querySelector('.work-stamp');
    if (workStamp) {
      gsap.to(workStamp, {
        rotation: 85,
        ease: 'none',
        scrollTrigger: {
          trigger: '.practice-intro',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // F) Process: Scrubbed brass timeline rule drawing across steps 01 -> 04
    const processFill = document.querySelector('.process-line-fill');
    if (processFill) {
      gsap.to(processFill, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 82%',
          end: 'bottom 58%',
          scrub: 0.45,
        },
      });
    }

    // G) Contact ambient video subtle drift
    const contactAmbient = document.querySelector('.contact-ambient');
    if (contactAmbient) {
      gsap.fromTo(
        contactAmbient,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // H) Magnetic Buttons (React Bits / Motion Primitives spring pull)
    if (finePointer) {
      const magneticSelectors = '.round-link, .cta-pill, .nav-contact, .form-submit';
      document.querySelectorAll(magneticSelectors).forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
        const strength = el.classList.contains('round-link') ? 0.28 : 0.18;

        el.addEventListener('mousemove', (e) => {
          const rect = el.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          xTo(relX * strength);
          yTo(relY * strength);
        });

        el.addEventListener('mouseleave', () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.75, ease: 'elastic.out(1, 0.45)' });
        });
      });

      // I) 3D Tilt + Warm Spotlight Glare on Portraits & Practice Cards (TiltedCard + MagicCard)
      const tiltSelectors = '.person-card .portrait, .practice-card';
      document.querySelectorAll(tiltSelectors).forEach((card) => {
        const glare = document.createElement('span');
        glare.className = 'spotlight-glare';
        glare.setAttribute('aria-hidden', 'true');
        card.appendChild(glare);

        const maxTilt = card.classList.contains('portrait') ? 5.5 : 3.5;

        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
          card.style.setProperty('--spot-alpha', '1');

          gsap.to(card, {
            rotateY: (px - 0.5) * maxTilt * 2,
            rotateX: (0.5 - py) * maxTilt * 2,
            transformPerspective: 900,
            duration: 0.35,
            ease: 'power2.out',
          });
        });

        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--spot-alpha', '0');
          gsap.to(card, {
            rotateY: 0,
            rotateX: 0,
            duration: 0.7,
            ease: 'elastic.out(1, 0.5)',
          });
        });
      });

      // J) Subtle Spotlight Shimmer on Form & Practical Bar
      document.querySelectorAll('.project-form, .practical-bar').forEach((surface) => {
        const glare = document.createElement('span');
        glare.className = 'spotlight-glare';
        glare.setAttribute('aria-hidden', 'true');
        surface.appendChild(glare);

        surface.addEventListener('mousemove', (e) => {
          const rect = surface.getBoundingClientRect();
          surface.style.setProperty('--mx', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
          surface.style.setProperty('--my', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
          surface.style.setProperty('--spot-alpha', '1');
        });
        surface.addEventListener('mouseleave', () => {
          surface.style.setProperty('--spot-alpha', '0');
        });
      });
    }

    // Refresh ScrollTrigger once all fonts/images settle
    window.addEventListener('load', () => ScrollTrigger.refresh());
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }

  /* ------------------------------------------------------------------ */
  /* Bootstrap                                                          */
  /* ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initImageFallbacks();
    initAmbientVideos();
    initScrollReveals();
    initQuillWriting('on-intro-done');
    initIntroCurtain();
    initCustomCursor();
    initMotionEngine();
    initConceptModal();
    initContactActions();
  });
})();
