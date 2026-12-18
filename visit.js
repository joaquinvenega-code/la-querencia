(() => {
  const kind = document.querySelector('#opcion');
  const example = document.querySelector('#ejemplo');
  const disclosure = document.querySelector('#guion');
  const messages = {
    'Acampe': 'Hola, ¿tienen una parcela disponible del [fecha de llegada] al [fecha de salida]? Somos [cantidad de personas] y vamos con [cantidad de carpas].',
    'Cabaña o dormi': 'Hola, ¿tienen cabaña o dormi del [fecha de llegada] al [fecha de salida] para [cantidad de personas]? ¿Qué incluye el alojamiento?',
    'Salón para eventos': 'Hola, quería consultar por el salón para [tipo de evento] el [fecha]. Seríamos [cantidad de invitados]. ¿Está disponible y qué incluye?',
  };
  function update() { example.textContent = messages[kind.value] || messages.Acampe; }
  update();
  kind.addEventListener('change', update);
  for (const a of document.querySelectorAll('[data-option]')) {
    a.addEventListener('click', () => {
      kind.value = a.dataset.option;
      update();
      disclosure.open = true;
    });
  }
})();
