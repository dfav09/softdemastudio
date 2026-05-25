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
                    setTimeout(() => { window.location.href = href; }, 400);
                });
            }
        });
    }
};
document.addEventListener('DOMContentLoaded', () => {
(function(){'use strict';var t=document.getElementById('mobileToggle'),e=document.getElementById('mobileMenu');if(t&&e){var n=!1;function o(){(n=!n)?(e.classList.add('active'),document.body.classList.add('menu-open'),t.setAttribute('aria-expanded','true'),(i=t.querySelector('i, svg'))&&i.setAttribute('data-lucide','x'),'undefined'!=typeof lucide&&lucide.createIcons()):(e.classList.remove('active'),document.body.classList.remove('menu-open'),t.setAttribute('aria-expanded','false'),(i=t.querySelector('i, svg'))&&i.setAttribute('data-lucide','menu'),'undefined'!=typeof lucide&&lucide.createIcons())}var i;t.addEventListener('click',function(e){e.preventDefault(),e.stopPropagation(),o()}),e.querySelectorAll('a').forEach(function(e){e.addEventListener('click',function(){n&&(n=!1,e.classList.remove('active'),document.body.classList.remove('menu-open'),t.setAttribute('aria-expanded','false'),(e=t.querySelector('i, svg'))&&e.setAttribute('data-lucide','menu'),'undefined'!=typeof lucide&&lucide.createIcons())})}),document.addEventListener('click',function(i){n&&!e.contains(i.target)&&!t.contains(i.target)&&o()}),document.addEventListener('keydown',function(e){'Escape'===e.key&&n&&o()}),window.addEventListener('resize',function(){window.innerWidth>1024&&n&&o()}),t.setAttribute('aria-controls','mobileMenu'),t.setAttribute('aria-expanded','false'),t.setAttribute('aria-label','Toggle navigation menu')}})();
    Preloader.init();
    lucide.createIcons();
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const langSwitch = document.getElementById('langSwitch');
    const particlesContainer = document.getElementById('particles');
    const floatElements = document.querySelectorAll('.float-element');
    const scrollMouse = document.getElementById('scrollMouse');
    const backToTop = document.getElementById('backToTop'); 
    function createParticles() {
        const particleCount = window.innerWidth < 768 ? 20 : 40;
        const colors = [
            'rgba(59, 130, 246, 0.6)',
            'rgba(139, 92, 246, 0.5)',
            'rgba(6, 182, 212, 0.4)',
            'rgba(255, 255, 255, 0.3)',
        ];
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 3 + 1;
            const left = Math.random() * 100;
            const duration = Math.random() * 20 + 12;
            const delay = Math.random() * 15;
            const opacity = Math.random() * 0.5 + 0.2;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const drift = (Math.random() - 0.5) * 60;
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${left}%;
                background: ${color};
                box-shadow: 0 0 ${size * 3}px ${color};
                opacity: ${opacity};
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                --drift: ${drift}px;
            `;
            particlesContainer.appendChild(particle);
        }
        const driftStyle = document.createElement('style');
        driftStyle.textContent = `
            @keyframes particleFloat {
                0% {
                    transform: translateY(110vh) translateX(0) scale(0);
                    opacity: 0;
                }
                5% { opacity: var(--particle-opacity, 1); transform: scale(1); }
                95% { opacity: calc(var(--particle-opacity, 1) * 0.5); }
                100% {
                    transform: translateY(-10vh) translateX(var(--drift, 40px)) scale(0.3);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(driftStyle);
    }
    createParticles();
    function createLightBeams() {
        const container = document.querySelector('.ambient-bg');
        const beamPositions = [
            { top: '20%', left: '70%', size: '200px', delay: '0s', color: 'rgba(59,130,246,0.15)' },
            { top: '60%', left: '20%', size: '150px', delay: '3s', color: 'rgba(139,92,246,0.12)' },
            { top: '40%', left: '50%', size: '120px', delay: '6s', color: 'rgba(6,182,212,0.1)' },
            { top: '80%', left: '80%', size: '180px', delay: '2s', color: 'rgba(59,130,246,0.1)' },
        ];
        beamPositions.forEach(beam => {
            const el = document.createElement('div');
            el.className = 'light-beam';
            el.style.cssText = `
                top: ${beam.top};
                left: ${beam.left};
                width: ${beam.size};
                height: ${beam.size};
                background: radial-gradient(circle, ${beam.color} 0%, transparent 70%);
                animation-delay: ${beam.delay};
            `;
            container.appendChild(el);
        });
    }
    createLightBeams();
    let currentLang = 'en';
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
                if (el.querySelector('i, svg, .btn-icon')) {
                    const btnText = el.querySelector('.btn-text');
                    if (btnText) {
                        btnText.textContent = text;
                    } else {
                        const textNode = Array.from(el.childNodes).find(
                            n => n.nodeType === 3 && n.textContent.trim()
                        );
                        if (textNode) {
                            textNode.textContent = ' ' + text + ' ';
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
    langSwitch.addEventListener('click', () => {
        const newLang = currentLang === 'en' ? 'es' : 'en';
        updateLanguage(newLang);
    });
    let lastScroll = 0;
    let scrollDirection = 'up';
    function handleScroll() {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        if (currentScroll > lastScroll && currentScroll > 100) {
            if (scrollDirection !== 'down') {
                scrollDirection = 'down';
                navbar.classList.add('hidden');
            }
        } else {
            if (scrollDirection !== 'up') {
                scrollDirection = 'up';
                navbar.classList.remove('hidden');
            }
        }
        if (backToTop) {
            if (currentScroll > window.innerHeight * 0.5) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
        lastScroll = currentScroll;
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    let menuOpen = false;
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
    let mouseX = 0, mouseY = 0;
    let currentX = 0, currentY = 0;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (!isTouch) {
        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });
        function animateParallax() {
            currentX += (mouseX - currentX) * 0.06;
            currentY += (mouseY - currentY) * 0.06;
            floatElements.forEach(el => {
                const speed = parseFloat(el.getAttribute('data-speed')) || 0.02;
                const x = currentX * speed * 120;
                const y = currentY * speed * 120;
                el.style.transform = `translate(${x}px, ${y}px)`;
            });
            requestAnimationFrame(animateParallax);
        }
        animateParallax();
    }
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });
    if (scrollMouse) {
        scrollMouse.addEventListener('click', () => {
            window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
        });
    }
    document.querySelectorAll('.btn-hero-primary, .btn-nav-primary, .btn-hero-secondary').forEach(btn => {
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
                width: 120px;
                height: 120px;
                margin-left: -60px;
                margin-top: -60px;
            `;
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `@keyframes ripple { to { transform: scale(4); opacity: 0; } }`;
    document.head.appendChild(rippleStyle);
    function animateCounter(element, target) {
        const duration = 2000;
        const startTime = performance.now();
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(target * ease);
            element.textContent = current;
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        }
        requestAnimationFrame(update);
    }
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statBlocks = entry.target.querySelectorAll('.stat-block');
                statBlocks.forEach((block, index) => {
                    const number = block.querySelector('.stat-number');
                    const target = parseInt(number.getAttribute('data-target'));
                    if (!isNaN(target)) {
                        number.textContent = '0';
                        setTimeout(() => {
                            animateCounter(number, target);
                        }, index * 250);
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    const heroStats = document.getElementById('heroStats');
    if (heroStats) statsObserver.observe(heroStats);
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    ['heroBadge', 'heroHeadline', 'heroSubheadline', 'heroCta', 'heroStats', 'scrollMouse'].forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
    });
    const servicesObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const header = entry.target.querySelector('.services-header');
                const cards = entry.target.querySelectorAll('.service-card');
                if (header) {
                    header.style.opacity = '0';
                    header.style.transform = 'translateY(30px)';
                    setTimeout(() => {
                        header.style.transition = 'all 0.7s var(--ease-expo)';
                        header.style.opacity = '1';
                        header.style.transform = 'translateY(0)';
                    }, 0);
                }
                cards.forEach((card, index) => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(40px)';
                    setTimeout(() => {
                        card.style.transition = 'all 0.7s var(--ease-expo)';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 200 + index * 150);
                });
                servicesObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    const servicesSection = document.querySelector('.services');
    if (servicesSection) {
        const cards = servicesSection.querySelectorAll('.service-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(40px)';
        });
        const header = servicesSection.querySelector('.services-header');
        if (header) {
            header.style.opacity = '0';
            header.style.transform = 'translateY(30px)';
        }
        servicesObserver.observe(servicesSection);
    }
    document.body.classList.add('loaded');
    function createWhyParticles() {
        const container = document.getElementById('whyParticles');
        if (!container) return;
        const particleCount = window.innerWidth < 768 ? 15 : 30;
        const colors = [
            'rgba(139, 92, 246, 0.5)',
            'rgba(6, 182, 212, 0.4)',
            'rgba(59, 130, 246, 0.4)',
            'rgba(236, 72, 153, 0.3)',
            'rgba(16, 185, 129, 0.3)',
        ];
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'why-particle';
            const size = Math.random() * 3 + 1;
            const left = Math.random() * 100;
            const duration = Math.random() * 18 + 10;
            const delay = Math.random() * 12;
            const opacity = Math.random() * 0.5 + 0.2;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const drift = (Math.random() - 0.5) * 80;
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${left}%;
                background: ${color};
                box-shadow: 0 0 ${size * 4}px ${color};
                opacity: ${opacity};
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                --drift: ${drift}px;
            `;
            container.appendChild(particle);
        }
    }
    createWhyParticles();
    const whyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const header = entry.target.querySelector('.why-header');
                if (header) {
                    header.style.transition = 'all 0.9s var(--ease-expo)';
                    header.style.opacity = '1';
                    header.style.transform = 'translateY(0)';
                }
                const cards = entry.target.querySelectorAll('.bento-card');
                cards.forEach((card) => {
                    const delay = parseInt(card.getAttribute('data-delay')) || 0;
                    setTimeout(() => {
                        card.style.transition = 'all 0.7s var(--ease-expo)';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 300 + delay * 100);
                });
                whyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    const whySection = document.querySelector('.why-us');
    if (whySection) {
        const header = whySection.querySelector('.why-header');
        if (header) {
            header.style.opacity = '0';
            header.style.transform = 'translateY(30px)';
            header.style.transition = 'none';
        }
        const cards = whySection.querySelectorAll('.bento-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px) scale(0.97)';
            card.style.transition = 'none';
        });
        whyObserver.observe(whySection);
    }
    function createTechParticles() {
        const container = document.getElementById('techParticles');
        if (!container) return;
        const particleCount = window.innerWidth < 768 ? 12 : 25;
        const colors = [
            'rgba(59, 130, 246, 0.4)',
            'rgba(139, 92, 246, 0.3)',
            'rgba(6, 182, 212, 0.3)',
            'rgba(255, 255, 255, 0.2)',
        ];
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'tech-particle';
            const size = Math.random() * 2 + 1;
            const left = Math.random() * 100;
            const duration = Math.random() * 15 + 10;
            const delay = Math.random() * 10;
            const opacity = Math.random() * 0.4 + 0.2;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const drift = (Math.random() - 0.5) * 60;
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${left}%;
                background: ${color};
                box-shadow: 0 0 ${size * 4}px ${color};
                opacity: ${opacity};
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                --drift: ${drift}px;
            `;
            container.appendChild(particle);
        }
    }
    createTechParticles();
    const pricingToggle = document.getElementById('pricingToggle');
    const pricingCardsContainers = document.querySelectorAll('.pricing-grid-cards');
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    if (pricingToggle) {
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const plan = btn.getAttribute('data-plan');
                toggleBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                pricingCardsContainers.forEach(container => {
                    if (container.getAttribute('data-plan') === plan) {
                        container.classList.add('active');
                        const cardElements = container.querySelectorAll('.pricing-card');
                        cardElements.forEach((card, index) => {
                            card.style.opacity = '0';
                            card.style.transform = card.classList.contains('popular') ? 'scale(1.02) translateY(30px)' : 'translateY(30px)';
                            setTimeout(() => {
                                card.style.transition = 'all 0.6s var(--ease-expo)';
                                card.style.opacity = '1';
                                card.style.transform = card.classList.contains('popular') ? 'scale(1.02) translateY(0)' : 'translateY(0)';
                            }, index * 120);
                        });
                        setTimeout(() => {
                            animatePriceCounters(container);
                        }, 200);
                    } else {
                        container.classList.remove('active');
                    }
                });
                setTimeout(() => lucide.createIcons(), 100);
            });
        });
    }
    function animatePriceCounters(container) {
        const priceNumbers = container.querySelectorAll('.price-number[data-target]');
        priceNumbers.forEach((el, index) => {
            const target = parseInt(el.getAttribute('data-target'));
            if (!isNaN(target)) {
                el.textContent = '0';
                setTimeout(() => {
                    animateCounter(el, target);
                }, index * 150);
            }
        });
    }
    const pricingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const header = entry.target.querySelector('.pricing-header');
                const toggle = entry.target.querySelector('.pricing-toggle');
                const activeCards = entry.target.querySelector('.pricing-grid-cards.active');
                const trustBar = entry.target.querySelector('.pricing-trust');
                if (header) {
                    header.style.transition = 'all 0.8s var(--ease-expo)';
                    header.style.opacity = '1';
                    header.style.transform = 'translateY(0)';
                }
                if (toggle) {
                    toggle.style.transition = 'all 0.7s var(--ease-expo) 0.15s';
                    toggle.style.opacity = '1';
                    toggle.style.transform = 'translateY(0)';
                }
                if (activeCards) {
                    const cards = activeCards.querySelectorAll('.pricing-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.transition = 'all 0.7s var(--ease-expo)';
                            card.style.opacity = '1';
                            card.style.transform = card.classList.contains('popular') ? 'scale(1.02) translateY(0)' : 'translateY(0)';
                        }, 300 + index * 150);
                    });
                    setTimeout(() => {
                        animatePriceCounters(activeCards);
                    }, 500);
                }
                if (trustBar) {
                    setTimeout(() => {
                        trustBar.style.transition = 'all 0.7s var(--ease-expo)';
                        trustBar.style.opacity = '1';
                        trustBar.style.transform = 'translateY(0)';
                    }, 800);
                }
                pricingObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    const pricingSection = document.querySelector('.pricing');
    if (pricingSection) {
        const header = pricingSection.querySelector('.pricing-header');
        const toggle = pricingSection.querySelector('.pricing-toggle');
        const cards = pricingSection.querySelectorAll('.pricing-card');
        const trustBar = pricingSection.querySelector('.pricing-trust');
        if (header) {
            header.style.opacity = '0';
            header.style.transform = 'translateY(30px)';
            header.style.transition = 'none';
        }
        if (toggle) {
            toggle.style.opacity = '0';
            toggle.style.transform = 'translateY(20px)';
            toggle.style.transition = 'none';
        }
        cards.forEach(card => {
            card.style.opacity = '0';
            const isPopular = card.classList.contains('popular');
            card.style.transform = isPopular ? 'scale(1.02) translateY(40px)' : 'translateY(40px)';
            card.style.transition = 'none';
        });
        if (trustBar) {
            trustBar.style.opacity = '0';
            trustBar.style.transform = 'translateY(20px)';
            trustBar.style.transition = 'none';
        }
        pricingObserver.observe(pricingSection);
    }
    function createFlowParticles() {
        const container = document.getElementById('flowParticles');
        if (!container) return;
        const particleCount = window.innerWidth < 768 ? 15 : 30;
        const colors = [
            'rgba(59, 130, 246, 0.5)',
            'rgba(139, 92, 246, 0.4)',
            'rgba(6, 182, 212, 0.35)',
            'rgba(255, 255, 255, 0.25)',
        ];
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'flow-particle';
            const size = Math.random() * 3 + 1;
            const top = Math.random() * 100;
            const duration = Math.random() * 12 + 8;
            const delay = Math.random() * 8;
            const opacity = Math.random() * 0.5 + 0.2;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const drift = (Math.random() - 0.5) * 40;
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                top: ${top}%;
                left: -10px;
                background: ${color};
                box-shadow: 0 0 ${size * 4}px ${color};
                opacity: ${opacity};
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                --drift: ${drift}px;
            `;
            container.appendChild(particle);
        }
    }
    createFlowParticles();
    const processSection = document.querySelector('.process');
    const pipelineFill = document.getElementById('pipelineFill');
    const pipelineSteps = document.querySelectorAll('.pipeline-step');
    const nodeProgresses = document.querySelectorAll('.node-progress');
    if (processSection && !document.getElementById('processRingGradient')) {
        const svgDefs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svgDefs.setAttribute('width', '0');
        svgDefs.setAttribute('height', '0');
        svgDefs.id = 'processRingGradient';
        svgDefs.innerHTML = `<defs><linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#3B82F6"/><stop offset="100%" stop-color="#8B5CF6"/></linearGradient></defs>`;
        document.body.appendChild(svgDefs);
    }
    if (processSection) {
        function updatePipeline() {
            const rect = processSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const sectionTop = rect.top;
            const sectionHeight = rect.height;
            let progress = (windowHeight - sectionTop) / (windowHeight + sectionHeight);
            progress = Math.max(0, Math.min(1, progress));
            if (pipelineFill) pipelineFill.style.width = `${progress * 100}%`;
            nodeProgresses.forEach((ring, index) => {
                const stepThreshold = (index + 1) / pipelineSteps.length;
                const ringProgress = Math.max(0, Math.min(1, (progress * 1.1) / stepThreshold));
                const offset = 289 - (289 * ringProgress);
                ring.style.strokeDashoffset = offset;
            });
            pipelineSteps.forEach((step, index) => {
                const stepThreshold = (index + 0.2) / pipelineSteps.length;
                if (progress >= stepThreshold) step.classList.add('visible');
            });
        }
        window.addEventListener('scroll', updatePipeline, { passive: true });
        updatePipeline();
    }
    const sphereField = document.getElementById('sphereField');
    if (sphereField && !window.matchMedia('(pointer: coarse)').matches) {
        document.addEventListener('mousemove', (e) => {
            const spheres = sphereField.querySelectorAll('.sphere');
            const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
            spheres.forEach((sphere, index) => {
                const speed = 0.02 + (index * 0.005);
                const x = mouseX * speed * 50;
                const y = mouseY * speed * 50;
                sphere.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.form-submit');
            const originalText = submitBtn.querySelector('span').textContent;
            submitBtn.querySelector('span').textContent = 'Sending...';
            submitBtn.style.opacity = '0.7';
            submitBtn.style.pointerEvents = 'none';
            setTimeout(() => {
                submitBtn.querySelector('span').textContent = 'Message Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
                submitBtn.style.boxShadow = '0 4px 20px rgba(16, 185, 129, 0.3)';
                setTimeout(() => {
                    submitBtn.querySelector('span').textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.style.boxShadow = '';
                    submitBtn.style.opacity = '1';
                    submitBtn.style.pointerEvents = '';
                    contactForm.reset();
                }, 2500);
            }, 1500);
        });
    }
    const contactSection = document.querySelector('.contact');
    if (contactSection) {
        const contactInfo = contactSection.querySelector('.contact-info');
        const contactFormWrap = contactSection.querySelector('.contact-form-wrap');
        if (contactInfo) {
            contactInfo.style.opacity = '0';
            contactInfo.style.transform = 'translateX(-30px)';
            contactInfo.style.transition = 'none';
        }
        if (contactFormWrap) {
            contactFormWrap.style.opacity = '0';
            contactFormWrap.style.transform = 'translateX(30px)';
            contactFormWrap.style.transition = 'none';
        }
        const contactObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (contactInfo) {
                        contactInfo.style.transition = 'all 0.8s var(--ease-expo)';
                        contactInfo.style.opacity = '1';
                        contactInfo.style.transform = 'translateX(0)';
                    }
                    if (contactFormWrap) {
                        setTimeout(() => {
                            contactFormWrap.style.transition = 'all 0.8s var(--ease-expo)';
                            contactFormWrap.style.opacity = '1';
                            contactFormWrap.style.transform = 'translateX(0)';
                        }, 200);
                    }
                    contactObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        contactObserver.observe(contactSection);
    }
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
function initHeroParticles() {
    const container = document.querySelector('.hero-particles');
    if (!container) return;
    const particleCount = window.innerWidth < 768 ? 30 : 60;
    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.className = 'hero-particle';
        const size = Math.random() * 3 + 1;
        const left = Math.random() * 100;
        const duration = Math.random() * 12 + 8;
        const delay = Math.random() * 10;
        const opacity = Math.random() * 0.6 + 0.2;
        p.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            background: radial-gradient(circle, rgba(59,130,246,${opacity}), transparent);
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;
        container.appendChild(p);
    }
}
initHeroParticles();