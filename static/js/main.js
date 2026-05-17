(function () {
    const { themePath } = globalThis.traconThemeData;

    function renderStars() {
        const starFiles = [
            'star_pattern_12.svg',
            'star_pattern_13.svg',
            'star_pattern_14.svg',
            'star_pattern_15.svg',
            'star_pattern_16.svg',
            'star_pattern_17.svg',
            'star_pattern_18.svg',
            'star_pattern_19.svg',
            'star_pattern_20.svg',
            'star_pattern_21.svg',
            'star_pattern_22.svg',
            'star_pattern_23.svg',
            'star_pattern_24.svg'
        ];

        const container = document.createElement('div');
        container.className = 'star-constellation-container';
        document.body.appendChild(container);
        const isMobile = window.matchMedia('(max-width: 600px)').matches;
        const count = isMobile ? 12 : 30;
        const placed = [];
        const minGap = isMobile ? 40 : 80;

        function overlaps(x, y, size) {
            for (const p of placed) {
                const dx = x - p.x;
                const dy = y - p.y;
                const minDist = (size + p.size) / 2 + minGap;
                if (dx * dx + dy * dy < minDist * minDist) return true;
            }
            return false;
        }

        for (let i = 0; i < count; i++) {
            const file = starFiles[Math.floor(Math.random() * starFiles.length)];
            const fileSrc = `${themePath}/static/images/2026/stars/${file}`
            const size = 60 + Math.random() * 140;
            const pageW = document.documentElement.scrollWidth;
            const pageH = document.documentElement.scrollHeight;

            let xVw, yVh, attempts = 0;
            do {
                xVw = Math.random() * 100;
                yVh = Math.random() * 100;
                attempts++;
            } while (overlaps(xVw / 100 * pageW, yVh / 100 * pageH, size) && attempts < 200);

            placed.push({ x: xVw / 100 * pageW, y: yVh / 100 * pageH, size });

            const img = document.createElement('img');
            img.src = fileSrc;
            img.className = 'star-constellation';
            img.style.width = size + 'px';
            img.style.left = xVw + 'vw';
            img.style.top = yVh + 'vh';
            img.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
            const baseOpacity = 0.15 + Math.random() * 0.35;
            img.style.setProperty('--base-opacity', baseOpacity);
            img.style.setProperty('--dim-opacity', baseOpacity * 0.4);
            img.style.setProperty('--duration', (3 + Math.random() * 4) + 's');
            img.style.setProperty('--delay', (Math.random() * 5) + 's');
            img.style.opacity = baseOpacity;
            container.appendChild(img);
        }
    }

    if (document.querySelector('.tracon-constellation')) {
        renderStars();
    }
})();
