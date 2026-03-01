document.addEventListener('DOMContentLoaded',() => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');
  const themeToggle = document.getElementById('theme-toggle');
  const remainingCount = document.getElementById('remaining-count');
  const doneCount = document.getElementById('done-count');
  const progressBar = document.getElementById('progress-bar');

  // initialize theme from localStorage or system preference
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark');
    if (themeToggle) themeToggle.textContent = '☀️';
  } else {
    document.body.classList.remove('dark');
    if (themeToggle) themeToggle.textContent = '🌙';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      themeToggle.textContent = isDark ? '☀️' : '🌙';
    });
  }

  // load persisted todos
  const storedTodos = JSON.parse(localStorage.getItem('todos') || '[]');
  storedTodos.forEach(t => addTodo(t.text, t.completed, false));
  updateStats();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTodo(text, false, true);
    input.value = '';
    input.focus();
  });

  list.addEventListener('click', (e) => {
    if (e.target.closest('.delete-btn')) {
      const li = e.target.closest('li');
      if (li) removeTodo(li);
    }
    if (e.target.closest('.todo-checkbox') || e.target.matches('.todo-text')) {
      const li = e.target.closest('li');
      if (li) {
        li.classList.toggle('completed');
        const checkbox = li.querySelector('.todo-checkbox');
        const isCompleted = li.classList.contains('completed');
        if (checkbox) {
          checkbox.textContent = isCompleted ? '✓' : '';
          checkbox.setAttribute('aria-checked', isCompleted ? 'true' : 'false');
        }
        saveTodos();
        updateStats();
      }
    }
  });

  function addTodo(text, completed = false, animate = true) {
    const li = document.createElement('li');
    li.className = 'todo-item' + (completed ? ' completed' : '');
    if (!animate) li.style.animation = 'none';

    const checkbox = document.createElement('span');
    checkbox.className = 'todo-checkbox';
    checkbox.setAttribute('role', 'checkbox');
    checkbox.setAttribute('aria-checked', completed ? 'true' : 'false');
    checkbox.textContent = completed ? '✓' : '';

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = text;

    const btn = document.createElement('button');
    btn.className = 'delete-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Delete todo');
    btn.textContent = '×';

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);

    saveTodos();
    updateStats();
  }

  function removeTodo(li) {
    li.classList.add('removing');
    li.addEventListener('animationend', () => {
      li.remove();
      saveTodos();
      updateStats();
    }, { once: true });
  }

  function saveTodos() {
    const todos = Array.from(list.querySelectorAll('.todo-item')).map(li => ({
      text: li.querySelector('.todo-text').textContent,
      completed: li.classList.contains('completed'),
    }));
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  function updateStats() {
    const items = list.querySelectorAll('.todo-item');
    const total = items.length;
    const done = list.querySelectorAll('.todo-item.completed').length;
    const remaining = total - done;
    if (remainingCount) remainingCount.textContent = remaining;
    if (doneCount) doneCount.textContent = done;
    if (progressBar) progressBar.style.width = total ? (done / total * 100) + '%' : '0%';
  }
});
