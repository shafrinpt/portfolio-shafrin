import { render, screen, waitFor } from '@testing-library/react';
import { MotionConfig } from 'framer-motion';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '@/App';
import { ThemeProvider } from '@/components/common/ThemeProvider';

function renderAtRoute(initialPath: string) {
  return render(
    <ThemeProvider>
      <MotionConfig reducedMotion="always">
        <MemoryRouter initialEntries={[initialPath]}>
          <AppRoutes />
        </MemoryRouter>
      </MotionConfig>
    </ThemeProvider>,
  );
}

describe('Portfolio App Integration', () => {
  it('renders home sections with company projects before personal projects and valid resume download', async () => {
    renderAtRoute('/');

    expect(
      await screen.findByRole('heading', {
        name: /building digital experiences that solve real-world problems/i,
      }),
    ).toBeInTheDocument();

    const resumeLinks = screen.getAllByRole('link', { name: /download resume/i });
    expect(resumeLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of resumeLinks) {
      expect(link).toHaveAttribute('href', '/resume/Fathima-Shafrin-PT-Resume.pdf');
      expect(link).toHaveAttribute('download', 'Fathima-Shafrin-PT-Resume.pdf');
    }

    const companyHeading = await screen.findByRole('heading', {
      name: /professional company projects/i,
    });
    const personalHeading = await screen.findByRole('heading', {
      name: /personal projects/i,
    });
    expect(
      companyHeading.compareDocumentPosition(personalHeading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('renders NotFound page for unknown routes', async () => {
    renderAtRoute('/non-existent-route');
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    });
  });
});
