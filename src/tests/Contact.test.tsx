import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Contact } from '@/components/sections/Contact';

describe('Contact form validation and submission', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows validation messages for empty submission', async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a subject/i)).toBeInTheDocument();
    expect(screen.getByText(/please share at least 10 characters/i)).toBeInTheDocument();
  });

  it('submits valid contact form data to /api/contact', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ message: 'Thank you! Your message has been sent.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    render(<Contact />);

    await user.type(screen.getByLabelText(/^name$/i), 'Recruiter Name');
    await user.type(screen.getByLabelText(/^email$/i), 'recruiter@example.com');
    await user.type(screen.getByLabelText(/^subject$/i), 'Full-Stack Engineer Role');
    await user.type(
      screen.getByLabelText(/^message$/i),
      'We would love to schedule an engineering interview next week.',
    );

    await user.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    expect(await screen.findByRole('status')).toHaveTextContent(
      /thank you! your message has been sent/i,
    );
  });
});
