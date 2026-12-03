const overlay = document.getElementById('project-overlay');
const dialog = overlay.querySelector('.project-dialog');
const closeButton = overlay.querySelector('.project-close');
let opener = null;
let modalHistoryEntry = false;

function openProject(card, animate = true) {
    const details = projectDetails[card.dataset.project];
    if (!details) return;
    opener = animate ? card : null;
    dialog.classList.toggle('highlighted-dialog', Boolean(card.closest('.highlighted-projects')));
    document.getElementById('project-dialog-title').textContent = card.querySelector('.card-title').textContent;
    document.getElementById('project-dialog-date').textContent = details.date;
    document.getElementById('project-dialog-description-text').textContent = details.description;
    document.getElementById('project-dialog-implementation-details').textContent = details.implementationDetails;
    const image = document.getElementById('project-dialog-image');
    image.src = card.querySelector('img').src;
    image.alt = card.querySelector('img').alt;
    const link = document.getElementById('project-dialog-link');
    link.hidden = !details.link;
    if (details.link) link.href = details.link;
    overlay.hidden = false;
    document.body.classList.add('project-modal-open');
    closeButton.focus();

    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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

function hideProject() {
    overlay.hidden = true;
    document.body.classList.remove('project-modal-open');
    if (opener) opener.focus({ preventScroll: true });
    opener = null;
}

function syncProjectFromUrl() {
    const projectId = window.location.hash.slice(1);
    const card = [...document.querySelectorAll('.project-card')]
        .find(candidate => candidate.dataset.project === projectId);
    modalHistoryEntry = Boolean(card && window.history.state?.projectModal);
    if (card) openProject(card, false);
    else hideProject();
}

function closeProject() {
    if (modalHistoryEntry) {
        window.history.back();
    } else {
        const url = new URL(window.location.href);
        url.hash = '';
        window.history.replaceState(null, '', url);
        hideProject();
    }
}

document.querySelectorAll('.project-card').forEach(card => card.addEventListener('click', () => {
    window.history.pushState({ projectModal: true }, '', `#${encodeURIComponent(card.dataset.project)}`);
    modalHistoryEntry = true;
    openProject(card);
}));
window.addEventListener('popstate', syncProjectFromUrl);
window.addEventListener('hashchange', syncProjectFromUrl);
syncProjectFromUrl();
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
