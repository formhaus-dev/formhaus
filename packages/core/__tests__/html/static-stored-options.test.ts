import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from '../../src/html';
import { form } from './fixtures';

const options = [
  { value: 'old', label: 'Old', disabled: true },
  { value: 'gone', label: 'Gone', disabled: true },
];

const definition = form((['radio', 'multiselect', 'select'] as const).map((type) => ({ key: type, type, label: type, options })));

describe('stored answers on disabled options', () => {
  it.each([false, true])('keeps only the held options enabled, read-only %s', (readOnly) => {
    const markup = renderToStaticMarkup(definition, { values: { radio: 'old', multiselect: ['old'], select: 'old' }, readOnly });
    expect(markup.match(/value="old" (checked|selected)/g)).toHaveLength(3);
    expect(markup).not.toMatch(/(checked|selected) disabled/);
    expect(markup.match(/value="gone"[^>]* disabled/g)).toHaveLength(3);
  });
});
