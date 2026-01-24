document.addEventListener('DOMContentLoaded', () => {
    // 0. Start Preloader
    initPreloader();

    // 1. Initial UI Setup & Fixes
    initAssetDiscovery();

    // 2. Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('section, .stat-card, .workflow-item, .work-card, .feature-content, .feature-visual');
    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // 3. Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 4. Header scroll effect
    const header = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('bg-scrolled');
        } else {
            header.classList.remove('bg-scrolled');
        }
    });

    // 5. Initialize Controllers
    initNavigation('greetings-container', 'greetings-prev', 'greetings-next');
    initNavigation('gimmick-container', 'gimmick-prev', 'gimmick-next');
    initNavigation('work-container', 'work-prev', 'work-next');
    initNetworkAnimation();
    initBarsAnimation();

    // 6. Initialize Games
    initMemoryGame();
    initHealthQuiz();

    // 7. Initialize Project Modal
    initProjectModal();

    // 8. Initialize Mobile Menu
    initMobileMenu();

    // 9. Initialize Contact Form
    initContactForm();

    // 10. Check Admin State
    checkAdminState();
});

async function checkAdminState() {
    try {
        const response = await fetch('/api/admin/check-auth');
        if (response.ok) {
            // Admin is logged in, update UI
            const navContact = document.getElementById('nav-contact');
            const navLogin = document.getElementById('nav-login');
            const navCta = document.getElementById('nav-cta');

            const mobileContact = document.getElementById('mobile-contact');
            const mobileLogin = document.getElementById('mobile-login');
            const mobileCta = document.getElementById('mobile-cta');

            // 1. Hide Contact Links
            if (navContact) navContact.style.display = 'none';
            if (mobileContact) mobileContact.style.display = 'none';

            // 2. Change Admin Login to Download
            const setDownload = (el) => {
                if (!el) return;
                el.innerText = 'Download Enquiries';
                el.href = '/api/admin/enquiries/download';
                el.classList.remove('text-primary/80');
                el.classList.add('text-primary', 'font-bold');
            };
            setDownload(navLogin);
            setDownload(mobileLogin);

            // 3. Change CTA to Logout
            const setLogout = (el) => {
                if (!el) return;
                el.innerText = 'Logout';
                el.href = '#';
                el.classList.remove('btn-primary');
                el.classList.add('btn-logout', 'border', 'border-white/20', 'hover:bg-white/10', 'transition-colors', 'rounded-md', 'px-4', 'py-1');
                el.onclick = (e) => {
                    e.preventDefault();
                    logoutAdmin();
                };
            };
            setLogout(navCta);
            setLogout(mobileCta);
        }
    } catch (err) {
        console.error('Auth check failed:', err);
    }
}

async function logoutAdmin() {
    await fetch('/api/logout', { method: 'POST' });
    window.location.reload();
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        // Disable button and show loading
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg> Sending...`;

        // Send to Backend
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        fetch('/api/enquiries', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
            .then(response => response.json())
            .then(result => {
                if (result.success) {
                    // Show Success Notification
                    const successMsg = document.createElement('div');
                    successMsg.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 z-[1000] bg-primary text-white px-6 py-3 rounded-full shadow-glow flex items-center gap-3 opacity-0 translate-y-4';
                    successMsg.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    <span class="font-medium text-sm md:text-base">Message sent successfully! We'll be in touch soon.</span>
                `;
                    document.body.appendChild(successMsg);

                    // Animate it in
                    gsap.to(successMsg, {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: "power2.out"
                    });

                    // Clear form
                    form.reset();

                    // Animate it out after 3.5s
                    gsap.to(successMsg, {
                        opacity: 0,
                        y: 10,
                        delay: 3.5,
                        duration: 0.4,
                        onComplete: () => successMsg.remove()
                    });
                } else {
                    alert('Failed to send message. Please try again.');
                }
            })
            .catch(err => {
                console.error('Error:', err);
                alert('An error occurred. Please try again later.');
            })
            .finally(() => {
                // Reset button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            });
    });
}

