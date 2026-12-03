const WHATSAPP = '5592994173269';

// Menu mobile
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', nav.classList.toggle('open')));
nav.addEventListener('click', e => {
  if (e.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }
});

// Abas do cardápio especial
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => tab.addEventListener('click', () => tabs.forEach(t => {
  const on = t === tab;
  t.classList.toggle('active', on);
  t.setAttribute('aria-selected', on);
  document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
})));

// "Adicionar ao Pedido": junta o prato no campo do pedido e leva até o formulário
const form = document.getElementById('form-pedido');
document.querySelectorAll('[data-item]').forEach(btn => btn.addEventListener('click', () => {
  const field = form.elements.pedido;
  field.value += (field.value ? '\n' : '') + '1x ' + btn.dataset.item;
  document.getElementById('pedido').scrollIntoView();
  field.focus({ preventScroll: true });
}));

// Envia o pedido pronto para o WhatsApp do restaurante
form.addEventListener('submit', e => {
  e.preventDefault();
  const f = form.elements;
  const msg = [
    'Olá, Calçada Alta! Gostaria de fazer um pedido:',
    '',
    f.pedido.value.trim(),
    '',
    'Nome: ' + f.nome.value.trim(),
    'WhatsApp: ' + f.telefone.value.trim(),
    f.endereco.value.trim() ? 'Entregar em: ' + f.endereco.value.trim() : 'Vou retirar no restaurante',
    'Pagamento: ' + (f.pagamento.value.trim() || 'a combinar'),
  ].join('\n');
  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
});

document.getElementById('ano').textContent = new Date().getFullYear();
