const placeholder = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
const projectDetails = {
    ubnlPipSat: { date: '2025-Present', link: '' },
    goalsTrackerBwt: { date: '2026-Present', link: '' },
    avionicsbay2: { date: '2024-2025', link: '' },
    robot2: { date: '2022-2024', link: '' },
    foethumbnail: { date: '2020-Present', link: 'https://www.roblox.com/games/5477980027/Fate-of-Exodus' },
    collisionDetection: { date: '2021', link: 'https://www.youtube.com/watch?v=cL9GHcJ6FrU' },
    planegame: { date: '2022', link: '' },
    topdownshooter: { date: '2020', link: '' },
    FortressWarfarethumb: { date: '2018-2021', link: 'https://www.roblox.com/games/2593053649/Fortress-Warfare' },
    castleBombing: { date: '2018', link: 'https://www.roblox.com/games/1320789304/The-Great-Castle-Bombing' }
};

const overlay = document.getElementById('project-overlay');
const dialog = overlay.querySelector('.project-dialog');
const closeButton = overlay.querySelector('.project-close');
let opener = null;

function openProject(card) {
    const details = projectDetails[card.dataset.project];
    if (!details) return;
    opener = card;
    dialog.classList.toggle('highlighted-dialog', Boolean(card.closest('.highlighted-projects')));
    document.getElementById('project-dialog-title').textContent = card.querySelector('.card-title').textContent;
    document.getElementById('project-dialog-date').textContent = details.date;
    document.getElementById('project-dialog-description-text').textContent = placeholder;
    document.getElementById('project-dialog-technologies').textContent = '';
    const image = document.getElementById('project-dialog-image');
    image.src = card.querySelector('img').src;
    image.alt = card.querySelector('img').alt;
    const link = document.getElementById('project-dialog-link');
    link.hidden = !details.link;
    if (details.link) link.href = details.link;
    overlay.hidden = false;
    document.body.classList.add('project-modal-open');
    closeButton.focus();

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const from = card.getBoundingClientRect();
        const to = dialog.getBoundingClientRect();
        const offsetX = from.left + from.width / 2 - (to.left + to.width / 2);
        const offsetY = from.top + from.height / 2 - (to.top + to.height / 2);
        dialog.animate([
            {
                transform: `translate(${offsetX}px, ${offsetY}px) scale(${from.width / to.width}, ${from.height / to.height})`,
                opacity: 0.75
            },
            { transform: 'translate(0, 0) scale(1)', opacity: 1 }
        ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
        overlay.querySelector('.project-backdrop').animate(
            [{ opacity: 0 }, { opacity: 1 }],
            { duration: 420, easing: 'ease-out' }
        );
    }
}

function closeProject() {
    overlay.hidden = true;
    document.body.classList.remove('project-modal-open');
    if (opener) opener.focus();
}

document.querySelectorAll('.project-card').forEach(card => card.addEventListener('click', () => openProject(card)));
closeButton.addEventListener('click', closeProject);
overlay.querySelector('.project-backdrop').addEventListener('click', closeProject);
document.addEventListener('keydown', event => {
    if (overlay.hidden) return;
    if (event.key === 'Escape') closeProject();
    if (event.key === 'Tab') {
        const focusable = [closeButton, ...dialog.querySelectorAll('a:not([hidden])')];
        const index = focusable.indexOf(document.activeElement);
        if (event.shiftKey && index === 0) { event.preventDefault(); focusable.at(-1).focus(); }
        else if (!event.shiftKey && index === focusable.length - 1) { event.preventDefault(); focusable[0].focus(); }
    }
});
