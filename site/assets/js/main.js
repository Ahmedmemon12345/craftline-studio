/* Craftline Studio: main.js
   Progressive enhancement only. Every feature looks for its elements first and quietly does
   nothing when they are missing. Hooks: specs/001-agency-website/contracts/ui-components.md
   Forms: specs/001-agency-website/contracts/forms.md */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function one(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function all(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function onMediaChange(query, handler) {
    if (query.addEventListener) query.addEventListener('change', handler);
    else if (query.addListener) query.addListener(handler);
  }

  /* Theme toggle -------------------------------------------------------------- */
  function initTheme() {
    var toggles = all('[data-theme-toggle]');
    if (!toggles.length) return;

    function current() {
      return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function sync() {
      var isDark = current() === 'dark';
      toggles.forEach(function (button) {
        button.setAttribute('aria-pressed', String(isDark));
      });
    }

    function apply(theme) {
      var change = function () {
        root.setAttribute('data-theme', theme);
        sync();
      };
      if (document.startViewTransition && !reduceMotion.matches) document.startViewTransition(change);
      else change();
    }

    toggles.forEach(function (button) {
      button.addEventListener('click', function () {
        var next = current() === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem('theme', next);
        } catch (error) {
          /* Storage blocked: still switch for this page view. */
        }
        apply(next);
      });
    });

    // Follow the operating system until the visitor makes a manual choice.
    onMediaChange(window.matchMedia('(prefers-color-scheme: dark)'), function (event) {
      var stored = null;
      try {
        stored = localStorage.getItem('theme');
      } catch (error) {
        /* ignore */
      }
      if (!stored) apply(event.matches ? 'dark' : 'light');
    });

    sync();
  }

  /* Header shadow + back-to-top visibility ------------------------------------ */
  function initScrollState() {
    var header = one('[data-header]');
    var backToTop = one('[data-back-to-top]');
    if (!header && !backToTop) return;

    var ticking = false;
    function update() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 700);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* Mobile navigation ------------------------------------------------------- */
  function initNav() {
    var toggle = one('[data-nav-toggle]');
    var nav = toggle && document.getElementById(toggle.getAttribute('aria-controls'));
    if (!toggle || !nav) return;

    var outside = all('main, footer, [data-back-to-top]');
    var mobile = window.matchMedia('(max-width: 959.98px)');

    function isOpen() {
      return toggle.getAttribute('aria-expanded') === 'true';
    }

    function setOpen(open, restoreFocus) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      root.classList.toggle('nav-open', open);
      outside.forEach(function (element) {
        if (open) element.setAttribute('inert', '');
        else element.removeAttribute('inert');
      });
      if (open) {
        var firstLink = one('a', nav);
        if (firstLink) firstLink.focus();
      } else if (restoreFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(!isOpen(), true);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) setOpen(false, true);
    });

    nav.addEventListener('click', function (event) {
      if (isOpen() && event.target.closest('a')) setOpen(false, false);
    });

    onMediaChange(mobile, function (event) {
      if (!event.matches && isOpen()) setOpen(false, false);
    });
  }

  /* Scroll reveal ----------------------------------------------------------- */
  function initReveal() {
    var items = all('[data-reveal]');
    if (!items.length || reduceMotion.matches || !('IntersectionObserver' in window)) return;

    items.forEach(function (element) {
      if (element.style.getPropertyValue('--reveal-delay')) return;
      var siblings = Array.prototype.filter.call(element.parentNode.children, function (child) {
        return child.hasAttribute('data-reveal');
      });
      var index = siblings.indexOf(element);
      if (index > 0) element.style.setProperty('--reveal-delay', Math.min(index, 6) * 90 + 'ms');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    // Only now may CSS hide the elements: the script is running and can reveal them again.
    root.classList.add('reveal-ready');
    items.forEach(function (element) {
      observer.observe(element);
    });
  }

  /* Animated counters --------------------------------------------------------- */
  function initCounters() {
    var counters = all('[data-count]');
    if (!counters.length || reduceMotion.matches || !('IntersectionObserver' in window)) return;

    function decimalsOf(element) {
      return parseInt(element.getAttribute('data-decimals') || '0', 10);
    }

    function format(value, decimals) {
      return value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);

        var element = entry.target;
        var target = parseFloat(element.getAttribute('data-count'));
        var decimals = decimalsOf(element);
        var duration = 1600;
        var start = null;

        function step(time) {
          if (start === null) start = time;
          var progress = Math.min((time - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 4);
          element.textContent = format(target * eased, decimals);
          if (progress < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });

    counters.forEach(function (element) {
      element.textContent = format(0, decimalsOf(element));
      observer.observe(element);
    });
  }

  /* Card spotlight -------------------------------------------------------------- */
  function initSpotlight() {
    if (!one('[data-spotlight]') || !window.matchMedia('(hover: hover)').matches) return;

    document.addEventListener('pointermove', function (event) {
      var card = event.target.closest ? event.target.closest('[data-spotlight]') : null;
      if (!card) return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', event.clientX - rect.left + 'px');
      card.style.setProperty('--my', event.clientY - rect.top + 'px');
    }, { passive: true });
  }

  /* Work filter ------------------------------------------------------------------- */
  function initFilter() {
    var group = one('[data-filter-group]');
    var items = all('[data-category]');
    if (!group || !items.length) return;

    var status = one('[data-filter-status]');
    var empty = one('[data-filter-empty]');
    group.hidden = false;

    group.addEventListener('click', function (event) {
      var button = event.target.closest('[data-filter]');
      if (!button || !group.contains(button)) return;

      var value = button.getAttribute('data-filter');
      all('[data-filter]', group).forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === button));
      });

      var shown = 0;
      items.forEach(function (item) {
        var categories = item.getAttribute('data-category').split(/\s+/);
        var match = value === 'all' || categories.indexOf(value) !== -1;
        item.hidden = !match;
        if (match) shown += 1;
      });

      if (empty) empty.hidden = shown !== 0;
      if (status) {
        status.textContent = 'Showing ' + shown + ' ' + (shown === 1 ? 'project' : 'projects') +
          (value === 'all' ? '' : ' in ' + button.getAttribute('data-label'));
      }
    });
  }

  /* Forms: validation and submission ------------------------------------------ */
  function errorFor(field) {
    var message = function (attribute, fallback) {
      return field.getAttribute(attribute) || fallback;
    };

    if (field.tagName === 'FIELDSET') {
      return all('input:checked', field).length ? '' : message('data-msg-required', 'Choose at least one option.');
    }
    if (field.type === 'checkbox') {
      return field.checked ? '' : message('data-msg-required', 'Please tick this box to continue.');
    }

    var value = field.value.trim();
    if (!value) return field.required ? message('data-msg-required', 'This field is required.') : '';
    if (field.type === 'email' && !EMAIL_PATTERN.test(value)) {
      return message('data-msg-email', 'Enter a valid email address, like name@company.com.');
    }
    var min = parseInt(field.getAttribute('minlength') || '0', 10);
    if (min && value.length < min) return message('data-msg-minlength', 'Please enter at least ' + min + ' characters.');
    return '';
  }

  function showError(field, text) {
    if (field.tagName === 'FIELDSET') field.classList.toggle('is-invalid', Boolean(text));
    else if (text) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');

    var errorElement = document.getElementById(field.id + '-error');
    if (!errorElement) return;
    var slot = one('span', errorElement) || errorElement;
    slot.textContent = text;
    errorElement.hidden = !text;
  }

  function focusTarget(field) {
    return field.tagName === 'FIELDSET' ? one('input', field) : field;
  }

  function setBusy(form, button, busy) {
    if (busy) form.setAttribute('data-sending', '');
    else form.removeAttribute('data-sending');
    if (!button) return;
    if (busy) {
      button.setAttribute('aria-busy', 'true');
      button.setAttribute('aria-disabled', 'true');
    } else {
      button.removeAttribute('aria-busy');
      button.removeAttribute('aria-disabled');
    }
  }

  function showSuccess(form, demo) {
    var panelId = form.getAttribute('data-success');
    var panel = panelId && document.getElementById(panelId);

    if (panel) {
      var nameField = form.elements.namedItem('name');
      var firstName = nameField && nameField.value ? nameField.value.trim().split(/\s+/)[0] : '';
      var nameSlot = one('[data-success-name]', panel);
      if (nameSlot) nameSlot.textContent = firstName ? ', ' + firstName : '';
      var note = one('[data-demo-note]', panel);
      if (note) note.hidden = !demo;
      form.hidden = true;
      panel.hidden = false;
      panel.focus();
      return;
    }

    var status = one('[data-form-status]', form);
    form.reset();
    form.removeAttribute('data-submitted');
    if (status) status.textContent = "Thanks! You're on the list." + (demo ? ' (Demo mode: nothing was sent.)' : '');
  }

  function send(form) {
    var button = one('[type="submit"]', form);
    var endpoint = (form.getAttribute('data-endpoint') || '').trim();
    var demo = !endpoint;
    var alertBox = one('[data-form-alert]', form);

    setBusy(form, button, true);

    function succeeded() {
      setBusy(form, button, false);
      showSuccess(form, demo);
    }

    function failed() {
      setBusy(form, button, false);
      if (alertBox) {
        alertBox.hidden = false;
        alertBox.focus();
      }
    }

    if (demo) {
      window.setTimeout(succeeded, 700);
      return;
    }

    window.fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    }).then(function (response) {
      if (!response.ok) throw new Error('Request failed with status ' + response.status);
      succeeded();
    }).catch(failed);
  }

  function initForms() {
    all('form[data-validate]').forEach(function (form) {
      form.noValidate = true; // the custom validator below replaces the browser bubbles

      var fields = all('[data-field]', form);
      var summary = one('[data-error-summary]', form);
      var alertBox = one('[data-form-alert]', form);
      var status = one('[data-form-status]', form);

      var fieldOf = function (target) {
        return target.closest('[data-field]');
      };
      var check = function (field) {
        var text = errorFor(field);
        showError(field, text);
        return text;
      };
      var showingError = function (field) {
        return field.getAttribute('aria-invalid') === 'true' || field.classList.contains('is-invalid');
      };

      form.addEventListener('focusout', function (event) {
        var field = fieldOf(event.target);
        if (!field || field.tagName === 'FIELDSET' || field.type === 'checkbox') return;
        if (field.value.trim() || form.hasAttribute('data-submitted')) check(field);
      });

      form.addEventListener('input', function (event) {
        if (status && status.textContent) status.textContent = '';
        var field = fieldOf(event.target);
        if (field && showingError(field)) check(field);
      });

      form.addEventListener('change', function (event) {
        var field = fieldOf(event.target);
        if (!field || (field.tagName !== 'FIELDSET' && field.type !== 'checkbox')) return;
        if (form.hasAttribute('data-submitted') || showingError(field)) check(field);
      });

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (form.hasAttribute('data-sending')) return;
        form.setAttribute('data-submitted', '');
        if (alertBox) alertBox.hidden = true;

        var errors = [];
        fields.forEach(function (field) {
          var text = check(field);
          if (text) errors.push({ field: field, text: text });
        });

        if (!errors.length) {
          if (summary) summary.hidden = true;
          send(form);
          return;
        }

        if (summary) {
          var list = one('ul', summary);
          list.textContent = '';
          errors.forEach(function (error) {
            var item = document.createElement('li');
            var link = document.createElement('a');
            link.href = '#' + focusTarget(error.field).id;
            link.textContent = error.text;
            item.appendChild(link);
            list.appendChild(item);
          });
          summary.hidden = false;
          summary.focus();
        } else {
          focusTarget(errors[0].field).focus();
        }
      });

      if (summary) {
        summary.addEventListener('click', function (event) {
          var link = event.target.closest('a[href^="#"]');
          var target = link && document.getElementById(link.getAttribute('href').slice(1));
          if (!target) return;
          event.preventDefault();
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: 'center', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        });
      }
    });
  }

  /* Character counter ------------------------------------------------------------ */
  function initCharCount() {
    all('[data-char-count]').forEach(function (output) {
      var field = document.getElementById(output.getAttribute('data-char-count'));
      if (!field) return;
      var max = parseInt(field.getAttribute('maxlength'), 10) || 0;
      var update = function () {
        var length = field.value.length;
        output.textContent = length + ' / ' + max;
        output.classList.toggle('is-near', Boolean(max) && length > max * 0.9);
      };
      field.addEventListener('input', update);
      update();
    });
  }

  /* Copy to clipboard ---------------------------------------------------------- */
  function initCopy() {
    if (!navigator.clipboard || !window.isSecureContext) return;
    all('[data-copy]').forEach(function (button) {
      var label = button.textContent;
      button.hidden = false;
      button.addEventListener('click', function () {
        navigator.clipboard.writeText(button.getAttribute('data-copy')).then(function () {
          button.textContent = 'Copied';
          window.setTimeout(function () {
            button.textContent = label;
          }, 1600);
        });
      });
    });
  }

  /* Pause control for the client logo marquee (WCAG 2.2.2) --------------------- */
  function initMarquee() {
    all('[data-marquee-toggle]').forEach(function (button) {
      var marquee = document.getElementById(button.getAttribute('aria-controls'));
      if (!marquee) return;
      button.hidden = false;
      button.addEventListener('click', function () {
        var paused = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(paused));
        marquee.classList.toggle('is-paused', paused);
      });
    });
  }

  /* In-page links on pages that set a <base> element (404.html) ----------------- */
  function initBaseLinks() {
    if (!one('base[href]')) return;
    all('a[href^="#"]').forEach(function (link) {
      link.setAttribute('href', location.pathname + location.search + link.getAttribute('href'));
    });
  }

  /* Footer year ------------------------------------------------------------------ */
  function initYear() {
    all('[data-year]').forEach(function (element) {
      element.textContent = String(new Date().getFullYear());
    });
  }

  [initBaseLinks, initTheme, initScrollState, initNav, initReveal, initCounters, initSpotlight, initFilter, initForms, initCharCount, initCopy, initMarquee, initYear]
    .forEach(function (init) {
      try {
        init();
      } catch (error) {
        if (window.console) window.console.error(error);
      }
    });
})();
