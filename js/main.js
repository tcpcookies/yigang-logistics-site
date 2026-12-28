/* Shenzhen Yigang Tongyun International Logistics Co., Ltd. — site interactions */
(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  /* ------------------------------------------------------------------
     CONTACT CONFIG — confirmed details supplied by the client
     Contact: Miss. Zhang · Phone / WhatsApp: +86 150 9993 4881
     (No email address was provided, so all inquiries route to WhatsApp.)
     ------------------------------------------------------------------ */
  var WHATSAPP_NUMBER = '8615099934881';
  var DEFAULT_WA_TEXT = 'Hello Miss. Zhang, I would like to ask about your international logistics services.';

  function waLink(text) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text || DEFAULT_WA_TEXT);
  }

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Year in footer ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- WhatsApp links ---------- */
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.setAttribute('href', waLink(el.getAttribute('data-wa-text') || DEFAULT_WA_TEXT));
    if (el.tagName === 'A' && !el.hasAttribute('target')) {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
    }
  });

  /* ---------- Inquiry form -> WhatsApp deep link ---------- */
  var form = document.getElementById('inquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var lines = [
        'Hello Miss. Zhang, I would like to request a shipping quote.',
        '',
        'Name: ' + (data.get('name') || '-'),
        'Company: ' + (data.get('company') || '-'),
        'Email: ' + (data.get('email') || '-'),
        'Phone / WhatsApp: ' + (data.get('phone') || '-'),
        'Country / Region: ' + (data.get('country') || '-'),
        'Service needed: ' + (data.get('service') || '-'),
        'Origin: ' + (data.get('origin') || '-'),
        'Destination: ' + (data.get('destination') || '-'),
        '',
        'Cargo details:',
        (data.get('message') || '-')
      ];
      var url = waLink(lines.join('\n'));
      var win = window.open(url, '_blank');
      if (win) {
        win.opener = null;
      } else {
        window.location.href = url;
      }

      var status = document.getElementById('form-status');
      if (status) {
        status.innerHTML =
          'Thanks, ' + escapeHtml(String(data.get('name') || '')) +
          '. WhatsApp is opening with your inquiry pre-filled — review it and press send to reach Miss. Zhang. ' +
          'If WhatsApp did not open, <a href="' + url + '" target="_blank" rel="noopener">tap here</a> or call +86 150 9993 4881.';
        status.classList.add('show');
      }
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
})();
