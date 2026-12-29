import type { FormDefinition } from '@formhaus/core';
import { parseFormData, renderToStaticMarkup } from '@formhaus/core/html';
import { validateSubmission } from '@formhaus/core/server';
import { describe, expect, it } from 'vitest';

const options = [
  { value: 'old', label: 'Old', disabled: true },
  { value: 'new', label: 'New' },
];

const definition: FormDefinition = {
  formatVersion: '1.8',
  id: 'edit',
  title: 'Edit',
  submit: { label: 'Save' },
  fields: (['radio', 'multiselect', 'select'] as const).map((type) => ({
    key: type,
    type,
    label: type,
    options,
    validation: { required: true },
  })),
};

const stored = { radio: 'old', multiselect: ['old', 'new'], select: 'old' };

function edit(): HTMLFormElement {
  document.body.innerHTML = renderToStaticMarkup(definition, { values: stored });
  return document.querySelector('form')!;
}

describe('static markup posts stored answers on disabled options', () => {
  it('sends an untouched edit form back as stored', () => {
    const values = parseFormData(definition, new FormData(edit()));
    expect(values).toEqual(stored);
    expect(validateSubmission(definition, values, { previousValues: stored }).errors).toEqual({});
  });

  it('sends one value per single choice after another option is picked', () => {
    const form = edit();
    form.querySelector<HTMLInputElement>('input[name="radio"][value="new"]')!.checked = true;
    form.querySelector('select')!.value = 'new';
    const data = new FormData(form);
    expect(data.getAll('radio')).toEqual(['new']);
    expect(data.getAll('select')).toEqual(['new']);
  });
});
