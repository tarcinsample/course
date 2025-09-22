import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Header from '../components/Header';
import { describe, it, expect } from 'vitest';

describe('Header Component', () => {
  it('renders navigation links and signup button', () => {
    render(
      <BrowserRouter>
        <Header theme="light" toggleTheme={() => {}} openModal={() => {}} />
      </BrowserRouter>
    );

    // Check for logo/brand name
    expect(screen.getByText('Code Asthram')).toBeInTheDocument();

    // Check for navigation links
    expect(screen.getByText('Features')).toBeInTheDocument();
    expect(screen.getByText('Pricing')).toBeInTheDocument();
    expect(screen.getByText('Demo')).toBeInTheDocument();
    expect(screen.getByText('FAQ')).toBeInTheDocument();

    // Check for the main CTA
    expect(screen.getByText('Sign Up')).toBeInTheDocument();
  });
});
