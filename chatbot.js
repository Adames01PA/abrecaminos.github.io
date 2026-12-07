// Guía informativa local de AbreCaminos: no se conecta a servicios externos.
(() => {
  const chatToggle = document.getElementById('chatToggle');
  const chatPanel = document.getElementById('chatPanel');
  const closeChat = document.getElementById('closeChat');
  const chatBody = document.getElementById('chatBody');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  if (!chatToggle || !chatPanel || !closeChat || !chatBody || !chatForm || !chatInput) return;

  const initialChatHTML = chatBody.innerHTML;
  let pendingChatReply = null;

  function getQuickReplies() {
    return chatBody.querySelector('#quickReplies');
  }

  function toggleChat(force) {
    const open = typeof force === 'boolean' ? force : !chatPanel.classList.contains('open');
    chatPanel.classList.toggle('open', open);
    chatPanel.setAttribute('aria-hidden', String(!open));
    chatToggle.setAttribute('aria-expanded', String(open));
    chatToggle.setAttribute('aria-label', open ? 'Cerrar asistente de AbreCaminos' : 'Abrir asistente de AbreCaminos');
    if (open) window.setTimeout(() => chatInput.focus(), 80);
  }

  chatToggle.addEventListener('click', () => toggleChat());
  closeChat.addEventListener('click', () => {
    toggleChat(false);
    chatToggle.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && chatPanel.classList.contains('open')) {
      toggleChat(false);
      chatToggle.focus();
    }
  });

  function resetChat() {
    window.clearTimeout(pendingChatReply);
    chatBody.innerHTML = initialChatHTML;
    chatBody.scrollTop = 0;
  }

  function renderQuickReplies(options = []) {
    const container = getQuickReplies();
    if (!container) return;
    container.replaceChildren();
    options.forEach(option => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = option;
      container.appendChild(button);
    });
  }

  function addMessage(text, sender, links = []) {
    const message = document.createElement('div');
    message.className = 'msg ' + sender;
    message.textContent = text;
    const replies = getQuickReplies();
    chatBody.insertBefore(message, replies);

    if (links.length) {
      const actions = document.createElement('div');
      actions.className = 'chat-links';
      links.forEach(link => {
        const anchor = document.createElement('a');
        anchor.className = 'chat-link';
        anchor.href = link.href;
        anchor.textContent = link.label;
        actions.appendChild(anchor);
      });
      chatBody.insertBefore(actions, replies);
    }
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function normalizeChatText(value) {
    return value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }

  function mentions(message, phrases) {
    return phrases.some(phrase => message.includes(normalizeChatText(phrase)));
  }

  function getBotReply(message) {
    const msg = normalizeChatText(message);

    if (mentions(msg, ['limpiar chat', 'borrar conversacion', 'empezar de nuevo', 'nuevo chat'])) {
      window.setTimeout(resetChat, 1200);
      return { text: 'De acuerdo. Limpiaré esta conversación para que puedas empezar de nuevo.', options: [] };
    }

    if (mentions(msg, ['tramite real', 'hace el tramite', 'se envia', 'envia datos', 'guarda mis datos', 'se guardan mis datos', 'se conecta con', 'datos reales'])) {
      return {
        text: 'No. AbreCaminos solo muestra prácticas educativas: no se conecta con sistemas oficiales, no envía formularios ni completa trámites. Lo que escribas en la simulación se usa únicamente para mostrar el ejercicio; por seguridad, usa datos inventados.',
        options: ['¿Qué datos puedo escribir?', '¿Qué trámites puedo practicar?', '¿Cómo empiezo?']
      };
    }

    if (mentions(msg, ['que tramites', 'tramites disponibles', 'todos los tramites', 'opciones para practicar'])) {
      return {
        text: 'Puedes practicar cinco temas: pagos de ejemplo con Yappy, búsqueda de medicamentos en Mi Farma Digital, orientación para el récord policivo en Panamá Conecta, un reporte ciudadano al 311 y citas o ficha digital de Mi Caja Digital.',
        options: ['Practicar Yappy', 'Practicar Mi Farma Digital', 'Practicar Panamá Conecta', 'Practicar 311', 'Practicar Mi Caja Digital'],
        links: [{ label: 'Ver todos los trámites', href: 'orientacion/index.html' }]
      };
    }

    if (mentions(msg, ['mi caja digital', 'caja digital', 'cita medica', 'citas medicas', 'ficha digital', 'cuotas css'])) {
      return {
        text: 'En Mi Caja Digital puedes practicar una ruta de ejemplo para solicitar una cita o consultar una ficha digital. Usa solo los datos ficticios que aparecen en pantalla: no se pide una cita ni se descarga una ficha oficial.',
        options: ['¿Qué datos puedo escribir?', '¿Cómo avanzo en la práctica?', 'Ver todos los trámites'],
        links: [{ label: 'Abrir la práctica de Mi Caja Digital', href: 'orientacion/caja.html' }]
      };
    }
    if (mentions(msg, ['311', 'reporte ciudadano', 'queja ciudadana', 'reportar un problema'])) {
      return {
        text: 'La práctica del 311 enseña cómo recorrer un reporte de ejemplo. No envía una queja real ni crea un número oficial de caso. Si tienes una emergencia, esta guía no sustituye los servicios de emergencia.',
        options: ['¿La queja se envía?', '¿Qué datos puedo escribir?', 'Ver todos los trámites'],
        links: [{ label: 'Abrir la práctica del 311', href: 'orientacion/wallet.html' }]
      };
    }
    if (mentions(msg, ['mi farma', 'medicamento', 'farmacia', 'medicina'])) {
      return {
        text: 'Mi Farma Digital se practica con resultados ficticios. La simulación no consulta inventarios ni confirma que un medicamento esté disponible; compruébalo en los canales oficiales de la CSS antes de trasladarte.',
        options: ['¿La práctica usa datos reales?', 'Ver todos los trámites'],
        links: [{ label: 'Abrir la práctica de Mi Farma Digital', href: 'orientacion/farma.html' }]
      };
    }
    if (mentions(msg, ['record policivo', 'panama conecta', 'certificado policial'])) {
      return {
        text: 'Puedes recorrer una práctica demostrativa del récord policivo en Panamá Conecta. No se inicia una solicitud ni se genera o descarga un certificado oficial.',
        options: ['¿Qué datos puedo escribir?', 'Ver todos los trámites'],
        links: [{ label: 'Abrir la práctica de Panamá Conecta', href: 'orientacion/record.html' }]
      };
    }
    if (mentions(msg, ['yappy', 'pago', 'pagar', 'dinero', 'transferencia'])) {
      return {
        text: 'La práctica de Yappy te permite recorrer un pago de ejemplo dentro de una pantalla simulada. No usa una cuenta bancaria, no envía dinero y no debes escribir tu PIN real.',
        options: ['¿Cómo avanzo en la práctica?', '¿Qué datos puedo escribir?', 'Ver todos los trámites'],
        links: [{ label: 'Abrir la práctica de Yappy', href: 'orientacion/yappy.html' }]
      };
    }
    if (mentions(msg, ['datos', 'cedula', 'pin', 'clave', 'contrasena', 'informacion personal', 'dato real'])) {
      return {
        text: 'Escribe únicamente los datos de ejemplo que muestra cada práctica o inventa datos ficticios. No ingreses tu cédula real, contraseña, PIN, información médica, bancaria ni códigos que recibas por mensaje. AbreCaminos no necesita esos datos.',
        options: ['¿La práctica guarda mis datos?', '¿Olvidé mi clave?', '¿Cómo avanzo en la práctica?']
      };
    }
    if (mentions(msg, ['guia', 'pasos', 'avanzar', 'atras', 'volver', 'no funciona el boton', 'no puedo seguir', 'me equivoco', 'cometi un error', 'reiniciar', 'practica', 'simulacion'])) {
      return {
        text: 'Abre Orientación Ciudadana y elige un trámite. Dentro de la práctica, sigue la indicación resaltada en naranja; la guía y la lista de pasos aparecen al lado del celular. Usa ◀ para volver, ● para reiniciar y ▶ para avanzar cuando hayas completado la acción indicada.',
        options: ['¿Qué trámites puedo practicar?', '¿La práctica hace el trámite real?', 'Abrir Orientación Ciudadana'],
        links: [{ label: 'Ir a Orientación Ciudadana', href: 'orientacion/index.html' }]
      };
    }
    if (mentions(msg, ['accesibilidad', 'letra grande', 'texto grande', 'modo oscuro', 'contraste', 'leer en voz alta', 'no veo'])) {
      return {
        text: 'Abre “Accesibilidad” en la parte superior de la página. Allí puedes activar el modo oscuro, agrandar el texto, usar alto contraste o pedir que se lea el contenido en voz alta. Tus preferencias se conservan al cambiar de sección.',
        options: ['¿Cómo empiezo?', '¿Qué trámites puedo practicar?']
      };
    }
    if (mentions(msg, ['cupon', 'oferta', 'premio', 'descuento'])) {
      return {
        text: 'La sección de cupones muestra una propuesta del proyecto. AbreCaminos es un prototipo académico: no hay códigos de descuento ni beneficios comerciales activos que pueda confirmar.',
        options: ['¿Qué es AbreCaminos?', '¿Cómo contacto al proyecto?'],
        links: [{ label: 'Ver cupones y premiaciones', href: 'servicios/index.html#cupones' }]
      };
    }
    if (mentions(msg, ['ubicacion', 'direccion', 'donde estan', 'sucursal', 'oficina'])) {
      return {
        text: 'AbreCaminos es un prototipo educativo, no una oficina de atención para realizar trámites. En la sección Ubicación encontrarás la información del proyecto; para un trámite real, consulta el sitio oficial de la institución correspondiente.',
        options: ['¿Cómo contacto al proyecto?', '¿Qué trámites puedo practicar?'],
        links: [{ label: 'Ver Ubicación', href: 'ubicacion/index.html' }]
      };
    }
    if (mentions(msg, ['contacto', 'agente', 'persona', 'asesor', 'ayuda humana', 'hablar con alguien', 'telefono', 'correo', 'whatsapp'])) {
      return {
        text: 'Este asistente ofrece información automática; no hay una persona atendiendo el chat en vivo. Para consultar los medios de contacto del proyecto, visita la página Contacto.',
        options: ['¿Qué es AbreCaminos?', '¿Cómo empiezo?'],
        links: [{ label: 'Abrir Contacto', href: 'contacto/index.html' }]
      };
    }
    if (mentions(msg, ['que es abrecaminos', 'historia', 'proyecto', 'dos estudiantes', 'prototipo'])) {
      return {
        text: 'AbreCaminos es un prototipo académico creado por dos estudiantes. Su propósito es ayudar a las personas mayores a familiarizarse con algunos trámites digitales mediante guías claras y simulaciones para practicar con calma.',
        options: ['¿Qué trámites puedo practicar?', '¿La práctica hace el trámite real?'],
        links: [{ label: 'Conocer la historia del proyecto', href: 'nosotros/index.html' }]
      };
    }
    if (mentions(msg, ['servicios'])) {
      return {
        text: 'Puedes practicar cinco temas: pagos de ejemplo con Yappy, búsqueda de medicamentos en Mi Farma Digital, orientación para el récord policivo en Panamá Conecta, un reporte ciudadano al 311 y citas o ficha digital de Mi Caja Digital.',
        options: ['Practicar Yappy', 'Practicar Mi Farma Digital', 'Practicar Panamá Conecta', 'Practicar 311', 'Practicar Mi Caja Digital'],
        links: [{ label: 'Ver todos los trámites', href: 'orientacion/index.html' }]
      };
    }
    if (mentions(msg, ['emergencia', 'urgencia', 'urgente', 'peligro'])) {
      return {
        text: 'AbreCaminos no es un servicio de emergencias y el chat no puede pedir ayuda por ti. Si hay peligro inmediato o una urgencia médica, contacta directamente a los servicios de emergencia de tu zona.',
        options: ['¿Qué es AbreCaminos?', '¿Cómo contacto al proyecto?']
      };
    }
    if (mentions(msg, ['como empiezo', 'empezar', 'iniciar', 'comenzar', 'inicio', 'hola', 'buenas', 'saludos'])) {
      return {
        text: '¡Hola! Para empezar, entra en Orientación Ciudadana, elige el trámite que quieres conocer y sigue la guía junto a la simulación del celular. No necesitas registrarte ni instalar una aplicación.',
        options: ['¿Qué trámites puedo practicar?', '¿Cómo avanzo en la práctica?', '¿Qué datos puedo escribir?'],
        links: [{ label: 'Comenzar una práctica', href: 'orientacion/index.html' }]
      };
    }
    if (mentions(msg, ['gracias', 'perfecto', 'entendido', 'listo', 'adios'])) {
      return {
        text: '¡Con gusto! Puedes volver a preguntarme cuando quieras. Recuerda: practica con calma y nunca escribas información personal real.',
        options: ['¿Cómo empiezo?', '¿Qué trámites puedo practicar?']
      };
    }

    return {
      text: 'Puedo ayudarte con información de AbreCaminos: cómo empezar, qué trámites practicar, cómo avanzar en el celular, accesibilidad, seguridad de datos o contacto. ¿Qué te gustaría saber?',
      options: ['¿Cómo empiezo?', '¿Qué trámites puedo practicar?', '¿Puedo usar mis datos?', 'Accesibilidad', '¿Cómo contacto al proyecto?']
    };
  }

  function handleChat(text) {
    const clean = text.trim();
    if (!clean) return;
    window.clearTimeout(pendingChatReply);
    addMessage(clean, 'user');
    renderQuickReplies();
    const response = getBotReply(clean);
    pendingChatReply = window.setTimeout(() => {
      addMessage(response.text, 'bot', response.links || []);
      renderQuickReplies(response.options || []);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 250);
  }

  chatBody.addEventListener('click', event => {
    const button = event.target.closest('.quick-replies button');
    if (button) handleChat(button.textContent);
  });
  chatForm.addEventListener('submit', event => {
    event.preventDefault();
    handleChat(chatInput.value);
    chatInput.value = '';
  });
})();
