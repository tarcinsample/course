import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Pricing from '../pages/Pricing';
import { describe, it, expect } from 'vitest';

describe('Pricing Page', () => {
  it('toggles between monthly and annual pricing', () => {
    render(
      <BrowserRouter>
        <Pricing />
      </BrowserRouter>
    );

    // Initially, should show monthly price for Pro plan
    expect(screen.getByText('$12')).toBeInTheDocument();
    expect(screen.queryByText('$120')).not.toBeInTheDocument();

    // Find the toggle switch
    const toggle = screen.getByRole('switch');

    // Click the toggle
    fireEvent.click(toggle);

    // Now, should show annual price for Pro plan and hide monthly
    expect(screen.getByText('$120')).toBeInTheDocument();
    expect(screen.queryByText('$12')).not.toBeInTheDocument();

    // Check for the discount badge
    expect(screen.getByText('Save 20%')).toBeInTheDocument();
  });
});
