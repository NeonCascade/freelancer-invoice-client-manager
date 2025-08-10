export let clients  = JSON.parse(localStorage.getItem('clients'))  || [];
export let invoices = JSON.parse(localStorage.getItem('invoices')) || [];

export const saveClients  = () => localStorage.setItem('clients',  JSON.stringify(clients));
export const saveInvoices = () => localStorage.setItem('invoices', JSON.stringify(invoices));