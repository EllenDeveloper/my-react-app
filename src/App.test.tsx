import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('shows the example person', () => {
    render(<App />);

    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('Mustermann');
  });
});
