import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ColorPicker, { DEFAULT_COLORS } from './ColorPicker';

describe('ColorPicker', () => {
    it('renders a swatch per color', () => {
        render(<ColorPicker onChange={() => {}} />);
        expect(screen.getAllByRole('button')).toHaveLength(DEFAULT_COLORS.length);
    });

    it('reports the picked color as { hex }, matching react-color', async () => {
        const onChange = vi.fn();
        render(<ColorPicker onChange={onChange} />);
        await userEvent.click(screen.getByLabelText('#2196f3'));
        expect(onChange).toHaveBeenCalledWith({ hex: '#2196f3' });
    });

    it('marks the current color as selected', () => {
        render(<ColorPicker color={{ hex: '#4caf50' }} onChange={() => {}} />);
        expect(screen.getByLabelText('#4caf50')).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getByLabelText('#f44336')).toHaveAttribute('aria-pressed', 'false');
    });
});
