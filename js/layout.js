/* ============================================================
   layout.js — Memuat navbar & footer dari partials/
   ============================================================
   - <header> di setiap halaman diganti isi partials/navbar.html
   - <footer> terakhir di <body> diganti isi partials/footer.html
   - Placeholder {{ROOT}} diganti "../" untuk halaman di
     subfolder (mis. projects/ksema.html).
   - Link navbar aktif ditandai otomatis (biru) berdasarkan
     nama file halaman saat ini.
   ============================================================ */
(function () {
    'use strict';

    function rootPrefix() {
        var path = window.location.pathname;
        return path.indexOf('/projects/') !== -1 ? '../' : '';
    }

    function currentPage() {
        var path = window.location.pathname;
        var file = path.substring(path.lastIndexOf('/') + 1);
        return file === '' ? 'index.html' : file;
    }

    function applyActiveLinks(root) {
        var current = currentPage();
        root.querySelectorAll('a[data-page]').forEach(function (a) {
            if (a.getAttribute('data-page') === current) {
                a.classList.add('text-blue-600');
                a.classList.remove('hover:text-slate-900');
            }
        });
    }

    function fetchPartial(url) {
        return fetch(url).then(function (res) {
            if (!res.ok) throw new Error('Failed to load ' + url);
            return res.text();
        });
    }

    function init() {
        var ROOT = rootPrefix();
        var header = document.getElementById('main-header');
        var footer = document.querySelector('body > footer');

        var jobs = [];

        if (header) {
            jobs.push(
                fetchPartial(ROOT + 'partials/navbar.html').then(function (html) {
                    var tmp = document.createElement('div');
                    tmp.innerHTML = html.split('{{ROOT}}').join(ROOT);
                    var newHeader = tmp.querySelector('header');
                    header.replaceWith(newHeader);
                    applyActiveLinks(newHeader);
                })
            );
        }

        if (footer) {
            jobs.push(
                fetchPartial(ROOT + 'partials/footer.html').then(function (html) {
                    var tmp = document.createElement('div');
                    tmp.innerHTML = html;
                    var newFooter = tmp.querySelector('footer');
                    if (newFooter) {
                        newFooter.innerHTML = newFooter.innerHTML.split('{{ROOT}}').join(ROOT);
                        footer.replaceWith(newFooter);
                    }
                })
            );
        }

        Promise.all(jobs).then(function () {
            window.__layoutReady = true;
            document.dispatchEvent(new CustomEvent('layout:ready'));
        }).catch(function (err) {
            console.error('[layout] ' + err.message);
            window.__layoutReady = true;
            document.dispatchEvent(new CustomEvent('layout:ready'));
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
