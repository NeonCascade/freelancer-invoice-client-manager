import { invoices, clients, saveInvoices } from './data.js';
import { $, $$, uuid } from './utils.js';

const form   = $('#invoiceForm');
const tbody  = $('#invoiceTable tbody');
const clientSelect = form.clientId;

function fillClientOptions() {
  clientSelect.innerHTML = '<option value="">-- Select Client --</option>';
  clients.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.name} (${c.company})`;
    clientSelect.appendChild(opt);
  });
}

function attachToggleHandler() {
  $$('input[data-id]').forEach(ch => {
    ch.onchange = e => {
      const id = e.target.dataset.id;
      const inv = invoices.find(i => i.id === id);
      if (inv) {
        inv.paid = e.target.checked;
        saveInvoices();
        updateStatusText(inv.id, e.target.checked);
      }
    };
  });
}

function updateStatusText(id, isPaid) {
  const label = $(`label[data-status="${id}"]`);
  if (label) label.querySelector('span').textContent = isPaid ? 'Paid' : 'Unpaid';
}

function renderInvoices() {
  tbody.innerHTML = '';
  invoices.forEach(inv => {
    const client = clients.find(c => c.id === inv.clientId) || {};
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${inv.id.slice(-4)}</td>
      <td>${client.name || 'N/A'}</td>
      <td>${inv.title}</td>
      <td>$${inv.amount}</td>
      <td>
        <label class="toggle" data-status="${inv.id}">
          <input type="checkbox" data-id="${inv.id}" ${inv.paid ? 'checked' : ''}>
          <span>${inv.paid ? 'Paid' : 'Unpaid'}</span>
        </label>
      </td>
      <td><button class="delete" data-id="${inv.id}">🗑️</button></td>`;
    tbody.appendChild(tr);
  });

  attachToggleHandler();
  attachDeleteHandler();
}

function attachDeleteHandler() {
  $$('.delete').forEach(btn => {
    btn.onclick = e => {
      const id = e.target.dataset.id;
      invoices.splice(invoices.findIndex(i => i.id === id), 1);
      saveInvoices();
      renderInvoices();
    };
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  invoices.push({
    id: uuid(),
    clientId: data.clientId,
    title: data.title,
    desc: data.desc,
    amount: parseFloat(data.amount).toFixed(2),
    date: data.date,
    paid: false
  });
  saveInvoices();
  form.reset();
  renderInvoices();
});

fillClientOptions();
renderInvoices();