import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { HeroSection } from '../../src/sections/HeroSection';
import { ThemeProvider } from '../../src/theme/ThemeContext';

describe('HeroSection component', () => {
  const renderHero = () =>
    render(
      <ThemeProvider>
        <HeroSection />
      </ThemeProvider>
    );

  it('renders primary positioning headline', () => {
    renderHero();
    expect(screen.getByText('AI-Accelerated Full-Stack Engineer')).toBeInTheDocument();
  });

  it('renders core skills proof points', () => {
    renderHero();
    expect(
      screen.getByText('Claude Code power user: agents, skills, hooks & MCP')
    ).toBeInTheDocument();
    expect(screen.getByText('Live product: NightCrawler voice game')).toBeInTheDocument();
    expect(screen.getByText('Freelance rate: $25–30/hour')).toBeInTheDocument();
  });

  it('renders View Projects and Download Résumé buttons', () => {
    renderHero();
    expect(screen.getByRole('link', { name: /view projects/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /download résumé/i })).toBeInTheDocument();
  });
});
