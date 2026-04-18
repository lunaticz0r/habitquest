// app.js: Core app behavior and tab switching

const tabButtons = document.querySelectorAll('.nav-button');
const tabViews = document.querySelectorAll('.tab-view');

function switchTab(targetId) {
  tabViews.forEach((view) => {
    view.classList.toggle('active', view.id === targetId);
  });

  tabButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.target === targetId);
  });
}

// Attach click handlers for the bottom navigation
tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    switchTab(button.dataset.target);
  });
});

// Initialize modules when the page loads
import('./modules/storage.js');
import('./modules/tasks.js');
import('./modules/character.js');
import('./modules/shop.js');
