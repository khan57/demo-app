(function () {
    const trackscroller = document.getElementById('trackscroller');
    const sidebarTrackscroller = document.getElementById('sidebarTrackscroller');

    const updateScrollTrack = () => {
        const doc = document.documentElement;
        const maxScroll = doc.scrollHeight - doc.clientHeight;
        const progress = maxScroll > 0 ? (doc.scrollTop / maxScroll) * 100 : 0;
        const width = `${progress.toFixed(2)}%`;

        if (trackscroller) trackscroller.style.width = width;
        if (sidebarTrackscroller) sidebarTrackscroller.style.width = width;
    };

    updateScrollTrack();
    window.addEventListener('scroll', updateScrollTrack, { passive: true });
    window.addEventListener('resize', updateScrollTrack);

    const bindLogoHover = (logoId, hoverId) => {
        const logo = document.getElementById(logoId);
        const hoverLogo = document.getElementById(hoverId);
        if (!logo || !hoverLogo) return;

        logo.addEventListener('mouseenter', () => {
            hoverLogo.style.opacity = '1';
        });
        logo.addEventListener('mouseleave', () => {
            hoverLogo.style.opacity = '0';
        });
    };

    bindLogoHover('mainLogo', 'hoverlogo');
    bindLogoHover('sidebarLogo', 'sidebarHoverlogo');

    const sidebar = document.getElementById('mainsidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const openMenuBtn = document.getElementById('openMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');

    const openSidebar = () => {
        if (!sidebar || !backdrop) return;

        sidebar.classList.remove('hiding');
        sidebar.classList.add('show');
        sidebar.setAttribute('aria-hidden', 'false');

        backdrop.hidden = false;
        requestAnimationFrame(() => backdrop.classList.add('show'));

        document.body.classList.add('sidebar-open');
    };

    const closeSidebar = () => {
        if (!sidebar || !backdrop) return;

        sidebar.classList.remove('show');
        sidebar.classList.add('hiding');
        sidebar.setAttribute('aria-hidden', 'true');

        backdrop.classList.remove('show');
        document.body.classList.remove('sidebar-open');

        window.setTimeout(() => {
            backdrop.hidden = true;
            sidebar.classList.remove('hiding');
        }, 300);
    };

    if (openMenuBtn) {
        openMenuBtn.addEventListener('click', (event) => {
            event.preventDefault();
            openSidebar();
        });
    }

    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', closeSidebar);
    }

    if (backdrop) {
        backdrop.addEventListener('click', closeSidebar);
    }

    if (sidebar) {
        const sidebarLinks = sidebar.querySelectorAll('a');
        sidebarLinks.forEach((link) => {
            link.addEventListener('click', closeSidebar);
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeSidebar();
        }
    });

    const roadmapContent = document.getElementById('roadmapContent');
    const trackline = document.getElementById('trackline');

    const updateRoadmapTrack = () => {
        if (!roadmapContent || !trackline) return;

        const rect = roadmapContent.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const totalRange = rect.height + viewportHeight;
        const progress = Math.min(Math.max((viewportHeight - rect.top) / totalRange, 0), 1);

        trackline.style.height = `${30 + 720 * progress}px`;
    };

    updateRoadmapTrack();
    window.addEventListener('scroll', updateRoadmapTrack, { passive: true });
    window.addEventListener('resize', updateRoadmapTrack);

    const vectorSection = document.querySelector('.vectorzkop');
    const imageWrapper = vectorSection?.querySelector('.image-wrapper');

    if (vectorSection && imageWrapper && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        vectorSection.addEventListener(
            'pointermove',
            (event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                imageWrapper.style.setProperty('--x', `${x.toFixed(2)}px`);
                imageWrapper.style.setProperty('--y', `${y.toFixed(2)}px`);
            },
            { passive: true }
        );

        vectorSection.addEventListener('pointerleave', () => {
            imageWrapper.style.setProperty('--x', '-9999px');
            imageWrapper.style.setProperty('--y', '-9999px');
        });
    }
})();
