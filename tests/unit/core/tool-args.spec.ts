import { normalizeToolArgs } from '../../../src/core/tool-args';

describe('normalizeToolArgs', () => {
  it('returns {} for undefined or null', () => {
    expect(normalizeToolArgs('t', undefined)).toEqual({});
    expect(normalizeToolArgs('t', null)).toEqual({});
  });
  it('passes a plain object through', () => {
    const a = { id: 1 };
    expect(normalizeToolArgs('t', a)).toBe(a);
  });
  it.each([[[1]], ['x'], [5], [true]])('rejects non-object %p with tool name', (bad) => {
    expect(() => normalizeToolArgs('maximo_x', bad)).toThrow(/maximo_x.*arguments must be an object/);
  });
});
