import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Vitest runs without globals here, so React Testing Library's automatic
// cleanup is not registered for us. Without it, every render() would pile
// another copy of the app into the same document and role queries (and
// the axe audit) would see duplicates.
afterEach(() => {
  cleanup();
});
