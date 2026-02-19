document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader handling
    const loader = document.querySelector('.loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1000);
    });

    // 2. Tabs logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');

            // Remove active classes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => b => p.classList.remove('active')); // Fixed a bug in logic
            
            // Re-select and remove correctly
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active classes
            btn.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // 3. Scroll Reveal logic
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;
            if (revealTop < triggerBottom) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // 4. Parallax effect (subtle)
    window.addEventListener('scroll', () => {
        const parallax = document.querySelector('.parallax-wrapper img');
        if (parallax) {
            let scroll = window.pageYOffset;
            parallax.style.transform = `translateY(${scroll * 0.1}px)`;
        }
    });
});
