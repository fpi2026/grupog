/**
 * Contact form states. A successful state is only shown when the configured
 * endpoint accepts the inquiry.
 */
export function initForms() {
  document.querySelectorAll<HTMLFormElement>('[data-form]').forEach((form) => {
    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const label = btn.querySelector<HTMLElement>('.submit__label')!;
    const set = (state: 'idle' | 'loading' | 'success' | 'error') => {
      btn.dataset.state = state;
      label.textContent = state === 'success' ? label.dataset.labelSuccess! : state === 'error' ? label.dataset.labelError! : label.dataset.labelIdle!;
    };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (btn.dataset.state === 'loading') return;
      set('loading');
      try {
        if (form.getAttribute('action')) {
          const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
          if (!res.ok) throw new Error(String(res.status));
        } else throw new Error('No form endpoint configured');
        set('success');
        form.reset();
      } catch {
        set('error');
      }
      setTimeout(() => set('idle'), 4000);
    });
  });
}
