import { describe, expect, it } from 'vitest';
import { toggleEventType } from './toggleEventType.ts';

describe('toggleEventType', () => {
  it('adds a type that is not selected', () => {
    expect(toggleEventType(['a'], 'b')).toEqual(['a', 'b']);
  });

  it('removes a type that is selected', () => {
    expect(toggleEventType(['a', 'b'], 'a')).toEqual(['b']);
  });

  it('does not change the input', () => {
    const selected = ['a'];
    toggleEventType(selected, 'b');
    expect(selected).toEqual(['a']);
  });
});
