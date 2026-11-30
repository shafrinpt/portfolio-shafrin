import type { ContactSubmissionPayload, ContactSubmissionResult } from '@/types/portfolio';

const DEFAULT_ENDPOINT = '/api/contact';

export async function submitContactMessage(
  payload: ContactSubmissionPayload,
): Promise<ContactSubmissionResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || DEFAULT_ENDPOINT;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? ((await response.json()) as { message?: string; error?: string })
    : {};

  if (!response.ok) {
    throw new Error(
      data.error ||
        data.message ||
        'Unable to send your message right now. Please email fathimaptsh@gmail.com directly.',
    );
  }

  return {
    ok: true,
    message: data.message || 'Thank you! Your message has been sent successfully.',
    deliveryMode: 'server',
  };
}
