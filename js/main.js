// Header scroll behavior (hide on scroll down, shrink) + mobile menu toggle
// Header dimuat via partials/navbar.html (js/layout.js), jadi inisialisasi
// menunggu event "layout:ready".
(function () {
    var lastScrollTop = 0;
    var header = document.getElementById('main-header');
    var mobileMenu = document.getElementById('mobile-menu');
    var menuToggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('main-nav');

    function bindHeader() {
        header = document.getElementById('main-header');
        mobileMenu = document.getElementById('mobile-menu');
        menuToggle = document.getElementById('menu-toggle');
        nav = document.getElementById('main-nav');
        if (!header || !nav) return;

        bindScroll();
        bindMenuToggle();
    }

    function bindScroll() {
        if (header.dataset.scrollBound) return;
        header.dataset.scrollBound = '1';

        window.addEventListener('scroll', function () {
            var mobileMenuNow = document.getElementById('mobile-menu');
            if (mobileMenuNow && !mobileMenuNow.classList.contains('hidden')) return;

            var scrollTop = window.scrollY || document.documentElement.scrollTop;
            if (scrollTop > lastScrollTop && scrollTop > 80) {
                header.classList.remove('top-0');
                header.classList.add('-top-24');
            } else {
                header.classList.remove('-top-24');
                header.classList.add('top-0');
            }

            if (scrollTop > 20) {
                nav.classList.remove('h-20');
                nav.classList.add('h-16');
            } else {
                nav.classList.remove('h-16');
                nav.classList.add('h-20');
            }

            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        });
    }

    function bindMenuToggle() {
        if (!menuToggle || mobileMenu) return;
        if (menuToggle.dataset.toggleBound) return;
        menuToggle.dataset.toggleBound = '1';
        mobileMenu = document.getElementById('mobile-menu');
        menuToggle.addEventListener('click', function () {
            mobileMenu.classList.toggle('hidden');
        });
    }

    function bindMenuToggle() {
        if (!menuToggle) return;
        if (menuToggle.dataset.toggleBound) return;
        mobileMenu = document.getElementById('mobile-menu');
        if (!mobileMenu) return;
        menuToggle.dataset.toggleBound = '1';
        menuToggle.addEventListener('click', function () {
            mobileMenu.classList.toggle('hidden');
        });
    }

    function startHeader() {
        bindHeader();
    }

    if (window.__layoutReady) {
        startHeader();
    } else {
        document.addEventListener('layout:ready', startHeader);
    }
})();

// Scroll reveal — elemen [data-reveal] muncul saat masuk viewport
(function () {
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('[data-reveal]').forEach(function (el) {
        observer.observe(el);
    });
})();

// Hero photo tilt — mengikuti gerakan mouse secara halus
(function () {
    var figure = document.querySelector('.hero-figure');
    var img = figure && figure.querySelector('img');
    if (!figure || !img) return;

    figure.addEventListener('mousemove', function (e) {
        var rect = figure.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        img.style.transform = 'rotateX(' + (-y * 6) + 'deg) rotateY(' + (x * 6) + 'deg) scale(1.02)';
    });

    figure.addEventListener('mouseleave', function () {
        img.style.transform = 'none';
    });
})();

// Generic image slider (replaces the previous Alpine.js x-data sliders)
(function () {
    var sliders = document.querySelectorAll('[data-slider]');

    sliders.forEach(function (slider) {
        var slides = slider.querySelectorAll('[data-slide]');
        var prevBtn = slider.querySelector('[data-slider-prev]');
        var nextBtn = slider.querySelector('[data-slider-next]');
        var dotsWrap = slider.querySelector('[data-slider-dots]');
        var counter = slider.querySelector('[data-slider-counter]');
        var current = 0;

        if (!slides.length) return;

        // Static per-slide ordinal labels, e.g. "01 / 05" — fixed per slide, not tied to which one is active
        slides.forEach(function (slide, i) {
            var label = slide.querySelector('[data-slide-index]');
            if (label) {
                label.textContent = '0' + (i + 1) + ' / 0' + slides.length;
            }
        });

        var dots = [];
        if (dotsWrap) {
            slides.forEach(function (_, i) {
                var dot = document.createElement('button');
                dot.type = 'button';
                dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
                dot.addEventListener('click', function () { show(i); });
                dotsWrap.appendChild(dot);
                dots.push(dot);
            });
        }

        function show(index) {
            current = (index + slides.length) % slides.length;
            slides.forEach(function (slide, i) {
                slide.classList.toggle('slide-active', i === current);
            });
            dots.forEach(function (dot, i) {
                dot.classList.toggle('slide-dot-active', i === current);
            });
            if (counter) {
                counter.textContent = 'Image ' + (current + 1) + ' of ' + slides.length;
            }
        }

        if (prevBtn) prevBtn.addEventListener('click', function () { show(current - 1); });
        if (nextBtn) nextBtn.addEventListener('click', function () { show(current + 1); });

        show(0);
    });
})();
