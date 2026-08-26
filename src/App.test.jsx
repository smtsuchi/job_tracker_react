import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const renderAt = (path) =>
    render(
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>
    );

describe('App routing', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it('lazy-loads the landing page for a signed-out visitor', async () => {
        renderAt('/');
        expect(
            await screen.findByRole('heading', { name: /organize your job search/i })
        ).toBeInTheDocument();
    });

    it('lazy-loads the auth route, motion animations included', async () => {
        const { container } = renderAt('/connect');
        // #username/#password only exist inside the Auth view, which is the chunk
        // that carries `motion/react`. That chunk is big enough that importing it
        // under jsdom can exceed waitFor's 1s default, hence the raised timeout.
        await waitFor(
            () => expect(container.querySelector('#username')).toBeInTheDocument(),
            { timeout: 5000 }
        );
        expect(container.querySelector('#password')).toBeInTheDocument();
    });

    it('lazy-loads the tracker for a signed-in user', async () => {
        localStorage.setItem('tracker_user', JSON.stringify({ token: 'test-token' }));
        renderAt('/');
        expect(await screen.findByText(/wishlist/i)).toBeInTheDocument();
    });
});
