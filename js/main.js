(function () {
  'use strict';

  /* Mobile nav */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('mainnav');
  if (burger && nav) {
    burger.addEventListener('click', function () { nav.classList.toggle('open'); });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  /* Scroll reveal */
  var items = document.querySelectorAll('.rv');
  if (items.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* Anchor offset for sticky header */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* Newsletter signup */
  var form = document.getElementById('signupForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('signupEmail');
      if (!email || !email.value) return;
      var btn = form.querySelector('button[type=submit]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      fetch('https://formsubmit.co/ajax/302550680@qq.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email: email.value, _subject: 'Newsletter signup - qiangyisocks.com' })
      }).then(function (r) { return r.json(); }).then(function () {
        form.innerHTML = '<p style="font-weight:700;font-size:.95rem;margin:0 auto">Thanks — catalog is on its way to ' + email.value + '</p>';
      }).catch(function () {
        if (btn) { btn.disabled = false; btn.textContent = 'Send It'; }
        form.innerHTML = '<p style="font-weight:700;font-size:.95rem;margin:0 auto">Something went wrong — email us at 302550680@qq.com</p>';
      });
    });
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-q').forEach(function (b) {
    b.addEventListener('click', function () { this.parentElement.classList.toggle('open'); });
  });

  /* Quick quote form (homepage) */
  var qq = document.getElementById('quickQuoteForm');
  if (qq) {
    qq.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = qq.querySelector('button[type=submit]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      var payload = { _subject: 'Quick quote - qiangyisocks.com' };
      ['email', 'product', 'quantity'].forEach(function (id) {
        var f = qq.querySelector('[name="' + id + '"]');
        if (f) { payload[id] = f.value; }
      });
      fetch('https://inquiry-router.302550680.workers.dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) { return r.json(); }).then(function () {
        qq.innerHTML = '<p style="font-weight:700;font-size:.95rem;margin:0 auto">Thanks! Your free quote request is in — we reply within 5 hours.</p>';
      }).catch(function () {
        if (btn) { btn.disabled = false; btn.textContent = 'Get Free Quote'; }
        qq.innerHTML = '<p style="font-weight:700;font-size:.95rem;margin:0 auto">Something went wrong — email us at inquiry@qiangyisocks.com</p>';
      });
    });
  }

  /* Inquiry form (contact page) */
  var inquiry = document.getElementById('inquiryForm');
  if (inquiry) {
    inquiry.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ['name', 'company', 'email', 'product', 'quantity'].forEach(function (id) {
        var f = document.getElementById(id);
        if (f && !f.value) { ok = false; f.style.borderColor = '#e53935'; setTimeout(function () { f.style.borderColor = ''; }, 2000); }
      });
      if (!ok) { alert('Please fill in all required fields.'); return; }
      var btn = inquiry.querySelector('button[type=submit]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      var payload = { _subject: 'Inquiry - qiangyisocks.com' };
      ['name', 'company', 'email', 'whatsapp', 'product', 'quantity', 'message'].forEach(function (id) {
        var f = document.getElementById(id);
        if (f) { payload[id] = f.value; }
      });
      fetch('https://inquiry-router.302550680.workers.dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) { return r.json(); }).then(function () {
        inquiry.style.display = 'none';
        var box = document.createElement('div');
        box.style.cssText = 'padding:44px 24px;background:#f3f3f2;border-radius:6px;text-align:center';
        box.innerHTML = '<h3 style="font-weight:900;text-transform:uppercase;margin-bottom:10px">Inquiry Sent</h3><p style="color:#6b6b6b">We will reply within 4 hours. For a faster response, message us on <a href="https://wa.me/8613606738940" style="text-decoration:underline">WhatsApp</a>.</p>';
        inquiry.parentNode.insertBefore(box, inquiry.nextSibling);
      }).catch(function () {
        if (btn) { btn.disabled = false; btn.textContent = 'Send Inquiry'; }
        alert('Could not send. Please email us at inquiry@qiangyisocks.com or message us on WhatsApp.');
      });
    });
  }

  /* Mobile Bottom Action Bar (Option C) */
  if (!document.getElementById('mobBottomBar') && document.body) {
    var mobBar = document.createElement('div');
    mobBar.id = 'mobBottomBar';
    mobBar.className = 'mobile-bottom-bar';
    mobBar.innerHTML =
      '<a href="https://wa.me/8613606738940" class="mob-btn mob-btn-wa" target="_blank" rel="noopener" aria-label="WhatsApp Xanthia">' +
        '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>' +
        '<span>WhatsApp</span>' +
      '</a>' +
      '<a href="contact.html" class="mob-btn mob-btn-quote" id="mobQuoteBtn">' +
        '<span>Get Free Quote</span>' +
      '</a>';
    document.body.appendChild(mobBar);

    var qBtn = document.getElementById('mobQuoteBtn');
    if (qBtn) {
      qBtn.addEventListener('click', function (e) {
        if (typeof window.openModal === 'function') {
          e.preventDefault();
          window.openModal();
        }
      });
    }
  }

})();
