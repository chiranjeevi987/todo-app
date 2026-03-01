document.addEventListener('DOMContentLoaded',() => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTodo(text);
    input.value = '';
    input.focus();
  });

  list.addEventListener('click', (e) => {
    if (e.target.matches('.delete-btn')) {
      const li = e.target.closest('li');
      if (li) li.remove();
    }
  });

  function addTodo(text) {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = text;
    span.addEventListener('click', () => {
      li.classList.toggle('completed');
    });

    const btn = document.createElement('button');
    btn.className = 'delete-btn';
    btn.type = 'button';
    btn.textContent = 'Delete';

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  }
});
