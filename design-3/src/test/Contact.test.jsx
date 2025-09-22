import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Contact from '../pages/Contact';
import { describe, it, expect } from 'vitest';

describe('Contact Page', () => {
  it('shows validation errors when submitting an empty form', async () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );

    // Find and click the submit button
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitButton);

    // Check that error messages are displayed
    // Use findAllByText because the state update might be async
    const errorMessages = await screen.findAllByText(/is required/i);

    expect(errorMessages.length).toBeGreaterThan(0);
    expect(screen.getByText('Name is required.')).toBeInTheDocument();
    expect(screen.getByText('Email is required.')).toBeInTheDocument();
    expect(screen.getByText('Message is required.')).toBeInTheDocument();
  });
});
