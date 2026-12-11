'use strict';
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
}
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuButton.focus(); } });
window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
const form = document.querySelector('#quote-form');
const preview = document.querySelector('#enquiry-preview');
const result = document.querySelector('#form-result');
const status = document.querySelector('#form-status');
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#service-select').value = link.dataset.service;
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const clean = name => String(data.get(name) || '').trim();
  preview.value = `Hello Serenica Facilities,\n\nI would like to request a quotation.\n\nName: ${clean('name')}\nEmail: ${clean('email')}\nProperty location: ${clean('location')}\nService: ${clean('service')}\nAdditional details: ${clean('message') || 'Not provided'}\n\nThank you.`;
  result.hidden = false;
  status.textContent = 'Your enquiry is ready to copy. It has not been sent.';
  preview.focus();
});
document.querySelector('#copy-enquiry').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(preview.value);
    status.textContent = 'Enquiry copied. You can paste it into an email or message.';
  } catch {
    preview.focus(); preview.select();
    status.textContent = 'Select and copy the enquiry manually using Ctrl+C or your device’s copy command.';
  }
});
document.querySelector('#year').textContent = String(new Date().getFullYear());
