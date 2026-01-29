const API = '/api/tasks';
const tasksDiv = document.getElementById('tasks');
const form = document.getElementById('taskForm');

// formulario
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      titulo: titulo.value,
      descripcion: descripcion.value,
      tecnologia: tecnologia.value,
      estado: estado.value
    })
  });

  form.reset();
  loadTasks();
});

// cargar tareas
async function loadTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  tasksDiv.innerHTML = '';

  tasks.forEach(t => {
    const div = document.createElement('div');
    div.className = 'task';

    div.innerHTML = `
      <div>
        <strong>${t.titulo}</strong>
        <div style="font-size:0.8rem; color:#9ca3af">
          Estado: ${t.estado === 'done' ? 'Completada' : 'Pendiente'}
        </div>
      </div>

      <div>
        <select onchange="updateEstado('${t._id}', this.value)">
          <option value="pending" ${t.estado === 'pending' ? 'selected' : ''}>
            Pendiente
          </option>
          <option value="done" ${t.estado === 'done' ? 'selected' : ''}>
            Completada
          </option>
        </select>

        <button onclick="del('${t._id}')">Eliminar</button>
      </div>
    `;

    tasksDiv.appendChild(div);
  });
}

// eliminar tarea
async function del(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  loadTasks();
}

// actualizar estado
async function updateEstado(id, nuevoEstado) {
  const res = await fetch(`${API}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estado: nuevoEstado })
  });

  if (res.ok) {
    loadTasks(); // actualizacion de los estados
  } else {
    alert('Error actualizando el estado de la tarea');
  }
}

// cargar las tareas
loadTasks();