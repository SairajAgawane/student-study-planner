const pageNames = { dashboard: 'Dashboard', subjects: 'Subjects', tasks: 'My tasks', planner: 'Study planner', progress: 'Progress', settings: 'Settings' };
const genericCopy = {
  subjects: ['Your subjects will appear here', 'Organize your classes and track progress by subject.'],
  tasks: ['Your task list will appear here', 'Create focused study tasks and keep your workload clear.'],
  planner: ['Your weekly planner will appear here', 'Plan study blocks around your deadlines and available time.'],
  progress: ['Your progress will appear here', 'See patterns in your study time and completed work.'],
  settings: ['Settings are coming soon', 'Personalize your StudyFlow experience in a later phase.']
};

function showView(view) {
  const dashboard = document.querySelector('#dashboard-view');
  const generic = document.querySelector('#generic-view');
  document.querySelectorAll('.nav-item[data-view]').forEach((item) => item.classList.toggle('active', item.dataset.view === view));
  if (view === 'dashboard') {
    dashboard.classList.remove('hidden'); generic.classList.add('hidden');
  } else {
    dashboard.classList.add('hidden'); generic.classList.remove('hidden');
    document.querySelector('#generic-title').textContent = pageNames[view] || 'Workspace';
    document.querySelector('#generic-heading').textContent = genericCopy[view]?.[0] || 'This workspace is ready';
    document.querySelector('#generic-view .muted').textContent = genericCopy[view]?.[1] || 'The next feature will be added in a future phase.';
  }
  document.querySelector('#page-name').textContent = pageNames[view] || 'Workspace';
  window.location.hash = view;
  document.querySelector('#sidebar').classList.remove('open');
}

function openModal() { document.querySelector('#task-modal').classList.remove('hidden'); document.querySelector('#task-modal input').focus(); }
function closeModal() { document.querySelector('#task-modal').classList.add('hidden'); }

document.addEventListener('click', (event) => {
  const viewLink = event.target.closest('[data-view]');
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (viewLink) { event.preventDefault(); showView(viewLink.dataset.view); }
  if (action === 'new-task') openModal();
  if (action === 'close-modal') closeModal();
  if (action === 'add-subject') alert('Subject creation is planned for Phase 2.');
  if (event.target.id === 'task-modal') closeModal();
});

document.querySelector('#menu-toggle').addEventListener('click', () => document.querySelector('#sidebar').classList.toggle('open'));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
showView(window.location.hash.slice(1) || 'dashboard');