function initMobileMenu() {
    console.log('Initializing Mobile Menu');
    const trigger = document.getElementById('mobile-menu-trigger');
    const closeBtn = document.getElementById('mobile-menu-close');
    const menu = document.getElementById('mobile-menu');
    const links = document.querySelectorAll('.mobile-link');

    if (!trigger || !menu) return;

    const toggleMenu = () => {
        const isActive = menu.classList.toggle('active');
        document.body.style.overflow = isActive ? 'hidden' : '';
    };

    trigger.addEventListener('click', toggleMenu);
    if (closeBtn) closeBtn.addEventListener('click', toggleMenu);

    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

function initNavigation(containerId, prevId, nextId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const getScrollAmount = () => {
        const firstItem = container.querySelector('div');
        return firstItem ? firstItem.offsetWidth + 24 : 350;
    };
    if (prevBtn) prevBtn.addEventListener('click', () => container.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' }));
    if (nextBtn) nextBtn.addEventListener('click', () => container.scrollBy({ left: getScrollAmount(), behavior: 'smooth' }));
}

async function initAssetDiscovery() {
    const greetingsContainer = document.getElementById('greetings-container');
    const gimmickContainer = document.getElementById('gimmick-container');
    if (!greetingsContainer || !gimmickContainer) return;

    const newImages = await discoverFiles('images/', ['png', 'jpg', 'jpeg', 'gif']);
    const newVideos = await discoverFiles('videos/', ['mp4', 'webm']);

    const existing = [...Array.from(greetingsContainer.querySelectorAll('img, video')), ...Array.from(gimmickContainer.querySelectorAll('video'))].map(el => el.getAttribute('src'));

    newImages.forEach(file => { if (!existing.includes(file)) greetingsContainer.appendChild(createGreetingCard(file)); });
    newVideos.forEach(file => {
        if (!existing.includes(file) && !file.includes('hero-nature')) {
            if (file.includes('gimmick') || file.includes('video-')) gimmickContainer.appendChild(createGimmickCard(file));
            else greetingsContainer.appendChild(createGreetingCard(file));
        }
    });
}

async function discoverFiles(folder, extensions) {
    let files = [];
    try {
        const response = await fetch(folder);
        if (response.ok) {
            const html = await response.text();
            const links = Array.from(new DOMParser().parseFromString(html, 'text/html').querySelectorAll('a'));
            files = links.map(l => l.getAttribute('href')).filter(h => h && h !== '../' && extensions.includes(h.split('.').pop().toLowerCase())).map(h => folder + h);
        }
    } catch (e) { }
    if (files.length === 0) {
        const patterns = ['greeting-', 'image-', 'video-', 'gimmick-'];
        for (const p of patterns) {
            for (let i = 1; i <= 10; i++) {
                for (const ex of extensions) {
                    const path = `${folder}${p}${i}.${ex}`;
                    if (await fileExists(path)) files.push(path);
                }
            }
        }
    }
    return [...new Set(files)];
}

function fileExists(url) {
    return new Promise(r => {
        const img = new Image();
        img.onload = () => r(true);
        img.onerror = () => {
            if (url.endsWith('.mp4') || url.endsWith('.webm')) {
                const v = document.createElement('video');
                v.onloadeddata = () => r(true);
                v.onerror = () => r(false);
                v.src = url;
            } else r(false);
        };
        img.src = url;
    });
}

function formatTitle(f) { return f.split('/').pop().split('.')[0].split(/[-_]/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '); }

function createGreetingCard(f) {
    const isV = f.toLowerCase().endsWith('.mp4') || f.toLowerCase().endsWith('.webm');
    const d = document.createElement('div');
    d.className = 'flex-shrink-0 w-[280px] md:w-[320px] group reveal reveal-visible';
    const mediaHtml = isV ?
        `<video autoplay muted controls src="${f}" class="absolute inset-0 w-full h-full object-cover" loop playsinline></video>` :
        `<img src="${f}" alt="${formatTitle(f)}" class="absolute inset-0 w-full h-full object-cover">`;
    d.innerHTML = `
        <div class="relative overflow-hidden rounded-2xl bg-card border border-border shadow-lg hover:shadow-glow transition-all duration-500">
            <div class="relative aspect-[3/4] overflow-hidden">
                ${mediaHtml}
            </div>
        <div class="p-5"><h3>${formatTitle(f)}</h3></div>
    </div>`;
    return d;
}

function createGimmickCard(f) {
    const d = document.createElement('div');
    d.className = 'flex-shrink-0 w-[300px] md:w-[400px] group reveal reveal-visible';
    d.innerHTML = `<div class="relative overflow-hidden rounded-2xl bg-card border border-border shadow-lg h-full">
        <div class="relative aspect-[4/3]"><video autoplay muted controls src="${f}" class="absolute inset-0 w-full h-full object-cover" loop playsinline></video></div>
        <div class="p-6"><h3>${formatTitle(f)}</h3></div>
    </div>`;
    return d;
}

function initNetworkAnimation() {
    const nodesGroup = document.getElementById('network-nodes');
    const linesGroup = document.getElementById('network-lines');
    if (!nodesGroup || !linesGroup) return;

    const nodeData = [
        { x: 100, y: 100, r: 8 },
        { x: 300, y: 120, r: 10 },
        { x: 350, y: 280, r: 9 },
        { x: 200, y: 340, r: 12 },
        { x: 80, y: 260, r: 8 },
        { x: 190, y: 190, r: 7 }
    ];

    const nodes = [];
    const lines = [];

    // Create Nodes
    nodeData.forEach((n, i) => {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', n.x);
        c.setAttribute('cy', n.y);
        c.setAttribute('r', n.r);
        c.classList.add('network-node', 'text-primary');
        c.style.fill = 'currentColor';
        c.style.filter = 'drop-shadow(0 0 10px currentColor)';
        nodesGroup.appendChild(c);

        const nodeObj = { el: c, x: n.x, y: n.y, r: n.r };
        nodes.push(nodeObj);

        // Continuous Floating Motion
        gsap.to(nodeObj, {
            x: n.x + (Math.random() - 0.5) * 40,
            y: n.y + (Math.random() - 0.5) * 40,
            duration: 3 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            onUpdate: () => {
                c.setAttribute('cx', nodeObj.x);
                c.setAttribute('cy', nodeObj.y);
            }
        });

        // Pulsing Size
        gsap.to(c, {
            attr: { r: n.r * 1.5 },
            opacity: 0.6,
            duration: 1.5 + Math.random(),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    });

    // Create Lines
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            if (Math.random() > 0.4) {
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('stroke', 'currentColor');
                line.setAttribute('stroke-width', '1');
                line.setAttribute('opacity', '0'); // Hidden per user request
                line.classList.add('text-primary');
                linesGroup.appendChild(line);
                lines.push({ el: line, n1: nodes[i], n2: nodes[j] });
            }
        }
    }

    // Update Lines on every frame
    gsap.ticker.add(() => {
        lines.forEach(l => {
            l.el.setAttribute('x1', l.n1.x);
            l.el.setAttribute('y1', l.n1.y);
            l.el.setAttribute('x2', l.n2.x);
            l.el.setAttribute('y2', l.n2.y);
        });
    });

    // Traveling Signal Logic
    function createSignal(startLine) {
        const signal = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        signal.setAttribute('r', '4'); // Increased size for prominence
        signal.classList.add('network-signal', 'text-primary');
        signal.style.fill = 'currentColor';
        signal.style.filter = 'drop-shadow(0 0 12px currentColor)'; // Stronger glow
        nodesGroup.appendChild(signal);

        const animate = (fromNode, toNode) => {
            const signalObj = { progress: 0 };
            gsap.to(signalObj, {
                progress: 1,
                duration: 1.2 + Math.random() * 1.5,
                ease: "none",
                onUpdate: () => {
                    const cx = fromNode.x + (toNode.x - fromNode.x) * signalObj.progress;
                    const cy = fromNode.y + (toNode.y - fromNode.y) * signalObj.progress;
                    signal.setAttribute('cx', cx);
                    signal.setAttribute('cy', cy);
                    // Pulsing/Fading effect - higher opacity for darker/solid feel
                    const opacity = Math.sin(signalObj.progress * Math.PI) * 1.5;
                    signal.setAttribute('opacity', Math.min(1, opacity));
                },
                onComplete: () => {
                    // Pick next destination
                    const nextLines = lines.filter(l => l.n1 === toNode || l.n2 === toNode);
                    if (nextLines.length > 0) {
                        const nextLine = nextLines[Math.floor(Math.random() * nextLines.length)];
                        const nextNode = nextLine.n1 === toNode ? nextLine.n2 : nextLine.n1;
                        animate(toNode, nextNode);
                    } else {
                        // Fallback: stay on same line
                        animate(toNode, fromNode);
                    }
                }
            });
        };

        animate(startLine.n1, startLine.n2);
    }

    // Spawn multiple signals for a busy look
    if (lines.length > 0) {
        for (let i = 0; i < 4; i++) {
            setTimeout(() => {
                createSignal(lines[Math.floor(Math.random() * lines.length)]);
            }, i * 600);
        }
    }
}

function initBarsAnimation() {
    const group = document.getElementById('bars-group');
    if (!group) return;

    const barHeights = [40, 70, 110, 180, 240, 200];
    barHeights.forEach((maxH, i) => {
        const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        r.setAttribute('x', 60 + i * 50);
        r.setAttribute('y', 280);
        r.setAttribute('width', 30);
        r.setAttribute('height', 0);
        r.setAttribute('rx', 4);
        r.classList.add('chart-bar', 'text-primary');
        r.style.fill = 'currentColor';
        r.style.filter = 'drop-shadow(0 0 8px currentColor)';
        group.appendChild(r);

        // Continuous Fluctuation
        const animateBar = () => {
            const newH = maxH * (0.6 + Math.random() * 0.4);
            gsap.to(r, {
                attr: { height: newH, y: 280 - newH },
                duration: 1.5 + Math.random(),
                ease: "sine.inOut",
                onComplete: animateBar
            });
        };

        // Initial growth then start continuous loop
        gsap.to(r, {
            attr: { height: maxH, y: 280 - maxH },
            duration: 2,
            delay: i * 0.1,
            ease: "elastic.out(1, 0.5)",
            onComplete: animateBar
        });
    });
}

function initPreloader() {
    const preloader = document.getElementById('preloader');
    const percentText = document.getElementById('loader-percent');
    const loaderBar = document.getElementById('loader-bar');
    const loaderName = document.getElementById('loader-name');
    const loaderSubtext = document.getElementById('loader-subtext');
    if (!preloader || !percentText || !loaderBar || !loaderName) return;

    // Prevent scrolling
    document.body.style.overflow = 'hidden';

    // Animation for NVOGUE name
    loaderName.innerHTML = loaderName.innerText.split('').map(c => `<span>${c}</span>`).join('');
    const chars = loaderName.querySelectorAll('span');

    const counter = { val: 0 };
    const tl = gsap.timeline();

    // 1. Reveal NVOGUE with stagger
    tl.from(chars, {
        y: 40,
        opacity: 0,
        stagger: 0.02,
        duration: 0.4,
        ease: "power4.out"
    });

    // 2. Reveal Subtext
    tl.to(loaderSubtext, {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out"
    }, "-=0.2");

    // 3. Animate Progress Bar and Counter
    tl.to(counter, {
        val: 100,
        duration: 0.4,
        ease: "none",
        onUpdate: () => {
            const val = Math.floor(counter.val);
            percentText.innerText = `${val}%`;
            gsap.set(loaderBar, { scaleX: counter.val / 100 });
        }
    }, "-=0.1");

    // 4. Out Animation
    tl.to(preloader, {
        opacity: 0,
        y: -50,
        duration: 1.2,
        ease: "power4.inOut",
        onComplete: () => {
            preloader.style.display = 'none';
            document.body.style.overflow = '';

            // Trigger Hero animations if any
            gsap.from(".hero-content > *", {
                y: 40,
                opacity: 0,
                stagger: 0.15,
                duration: 1,
                ease: "power3.out"
            });
        }
    });
}

function initMemoryGame() {
    const grid = document.getElementById('memory-match-grid');
    if (!grid) return;

    // Show start screen - clear grid and show centered message
    grid.className = 'flex items-center justify-center min-h-[300px]';
    grid.innerHTML = `
        <div class="text-center">
            <p class="body-md text-muted-foreground mb-6">Match the healthcare icons!</p>
            <button class="btn-primary" onclick="startMemoryGame()">Start Game</button>
        </div>
    `;
}

function startMemoryGame() {
    const grid = document.getElementById('memory-match-grid');
    if (!grid) return;

    // Reset grid to proper layout
    grid.className = 'grid grid-cols-4 gap-4';

    const syms = ['❤️', '💉', '🩹', '🌡️', '🧠', '🧬', '🔬', '🏥'];
    let cards = [...syms, ...syms].sort(() => Math.random() - 0.5);
    let flipped = [];
    let moves = 0;

    grid.innerHTML = '';

    cards.forEach(s => {
        const c = document.createElement('div');
        c.className = 'memory-card';
        c.innerHTML = `<div class="card-face card-back">?</div><div class="card-face card-front">${s}</div>`;
        c.onclick = () => {
            if (flipped.length < 2 && !c.classList.contains('flipped')) {
                c.classList.add('flipped');
                flipped.push(c);
                if (flipped.length === 2) {
                    moves++;
                    document.querySelector('#memory-match-grid').parentElement.querySelector('.text-sm').textContent = `Moves: ${moves}`;
                    if (flipped[0].innerText === flipped[1].innerText) {
                        flipped.forEach(f => f.classList.add('matched'));
                        flipped = [];
                    } else {
                        setTimeout(() => { flipped.forEach(f => f.classList.remove('flipped')); flipped = []; }, 1000);
                    }
                }
            }
        };
        grid.appendChild(c);
    });
}

function initHealthQuiz() {
    const container = document.getElementById('quiz-content');
    if (!container) return;

    // Show start screen
    container.innerHTML = `
        <p class="body-md text-muted-foreground mb-6 text-center">Test your health knowledge!</p>
        <button class="btn-primary w-full" onclick="startHealthQuiz()">Start Quiz</button>
    `;
}

function startHealthQuiz() {
    const container = document.getElementById('quiz-content');
    if (!container) return;

    const qs = [
        { q: "Goal of HCP engagement?", os: ["Emails", "Dialogue", "Cold calls", "Noise"], c: 1 },
        { q: "Best format?", os: ["PDF", "Interactive", "Static", "Text"], c: 1 },
        { q: "Medical metaphor?", os: ["Complexity", "Abstract", "Clarity", "Long text"], c: 2 }
    ];
    let idx = 0, score = 0;

    const render = () => {
        const q = qs[idx];
        container.innerHTML = `<p class="body-md mb-4">${q.q}</p><div class="space-y-2">${q.os.map((o, i) => `<button class="w-full p-3 rounded-lg text-left border border-border hover:border-primary quiz-option" data-idx="${i}">${o}</button>`).join('')}</div>`;
        container.querySelectorAll('.quiz-option').forEach(b => b.onclick = () => {
            const s = parseInt(b.dataset.idx);
            if (s === q.c) score++;
            idx++;
            if (idx < qs.length) render();
            else container.innerHTML = `<h3 class="heading-md mb-4">Score: ${score}/${qs.length}</h3><button class="btn-primary w-full" onclick="initHealthQuiz()">Restart</button>`;
        });
    };
    render();
}

function initProjectModal() {
    console.log('Initializing Project Modal');
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('close-modal');
    const modalImage = document.getElementById('modal-project-image');
    const modalTitle = document.getElementById('modal-project-title');
    const modalCategory = document.getElementById('modal-project-category');
    const modalDescription = document.getElementById('modal-project-description');

    if (!modal) {
        console.error('Modal element not found');
        return;
    }

    // Delegation to handle all present and future work cards
    document.addEventListener('click', (e) => {
        const card = e.target.closest('.work-card');
        if (card) {
            console.log('Project card clicked:', card.getAttribute('data-project-title'));
            const title = card.getAttribute('data-project-title');
            const category = card.getAttribute('data-project-category');
            const image = card.getAttribute('data-project-image');
            const description = card.getAttribute('data-project-description');

            modalTitle.textContent = title;
            modalCategory.textContent = category;
            modalImage.src = image;
            modalImage.alt = title;
            modalDescription.textContent = description;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });

    const closeModalFunc = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModalFunc);

    // Close on click outside
    const overlay = modal.querySelector('.modal-overlay');
    if (overlay) overlay.addEventListener('click', closeModalFunc);

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModalFunc();
        }
    });
}

// Global helper for modal links
window.closeModal = function () {
    const modal = document.getElementById('project-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
};
