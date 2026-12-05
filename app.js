// Actualiza el resumen y el mensaje para WhatsApp.
const daySelect = document.querySelector('#day');
const peopleOutput = document.querySelector('#people-count');
const summaryDay = document.querySelector('#summary-day');
const summaryPeople = document.querySelector('#summary-people');
const orderLines = document.querySelector('#order-lines');
const totalOutput = document.querySelector('#total');
const whatsappLink = document.querySelector('#whatsapp-link');
const bookingNote = document.querySelector('#booking-note');
const items = [...document.querySelectorAll('.menu-item')];
let people = 1;

function updateSummary() {
  const day = daySelect.value;
  const selected = items.map((item) => ({
    name: item.dataset.name,
    price: Number(item.dataset.price),
    quantity: Number(item.querySelector('output').textContent),
  })).filter((item) => item.quantity > 0);
  const total = selected.reduce((sum, item) => sum + item.price * item.quantity, 0);

  summaryDay.textContent = day;
  summaryPeople.textContent = `${people} ${people === 1 ? 'persona' : 'personas'}`;
  totalOutput.textContent = `S/ ${total}`;
  orderLines.innerHTML = selected.length
    ? selected.map((item) => `<div class="order-line"><span>${item.quantity} × ${item.name}</span><span>S/ ${item.price * item.quantity}</span></div>`).join('')
    : '<p class="empty-order">Tu pedido aparecerá aquí</p>';

  const orderText = selected.length
    ? selected.map((item) => `• ${item.quantity} × ${item.name} — S/ ${item.price * item.quantity}`).join('\n')
    : '• Sin productos seleccionados';
  const message = `¡Hola, Grano & Mesa! Quiero reservar una mañana de trabajo.\nDía: ${day}\nPersonas: ${people}\nHorario: 9 a. m. a 12 p. m.\nPedido:\n${orderText}\nTotal estimado: S/ ${total}\nMesa con enchufe y recarga de café filtrado.`;
  whatsappLink.href = `https://wa.me/51999999999?text=${encodeURIComponent(message)}`;
  bookingNote.textContent = selected.length
    ? 'Se abrirá WhatsApp con tu plan listo para enviar.'
    : 'Elige algo de la carta para preparar tu mensaje.';
}

daySelect.addEventListener('change', updateSummary);
document.querySelector('#people-minus').addEventListener('click', () => {
  people = Math.max(1, people - 1);
  peopleOutput.textContent = people;
  updateSummary();
});
document.querySelector('#people-plus').addEventListener('click', () => {
  people = Math.min(4, people + 1);
  peopleOutput.textContent = people;
  updateSummary();
});

items.forEach((item) => {
  const output = item.querySelector('output');
  const buttons = item.querySelectorAll('.qty-button');
  buttons[0].addEventListener('click', () => {
    output.textContent = Math.max(0, Number(output.textContent) - 1);
    updateSummary();
  });
  buttons[1].addEventListener('click', () => {
    output.textContent = Number(output.textContent) + 1;
    updateSummary();
  });
});

updateSummary();
