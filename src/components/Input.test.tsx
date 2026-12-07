// @vitest-environment jsdom
import { useState } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { Input } from './Input';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function NumericField() {
  const [value, setValue] = useState('5');
  return <Input label="Bleeds" value={value} onChange={setValue} />;
}

function renderPlugin(category?: string) {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    disconnect() {}
  });
  const view = render(<App />);
  if (category) {
    fireEvent.click(view.getByRole('button', { name: 'ISO A Sizes' }));
    fireEvent.click(view.getByRole('option', { name: category }));
  }
  return view;
}

describe('numeric inputs', () => {
  it('rejects negative values and keeps fractional measurements and zero usable', () => {
    const view = render(<NumericField />);
    const input = view.getByRole('spinbutton') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '-5' } });
    expect(input.value).toBe('5');
    fireEvent.change(input, { target: { value: '0.5' } });
    expect(input.value).toBe('0.5');
    expect(input.validity.valid).toBe(true);
    fireEvent.change(input, { target: { value: '0' } });
    expect(input.value).toBe('0');
    fireEvent.change(input, { target: { value: '-0.5' } });
    expect(input.value).toBe('0');
  });

  it.each([
    ['ordinary pages', undefined, 7, false],
    ['booklets', 'Booklets', 8, true],
    ['brochures', 'Brochures', 13, true],
    ['single brochure pages', 'Brochures', 13, false],
  ] as const)('rejects negatives in every enabled field for %s', (_, category, count, facingPages) => {
    const view = renderPlugin(category);
    if (category === 'Brochures' && !facingPages) {
      fireEvent.click(view.getByRole('checkbox', { name: 'Facing Pages' }));
    }
    const inputs = view.getAllByRole('spinbutton') as HTMLInputElement[];
    expect(inputs).toHaveLength(count);
    for (const input of inputs.filter(input => !input.disabled)) {
      const previous = input.value;
      expect(Number(input.min)).toBeGreaterThanOrEqual(0);
      fireEvent.change(input, { target: { value: '-5' } });
      expect(input.value).toBe(previous);
    }
  });

  it('keeps page count between 1 and 100 and only accepts integers', () => {
    const view = renderPlugin();
    const count = view.getAllByRole('spinbutton')[5] as HTMLInputElement;
    expect(count.min).toBe('1');
    expect(count.max).toBe('100');
    expect(count.step).toBe('1');
    for (const value of ['-2', '0', '101', '2.5']) {
      fireEvent.change(count, { target: { value } });
      expect(count.value).toBe('1');
    }
    fireEvent.change(count, { target: { value: '100' } });
    expect(count.value).toBe('100');
    fireEvent.change(count, { target: { value: '' } });
    fireEvent.blur(count);
    expect(count.value).toBe('1');
  });

  it('disables the booklet page count and the inside bleed of facing brochures', () => {
    const booklet = renderPlugin('Booklets');
    expect((booklet.getAllByRole('spinbutton')[6] as HTMLInputElement).disabled).toBe(true);
    booklet.unmount();
    const brochure = renderPlugin('Brochures');
    expect((brochure.getAllByRole('spinbutton')[4] as HTMLInputElement).disabled).toBe(true);
  });
});
