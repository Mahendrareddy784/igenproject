document.addEventListener('DOMContentLoaded', () => {
  const orderBtn = document.querySelector('.btn');
  const form = document.querySelector('#contact form');
  const nameInput = document.querySelector('#Name');
  const searchInput = document.querySelector('#home input[type="text"]');

  function showMessage(msg) {
    const el = document.createElement('div');
    el.textContent = msg;
    Object.assign(el.style, {
      position: 'fixed',
      bottom: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(0,0,0,0.85)',
      color: 'white',
      padding: '10px 14px',
      borderRadius: '8px',
      zIndex: 10000,
      fontSize: '14px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
    });
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  if (orderBtn) {
    orderBtn.addEventListener('click', () => {
      showMessage('Thanks! Your order is being processed.');
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new URLSearchParams(new FormData(form));
      try {
        const res = await fetch('http://localhost:8080/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: data.toString(),
        });
        if (res.ok) {
          let payload;
          try { payload = await res.json(); } catch(_) { payload = { message: 'Submitted' }; }
          showMessage(payload.message || 'Submitted successfully');
          form.reset();
        } else {
          showMessage('Server error: ' + res.status);
        }
      } catch (err) {
        showMessage('Network error — is the Java server running?');
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const q = searchInput.value.trim();
        if (q) showMessage(`Searching for: ${q}`);
        else showMessage('Please enter a search term');
      }
    });
  }
});
