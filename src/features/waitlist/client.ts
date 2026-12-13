/**
 * Browser side of the waitlist form: sends it as JSON and shows the result.
 * Validation messages come from the server, so there is one set of rules.
 */
type ApiResult = { ok: boolean; status: string; message?: string };

const MESSAGES: Record<string, string> = {
  joined: 'You’re on the list. We’ll email you when Sterling is ready.',
  'already-joined': 'You’re already on the list. We’ll be in touch.',
};

export function initWaitlistForms(): void {
  document.querySelectorAll<HTMLFormElement>('[data-waitlist-form]').forEach((form) => {
    if (form.dataset.ready) return;
    form.dataset.ready = 'true';

    const status = form.querySelector<HTMLElement>('[data-waitlist-status]');
    const email = form.querySelector<HTMLInputElement>('input[name="email"]');
    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');

    const show = (text: string, tone: 'error' | 'success' | 'neutral') => {
      if (!status) return;
      status.textContent = text;
      status.dataset.tone = tone;
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      submit?.setAttribute('disabled', '');
      email?.removeAttribute('aria-invalid');
      show('Adding you…', 'neutral');

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: String(data.get('email') ?? ''),
            isStudent: data.get('isStudent') === 'on',
            website: String(data.get('website') ?? ''),
          }),
        });
        const result = (await res.json()) as ApiResult;
        if (result.ok) {
          show(MESSAGES[result.status] ?? MESSAGES.joined, 'success');
          form.reset();
        } else {
          if (result.status === 'invalid') email?.setAttribute('aria-invalid', 'true');
          show(result.message ?? 'Something went wrong. Try again.', 'error');
          email?.focus();
        }
      } catch {
        show('We couldn’t reach Sterling. Check your connection and try again.', 'error');
      } finally {
        submit?.removeAttribute('disabled');
      }
    });
  });
}
