const CATEGORY_LABELS = {
    all: 'all',
    graphics: 'graphics',
    software: 'software',
};

const filterButtons = document.querySelectorAll('[data-filter]');
const sections = document.querySelectorAll('.project-section');
const statusRegion = document.getElementById('filter-status');

function applyFilter(category) {
    if (!(category in CATEGORY_LABELS)) {
        return;
    }

    let totalVisible = 0;

    sections.forEach((section) => {
        const items = section.querySelectorAll('.project-item[data-category]');
        let sectionVisible = 0;

        items.forEach((item) => {
            const matches = category === 'all' || item.dataset.category === category;
            item.hidden = !matches;
            if (matches) {
                sectionVisible += 1;
            }
        });

        section.hidden = sectionVisible === 0;
        totalVisible += sectionVisible;
    });

    filterButtons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    });

    if (statusRegion) {
        const noun = totalVisible === 1 ? 'project' : 'projects';
        statusRegion.textContent = category === 'all'
            ? `Showing all ${totalVisible} ${noun}.`
            : `Showing ${totalVisible} ${CATEGORY_LABELS[category]} ${noun}.`;
    }
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        if (button.getAttribute('aria-pressed') === 'true') {
            return;
        }
        applyFilter(button.dataset.filter);
    });
});
