// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PRESETS } from '../types';
import type { Preset } from '../types';
import { mmToPx } from '../utils/calculator';
import { usePluginState } from './usePluginState';

afterEach(cleanup);

describe('preset proportions', () => {
  it.each(Object.keys(PRESETS) as Exclude<Preset, null>[])('keeps the selected %s proportions when resizing', preset => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handlePresetClick(preset));
    const width = Number(result.current.width);
    const height = Number(result.current.height);

    act(() => result.current.handleWidthChange(String(width * 2)));
    expect(Number(result.current.height)).toBe(height * 2);

    act(() => result.current.handleHeightChange(String(height * 3)));
    expect(Number(result.current.width)).toBe(width * 3);
  });

  it('updates the selected proportions after an orientation change', () => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handlePresetClick('BC_STD'));
    act(() => result.current.handleOrientationToggle('portrait'));
    act(() => result.current.handleWidthChange('100'));
    expect(result.current.height).toBe('180');
  });
});

describe('booklet result dimensions', () => {
  const booklets = Object.entries(PRESETS)
    .filter(([, config]) => config.category === 'BOOKLETS')
    .map(([preset]) => preset as Exclude<Preset, null>);

  it.each(booklets)('shows the size of one side of %s', preset => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handlePresetClick(preset));
    act(() => result.current.setDpi('96'));
    expect(result.current.facingPages).toBe(true);
    expect(result.current.netW).toBeCloseTo(mmToPx(297, 96));
    expect(result.current.netH).toBeCloseTo(mmToPx(210, 96));
    expect(result.current.grossW).toBeCloseTo(mmToPx(307, 96));
    expect(result.current.grossH).toBeCloseTo(mmToPx(220, 96));

    act(() => result.current.handleFacingPagesChange(false));
    expect(result.current.netW).toBeCloseTo(mmToPx(297, 96));
  });

  it('continues to show the full width of a regular facing spread', () => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handlePresetClick('BROCHURE_A4'));
    expect(result.current.netW).toBeCloseTo(mmToPx(420, 72));
    expect(result.current.grossW).toBeCloseTo(mmToPx(430, 72));
  });
});

describe('category changes', () => {
  it.each(['BOOKLET_HALF', 'BROCHURE_A4'] as const)('resets automatic facing pages and page count after %s, retaining DPI', preset => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.setDpi('150'));
    act(() => result.current.handlePresetClick(preset));
    act(() => result.current.handlePresetClick('BC_STD'));
    expect(result.current.facingPages).toBe(false);
    expect(result.current.pagesCount).toBe('1');
    expect(result.current.dpi).toBe('150');
  });

  it('clears the single cover setting but preserves a manually chosen page count', () => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handlePresetClick('BROCHURE_A4'));
    act(() => result.current.handleFirstPageSingleChange(true));
    act(() => result.current.handlePagesCountChange('8'));
    act(() => result.current.handlePresetClick('A4'));
    expect(result.current.facingPages).toBe(false);
    expect(result.current.firstPageSingle).toBe(false);
    expect(result.current.pagesCount).toBe('8');
  });

  it('clears a manually enabled spread when entering another ordinary category', () => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handleFacingPagesChange(true));
    act(() => result.current.handlePresetClick('FLYER_A5'));
    expect(result.current.facingPages).toBe(false);
  });

  it('preserves the manual spread and cover settings within the same category', () => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handleFacingPagesChange(true));
    act(() => result.current.handleFirstPageSingleChange(true));
    act(() => result.current.handlePresetClick('A5'));
    expect(result.current.facingPages).toBe(true);
    expect(result.current.firstPageSingle).toBe(true);
  });

  it.each([
    ['A4', 'A5'],
    ['BROCHURE_A4', 'BROCHURE_A5'],
  ] as const)('preserves spread, cover, page count and DPI after a custom size in %s', (previous, next) => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handlePresetClick(previous));
    act(() => result.current.setDpi('150'));
    act(() => result.current.handleFacingPagesChange(true));
    act(() => result.current.handleFirstPageSingleChange(true));
    act(() => result.current.handleWidthChange('220'));
    expect(result.current.preset).toBeNull();

    act(() => result.current.handlePresetClick(next));
    expect(result.current.facingPages).toBe(true);
    expect(result.current.firstPageSingle).toBe(true);
    expect(result.current.pagesCount).toBe('3');
    expect(result.current.dpi).toBe('150');
  });

  it('preserves a disabled booklet spread after entering a custom size', () => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handlePresetClick('BOOKLET_HALF'));
    act(() => result.current.handleFacingPagesChange(false));
    act(() => result.current.handleWidthChange('300'));
    expect(result.current.preset).toBeNull();

    act(() => result.current.handlePresetClick('BOOKLET_TRI'));
    expect(result.current.facingPages).toBe(false);
    expect(result.current.pagesCount).toBe('1');
  });

  it('remembers an auto-detected category when subsequent dimensions are custom', () => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.toggleLink());
    act(() => result.current.handleWidthChange('90'));
    act(() => result.current.handleHeightChange('50'));
    expect(result.current.preset).toBe('BC_STD');
    act(() => result.current.handleFacingPagesChange(true));
    act(() => result.current.handleWidthChange('91'));
    expect(result.current.preset).toBeNull();

    act(() => result.current.handlePresetClick('BC_EURO'));
    expect(result.current.facingPages).toBe(true);
    expect(result.current.pagesCount).toBe('2');
  });

  it('still resets spread and cover settings when leaving a category after a custom size', () => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handleFacingPagesChange(true));
    act(() => result.current.handleFirstPageSingleChange(true));
    act(() => result.current.handleWidthChange('220'));
    expect(result.current.preset).toBeNull();

    act(() => result.current.handlePresetClick('BC_STD'));
    expect(result.current.facingPages).toBe(false);
    expect(result.current.firstPageSingle).toBe(false);
    expect(result.current.pagesCount).toBe('1');
  });

  it.each([
    ['BOOKLET_HALF', 'BOOKLET_TRI'],
    ['BROCHURE_A4', 'BROCHURE_A5'],
  ] as const)('preserves a manually disabled spread when switching from %s to %s', (previous, next) => {
    const { result } = renderHook(usePluginState);
    act(() => result.current.handlePresetClick(previous));
    act(() => result.current.handleFacingPagesChange(false));
    const pagesCount = result.current.pagesCount;
    act(() => result.current.handlePresetClick(next));
    expect(result.current.facingPages).toBe(false);
    expect(result.current.pagesCount).toBe(pagesCount);
  });
});
