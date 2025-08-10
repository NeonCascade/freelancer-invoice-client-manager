import { clients, saveClients } from './data.js';
import { $, uuid } from './utils.js';

const form   = $('#clientForm');
const tbody  = $('#clientTable tbody');

function renderClients(){
  tbody.innerHTML = '';
  clients.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.name}</td>
      <td>${c.email}</td>
      <td>${c.company}</td>
      <td>
        <button class="edit" data-id="${c.id}">✏️</button>
        <button class="delete" data-id="${c.id}">🗑️</button>
      </td>`;
    tbody.appendChild(tr);
  });
  attachClientEvents();
}

function attachClientEvents(){
  $$('.delete').forEach(btn => btn.onclick = e=>{
    const id = e.target.dataset.id;
    clients = clients.filter(c=>c.id!==id);
    saveClients(); renderClients();
  });
  $$('.edit').forEach(btn => btn.onclick = e=>{
    const id = e.target.dataset.id;
    const c = clients.find(c=>c.id===id);
    if(!c) return;
    form.name.value    = c.name;
    form.email.value   = c.email;
    form.company.value = c.company;
    form.notes.value   = c.notes || '';
    form.dataset.editId = id;
    form.scrollIntoView({behavior:'smooth'});
  });
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if(form.dataset.editId){
    const idx = clients.findIndex(c=>c.id===form.dataset.editId);
    clients[idx] = { ...clients[idx], ...data };
    delete form.dataset.editId;
  }else{
    clients.push({ id:uuid(), ...data });
  }
  saveClients(); renderClients(); form.reset();
});

renderClients();