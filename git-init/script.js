const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const taskCount = document.getElementById('taskCount');
const filterButtons = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompleted');

let currentFilter = 'all';
let todos = [
  { id: Date.now() + 1, text: '更新个人简历中的项目经验', completed: false },
  { id: Date.now() + 2, text: '准备前端面试题整理', completed: true },
  { id: Date.now() + 3, text: '完善作品集页面视觉设计', completed: false }
];

function renderTodos() {
  const filteredTodos = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true;
  });

  taskCount.textContent = `${todos.length} 项任务`;

  if (filteredTodos.length === 0) {
    todoList.innerHTML = '<li class="empty-state">当前没有符合条件的任务，开始添加新的职业成长计划吧。</li>';
    return;
  }

  todoList.innerHTML = filteredTodos.map(todo => `
    <li class="todo-item ${todo.completed ? 'completed' : ''}">
      <input class="todo-check" type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${todo.id})">
      <span class="todo-text">${todo.text}</span>
      <button class="delete-btn" onclick="deleteTodo(${todo.id})">删除</button>
    </li>
  `).join('');
}

function addTodo(text) {
  todos.unshift({
    id: Date.now(),
    text,
    completed: false
  });
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter(todo => !todo.completed);
  renderTodos();
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  addTodo(text);
  todoInput.value = '';
  todoInput.focus();
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentFilter = button.dataset.filter;
    renderTodos();
  });
});

clearCompletedBtn.addEventListener('click', clearCompleted);

window.toggleTodo = toggleTodo;
window.deleteTodo = deleteTodo;

renderTodos();
