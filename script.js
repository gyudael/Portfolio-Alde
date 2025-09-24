document.addEventListener('DOMContentLoaded', () => {

    // ===== KODE UNTUK MENU HAMBURGER =====
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mobileNav.classList.toggle('active');
        });

        // Menutup menu saat link di dalam menu mobile diklik
        const mobileNavLinks = mobileNav.querySelectorAll('a');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                mobileNav.classList.remove('active');
            });
        });
    }

    // ===== EFEK PARALLAX PADA GERAKAN MOUSE =====
    if (document.querySelector('.home-content')) {
        const parallaxElements = document.querySelectorAll('[data-parallax-speed]');
        window.addEventListener('mousemove', e => {
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth - 0.5) * 2;
            const y = (clientY / window.innerHeight - 0.5) * 2;

            parallaxElements.forEach(el => {
                const speed = el.dataset.parallaxSpeed;
                // Menggabungkan transform dari parallax dan animasi float
                const existingTransform = el.style.animation ? '' : 'translateY(0)'; // Reset jika tidak ada animasi
                el.style.transform = `${existingTransform} translateX(${x * speed * 50}px) translateY(${y * speed * 50}px)`;
            });
        });
    }

    // ===== ANIMASI REVEAL-ON-SCROLL =====
    const sections = document.querySelectorAll('section:not(.home)');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    // ===== EFEK DATA STREAM (HANYA DI HALAMAN PROYEK) =====
    const dataStreams = document.querySelectorAll('.data-stream');
    if (dataStreams.length > 0) {
        const chars = '!<>-_\\/[]{}—=+*^?#________';
        dataStreams.forEach(el => {
            const originalText = el.dataset.text;
            let iterations = 0;
            const interval = setInterval(() => {
                el.innerText = originalText.split('')
                    .map((letter, index) => {
                        if(index < iterations) { return originalText[index]; }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('');
                if(iterations >= originalText.length){ clearInterval(interval); }
                iterations += 1 / 3;
            }, 30);
        });
    }

    // ===== TRANSISI HALUS ANTAR HALAMAN =====
    // Kode ini akan berjalan untuk SEMUA link, termasuk yang di menu mobile
    const pageLinks = document.querySelectorAll('a:not([target="_blank"])');
    pageLinks.forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            // Cek jika href ada dan bukan link anchor (#)
            if (href && !href.startsWith('#') && href !== window.location.pathname) {
                e.preventDefault();
                document.body.classList.add('fade-out');
                setTimeout(() => {
                    window.location.href = href;
                }, 500); // Durasi harus cocok dengan transisi di CSS
            }
        });
    });
});