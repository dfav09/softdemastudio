const Preloader = {
    KEY: 'softdema_preloader_shown',
    DURATION_FIRST: 2500,
    DURATION_NAV: 1200,
    overlay: null,
    fill: null,
    label: null,
    duration: 2500,
    init() {
        this.overlay = document.getElementById('preloaderOverlay');
        this.fill = document.getElementById('plProgressFill');
        this.label = document.getElementById('plStatusLabel');
        if (!this.overlay) return;
        this.createParticles();
        const hasSeen = sessionStorage.getItem(this.KEY);
        this.duration = hasSeen ? this.DURATION_NAV : this.DURATION_FIRST;
        if (hasSeen) {
            const style = document.createElement('style');
            style.textContent = '.preloader-overlay.exit { transition-duration: 0.4s !important; }';
            document.head.appendChild(style);
        }
        requestAnimationFrame(() => this.animateProgress());
        setTimeout(() => this.interceptNavigation(), 300);
    },
    createParticles() {
        const container = document.getElementById('plParticles');
        if (!container) return;
        const count = window.innerWidth < 768 ? 20 : 40;
        const colors = [
            'rgba(59, 130, 246, 0.6)',
            'rgba(139, 92, 246, 0.5)',
            'rgba(6, 182, 212, 0.4)',
            'rgba(255, 255, 255, 0.3)',
        ];
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'pl-particle';
            const size = Math.random() * 3 + 1;
            const left = Math.random() * 100;
            const duration = Math.random() * 18 + 10;
            const delay = Math.random() * 12;
            const opacity = Math.random() * 0.5 + 0.2;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const drift = (Math.random() - 0.5) * 80;
            p.style.cssText = `
                width: ${size}px; height: ${size}px;
                left: ${left}%;
                background: ${color};
                box-shadow: 0 0 ${size * 3}px ${color};
                opacity: ${opacity};
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                --drift: ${drift}px;
            `;
            container.appendChild(p);
        }
    },
    animateProgress() {
        if (!this.fill || !this.label) return;
        const steps = [
            { pct: 15, text: 'Loading assets' },
            { pct: 35, text: 'Building components' },
            { pct: 55, text: 'Optimizing layout' },
            { pct: 75, text: 'Finalizing experience' },
            { pct: 90, text: 'Almost ready...' },
            { pct: 100, text: 'Welcome' },
        ];
        let startTime = null;
        const duration = this.duration;
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentPct = Math.floor(eased * 100);
            this.fill.style.width = currentPct + '%';
            for (let i = steps.length - 1; i >= 0; i--) {
                if (currentPct >= steps[i].pct) {
                    this.label.textContent = steps[i].text;
                    break;
                }
            }
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                this.hide();
            }
        };
        requestAnimationFrame(step);
    },
    hide() {
        if (!this.overlay) return;
        this.overlay.classList.add('exit');
        setTimeout(() => {
            if (this.overlay) this.overlay.style.display = 'none';
            sessionStorage.setItem(this.KEY, 'true');
        }, 600);
    },
    show() {
        if (!this.overlay) return;
        this.overlay.style.display = '';
        this.overlay.classList.remove('exit');
        if (this.fill) this.fill.style.width = '0%';
    },
    interceptNavigation() {
        document.querySelectorAll('a[href]').forEach(link => {
            const href = link.getAttribute('href');
            if (!href) return;
            const isInternal = !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto:');
            const isHtml = href.endsWith('.html') || href === 'index.html' || href === 'showcase.html';
            if (isInternal && isHtml) {
                link.addEventListener('click', (e) => {
                    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
                    const targetPage = href.split('/').pop();
                    if (currentPage === targetPage) return;
                    e.preventDefault();
                    this.show();
                    setTimeout(() => {
                        window.location.href = href;
                    }, 400);
                });
            }
        });
    }
};
document.addEventListener('DOMContentLoaded', () => {
    Preloader.init();
});
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    function createChartLines() {
        const container = document.getElementById('showcaseBgLines');
        if (!container) return;
        const lineCount = window.innerWidth < 768 ? 8 : 15;
        for (let i = 0; i < lineCount; i++) {
            const line = document.createElement('div');
            line.className = 'chart-line';
            const top = Math.random() * 100;
            const duration = Math.random() * 8 + 6;
            const delay = Math.random() * 10;
            const opacity = Math.random() * 0.3 + 0.2;
            const colors = [
                'rgba(59, 130, 246, 0.15)',
                'rgba(139, 92, 246, 0.2)',
                'rgba(6, 182, 212, 0.15)',
                'rgba(16, 185, 129, 0.1)',
            ];
            const color = colors[Math.floor(Math.random() * colors.length)];
            line.style.cssText = `
                top: ${top}%;
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                opacity: ${opacity};
                background: linear-gradient(90deg, 
                    transparent 0%, 
                    ${color} 20%, 
                    ${color} 80%, 
                    transparent 100%
                );
            `;
            container.appendChild(line);
        }
    }
    createChartLines();
    const carousels = {};
    function initCarousel(clientId) {
        const track = document.getElementById(`carousel-${clientId}`);
        const dotsContainer = document.getElementById(`dots-${clientId}`);
        if (!track || !dotsContainer) return;
        const slides = track.querySelectorAll('.carousel-slide');
        const totalSlides = slides.length;
        let currentIndex = 0;
        let autoplayInterval;
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(index);
                resetAutoplay();
            });
            dotsContainer.appendChild(dot);
        });
        function goToSlide(index) {
            currentIndex = index;
            track.style.transform = `translateX(-${index * (100 / totalSlides)}%)`;
            dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }
        function nextSlide() {
            goToSlide((currentIndex + 1) % totalSlides);
        }
        function prevSlide() {
            goToSlide((currentIndex - 1 + totalSlides) % totalSlides);
        }
        function startAutoplay() {
            autoplayInterval = setInterval(nextSlide, 4000);
        }
        function stopAutoplay() {
            clearInterval(autoplayInterval);
        }
        function resetAutoplay() {
            stopAutoplay();
            startAutoplay();
        }
        const prevBtn = document.querySelector(`.carousel-btn.prev[data-carousel="${clientId}"]`);
        const nextBtn = document.querySelector(`.carousel-btn.next[data-carousel="${clientId}"]`);
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetAutoplay();
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetAutoplay();
            });
        }
        let touchStartX = 0;
        let touchEndX = 0;
        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoplay();
        }, { passive: true });
        track.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
            startAutoplay();
        }, { passive: true });
        track.addEventListener('mouseenter', stopAutoplay);
        track.addEventListener('mouseleave', startAutoplay);
        startAutoplay();
        carousels[clientId] = {
            goToSlide,
            nextSlide,
            prevSlide,
            resetAutoplay
        };
    }
    ['american-visa', 'flora-clothing', 'broadvision', 'global-it-alliance'].forEach(initCarousel);
    const isTouchDevice = window.matchMedia('(hover: none)').matches;
    document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
        const overlay = wrapper.querySelector('.client-card-overlay');
        if (!overlay) return;
        if (isTouchDevice) {
            const hint = document.createElement('div');
            hint.className = 'tap-hint';
            hint.innerHTML = '<span data-en="Tap to see details" data-es="Toca para ver detalles">Tap to see details</span>';
            wrapper.appendChild(hint);
            wrapper.addEventListener('click', (e) => {
                if (e.target.closest('.carousel-controls') || e.target.closest('.carousel-btn')) {
                    return;
                }
                overlay.classList.toggle('active');
                if (hint) {
                    hint.style.opacity = '0';
                    setTimeout(() => hint.remove(), 300);
                }
            });
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay || e.target.closest('.client-card-inner')) {
                    overlay.classList.remove('active');
                }
            });
        }
    });
    let currentLang = 'en';
    const langSwitch = document.getElementById('langSwitch');
    function updateLanguage(lang) {
        currentLang = lang;
        if (lang === 'es') {
            langSwitch.classList.add('es-active');
            langSwitch.querySelector('.lang-en').classList.remove('active');
            langSwitch.querySelector('.lang-es').classList.add('active');
        } else {
            langSwitch.classList.remove('es-active');
            langSwitch.querySelector('.lang-en').classList.add('active');
            langSwitch.querySelector('.lang-es').classList.remove('active');
        }
        document.querySelectorAll('[data-en][data-es]').forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) {
                if (el.querySelector('i, svg, .btn-icon, .tag-icon')) {
                    const btnText = el.querySelector('.btn-text');
                    if (btnText) {
                        btnText.textContent = text;
                    } else {
                        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
                        let node;
                        while (node = walker.nextNode()) {
                            if (node.textContent.trim() && !node.parentElement.closest('i, svg')) {
                                node.textContent = ' ' + text + ' ';
                                break;
                            }
                        }
                    }
                } else {
                    el.textContent = text;
                }
            }
        });
        document.documentElement.lang = lang;
        setTimeout(() => lucide.createIcons(), 50);
    }
    if (langSwitch) {
        langSwitch.addEventListener('click', () => {
            const newLang = currentLang === 'en' ? 'es' : 'en';
            updateLanguage(newLang);
        });
    }
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    function handleScroll() {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        if (currentScroll > lastScroll && currentScroll > 100) {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
        }
        lastScroll = currentScroll;
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    let menuOpen = false;
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            menuOpen = !menuOpen;
            mobileMenu.classList.toggle('active', menuOpen);
            const icon = mobileToggle.querySelector('i');
            if (menuOpen) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons();
        });
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                menuOpen = false;
                mobileMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                icon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > window.innerHeight * 0.5) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }, { passive: true });
    }
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    const heroElements = document.querySelectorAll('.showcase-hero-badge, .showcase-hero-title, .showcase-hero-subtitle');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.7s var(--ease-expo) ${index * 0.15}s`;
        observer.observe(el);
    });
    document.querySelectorAll('.client-block').forEach((block, index) => {
        const header = block.querySelector('.client-header');
        const carousel = block.querySelector('.carousel-wrapper');
        const desc = block.querySelector('.client-description');
        [header, carousel, desc].forEach((el, i) => {
            if (!el) return;
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            el.style.transition = 'none';
        });
        const blockObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (header) {
                        setTimeout(() => {
                            header.style.transition = 'all 0.7s var(--ease-expo)';
                            header.style.opacity = '1';
                            header.style.transform = 'translateY(0)';
                        }, 0);
                    }
                    if (carousel) {
                        setTimeout(() => {
                            carousel.style.transition = 'all 0.7s var(--ease-expo)';
                            carousel.style.opacity = '1';
                            carousel.style.transform = 'translateY(0)';
                        }, 150);
                    }
                    if (desc) {
                        setTimeout(() => {
                            desc.style.transition = 'all 0.7s var(--ease-expo)';
                            desc.style.opacity = '1';
                            desc.style.transform = 'translateY(0)';
                        }, 300);
                    }
                    blockObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        blockObserver.observe(block);
    });
    const ctaSection = document.querySelector('.showcase-cta-section');
    if (ctaSection) {
        const ctaElements = ctaSection.querySelectorAll('.showcase-cta-title, .showcase-cta-subtitle, .btn-showcase-cta-main');
        ctaElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'none';
        });
        const ctaObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    ctaElements.forEach((el, i) => {
                        setTimeout(() => {
                            el.style.transition = 'all 0.7s var(--ease-expo)';
                            el.style.opacity = '1';
                            el.style.transform = 'translateY(0)';
                        }, i * 150);
                    });
                    ctaObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        ctaObserver.observe(ctaSection);
    }
    document.querySelectorAll('.btn-showcase-cta-main, .carousel-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                background: rgba(255,255,255,0.25);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
                left: ${x}px;
                top: ${y}px;
                width: 100px;
                height: 100px;
                margin-left: -50px;
                margin-top: -50px;
            `;
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
    if (!document.getElementById('ripple-style')) {
        const rippleStyle = document.createElement('style');
        rippleStyle.id = 'ripple-style';
        rippleStyle.textContent = `
            @keyframes ripple {
                to { transform: scale(4); opacity: 0; }
            }
        `;
        document.head.appendChild(rippleStyle);
    }
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
(function() {
    'use strict';
    const isTouchDevice = window.matchMedia('(hover: none)').matches || 
                          'ontouchstart' in window || 
                          navigator.maxTouchPoints > 0;
    if (!isTouchDevice) {
        console.log('Touch fix: Not a touch device, skipping tap handlers');
        return;
    }
    console.log('Touch fix: Initializing tap handlers for touch device');
    document.querySelectorAll('.carousel-wrapper').forEach(function(wrapper) {
        const overlay = wrapper.querySelector('.client-card-overlay');
        if (!overlay) return;
        let isActive = false;
        if (!wrapper.querySelector('.tap-hint')) {
            const hint = document.createElement('div');
            hint.className = 'tap-hint';
            hint.innerHTML = '<span>Tap to see details</span>';
            hint.style.cssText = 'display:block;position:absolute;bottom:70px;left:50%;transform:translateX(-50%);z-index:6;padding:8px 16px;background:rgba(59,130,246,0.15);border:1px solid rgba(59,130,246,0.2);border-radius:100px;font-family:var(--font-body);font-size:12px;font-weight:500;color:var(--accent-blue);backdrop-filter:blur(8px);animation:tapHintPulse 3s ease-in-out infinite;pointer-events:none;';
            wrapper.appendChild(hint);
        }
        wrapper.addEventListener('touchstart', function(e) {
            if (e.target.closest('.carousel-controls') || e.target.closest('.carousel-btn')) {
                return;
            }
            isActive = !isActive;
            if (isActive) {
                overlay.classList.add('active');
                const hint = wrapper.querySelector('.tap-hint');
                if (hint) {
                    hint.style.opacity = '0';
                    setTimeout(function() { hint.style.display = 'none'; }, 300);
                }
            } else {
                overlay.classList.remove('active');
            }
        }, { passive: true });
        overlay.addEventListener('touchstart', function(e) {
            e.stopPropagation();
            isActive = false;
            overlay.classList.remove('active');
        }, { passive: true });
        const track = wrapper.querySelector('.carousel-track');
        if (track) {
            let touchStartX = 0;
            let touchEndX = 0;
            track.addEventListener('touchstart', function(e) {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });
            track.addEventListener('touchend', function(e) {
                touchEndX = e.changedTouches[0].screenX;
                const diff = touchStartX - touchEndX;
                if (Math.abs(diff) > 30) {
                    isActive = false;
                    overlay.classList.remove('active');
                }
            }, { passive: true });
        }
    });
    if (!document.getElementById('tap-hint-style')) {
        const style = document.createElement('style');
        style.id = 'tap-hint-style';
        style.textContent = '@keyframes tapHintPulse { 0%,100% { opacity: 0.6; } 50% { opacity: 1; } }';
        document.head.appendChild(style);
    }
})();