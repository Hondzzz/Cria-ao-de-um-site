/*
  js/contato.js
  - Validação do formulário
  - Feedback visual sucesso/erro
  - Persistência de mensagens em localStorage
  - Painel com últimos registros
*/

(function () {
  const KEY = 'phonevault:messages';

  function loadMessages() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  function saveMessage(msg) {
    const list = loadMessages();
    list.unshift(msg);
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 20)));
  }

  function formatNow() {
    try {
      return new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short'
      }).format(new Date());
    } catch {
      return new Date().toLocaleString('pt-BR');
    }
  }

  function setFieldState(inputEl, errEl, ok, message) {
    if (!inputEl) return;
    if (!errEl) return;

    inputEl.setAttribute('aria-invalid', ok ? 'false' : 'true');

    if (!ok) {
      errEl.textContent = message || '';
    } else {
      errEl.textContent = '';
    }
  }

  function isValidEmail(email) {
    // validação simples e suficiente para front-end
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validate(form) {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    const errName = document.getElementById('err-name');
    const errEmail = document.getElementById('err-email');
    const errMessage = document.getElementById('err-message');

    let ok = true;

    const nameVal = name.value.trim();
    if (nameVal.length < 3) {
      ok = false;
      setFieldState(name, errName, false, 'Informe seu nome (mín. 3 caracteres).');
    } else {
      setFieldState(name, errName, true, '');
    }

    const emailVal = email.value.trim();
    if (!isValidEmail(emailVal)) {
      ok = false;
      setFieldState(email, errEmail, false, 'Informe um e-mail válido.');
    } else {
      setFieldState(email, errEmail, true, '');
    }

    const msgVal = message.value.trim();
    if (msgVal.length < 10) {
      ok = false;
      setFieldState(message, errMessage, false, 'Sua mensagem deve ter pelo menos 10 caracteres.');
    } else {
      setFieldState(message, errMessage, true, '');
    }

    return ok;
  }

  function renderMessages() {
    const root = document.getElementById('messagesList');
    if (!root) return;

    const list = loadMessages();

    if (!list.length) {
      root.innerHTML = '<div class="message-card">Nenhum registro ainda.</div>';
      return;
    }

    root.innerHTML = list
      .slice(0, 10)
      .map((m) => {
        return `
          <div class="message-card">
            <div class="message-meta">
              <span>📅 ${m.createdAt}</span>
              <span>${m.subject || 'Sem assunto'}</span>
            </div>
            <div class="message-subject">${m.name}</div>
            <div class="message-text">${escapeHtml(m.message)}</div>
          </div>
        `;
      })
      .join('');
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '<')
      .replaceAll('>', '>')
      .replaceAll('"', '"')
      .replaceAll("'", '&#039;');
  }

  function initContact() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const feedback = document.getElementById('formFeedback');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.textContent = '';

      const ok = validate(form);

      if (!ok) {
        feedback.textContent = 'Revise os campos destacados para enviar.';
        feedback.style.borderColor = 'rgba(255,107,53,0.6)';
        feedback.style.color = '#FFB39B';
        return;
      }

      const payload = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value.trim(),
        createdAt: formatNow()
      };

      saveMessage(payload);
      renderMessages();

      feedback.textContent = 'Mensagem enviada com sucesso!';
      feedback.style.borderColor = 'rgba(0,212,255,0.45)';
      feedback.style.color = 'rgba(0,212,255,0.95)';

      form.reset();

      // limpa estados
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const messageEl = document.getElementById('message');
      const errName = document.getElementById('err-name');
      const errEmail = document.getElementById('err-email');
      const errMessage = document.getElementById('err-message');
      if (name) name.setAttribute('aria-invalid', 'false');
      if (email) email.setAttribute('aria-invalid', 'false');
      if (messageEl) messageEl.setAttribute('aria-invalid', 'false');
      if (errName) errName.textContent = '';
      if (errEmail) errEmail.textContent = '';
      if (errMessage) errMessage.textContent = '';
    });

    // Render inicial
    renderMessages();
  }

  window.initContact = initContact;
})();

