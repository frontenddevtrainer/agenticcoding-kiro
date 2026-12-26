// In-memory Task Store. State lives for the lifetime of the process.

let tasks = [];
let nextId = 1;

function getAll() {
  return tasks.slice();
}

function create(title) {
  const task = { id: nextId, title, done: false };
  nextId += 1;
  tasks.push(task);
  return task;
}

function findById(id) {
  return tasks.find((task) => task.id === id) ?? null;
}

function update(id, { title, done } = {}) {
  const task = findById(id);
  if (task === null) return null;
  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;
  return task;
}

export { getAll, create, update };
