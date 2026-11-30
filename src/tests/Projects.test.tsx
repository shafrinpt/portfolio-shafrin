import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '@/components/common/ThemeProvider';
import ProjectDetails from '@/pages/ProjectDetails';
import Projects from '@/pages/Projects';

describe('Projects catalog and case studies', () => {
  it('filters projects by category and search query', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <MemoryRouter>
          <Projects />
        </MemoryRouter>
      </ThemeProvider>,
    );

    expect(screen.getByText('HotBook')).toBeInTheDocument();
    expect(screen.getByText('BlushBay')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /personal projects/i }));
    expect(screen.queryByText('HotBook')).not.toBeInTheDocument();
    expect(screen.getByText('BlushBay')).toBeInTheDocument();
    expect(screen.getByText('Independent Project')).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search projects/i);
    await user.type(searchInput, 'BlushBay');
    expect(screen.getByText('BlushBay')).toBeInTheDocument();
    expect(screen.queryByText('Docsure')).not.toBeInTheDocument();
  });

  it('renders dedicated case study details without fake live URL for DocApp', () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/projects/docapp']}>
          <Routes>
            <Route path="/projects/:slug" element={<ProjectDetails />} />
          </Routes>
        </MemoryRouter>
      </ThemeProvider>,
    );

    expect(screen.getByRole('heading', { name: 'DocApp' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /open live project/i })).not.toBeInTheDocument();
    expect(
      screen.getByText(/public live url is not published for this project/i),
    ).toBeInTheDocument();
  });

  it('renders live link for Tixongo case study', () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/projects/tixongo']}>
          <Routes>
            <Route path="/projects/:slug" element={<ProjectDetails />} />
          </Routes>
        </MemoryRouter>
      </ThemeProvider>,
    );

    const liveLink = screen.getByRole('link', { name: /open live project/i });
    expect(liveLink).toHaveAttribute('href', 'https://tixongo.buyer.lilacinfotech.com/');
  });
});
