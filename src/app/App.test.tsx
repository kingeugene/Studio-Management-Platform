import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { App } from './App';

test('app boots to the placeholder page', async () => {
  render(<App />);

  expect(await screen.findByRole('heading', { name: 'Studio management' })).toBeDefined();
});
