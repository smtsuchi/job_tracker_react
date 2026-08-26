import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Adds custom jest-dom matchers (toBeInTheDocument, toHaveClass, ...) to Vitest's expect.
// See https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';

// Testing Library only auto-cleans when it detects a Jest-style global afterEach at
// import time, which does not happen reliably under Vitest. Without this, every
// rendered tree stays in document.body and `screen` queries match across tests.
afterEach(() => {
    cleanup();
});
