const EMP_KEY = 'hr:employees';
const REQ_KEY = 'hr:requests';

const demoEmployees = [
  { id: 'e1', name: 'Alice Johnson', title: 'Software Engineer' },
  { id: 'e2', name: 'Bob Smith', title: 'Product Designer' },
  { id: 'e3', name: 'Carmen Diaz', title: 'HR Manager' }
];

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback } catch { return fallback }
}
function write(key, payload) { localStorage.setItem(key, JSON.stringify(payload)) }

export function getEmployees() {
  const existing = read(EMP_KEY, null);
  if (existing === null) {
    write(EMP_KEY, demoEmployees);
    return Promise.resolve(demoEmployees);
  }
  return Promise.resolve(existing);
}

export function getEmployeeById(id) {
  const list = read(EMP_KEY, []);
  return Promise.resolve(list.find(e => e.id === id) || null);
}

export function createEmployee(emp) {
  const list = read(EMP_KEY, []);
  const toSave = { id: emp.id || 'e-' + Date.now(), name: emp.name, email: emp.email, title: emp.title || '', personal: emp.personal || {} };
  list.unshift(toSave);
  write(EMP_KEY, list);
  return Promise.resolve(toSave);
}

export function updateEmployee(id, updates) {
  const list = read(EMP_KEY, []);
  const updated = list.map(e => e.id === id ? { ...e, ...updates } : e);
  write(EMP_KEY, updated);
  return Promise.resolve(updated.find(e => e.id === id));
}

export function deleteEmployee(id) {
  const list = read(EMP_KEY, []);
  const filtered = list.filter(e => e.id !== id);
  write(EMP_KEY, filtered);
  return Promise.resolve();
}

export function getRequests() {
  return Promise.resolve(read(REQ_KEY, []));
}

export function createRequest(req) {
  const list = read(REQ_KEY, []);
  const toSave = { ...req };
  list.unshift(toSave);
  write(REQ_KEY, list);
  return Promise.resolve(toSave);
}

export function updateRequestStatus(id, status) {
  const list = read(REQ_KEY, []);
  const updated = list.map(r => r.id === id ? { ...r, status } : r);
  write(REQ_KEY, updated);
  return Promise.resolve();
}
