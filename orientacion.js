(() => {
  const guides = {
    yappy: {
      title: 'Pagar a un comercio con Yappy',
      needs: 'Yappy App. Para practicar aquí, usa únicamente datos inventados; no ingreses un PIN real.',
      where: 'Dentro de Yappy App: menú inferior “+” → “Pagar a un comercio”.',
      steps: [
        'En la pantalla de inicio de Yappy, toca “Pagar”.',
        'Elige “Escanear QR” para un comercio o “A un número” para enviarle un Yappy a una persona.',
        'Escanea el QR de práctica o escribe un número ficticio y selecciona el destinatario.',
        'Elige un monto ficticio. Puedes añadir un mensaje opcional y tocar “Agregar”.',
        'Revisa los datos del pago y toca “Sí, pagar” para confirmar.',
        'Valídate con tu PIN de 6 dígitos o con biometría, según la opción activa en tu cuenta.',
        'Espera la validación. En Yappy App, el pago confirmado muestra un comprobante.'
      ],
      practice: [
        { scene: 'Inicio de Yappy App', action: 'Tocar “Pagar”', result: 'Se abrió el menú de opciones de pago. No se conectó ninguna cuenta.' },
        { scene: 'Opciones de pago', action: 'Elegir QR de comercio o número de celular', result: 'Elegiste una ruta de práctica. El QR, el contacto y el número son ficticios.' },
        { scene: 'Escáner o destinatario', action: 'Practicar el escaneo o ingresar un teléfono inventado', result: 'Seleccionaste un destino ficticio. No se envió dinero ni se buscó un usuario real.' },
        { scene: 'Monto del pago', action: 'Elegir un monto y añadir un mensaje opcional', result: 'El monto y mensaje solo se muestran en el resumen de práctica y se borran al salir.' },
        { scene: 'Revisa antes de pagar', action: 'Confirmar pago de práctica', result: 'La app oficial solicita revisar la información y confirmar con “Sí, pagar”. Aquí no se mueve dinero.' },
        { scene: 'Validación de seguridad', action: 'Usar PIN ficticio o simular biometría', result: 'Yappy App valida con PIN o biometría. Esta práctica no lee PIN, huella ni rostro.' },
        { scene: 'Comprobante', action: 'Ver el resultado de práctica', result: 'El pago real solo se completa luego de una validación exitosa. Este es un comprobante ficticio.' }
      ],
      warning: 'Esta práctica no se conecta a Yappy ni a tu banco, y no realiza pagos. No uses tu PIN real ni una cuenta real.',
      source: 'Fuente: <a href="https://www.yappy.com.pa/tutorial/como-pagar-a-un-comercio-en-yappy-app/" target="_blank" rel="noopener">Yappy, “Cómo pagar a un comercio en Yappy App”</a> (guía oficial; consultada el 6 de diciembre de 2026).'
    },
    farma: {
      title: 'Buscar un medicamento en la CSS (Mi Farma Digital)',
      needs: 'Un celular o computadora con internet. No hace falta crear cuenta ni usuario.',
      where: 'Disponible las 24 horas, todos los días. Retira en la farmacia de la CSS que elijas, con el medicamento recetado por tu médico.',
      steps: [
        'Abre Mi Farma Digital y busca por el nombre del medicamento o su principio activo.',
        'Revisa el nombre, la concentración, la presentación y las farmacias donde aparece disponible.',
        'Si necesitas afinar la búsqueda, abre Búsqueda Avanzada y agrega concentración, presentación, región o instalación.',
        'Antes de salir, vuelve a comprobar la disponibilidad: el inventario puede cambiar durante el día.'
      ],
      practice: [
        { scene: 'Busca por nombre o principio activo', action: 'Practicar una búsqueda básica', result: 'La plataforma oficial permite buscar por nombre comercial, genérico o principio activo. La búsqueda de aquí es ficticia y no consulta existencias.' },
        { scene: 'Interpreta la ficha del medicamento', action: 'Revisar los datos de ejemplo', result: 'En el sitio oficial puedes revisar nombre, concentración, presentación y farmacias. Los datos que ves aquí son inventados.' },
        { scene: 'Afina la búsqueda si tienes más detalles', action: 'Probar un filtro', result: 'La Búsqueda Avanzada permite agregar concentración, presentación, región o instalación. Las opciones de esta práctica no son ubicaciones reales.' },
        { scene: 'Antes de trasladarte a una farmacia', action: 'Confirmar que revisarás el inventario oficial', result: 'La disponibilidad cambia durante el día. Esta práctica no confirma existencia; vuelve a consultar Mi Farma Digital antes de salir.' }
      ],
      warning: 'Busca la herramienta desde el sitio oficial de la CSS. No des datos personales a quien te la ofrezca por mensajes.',
      source: 'Fuente: <a href="https://prensa.css.gob.pa/2026/07/23/conozca-como-consultar-sus-medicamentos-en-mi-farma-digital/" target="_blank" rel="noopener">CSS Noticias, “Conozca cómo consultar sus medicamentos en Mi Farma Digital”</a> (23 de julio de 2026). La disponibilidad cambia durante el día.'
    },
    record: {
      title: 'Solicitar el récord policivo (Panamá Conecta)',
      needs: 'Celular o computadora con internet. El servicio oficial puede pedir datos de identificación; no los escribas en esta práctica.',
      where: 'En la plataforma web o la aplicación Panamá Conecta. La vía presencial indicada en esta guía es la Dirección de Investigación Judicial (DIJ).',
      steps: [
        'Abre Panamá Conecta desde la aplicación o el sitio oficial.',
        'En la aplicación, busca el servicio en el catálogo o explora las categorías.',
        'Localiza “Récord Policivo Laboral” y revisa las instrucciones actuales del servicio.',
        'Sigue los requisitos que indique el portal oficial. Si ya lo solicitaste, consulta “Mis casos” o tus notificaciones.'
      ],
      practice: [
        { scene: 'Elige el acceso a Panamá Conecta', action: 'Abrir Panamá Conecta (simulación)', result: 'En un trámite real, abre Panamá Conecta desde la aplicación o el sitio oficial.' },
        { scene: 'Explora el catálogo de servicios', action: 'Buscar o explorar categorías', result: 'Panamá Conecta permite localizar servicios desde el buscador y las categorías del catálogo.' },
        { scene: 'Encuentra el servicio publicado', action: 'Localizar Récord Policivo Laboral', result: 'La AIG identifica Récord Policivo Laboral como servicio de Panamá Conecta. Abre las instrucciones oficiales antes de seguir.' },
        { scene: 'Revisa el seguimiento del trámite', action: 'Ver dónde consultar el estado', result: 'La aplicación ofrece “Mis casos” y notificaciones para dar seguimiento. Esta práctica no inicia una solicitud ni crea un certificado.' }
      ],
      warning: 'El trámite oficial puede solicitar identificación y otros requisitos. No escribas aquí información real. Revisa la guía oficial vigente y haz la solicitud únicamente desde panamaconecta.gob.pa o la aplicación oficial.',
      source: 'Fuentes: <a href="https://aig.gob.pa/tu-celular-se-convierte-en-una-puerta-de-acceso-a-los-servicios-del-estado-con-panama-conecta/" target="_blank" rel="noopener">AIG, información de Panamá Conecta</a> (11 de noviembre de 2026) y <a href="https://panamaconecta.gob.pa/" target="_blank" rel="noopener">Panamá Conecta</a>. La práctica no reproduce formularios privados.'
    },
    wallet: {
      title: 'Presentar una queja o reporte ciudadano al 311',
      needs: 'Un celular con internet y una descripción clara del problema. Usa solamente los datos de ejemplo en esta práctica.',
      where: 'Portal oficial 311.gob.pa. El 311 no atiende emergencias; si hay peligro inmediato, llama al 911.',
      steps: [
        'Abrir el navegador del celular.',
        'Buscar y entrar a 311.gob.pa.',
        'Tocar “Reporta tu caso”.',
        'Confirmar que el problema no sea una emergencia.',
        'Elegir el tipo de caso.',
        'Elegir una categoría.',
        'Elegir el problema específico.',
        'Revisar quién atenderá el caso.',
        'Describir qué pasó.',
        'Marcar la ubicación.',
        'Escribir puntos de referencia.',
        'Adjuntar una foto opcional.',
        'Escribir datos de contacto ficticios.',
        'Aceptar la declaración de práctica.',
        'Revisar y enviar el caso de práctica.',
        'Guardar el número de caso ficticio.',
        'Practicar el seguimiento del caso.',
        'Confirmar si el problema se resolvió.'
      ],
      warning: 'Esta práctica no envía reportes ni datos. Usa información inventada. El 311 no es para emergencias: ante peligro, heridos o un delito en curso, llama al 911.',
      source: 'Portal: <a href="https://311.gob.pa/" target="_blank" rel="noopener">Centro de Atención Ciudadana 311</a>. Los formularios y pasos pueden cambiar; confirma el procedimiento vigente en el sitio oficial.'
    },
    caja: {
      title: 'Mi Caja Digital: citas médicas y ficha digital',
      needs: 'Celular con internet y acceso a Mi Caja Digital. En esta práctica usa solo los datos ficticios que aparecen en pantalla.',
      where: 'Portal demostrativo de Mi Caja Digital de la CSS. Para el trámite real, confirma las opciones y requisitos en los canales oficiales de la CSS.',
      steps: [
        'Abrir el navegador y buscar Mi Caja Digital.',
        'Elegir el portal oficial de la CSS.',
        'Ingresar con datos de ejemplo.',
        'Completar la verificación de seguridad.',
        'Elegir entre solicitar una cita o consultar la ficha digital.',
        'Completar los pasos ficticios de la ruta elegida.',
        'Revisar la información antes de confirmar.',
        'Guardar el comprobante de práctica y cerrar la sesión.'
      ],
      warning: 'Esta simulación es independiente de la CSS. No escribas tu cédula, contraseña ni información médica real; no se solicita una cita ni se descarga una ficha oficial.',
      source: 'Portal mencionado en el anexo: <a href="https://micajadigital.css.gob.pa/" target="_blank" rel="noopener">Mi Caja Digital de la CSS</a>. Verifica la dirección y los pasos vigentes en los canales oficiales de la CSS.'
    }
  };

  const choices = document.getElementById('tramiteChoices');
  const view = document.getElementById('guideView');
  const timerLabel = document.getElementById('testTimer');
  const testButton = document.getElementById('testModeButton');
  const resultsContent = document.getElementById('testResultsContent');
  const storageKey = 'abrecaminos-orientacion-test-results';
  const dataWarning = 'No se pudieron guardar los resultados en este navegador.';
  const simulatorTypes = {
    yappy: ['yappy-home', 'yappy-actions', 'yappy-directory', 'yappy-amount', 'yappy-review', 'yappy-security', 'yappy-receipt'],
    farma: ['farma-search', 'farma-stock', 'farma-filter', 'farma-pickup'],
    record: ['portal-entry', 'portal-login', 'record-search', 'record-download'],
    wallet: ['wallet-store', 'wallet-verify', 'wallet-card', 'wallet-close'],
    caja: []
  };
  let current = null;
  let currentKey = null;
  let stepIndex = 0;
  let testMode = false;
  let startedAt = null;
  let elapsedSeconds = null;
  let currentRecord = null;
  let showAll = false;
  let timerInterval = null;
  let practiceCompleted = false;
  let referenceAccessibilityObserver = null;
  let completionStepCount = null;

  function safeRead() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(value) ? value : [];
    } catch { return null; }
  }

  function safeWrite(records) {
    try { localStorage.setItem(storageKey, JSON.stringify(records)); return true; }
    catch { return false; }
  }

  function formatTime(seconds) {
    const mm = Math.floor(seconds / 60).toString().padStart(2, '0');
    const ss = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  function beginGuide(key) {
    stopSpeech();
    clearInterval(timerInterval);
    current = guides[key];
    currentKey = key;
    completionStepCount = null;
    stepIndex = 0;
    practiceCompleted = false;
    showAll = false;
    elapsedSeconds = null;
    currentRecord = null;
    startedAt = testMode ? Date.now() : null;
    if (testMode) {
      if (timerLabel) timerLabel.textContent = `Cronómetro: 00:00. Completa los ${current.steps.length} pasos en menos de 5 minutos.`;
      timerInterval = setInterval(() => {
        if (timerLabel) timerLabel.textContent = `Cronómetro: ${formatTime(Math.floor((Date.now() - startedAt) / 1000))}. Completa los ${current.steps.length} pasos en menos de 5 minutos.`;
      }, 1000);
    }
    if (choices) choices.hidden = true;
    view.hidden = false;
    renderGuide();
    view.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderGuide() {
    stopSpeech();
    if (['yappy', 'farma', 'record', 'wallet', 'caja'].includes(currentKey)) {
      const appNames = { yappy: 'Yappy', farma: 'Mi Farma Digital', record: 'récord policivo', wallet: 'reportes ciudadanos al 311', caja: 'Mi Caja Digital' };
      const appFiles = { yappy: 'simulacion-yappy.html', farma: 'simulacion-farma.html', record: 'simulacion-record.html', wallet: 'simulacion-311.html', caja: 'simulacion-caja.html' };
      const appName = appNames[currentKey];
      const appFile = appFiles[currentKey];
      const reportFrameClass = currentKey === 'wallet' ? ' orientation-report-frame' : '';
      const cajaFrameClass = currentKey === 'caja' ? ' orientation-caja-frame' : '';
      view.innerHTML = `<h3>${current.title}</h3><div class="orientation-warning" role="note"><strong>Atención:</strong> ${current.warning}</div><iframe class="orientation-reference-frame${reportFrameClass}${cajaFrameClass}" src="${appFile}" title="Simulación de ${appName}" sandbox="allow-scripts allow-same-origin"></iframe><p class="orientation-source">${current.source}</p>`;
      const frame = view.querySelector('.orientation-reference-frame');
      const syncAccessibility = () => frame.contentWindow?.postMessage({
        type: 'abrecaminos-reference-accessibility',
        dark: document.body.classList.contains('dark-mode'),
        large: document.body.classList.contains('big-text'),
        contrast: document.body.classList.contains('high-contrast')
      }, window.location.origin);
      frame.addEventListener('load', () => {
        const frameDocument = frame.contentDocument;
        const coach = frameDocument?.querySelector('.coach');
        const description = frameDocument?.querySelector('#d');
        const progress = coach?.querySelector('.prog');
        if (coach && description && !frameDocument.getElementById('listenGuideStep')) {
          const voiceStyles = frameDocument.createElement('style');
          voiceStyles.textContent = `
            html[data-theme="dark"] { --ink:#F1F5FC; --muted:#D0DBEB; --card:#17263A; --line:#52617A; }
            html[data-theme="dark"] .coach h2, html[data-theme="dark"] .coach p, html[data-theme="dark"] .steps h3 { color:#F8FAFC; }
            html[data-theme="dark"] .steps li { color:#DCE6F5; }
            .reference-voice-button { display:flex; align-items:center; justify-content:center; gap:.5rem; width:100%; min-height:48px; margin:.7rem 0 .2rem; padding:.65rem .9rem; border:2px solid #174E90; border-radius:12px; background:#FFF; color:#12345B; font:inherit; font-weight:800; cursor:pointer; }
            .reference-voice-button:hover { background:#EAF3FF; }
            .reference-voice-button:focus-visible { outline:4px solid #FFB21E; outline-offset:3px; }
            html[data-theme="dark"] .reference-voice-button { background:#17263A; border-color:#B7C4D7; color:#FFF; }
            html.high-contrast .reference-voice-button { background:#FFEA00; border:3px solid #000; color:#000; }
          `;
          frameDocument.head.appendChild(voiceStyles);
          const voiceButton = frameDocument.createElement('button');
          voiceButton.id = 'listenGuideStep';
          voiceButton.type = 'button';
          voiceButton.className = 'reference-voice-button';
          voiceButton.textContent = '🔊 Escuchar esta indicación';
          voiceButton.setAttribute('aria-label', 'Escuchar la indicación de este paso');
          voiceButton.setAttribute('aria-pressed', 'false');
          if (progress) coach.insertBefore(voiceButton, progress);
          else coach.appendChild(voiceButton);

          let speakingGuide = false;
          voiceButton.addEventListener('click', () => {
            const speech = frame.contentWindow.speechSynthesis || window.speechSynthesis;
            if (!speech) {
              voiceButton.textContent = 'La lectura por voz no está disponible';
              voiceButton.disabled = true;
              return;
            }
            if (speakingGuide) {
              speech.cancel();
              speakingGuide = false;
              voiceButton.setAttribute('aria-pressed', 'false');
              voiceButton.textContent = '🔊 Escuchar esta indicación';
              return;
            }
            const title = frameDocument.querySelector('#t')?.textContent?.trim() || '';
            const detail = description.textContent?.trim() || '';
            const step = frameDocument.querySelector('#n')?.textContent?.trim() || '';
            const SpeechUtterance = frame.contentWindow.SpeechSynthesisUtterance || window.SpeechSynthesisUtterance;
            const utterance = new SpeechUtterance([step, title, detail].filter(Boolean).join('. '));
            utterance.lang = 'es-PA';
            utterance.rate = .88;
            utterance.onend = utterance.onerror = () => {
              speakingGuide = false;
              voiceButton.setAttribute('aria-pressed', 'false');
              voiceButton.textContent = '🔊 Escuchar esta indicación';
            };
            speakingGuide = true;
            voiceButton.setAttribute('aria-pressed', 'true');
            voiceButton.textContent = '⏹ Detener lectura';
            speech.cancel();
            speech.speak(utterance);
          });
        }
        syncAccessibility();
      }, { once: true });
      referenceAccessibilityObserver?.disconnect();
      referenceAccessibilityObserver = new MutationObserver(syncAccessibility);
      referenceAccessibilityObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      return;
    }
    const progress = stepIndex + 1;
    const stepContent = showAll
      ? `<div class="card orientation-current-step"><h3>Todos los pasos</h3><ol class="orientation-all-steps">${current.steps.map(step => `<li>${step}</li>`).join('')}</ol></div>`
      : `<div class="card orientation-current-step"><p class="orientation-progress-label">Paso ${progress} de ${current.steps.length}</p><div class="orientation-progress"><progress value="${progress}" max="${current.steps.length}" aria-label="Avance: paso ${progress} de ${current.steps.length}"></progress></div><h3>${current.steps[stepIndex]}</h3></div>`;
    const stepChecklist = showAll ? '' : `<details class="card sim-step-checklist" open><summary>Los pasos que vas haciendo</summary><ol>${current.steps.map((step, index) => `<li class="${index < stepIndex ? 'done' : index === stepIndex ? 'now' : ''}"><span>${index < stepIndex ? '✓' : index + 1}</span>${step}</li>`).join('')}</ol></details>`;
    const practice = current.practice[stepIndex];
    const simulatorType = simulatorTypes[currentKey][stepIndex];
    const practiceMarkup = showAll ? '' : renderSimulator(simulatorType, practice);
    view.innerHTML = `<h3>${current.title}</h3>
      <div class="card orientation-summary"><h3>Antes de empezar</h3><p><strong>Qué necesitas:</strong> ${current.needs}</p><p><strong>Dónde se hace:</strong> ${current.where}</p></div>
      ${current.warning ? `<div class="orientation-warning" role="note"><strong>Atención:</strong> ${current.warning}</div>` : ''}
      ${stepContent}
      ${stepChecklist}
      ${practiceMarkup}
      <p class="orientation-source">${current.source}</p>
      <div class="orientation-actions"><button type="button" class="btn btn-ghost" id="speakStep">Escuchar este paso</button><button type="button" class="btn btn-ghost" id="allSteps">${showAll ? 'Ver un paso a la vez' : 'Ver todos los pasos juntos'}</button></div>
      <button type="button" class="btn btn-ghost" id="backToChoices">Volver a los trámites</button>`;
    const phoneScreen = view.querySelector('.sim-phone-screen');
    if (phoneScreen) {
      const instruction = view.querySelector('.simulation-scene');
      const feedback = view.querySelector('.simulation-feedback');
      if (instruction) phoneScreen.prepend(instruction);
      if (feedback) phoneScreen.append(feedback);
      const phoneNav = document.createElement('nav');
      phoneNav.className = 'sim-system-nav';
      phoneNav.setAttribute('aria-label', 'Navegación de la práctica');
      phoneNav.innerHTML = `<button type="button" data-sim="phone-back" aria-label="Paso anterior" ${stepIndex === 0 ? 'disabled' : ''}>◀</button><button type="button" data-sim="phone-home" aria-label="Volver al inicio de la práctica">●</button><button type="button" data-sim="phone-forward" aria-label="${stepIndex === current.steps.length - 1 ? 'Terminar práctica' : 'Paso siguiente'}" ${practiceCompleted ? '' : 'disabled'}>▶</button>`;
      phoneScreen.append(phoneNav);
    }
    document.getElementById('speakStep').addEventListener('click', toggleSpeech);
    document.getElementById('allSteps').addEventListener('click', () => { showAll = !showAll; renderGuide(); });
    document.getElementById('backToChoices').addEventListener('click', backToChoices);
    if (!showAll) {
      bindSimulator(simulatorType, practice);
      highlightSuggestedTarget(simulatorType);
    }
    view.querySelector('.simulation-scene, .orientation-current-step h3')?.focus({ preventScroll: true });
  }

  function highlightSuggestedTarget(type) {
    const stage = view.querySelector('.simulation-stage');
    if (!stage) return;
    let selector = null;
    if (currentKey === 'yappy') {
      const targets = [
        '[data-sim="yappy-plus"]',
        '[data-sim="yappy-pay-qr"], [data-sim="yappy-pay-number"]',
        practiceData.yappyFlow === 'number' ? '#simPhone' : '[data-sim="yappy-scan"]',
        '#simAmount, [data-sim="amount-set"]',
        '[data-sim="yappy-confirm"]',
        '.sim-pin-key',
        '[data-sim="yappy-finish"]'
      ];
      selector = targets[stepIndex];
    }
    const suggested = selector ? [...stage.querySelectorAll(selector)].find(element => !element.disabled && !element.hidden) : null;
    const target = suggested || [...stage.querySelectorAll('.sim-workspace [data-sim], .sim-workspace input')].find(element => !element.disabled && !element.hidden && !element.closest('[hidden]'));
    target?.classList.add('sim-hint');
  }

  function renderSimulator(type, practice) {
    const button = (action, label, disabled = false) => `<button type="button" class="sim-control" data-sim="${action}" ${disabled ? 'disabled' : ''}>${label}</button>`;
    const radio = (group, value, label) => `<label class="sim-option"><input type="radio" name="${group}" value="${value}"><span>${label}</span></label>`;
    const safeText = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
    let screen = '';
    switch (type) {
      case 'yappy-home':
        screen = `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-device-status"><span>9:41</span><span>5G ▮▮▮</span></div><div class="sim-phone-screen"><div class="sim-yappy-top"><strong class="sim-yappy-logo">yappy</strong><small>Hola, Ana · saldo ficticio</small><strong class="sim-yappy-balance">B/. 148.20</strong></div><div class="sim-yappy-home-body"><div class="sim-yappy-grid"><button class="sim-yappy-tile" data-sim="yappy-plus"><span aria-hidden="true">＋</span>Pagar</button><button class="sim-yappy-tile" data-sim="yappy-placeholder"><span aria-hidden="true">↗</span>Enviar</button><button class="sim-yappy-tile" data-sim="yappy-placeholder"><span aria-hidden="true">▤</span>Cobrar</button><button class="sim-yappy-tile" data-sim="yappy-placeholder"><span aria-hidden="true">◷</span>Historial</button></div><div class="sim-yappy-row"><span>Café de práctica<small>Movimiento ficticio</small></span><strong>− B/. 3.50</strong></div><div class="sim-yappy-row"><span>Recarga<small>Movimiento ficticio</small></span><strong>+ B/. 20.00</strong></div><p class="sim-yappy-caption">Pantalla de ejemplo · saldo inventado</p></div></div></div>`;
        break;
      case 'yappy-actions':
        screen = `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-device-status"><span>9:41</span><span>5G ▮▮▮</span></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>Pagar</strong><span>Elige una forma</span></div><button type="button" class="sim-result-card" data-sim="yappy-pay-qr"><span aria-hidden="true">▦</span><span class="sim-yappy-option-copy"><strong>Escanear QR</strong><small>Paga a un comercio</small></span><span>›</span></button><button type="button" class="sim-result-card" data-sim="yappy-pay-number"><span aria-hidden="true">☎</span><span class="sim-yappy-option-copy"><strong>A un número</strong><small>Envía Yappy a una persona</small></span><span>›</span></button><p class="sim-yappy-caption">Ambas opciones son de práctica. No se enviará dinero.</p></div></div></div>`;
        break;
      case 'yappy-directory':
        screen = practiceData.yappyFlow === 'number'
          ? `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-device-status"><span>9:41</span><span>5G ▮▮▮</span></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>A un número</strong><span>Práctica</span></div><label class="sim-field-label" for="simPhone">Número ficticio de celular</label><input id="simPhone" type="tel" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="Escribe 8 dígitos inventados"><div class="sim-yappy-contact"><button type="button" class="sim-result-card" data-sim="yappy-contact" data-contact="Ana de práctica">Ana de práctica <span>Contacto ficticio</span></button><button type="button" class="sim-result-card" data-sim="yappy-contact" data-contact="Luis de práctica">Luis de práctica <span>Contacto ficticio</span></button></div><div class="sim-yappy-keypad">${['1','2','3','4','5','6','7','8','9','','0','⌫'].map(key => key ? `<button type="button" class="sim-pin-key" data-sim="yappy-phone-key" data-key="${key}">${key}</button>` : '<span></span>').join('')}</div><button type="button" class="sim-control" data-sim="yappy-person-next" disabled>Continuar</button><small>No escribas tu propio número ni uno real.</small></div></div></div>`
          : `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-device-status"><span>9:41</span><span>5G ▮▮▮</span></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>Escanear QR</strong><span>Comercio</span></div><div class="sim-yappy-camera"><div class="sim-yappy-scan-frame"><span aria-hidden="true">▦</span></div></div><p class="sim-yappy-caption">Centra el código de práctica dentro del marco.</p><button type="button" class="sim-control" data-sim="yappy-scan">Simular escaneo del QR</button></div></div></div>`;
        break;
      case 'yappy-amount':
        screen = `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-device-status"><span>9:41</span><span>5G ▮▮▮</span></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>Monto</strong><span>Práctica</span></div><div class="sim-yappy-row"><span>Para<small data-yappy-recipient>${safeText(practiceData.yappyReceiver || 'Destino de práctica')}</small></span></div><div class="sim-yappy-total"><small>Monto B/.</small><strong>B/. <span data-yappy-amount-display>0.00</span></strong></div><label class="sim-field-label" for="simAmount">Escribe el monto</label><input id="simAmount" type="number" min="0.01" max="9999" step="0.01" inputmode="decimal" placeholder="0.00"><div class="sim-yappy-stepper"><button type="button" class="sim-pin-key" data-sim="amount-adjust" data-value="-1" aria-label="Restar un balboa">−</button><button type="button" class="sim-pin-key" data-sim="amount-adjust" data-value="1" aria-label="Sumar un balboa">＋</button></div><div class="sim-yappy-chips"><button type="button" data-sim="amount-set" data-value="5">B/. 5</button><button type="button" data-sim="amount-set" data-value="10">B/. 10</button><button type="button" data-sim="amount-set" data-value="20">B/. 20</button></div><label class="sim-field-label" for="simMessage">Mensaje opcional</label><textarea id="simMessage" rows="2" placeholder="Ejemplo: compra ficticia"></textarea><small>Escribe solo un monto y mensaje inventados.</small><button type="button" class="sim-control" data-sim="yappy-next" disabled>Agregar</button></div></div></div>`;
        break;
      case 'yappy-review':
        screen = `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-device-status"><span>9:41</span><span>5G ▮▮▮</span></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>Confirmar Yappy</strong><span>Resumen</span></div><div class="sim-yappy-row"><span data-yappy-action>Pagas a</span><strong data-yappy-review-recipient>${safeText(practiceData.yappyReceiver || 'Destino de práctica')}</strong></div><div class="sim-yappy-total"><small>Monto</small><strong>B/. <span data-yappy-amount>0.00</span></strong></div><div class="sim-yappy-row"><span>Desde<small>Cuenta Yappy de práctica</small></span><strong>Saldo ficticio</strong></div><div class="sim-yappy-row"><span>Mensaje<small data-yappy-message>Sin mensaje</small></span></div><p class="sim-yappy-caption">Confirma solo después de revisar el destinatario y el monto.</p><button type="button" class="sim-control" data-sim="yappy-confirm">Sí, pagar (simulación)</button></div></div></div>`;
        break;
      case 'yappy-security':
        screen = `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-device-status"><span>9:41</span><span>5G ▮▮▮</span></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>Tu clave</strong><span>Demostración segura</span></div><p class="sim-yappy-caption">En Yappy se valida con PIN de 6 dígitos o biometría. Aquí usa solo números inventados.</p><div class="sim-pin-dots" data-yappy-pin-dots aria-label="6 dígitos inventados">${Array.from({ length: 6 }, (_, index) => `<i class="${index < (practiceData.yappyPin || '').length ? 'on' : ''}"></i>`).join('')}</div><div class="sim-yappy-keypad">${['1','2','3','4','5','6','7','8','9','','0','⌫'].map(key => key ? `<button type="button" class="sim-pin-key" data-sim="yappy-pin-key" data-key="${key}">${key}</button>` : '<span></span>').join('')}</div><button type="button" class="sim-control" data-sim="yappy-pin" ${practiceData.yappyPin?.length === 6 ? '' : 'disabled'}>Validar (simulación)</button><button type="button" class="sim-control" data-sim="yappy-bio">Simular biometría</button><p data-yappy-validation role="status" aria-live="polite">No se leerá tu huella, rostro ni PIN real.</p></div></div></div>`;
        break;
      case 'yappy-receipt':
        screen = `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-device-status"><span>9:41</span><span>5G ▮▮▮</span></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>Comprobante</strong><span>Práctica</span></div><div class="sim-yappy-success">✓</div><h3 class="sim-yappy-receipt-title">${practiceData.yappyFlow === 'number' ? 'Yappy enviado' : 'Pago exitoso'}</h3><div class="sim-yappy-total"><small>Monto ficticio</small><strong>B/. <span data-yappy-receipt-amount>0.00</span></strong></div><div class="sim-yappy-row"><span>${practiceData.yappyFlow === 'number' ? 'Para' : 'Comercio'}<small data-yappy-receipt-recipient>${safeText(practiceData.yappyReceiver || 'Destino de práctica')}</small></span></div><div class="sim-yappy-row"><span>Comprobante<small>N.º DE PRÁCTICA · NO OFICIAL</small></span></div><p class="sim-yappy-caption">No se movió dinero y este comprobante no tiene validez.</p><button type="button" class="sim-control" data-sim="yappy-finish">Finalizar práctica</button></div></div></div>`;
        break;
      case 'pack-card':
        screen = `<div class="sim-wallet-layout"><button type="button" class="sim-id-card" data-sim="take-card" aria-pressed="false"><span class="sim-card-chip" aria-hidden="true"></span><strong>Cédula de práctica</strong><small>Sin nombre ni número</small></button><div class="sim-wallet" aria-label="Cartera de práctica"><strong>Tu cartera</strong><p data-sim-wallet-message role="status">Aún no has guardado la cédula de práctica.</p>${button('put-card', 'Guardar en mi cartera', true)}</div></div>`;
        break;
      case 'css-desk':
        screen = `<div class="sim-service-header"><span class="sim-building-icon" aria-hidden="true">CSS</span><div><strong>Instalación de salud</strong><small>Atención de ejemplo</small></div></div><div class="sim-service-card"><p>Vas a mostrar tu cédula en el mostrador.</p><label class="sim-field-label" for="simCssId">Número ficticio de cédula</label><input id="simCssId" type="text" inputmode="numeric" autocomplete="off" aria-describedby="simCssIdNote" placeholder="Escribe un dato inventado"><small id="simCssIdNote">No escribas tu cédula real. Este dato no se verifica ni se guarda.</small><div class="sim-id-preview" data-sim-card><span class="sim-card-chip" aria-hidden="true"></span><strong>Cédula de práctica</strong><small>Documento de ejemplo · sin datos oficiales</small></div>${button('present-card', 'Presentar cédula', true)}</div>`;
        break;
      case 'css-notice':
        screen = `<details class="sim-disclosure"><summary>Leer aviso sobre el carné</summary><div><p>Desde el 1 de mayo de 2026 la cédula es suficiente.</p><p>Si eres extranjero, esta medida no te incluye; debes seguir presentando el carné de la CSS.</p>${button('ack-notice', 'Ya leí el aviso', true)}</div></details>`;
        break;
      case 'css-help':
        screen = `<div class="sim-service-header"><span class="sim-building-icon" aria-hidden="true">CSS</span><div><strong>Mostrador de orientación</strong><small>Simulación de la instalación</small></div></div><div class="sim-service-card"><p>¿Necesitas ayuda?</p>${button('request-help', 'Pedir orientación')}</div>`;
        break;
      case 'farma-search':
        screen = `<div class="sim-app-header"><strong>Mi Farma Digital</strong><span>Práctica</span></div><label class="sim-field-label" for="simMedicine">Nombre del medicamento</label><div class="sim-search-row"><input id="simMedicine" type="text" autocomplete="off" aria-describedby="simMedicineNote" placeholder="Escribe aquí para practicar"><button type="button" class="sim-control" data-sim="search-medicine" disabled>Buscar</button></div><small id="simMedicineNote">Escribe solo un dato inventado; no pongas información médica real. Lo que escribas se borra al buscar. No se consulta inventario.</small><div class="sim-search-result" hidden data-sim-result></div>`;
        break;
      case 'farma-stock':
        screen = `<div class="sim-app-header"><strong>Resultados de búsqueda</strong><span>Datos ficticios</span></div><article class="sim-medicine-result"><div><span class="sim-result-tag">EJEMPLO · NO ES INVENTARIO</span><h3>Nombre de práctica</h3><p>Coincidencia de ejemplo</p></div><dl><div><dt>Concentración</dt><dd>500 mg · ficticia</dd></div><div><dt>Presentación</dt><dd>Tableta · ficticia</dd></div><div><dt>Disponibilidad</dt><dd>No consultada</dd></div></dl><p>En Mi Farma Digital revisa la información real del medicamento y las instalaciones. Estos datos no representan inventario de la CSS.</p></article>${button('ack-stock', 'Entiendo qué datos revisar')}`;
        break;
      case 'farma-filter':
        screen = `<div class="sim-app-header"><strong>Filtrar farmacias</strong><span>Vista de ejemplo</span></div><fieldset class="sim-fieldset"><legend>Elige cómo practicar el filtro</legend>${radio('simFilter', 'provincia', 'Provincia')}${radio('simFilter', 'instalacion', 'Instalación')}</fieldset>${button('apply-filter', 'Aplicar filtro', true)}<div class="sim-option-list" hidden data-sim-options><p>Opciones ficticias solo para practicar. No son farmacias reales ni muestran disponibilidad.</p>${radio('simPharmacy', 'a', 'Opción de práctica A')}${radio('simPharmacy', 'b', 'Opción de práctica B')}${button('choose-pharmacy', 'Elegir esta opción', true)}</div>`;
        break;
      case 'farma-pickup':
        screen = `<div class="sim-app-header"><strong>Antes de salir</strong><span>Consejo de práctica</span></div><div class="sim-stock-alert" role="note"><strong>Revisa de nuevo la disponibilidad</strong><p>El inventario cambia durante el día. Abre Mi Farma Digital y verifica la instalación antes de trasladarte.</p></div><label class="sim-check"><input type="checkbox" data-sim-check="official-stock"> <span>Entiendo que debo consultar el inventario oficial; esta práctica no confirma existencias.</span></label>${button('confirm-stock', 'Listo, lo revisaré antes de ir', true)}`;
        break;
      case 'portal-entry':
        screen = `<div class="sim-app-header"><strong>Panamá Conecta</strong><span>Acceso de práctica</span></div><p>¿Cómo abrirías la plataforma?</p><div class="sim-choice-row"><button type="button" class="sim-control" data-sim="portal-app" aria-pressed="false">Aplicación oficial</button><button type="button" class="sim-control" data-sim="portal-web" aria-pressed="false">Sitio oficial</button></div>${button('portal-open', 'Continuar', true)}`;
        break;
      case 'portal-login':
        screen = `<div class="sim-app-header"><strong>Servicios del Estado</strong><span>Catálogo · demo</span></div><p>En la aplicación puedes localizar servicios con el buscador o por categorías.</p><fieldset class="sim-fieldset"><legend>¿Cómo quieres explorar?</legend>${radio('simCatalog', 'search', 'Usar el buscador')}${radio('simCatalog', 'categories', 'Explorar categorías')}</fieldset>${button('catalog-open', 'Mostrar opciones', true)}<div class="sim-catalog-panel" hidden data-sim-catalog><div hidden data-catalog-search><label class="sim-field-label" for="simCatalogSearch">Buscar un servicio</label><div class="sim-search-row"><input id="simCatalogSearch" type="search" autocomplete="off" placeholder="Escribe el nombre de un servicio"><button type="button" class="sim-control" data-sim="search-catalog" disabled>Buscar</button></div><button type="button" class="sim-result-card" data-sim="catalog-choice" hidden>Récord Policivo Laboral <span>Resultado de práctica</span></button></div><div hidden data-catalog-categories><p>Elige una categoría de ejemplo:</p><button type="button" class="sim-result-card" data-sim="catalog-choice">Trámites y servicios <span>Categoría de ejemplo</span></button><button type="button" class="sim-result-card" data-sim="catalog-choice">Servicios públicos <span>Categoría de ejemplo</span></button></div></div>`;
        break;
      case 'record-search':
        screen = `<div class="sim-app-header"><strong>Buscar servicios</strong><span>Panamá Conecta</span></div><label class="sim-field-label" for="simRecordSearch">Nombre del servicio</label><div class="sim-search-row"><input id="simRecordSearch" type="search" value="Récord Policivo Laboral" autocomplete="off"><button type="button" class="sim-control" data-sim="search-record">Buscar</button></div><div class="sim-search-result" hidden data-sim-result><button type="button" class="sim-result-card" data-sim="open-record">Récord Policivo Laboral <span>Servicio de práctica</span></button></div><div class="sim-record-fields" hidden data-sim-fields><h3>Récord Policivo Laboral</h3><p>Abre el servicio oficial para leer los requisitos actuales antes de comenzar. Aquí no te pedimos cédula, cuenta ni correo.</p><div class="sim-notice-box">No se inició ninguna solicitud. Este panel solo practica cómo reconocer el servicio.</div>${button('record-guidance-done', 'Entendido, revisaré los requisitos oficiales')}</div>`;
        break;
      case 'record-download':
        screen = `<div class="sim-app-header"><strong>Seguimiento</strong><span>Panamá Conecta</span></div><p>La aplicación ofrece notificaciones y “Mis casos” para seguir gestiones.</p><button type="button" class="sim-result-card" data-sim="record-cases">Mis casos <span>Consultar estado</span></button><button type="button" class="sim-result-card" data-sim="record-notifications">Notificaciones <span>Ver avisos</span></button><div class="sim-notice-box" data-sim-status role="status">Elige una opción para ver un estado ficticio.</div>`;
        break;
      case 'wallet-store':
        screen = `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>Tienda de aplicaciones</strong><span>Práctica</span></div><label class="sim-field-label" for="simAppSearch">Buscar servicio o aplicación</label><div class="sim-search-row"><input id="simAppSearch" type="search" autocomplete="off" placeholder="Wallet de Identidad Digital"><button type="button" class="sim-control" data-sim="search-app" disabled>Buscar</button></div><button type="button" class="sim-result-card" data-sim="wallet-app" hidden>Wallet de Identidad Digital <span>Confirma disponibilidad con el TE</span></button><div data-sim-app-status role="status"></div></div></div>`;
        break;
      case 'wallet-verify':
        screen = `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>Verificación</strong><span>Pantalla ilustrativa</span></div><div class="sim-verification-icon" aria-hidden="true">◎</div><p>El método depende de las instrucciones vigentes del Tribunal Electoral. Esta práctica no muestra ni valida información personal.</p>${button('wallet-verify', 'Ver recomendación de seguridad')}${button('wallet-verify-done', 'Entendido', true)}<p data-sim-verify-message role="status"></p></div></div>`;
        break;
      case 'wallet-card':
        screen = `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>Wallet de Identidad Digital</strong><span>Práctica</span></div>${button('show-id', 'Mostrar cédula digital de práctica')}<div class="sim-digital-card" hidden data-sim-id><span class="sim-building-icon" aria-hidden="true">TE</span><strong>Cédula digital</strong><small>Documento de ejemplo · sin datos personales</small></div><p>En la vida real, muestra tu identificación solo cuando una entidad autorizada te la solicite.</p>${button('hide-id', 'Cerrar la vista de cédula', true)}</div></div>`;
        break;
      case 'wallet-close':
        screen = `<div class="sim-phone-frame"><div class="sim-phone-speaker"></div><div class="sim-phone-screen"><div class="sim-app-header"><strong>Aplicación abierta</strong><span>Simulación</span></div><div class="sim-digital-card" hidden data-sim-id><strong>Cédula digital</strong><small>Documento de ejemplo · sin datos personales</small></div>${button('open-wallet', 'Abrir vista de práctica')}${button('close-wallet', 'Cerrar la aplicación', true)}<p data-sim-close-status role="status"></p></div></div>`;
        break;
    }
    if (type === 'farma-stock') screen = screen.replace('Nombre de práctica', safeText(practiceData.medicine || 'medicamento de práctica'));
    if (currentKey === 'farma' || currentKey === 'record') {
      const deviceTitle = currentKey === 'farma' ? 'CSS · Mi Farma Digital' : 'Panamá Conecta';
      const address = currentKey === 'farma' ? 'mifarmadigital.css.gob.pa' : 'panamaconecta.gob.pa';
      screen = `<div class="sim-phone-frame sim-phone-browser"><div class="sim-phone-speaker"></div><div class="sim-device-status"><span>9:41</span><span aria-label="Con señal y batería">● ● ▰</span></div><div class="sim-browser-address">🔒 ${address}</div><div class="sim-phone-screen"><div class="sim-device-app-title">${deviceTitle}<span>Práctica</span></div>${screen}</div><div class="sim-device-home" aria-hidden="true"></div></div>`;
    }
    if (currentKey === 'yappy' || currentKey === 'wallet') screen = screen.replaceAll('<div class="sim-phone-speaker"></div><div class="sim-phone-screen">', '<div class="sim-phone-speaker"></div><div class="sim-device-status"><span>9:41</span><span aria-label="Con señal y batería">● ● ▰</span></div><div class="sim-phone-screen">');
    if (type === 'yappy-review') {
      screen = screen.replace('data-yappy-amount>0.00', `data-yappy-amount>${practiceData.amount || '0.00'}`)
        .replace('data-yappy-message>Sin mensaje', `data-yappy-message>${safeText(practiceData.message || 'Sin mensaje')}`)
        .replace('data-yappy-action>Pagas a', `data-yappy-action>${practiceData.yappyFlow === 'number' ? 'Envías a' : 'Pagas a'}`);
    }
    if (type === 'yappy-receipt') screen = screen.replace('data-yappy-receipt-amount>0.00', `data-yappy-receipt-amount>${practiceData.amount || '0.00'}`);
    return `<section class="simulation-stage" aria-label="Práctica interactiva en el teléfono"><div class="simulation-screen"><div class="sim-workspace sim-${type}">${screen}</div><p class="simulation-scene" tabindex="-1">En esta pantalla: ${practice.action}</p><p id="simulationFeedback" class="simulation-feedback" role="status" aria-live="polite"></p></div><p class="simulation-note">Recreación educativa basada en información pública. La pantalla no es oficial: no se conecta, no envía datos y no realiza pagos ni trámites.</p></section>`;
  }

  function bindSimulator(type, practice) {
    const stage = view.querySelector('.simulation-stage');
    const feedback = stage.querySelector('#simulationFeedback');
    const setDone = () => {
      practiceCompleted = true;
      feedback.textContent = practice.result;
      const forward = stage.querySelector('[data-sim="phone-forward"]');
      if (forward) forward.disabled = false;
      stage.classList.add('simulation-stage-complete');
    };
    const simulateYappyValidation = message => {
      const status = stage.querySelector('[data-yappy-validation]');
      status.textContent = message;
      status.classList.add('sim-validating');
      stage.querySelectorAll('[data-sim="yappy-pin"], [data-sim="yappy-bio"]').forEach(button => { button.disabled = true; });
      window.setTimeout(() => {
        status.classList.remove('sim-validating');
        status.textContent = 'Validación de práctica completada. No se leyó ningún dato biométrico ni se usó una cuenta.';
        setDone();
      }, 900);
    };
    const enable = (selector, value = true) => { const control = stage.querySelector(selector); if (control) control.disabled = !value; };
    stage.addEventListener('input', event => {
      if (event.target.id === 'simMedicine') enable('[data-sim="search-medicine"]', !!event.target.value.trim());
      if (event.target.id === 'simMerchant') enable('[data-sim="search-merchant"]', !!event.target.value.trim());
      if (event.target.id === 'simPhone') enable('[data-sim="yappy-person-next"]', /^\d{8}$/.test(event.target.value));
      if (event.target.id === 'simAmount') {
        const amount = Number(event.target.value);
        stage.querySelector('[data-yappy-amount-display]')?.replaceChildren(document.createTextNode(Number.isFinite(amount) ? amount.toFixed(2) : '0.00'));
        enable('[data-sim="yappy-next"]', Number.isFinite(amount) && amount > 0 && amount <= 9999);
      }
      if (event.target.id === 'simRecordSearch') enable('[data-sim="search-record"]', !!event.target.value.trim());
      if (event.target.id === 'simCatalogSearch') enable('[data-sim="search-catalog"]', !!event.target.value.trim());
      if (event.target.id === 'simAppSearch') enable('[data-sim="search-app"]', !!event.target.value.trim());
      if (event.target.id === 'simCssId') enable('[data-sim="present-card"]');
      if (event.target.matches('[data-sim-account-field]')) {
        const fields = [...stage.querySelectorAll('[data-sim-account-field]')];
        stage.querySelector('[data-sim="account-finish"]').disabled = !fields.every(field => field.value.trim());
      }
      if (event.target.matches('[data-sim-record-field]')) {
        const fields = [...stage.querySelectorAll('[data-sim-record-field]')];
        stage.querySelector('[data-sim="record-fields-done"]').disabled = !fields.every(field => field.value.trim());
      }
    });
    stage.addEventListener('change', event => {
      if (type === 'farma-filter' && event.target.name === 'simFilter') enable('[data-sim="apply-filter"]');
      if (type === 'farma-filter' && event.target.name === 'simPharmacy') enable('[data-sim="choose-pharmacy"]');
      if (type === 'farma-pickup') {
        const checks = [...stage.querySelectorAll('[data-sim-check]')];
        enable('[data-sim="confirm-stock"]', checks.every(input => input.checked));
      }
      if (type === 'portal-login' && event.target.name === 'simCatalog') enable('[data-sim="catalog-open"]');
    });
    stage.addEventListener('toggle', event => {
      if (event.target.matches('.sim-disclosure[open]')) enable(event.target.querySelector('[data-sim]') ? '.sim-disclosure [data-sim]' : '[data-sim="ack-stock"]');
    }, true);
    stage.addEventListener('click', event => {
      const control = event.target.closest('[data-sim]');
      if (!control || control.disabled) return;
      const action = control.dataset.sim;
      if (action === 'phone-back') { if (stepIndex > 0) { stepIndex--; practiceCompleted = false; renderGuide(); } return; }
      if (action === 'phone-home') { stepIndex = 0; practiceCompleted = false; Object.keys(practiceData).forEach(key => delete practiceData[key]); renderGuide(); return; }
      if (action === 'phone-forward') { if (!practiceCompleted) return; if (stepIndex < current.steps.length - 1) { stepIndex++; practiceCompleted = false; renderGuide(); } else finishGuide(); return; }
      if (practiceCompleted) return;
      switch (action) {
        case 'yappy-plus': setDone(); break;
        case 'yappy-placeholder': feedback.textContent = 'Esta opción no forma parte de la práctica de pago.'; control.classList.add('shake'); break;
        case 'yappy-pay-qr': practiceData.yappyFlow = 'qr'; setDone(); break;
        case 'yappy-pay-number': practiceData.yappyFlow = 'number'; setDone(); break;
        case 'yappy-scan': practiceData.yappyReceiver = 'Café de práctica'; setDone(); break;
        case 'yappy-contact':
          practiceData.yappyPhone = '';
          practiceData.yappyReceiver = control.dataset.contact;
          setDone(); break;
        case 'yappy-phone-key': {
          const field = stage.querySelector('#simPhone');
          const key = control.dataset.key;
          field.value = key === '⌫' ? field.value.slice(0, -1) : `${field.value}${key}`.slice(0, 8);
          field.dispatchEvent(new Event('input', { bubbles: true })); break;
        }
        case 'yappy-person-next': {
          const digits = stage.querySelector('#simPhone').value;
          if (!/^\d{8}$/.test(digits)) return;
          practiceData.yappyPhone = digits;
          practiceData.yappyReceiver = `Número ficticio ${digits.slice(-4)}`;
          setDone(); break;
        }
        case 'amount-set': case 'amount-adjust': {
          const field = stage.querySelector('#simAmount');
          const currentAmount = Number(field.value || '0');
          const amount = action === 'amount-set' ? Number(control.dataset.value) : Math.max(0, currentAmount + Number(control.dataset.value));
          field.value = amount ? amount.toFixed(2) : '';
          field.dispatchEvent(new Event('input', { bubbles: true })); break;
        }
        case 'search-merchant':
          if (!stage.querySelector('#simMerchant').value.trim()) return;
          stage.querySelector('[data-sim="select-merchant"]').hidden = false;
          stage.querySelector('#simMerchant').value = ''; control.disabled = true; break;
        case 'select-merchant': setDone(); break;
        case 'yappy-next': {
          const amount = Number(stage.querySelector('#simAmount').value);
          if (!(amount > 0 && amount <= 9999)) return;
          practiceData.amount = amount.toFixed(2);
          practiceData.message = stage.querySelector('#simMessage').value.trim();
          setDone(); break;
        }
        case 'yappy-confirm': setDone(); break;
        case 'yappy-pin-key': {
          const key = control.dataset.key;
          const pin = practiceData.yappyPin || '';
          practiceData.yappyPin = key === '⌫' ? pin.slice(0, -1) : `${pin}${key}`.slice(0, 6);
          const dots = stage.querySelector('[data-yappy-pin-dots]');
          dots.replaceChildren(...Array.from({ length: 6 }, (_, index) => {
            const dot = document.createElement('i');
            if (index < practiceData.yappyPin.length) dot.classList.add('on');
            return dot;
          }));
          enable('[data-sim="yappy-pin"]', practiceData.yappyPin.length === 6); break;
        }
        case 'yappy-pin':
          practiceData.yappyPin = '';
          stage.querySelector('[data-yappy-pin-dots]')?.replaceChildren();
          simulateYappyValidation('Validando el PIN inventado…'); break;
        case 'yappy-bio': simulateYappyValidation('Verificación biométrica de ejemplo en curso…'); break;
        case 'yappy-finish': finishGuide(); break;
        case 'take-card':
          control.classList.add('sim-selected');
          control.setAttribute('aria-pressed', 'true');
          stage.querySelector('.sim-wallet').classList.add('sim-wallet-ready');
          enable('[data-sim="put-card"]');
          break;
        case 'put-card':
          stage.querySelector('[data-sim-wallet-message]').textContent = 'Cédula de práctica guardada en tu cartera.';
          control.textContent = 'Cédula guardada'; setDone(); break;
        case 'present-card':
          stage.querySelector('[data-sim-card]').classList.add('sim-card-presented');
          stage.querySelector('#simCssId').value = '';
          stage.querySelector('[data-sim-card]').insertAdjacentHTML('beforeend', '<p class="sim-system-message">En la CSS, el sistema revisa tus derechos como asegurado en las plataformas digitales. Esta práctica no consulta tus derechos.</p>'); setDone(); break;
        case 'ack-notice': setDone(); break;
        case 'request-help':
          stage.querySelector('.sim-service-card').insertAdjacentHTML('beforeend', '<p class="sim-system-message">Puedes pedir orientación en esta misma instalación.</p>'); setDone(); break;
        case 'search-medicine': {
          const field = stage.querySelector('#simMedicine');
          if (!field.value.trim()) return;
          practiceData.medicine = field.value.trim();
          stage.querySelector('[data-sim-result]').hidden = false;
          stage.querySelector('[data-sim-result]').textContent = 'Búsqueda de práctica lista. No se consultó Mi Farma Digital ni se guardó el texto.';
          field.value = ''; setDone(); break;
        }
        case 'ack-stock': setDone(); break;
        case 'apply-filter':
          stage.querySelector('[data-sim-options]').hidden = false;
          stage.querySelector('[data-sim-options]').scrollIntoView({ block: 'nearest' });
          control.disabled = true; break;
        case 'choose-pharmacy': setDone(); break;
        case 'confirm-stock': setDone(); break;
        case 'portal-app': case 'portal-web':
          stage.querySelectorAll('[data-sim="portal-app"], [data-sim="portal-web"]').forEach(button => { button.classList.toggle('sim-selected', button === control); button.setAttribute('aria-pressed', String(button === control)); });
          stage.querySelector('.sim-fieldset')?.setAttribute('data-choice', action);
          if (action === 'portal-app') {
            const address = stage.querySelector('.sim-browser-address');
            if (address) address.hidden = true;
            const appTitle = stage.querySelector('.sim-device-app-title');
            if (appTitle) appTitle.firstChild.textContent = 'Panamá Conecta · App';
          } else {
            const address = stage.querySelector('.sim-browser-address');
            if (address) address.hidden = false;
            const appTitle = stage.querySelector('.sim-device-app-title');
            if (appTitle) appTitle.firstChild.textContent = 'Panamá Conecta · Web';
          }
          stage.querySelector('[data-sim="portal-open"]').disabled = false; break;
        case 'portal-open': setDone(); break;
        case 'catalog-open':
          stage.querySelector('[data-sim-catalog]').hidden = false;
          stage.querySelector('[data-catalog-search]').hidden = stage.querySelector('input[name="simCatalog"]:checked')?.value !== 'search';
          stage.querySelector('[data-catalog-categories]').hidden = stage.querySelector('input[name="simCatalog"]:checked')?.value !== 'categories';
          control.disabled = true;
          stage.querySelector('[data-sim-catalog]').scrollIntoView({ block: 'nearest' }); break;
        case 'search-catalog':
          if (!stage.querySelector('#simCatalogSearch').value.trim()) return;
          stage.querySelector('[data-sim="catalog-choice"]').hidden = false;
          control.disabled = true; break;
        case 'catalog-choice': setDone(); break;
        case 'account-continue': {
          const choice = stage.querySelector('input[name="simAccount"]:checked')?.value;
          const labels = choice === 'first'
            ? ['Dato ficticio de práctica 1', 'Dato ficticio de práctica 2']
            : ['Usuario único ficticio', 'Otro dato ficticio de práctica'];
          const guidance = stage.querySelector('[data-sim-guidance]');
          guidance.hidden = false;
          guidance.innerHTML = `<p>${choice === 'first' ? 'Si es tu primera vez, crea tu cuenta con tus datos personales.' : 'Inicia sesión con tu usuario único.'}</p><p>Estos campos son solo de práctica; no representan los campos oficiales. Escribe datos inventados, nunca tus credenciales reales.</p><label class="sim-field-label" for="simAccountField1">${labels[0]}</label><input id="simAccountField1" data-sim-account-field type="text" autocomplete="off" placeholder="Escribe aquí"><label class="sim-field-label" for="simAccountField2">${labels[1]}</label><input id="simAccountField2" data-sim-account-field type="text" autocomplete="off" placeholder="Escribe aquí">${button('account-finish', 'Entrar a la práctica', true)}`;
          control.disabled = true; break;
        }
        case 'account-finish':
          stage.querySelectorAll('[data-sim-account-field]').forEach(field => { field.value = ''; });
          stage.querySelector('[data-sim-guidance]').insertAdjacentHTML('beforeend', '<p class="sim-system-message">Acceso de práctica completado. No se inició sesión en Panamá Conecta.</p>');
          setDone(); break;
        case 'search-record': {
          const field = stage.querySelector('#simRecordSearch');
          if (!field.value.trim().toLocaleLowerCase('es').includes('récord policivo')) {
            stage.querySelector('[data-sim-result]').hidden = true;
            stage.querySelector('#simulationFeedback').textContent = 'Busca “Récord Policivo Laboral”, tal como aparece en Panamá Conecta.';
            return;
          }
          stage.querySelector('[data-sim-result]').hidden = false; control.disabled = true; break;
        }
        case 'open-record':
          stage.querySelector('[data-sim-fields]').hidden = false;
          stage.querySelector('[data-sim-fields]').scrollIntoView({ block: 'nearest' }); break;
        case 'record-guidance-done': setDone(); break;
        case 'record-cases': stage.querySelector('[data-sim-status]').textContent = 'Vista ficticia: aquí podrías consultar el estado de tus casos reales desde la app oficial.'; setDone(); break;
        case 'record-notifications': stage.querySelector('[data-sim-status]').textContent = 'Vista ficticia: consulta los avisos de tu gestión en las notificaciones oficiales.'; setDone(); break;
        case 'wallet-app':
          stage.querySelector('[data-sim-app-status]').textContent = 'No instales desde este ejemplo. Confirma primero en los canales del Tribunal Electoral si es la app vigente.'; setDone(); break;
        case 'search-app': {
          const query = stage.querySelector('#simAppSearch').value.trim().toLocaleLowerCase('es');
          if (!query.includes('wallet') && !query.includes('identidad digital')) {
            stage.querySelector('[data-sim-app-status]').textContent = 'Prueba con “Wallet de Identidad Digital”.';
            return;
          }
          stage.querySelector('[data-sim="wallet-app"]').hidden = false;
          control.disabled = true; break;
        }
        case 'wallet-verify':
          stage.querySelector('[data-sim-verify-message]').textContent = 'La aplicación te indica cómo comprobar que eres tú. Esta práctica no verifica tu identidad.';
          enable('[data-sim="wallet-verify-done"]'); control.disabled = true; break;
        case 'wallet-verify-done': setDone(); break;
        case 'show-id':
          stage.querySelector('[data-sim-id]').hidden = false; control.disabled = true; enable('[data-sim="hide-id"]'); break;
        case 'hide-id':
          stage.querySelector('[data-sim-id]').hidden = true; setDone(); break;
        case 'open-wallet':
          stage.querySelector('[data-sim-id]').hidden = false; control.disabled = true; enable('[data-sim="close-wallet"]');
          stage.querySelector('[data-sim-close-status]').textContent = 'La información de ejemplo está visible.'; break;
        case 'close-wallet':
          stage.querySelector('[data-sim-id]').hidden = true;
          stage.querySelector('[data-sim-close-status]').textContent = 'Aplicación cerrada. La información de ejemplo ya no se muestra.'; setDone(); break;
      }
    });
  }

  function toggleSpeech(event) {
    const button = event.currentTarget;
    if (!('speechSynthesis' in window)) {
      if (timerLabel) timerLabel.textContent = 'Tu navegador no permite lectura en voz alta. Puedes continuar leyendo la guía aquí.';
      return;
    }
    if (window.speechSynthesis.speaking) {
      stopSpeech();
      button.textContent = 'Escuchar este paso';
      return;
    }
    const text = showAll ? current.steps.join('. ') : current.steps[stepIndex];
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-PA';
    utterance.rate = 0.9;
    utterance.onerror = () => {
      if (utterance.lang !== 'es-PA') return;
      const fallback = new SpeechSynthesisUtterance(text);
      fallback.lang = 'es-ES';
      fallback.rate = 0.9;
      fallback.onend = () => { button.textContent = 'Escuchar este paso'; };
      window.speechSynthesis.speak(fallback);
    };
    button.textContent = 'Detener lectura';
    utterance.onend = () => { button.textContent = 'Escuchar este paso'; };
    window.speechSynthesis.speak(utterance);
  }

  function finishGuide() {
    referenceAccessibilityObserver?.disconnect();
    referenceAccessibilityObserver = null;
    stopSpeech();
    elapsedSeconds = startedAt === null ? null : Math.floor((Date.now() - startedAt) / 1000);
    clearInterval(timerInterval);
    if (testMode && elapsedSeconds !== null && timerLabel) timerLabel.textContent = `Tiempo: ${formatTime(elapsedSeconds)}`;
    const completedSteps = completionStepCount || current.steps.length;
    currentRecord = { guide: current.title, clarity: null, recommend: null, completed: true, seconds: elapsedSeconds, date: new Date().toISOString() };
    view.innerHTML = `<div class="card orientation-finish"><span class="practice-complete-mark" aria-hidden="true">✓</span><h2>¡Práctica completada!</h2><p>Recorriste los ${completedSteps} pasos de <strong>${current.title}</strong>.</p>${elapsedSeconds !== null ? `<p><strong>Tiempo de práctica: ${formatTime(elapsedSeconds)}</strong></p>` : ''}<p>Recuerda cuidar tus datos personales.</p><a href="#cuida-tus-datos">Ver consejos en “Cuida tus datos”</a><p>Esta práctica no realizó el trámite ni envió información.</p></div>
      <button type="button" class="orientation-step-button" id="finishBack">Elegir otro trámite</button>
      <details class="card orientation-feedback-panel"><summary>Ayúdanos a mejorar la práctica (opcional)</summary><div class="orientation-feedback"><h3>Tu opinión</h3><h4>¿Esta guía fue clara?</h4><div data-question="clarity"><button class="orientation-answer" aria-pressed="false">Sí</button><button class="orientation-answer" aria-pressed="false">Más o menos</button><button class="orientation-answer" aria-pressed="false">No</button></div><h4>¿Lo recomendarías a un familiar?</h4><div data-question="recommend"><button class="orientation-answer" aria-pressed="false">Sí</button><button class="orientation-answer" aria-pressed="false">No</button></div><p id="feedbackStatus" aria-live="polite">Tus respuestas no incluyen nombre ni datos personales.</p></div></details>`;
    view.querySelectorAll('[data-question]').forEach(group => group.addEventListener('click', event => {
      if (!event.target.matches('button')) return;
      group.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button === event.target)));
      currentRecord[group.dataset.question] = event.target.textContent;
      saveRecordIfComplete();
    }));
    document.getElementById('finishBack').addEventListener('click', backToChoices);
    saveRecordIfComplete();
    view.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function saveRecordIfComplete() {
    if (!currentRecord || !resultsContent) return;
    const records = safeRead();
    if (records === null) { const status = document.getElementById('feedbackStatus'); if (status) status.textContent = dataWarning; return; }
    const existingIndex = records.findIndex(record => record.date === currentRecord.date && record.guide === currentRecord.guide);
    if (existingIndex >= 0) records[existingIndex] = currentRecord;
    else records.push(currentRecord);
    if (!safeWrite(records)) { const status = document.getElementById('feedbackStatus'); if (status) status.textContent = dataWarning; }
    else {
      renderResults();
      const status = document.getElementById('feedbackStatus');
      if (status) status.textContent = currentRecord.clarity !== null || currentRecord.recommend !== null
        ? 'Gracias. Tu respuesta quedó guardada sin datos personales.'
        : 'La finalización de la guía quedó guardada sin datos personales.';
    }
  }

  function backToChoices() {
    stopSpeech();
    clearInterval(timerInterval);
    if (document.body.dataset.guide) { window.location.href = 'index.html'; return; }
    current = null;
    view.hidden = true;
    if (!choices) { window.location.href = 'index.html'; return; }
    choices.hidden = false;
    view.innerHTML = '';
    choices.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function renderResults() {
    if (!resultsContent) return;
    const records = safeRead();
    if (records === null) { resultsContent.innerHTML = `<p>${dataWarning}</p>`; return; }
    if (!records.length) { resultsContent.innerHTML = '<p>Aún no hay resultados guardados.</p>'; return; }
    const clarityAnswers = records.filter(record => record.clarity !== null);
    const yes = clarityAnswers.filter(record => record.clarity === 'Sí').length;
    const percent = clarityAnswers.length ? Math.round(yes / clarityAnswers.length * 100) : 0;
    const completed = records.filter(record => record.completed).length;
    const timed = records.filter(record => Number.isFinite(record.seconds));
    const average = timed.length ? formatTime(Math.round(timed.reduce((sum, record) => sum + record.seconds, 0) / timed.length)) : 'Sin tiempos';
    resultsContent.innerHTML = `<p>Respuestas: <strong>${clarityAnswers.length}</strong></p><p>Respuestas “Sí” en claridad: <strong>${percent}%</strong> (meta: 85 % o más)</p><p>Guías completadas: <strong>${completed}</strong></p><p>Tiempo promedio: <strong>${average}</strong></p>`;
  }

  choices?.addEventListener('click', event => {
    const button = event.target.closest('[data-guide]');
    if (button) beginGuide(button.dataset.guide);
  });
  testButton?.addEventListener('click', () => {
    testMode = !testMode;
    testButton.setAttribute('aria-pressed', String(testMode));
    testButton.textContent = testMode ? 'Modo prueba: encendido' : 'Modo prueba: apagado';
    if (timerLabel) timerLabel.textContent = testMode ? 'Activa el cronómetro al abrir una guía. Completa los pasos en menos de 5 minutos.' : 'El cronómetro está apagado.';
  });
  document.getElementById('downloadResults')?.addEventListener('click', () => {
    const records = safeRead();
    if (records === null) { resultsContent.innerHTML = `<p>${dataWarning}</p>`; return; }
    const rows = [['Trámite', 'Claridad', 'Recomendación', 'Completada', 'Segundos', 'Fecha'], ...records.map(record => [record.guide, record.clarity || '', record.recommend || '', record.completed ? 'Sí' : 'No', record.seconds ?? '', record.date])];
    const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = 'resultados-abrecaminos.csv'; link.click(); URL.revokeObjectURL(url);
  });
  document.getElementById('clearResults')?.addEventListener('click', () => {
    if (!window.confirm('¿Quieres borrar todos los resultados de la prueba guardados en este navegador?')) return;
    try { localStorage.removeItem(storageKey); renderResults(); }
    catch { resultsContent.innerHTML = `<p>${dataWarning}</p>`; }
  });
  document.getElementById('toggleResults')?.addEventListener('click', event => {
    const panel = document.getElementById('testResultsPanel');
    const open = panel.hidden;
    panel.hidden = !open;
    event.currentTarget.setAttribute('aria-expanded', String(open));
  });
  window.addEventListener('message', event => {
    const simulator = view.querySelector('.orientation-reference-frame');
    if (event.origin !== window.location.origin || event.source !== simulator?.contentWindow) return;
    if (event.data?.type === 'abrecaminos-caja-complete' && Number.isInteger(event.data.stepCount) && event.data.stepCount > 0) completionStepCount = event.data.stepCount;
    if (['abrecaminos-yappy-complete', 'abrecaminos-farma-complete', 'abrecaminos-record-complete', 'abrecaminos-report311-complete', 'abrecaminos-caja-complete'].includes(event.data?.type)) finishGuide();
  });
  const requestedGuide = document.body.dataset.guide || new URLSearchParams(window.location.search).get('tramite');
  if (requestedGuide && guides[requestedGuide]) beginGuide(requestedGuide);
  if (resultsContent) renderResults();
})();
