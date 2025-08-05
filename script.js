document.getElementById('add-task-btn').addEventListener('click', addTask);

document.getElementById('task-input').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskInput = document.getElementById('task-input');
  const dueInput = document.getElementById('due-date-input');

  const taskText = taskInput.value.trim();
  const dueDate = dueInput.value;

  if (taskText === '') {
    alert('Please enter a task.');
    return;
  }

  if (dueDate === '') {
    alert('Please select a due date and time.');
    return;
  }

  const taskList = document.getElementById('task-list');

  const li = document.createElement('li');
  li.className = 'task';

  const taskTop = document.createElement('div');
  taskTop.className = 'task-top';

  const span = document.createElement('span');
  span.className = 'task-title';
  span.textContent = taskText;
  span.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => {
    taskList.removeChild(li);
  });

  const dueTime = document.createElement('div');
  dueTime.className = 'task-time';
  dueTime.textContent = `Due: ${formatDateTime(dueDate)}`;

  taskTop.appendChild(span);
  taskTop.appendChild(deleteBtn);

  li.appendChild(taskTop);
  li.appendChild(dueTime);

  taskList.appendChild(li);

  // Reset inputs
  taskInput.value = '';
  dueInput.value = '';
}

function formatDateTime(dateTimeStr) {
  const date = new Date(dateTimeStr);
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  return date.toLocaleString(undefined, options);
}
