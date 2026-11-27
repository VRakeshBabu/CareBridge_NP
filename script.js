const menuButton = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  primaryNav?.classList.toggle('is-open', !isOpen);
});

primaryNav?.querySelectorAll('a, button').forEach((item) => {
  item.addEventListener('click', () => {
    primaryNav.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  });
});

const dialog = document.querySelector('#journey-dialog');
document.querySelectorAll('[data-open="journey-dialog"]').forEach((button) => {
  button.addEventListener('click', () => dialog?.showModal());
});

const pathwayContent = {
  hospital: {
    kicker: 'PLANNED HOSPITAL CARE',
    title: 'A clear plan, reviewed by the hospital.',
    description: 'The partner hospital reviews the case, confirms whether it can offer an evaluation, and shares a written estimate. CareBridge coordinates practical steps around that decision.',
    items: ['Hospital-led clinical review', 'Written treatment and stay estimate', 'Questions and follow-up plan documented']
  },
  traditional: {
    kicker: 'AYURVEDA + TRADITIONAL CARE ENQUIRY',
    title: 'Explore a pathway with qualified providers.',
    description: 'Patients may ask about Ayurveda or other traditional care. A qualified provider and the treating clinical team must assess suitability, safety and how it fits with other care.',
    items: ['Qualified-provider credentials checked', 'Treatments and costs explained clearly', 'No cure, benefit or outcome promise']
  }
};

const pathwayTabs = [...document.querySelectorAll('.pathway-tab')];
const pathwayPanel = document.querySelector('#pathway-panel');
function selectPathway(tab) {
  const content = pathwayContent[tab.dataset.path];
  if (!content) return;
  pathwayTabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle('is-active', selected);
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  pathwayPanel?.setAttribute('aria-labelledby', tab.id);
  document.querySelector('#pathway-kicker').textContent = content.kicker;
  document.querySelector('#pathway-title').textContent = content.title;
  document.querySelector('#pathway-description').textContent = content.description;
  const list = document.querySelector('#pathway-list');
  list.replaceChildren(...content.items.map((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    return li;
  }));
  pathwayPanel?.focus({ preventScroll: true });
}

pathwayTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectPathway(tab));
  tab.addEventListener('keydown', (event) => {
    const next = event.key === 'ArrowRight' || event.key === 'ArrowDown';
    const previous = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
    const targetIndex = next ? (index + 1) % pathwayTabs.length : previous ? (index - 1 + pathwayTabs.length) % pathwayTabs.length : -1;
    if (targetIndex >= 0) {
      event.preventDefault();
      pathwayTabs[targetIndex].focus();
      selectPathway(pathwayTabs[targetIndex]);
    }
  });
});
