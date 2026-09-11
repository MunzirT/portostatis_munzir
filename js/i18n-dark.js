/* ============================================================
   Fitur Dark Mode + Toggle Bahasa (EN <-> ID) — static web
   ============================================================
   - Dark mode : toggle .dark pada <html>, preferensi disimpan
                 di localStorage, default mengikuti sistem.
   - Bahasa    : elemen diberi atribut data-id="...". Saat bahasa
                 "id" aktif, teks elemen diganti isi data-id.
                 Saat kembali ke "en", teks dikembalikan ke
                 konten asli (disimpan saat halaman dimuat).
   ============================================================ */
(function () {
    'use strict';

    var STORAGE_KEY_THEME = 'site-theme';
    var STORAGE_KEY_LANG = 'site-lang';

    /* ---------- DARK MODE ---------- */

    function applyTheme(theme) {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
            btn.textContent = theme === 'dark' ? '\u2600\uFE0F' : '\u263D\uFE0F';
            btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
            btn.title = theme === 'dark' ? 'Light mode' : 'Dark mode';
        });
    }

    function initTheme() {
        var saved = null;
        try { saved = localStorage.getItem(STORAGE_KEY_THEME); } catch (e) { /* ignore */ }
        var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(saved || (prefersDark ? 'dark' : 'light'));

        document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
            btn.classList.add('site-toggle');            if (btn.dataset.langBound) return;
            btn.dataset.langBound = '1';            if (btn.dataset.themeBound) return;
            btn.dataset.themeBound = '1';
            btn.addEventListener('click', function () {
                var isDark = document.documentElement.classList.contains('dark');
                var next = isDark ? 'light' : 'dark';
                applyTheme(next);
                try { localStorage.setItem(STORAGE_KEY_THEME, next); } catch (e) { /* ignore */ }
            });
        });
    }

    /* ---------- BAHASA (EN <-> ID) ---------- */

    var originalText = new WeakMap();

    function applyLang(lang) {
        document.documentElement.setAttribute('lang', lang === 'id' ? 'id' : 'en');

        document.querySelectorAll('[data-id]').forEach(function (el) {
            if (!originalText.has(el)) {
                originalText.set(el, el.innerHTML);
            }
            el.innerHTML = (lang === 'id') ? el.getAttribute('data-id') : originalText.get(el);
        });

        // Pertahankan penanda menu aktif (kelas Tailwind) setelah teks diganti
        document.querySelectorAll('a[data-page].text-blue-600').forEach(function (a) {
            a.classList.add('text-blue-600');
        });

        document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
            btn.classList.add('site-toggle');
            btn.textContent = (lang === 'id') ? 'EN' : 'ID';
            btn.title = (lang === 'id') ? 'Switch to English' : 'Ganti ke Bahasa Indonesia';
            btn.setAttribute('aria-label', btn.title);
        });
    }

    function initLang() {
        var saved = null;
        try { saved = localStorage.getItem(STORAGE_KEY_LANG); } catch (e) { /* ignore */ }
        applyLang(saved === 'id' ? 'id' : 'en');

        document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var next = document.documentElement.getAttribute('lang') === 'id' ? 'en' : 'id';
                applyLang(next);
                try { localStorage.setItem(STORAGE_KEY_LANG, next); } catch (e) { /* ignore */ }
            });
        });
    }

    /* ---------- INIT ---------- */
    var started = false;

    function init() {
        if (started) return;
        started = true;
        initTheme();
        initLang();
    }

    // Tunggu partial navbar/footer selesai dimuat agar toggle
    // di navbar ikut terinisialisasi.
    if (window.__layoutReady) {
        init();
    } else {
        document.addEventListener('layout:ready', init);
    }
})();
