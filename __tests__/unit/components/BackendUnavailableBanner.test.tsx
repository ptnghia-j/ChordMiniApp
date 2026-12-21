import React from 'react';
import { render, screen } from '@testing-library/react';
import BackendUnavailableBanner from '@/components/homepage/BackendUnavailableBanner';

describe('BackendUnavailableBanner', () => {
  it('renders the backend unavailable notice with budget/resource details and helpful links', () => {
    render(<BackendUnavailableBanner />);

    const banner = screen.getByRole('status');
    expect(banner).toBeInTheDocument();
    expect(banner).toHaveAttribute('id', 'backend-unavailable-banner');
    expect(screen.getByText(/Website backend is no longer available/i)).toBeInTheDocument();
    expect(
      screen.getByText(/running out of resources and budget/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/no new songs can be analyzed online/i),
    ).toBeInTheDocument();

    const recentAnalysesLink = screen.getByRole('link', {
      name: /previously analyzed songs below/i,
    });
    expect(recentAnalysesLink).toHaveAttribute('href', '#recent-analyses');

    const githubLink = screen.getByRole('link', {
      name: /GitHub repository/i,
    });
    expect(githubLink).toHaveAttribute(
      'href',
      'https://github.com/ptnghia-j/ChordMiniApp',
    );
  });
});
