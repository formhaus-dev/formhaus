import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { FieldOption, FormDefinition } from '@formhaus/core';
import { describe, expect, it } from 'vitest';
import { FormRenderer } from '../src/FormRenderer';

const definition: FormDefinition = {
  formatVersion: '1.8',
  id: 'reloaded-options',
  title: 'Reloaded options',
  submit: { label: 'Submit' },
  fields: [
    { key: 'seats', type: 'text', label: 'Seats' },
    { key: 'plan', type: 'radio', label: 'Plan', optionsFrom: 'plans', optionsDependsOn: ['seats'] },
  ],
};

const plans = ({ seats }: Record<string, unknown>): FieldOption[] => [
  { value: 'starter', label: 'Starter', disabled: seats === '9', description: `Seats: ${seats ?? 'any'}` },
];

describe('FormRenderer reloaded options', () => {
  it('shows a reload that changes only disabled and description', async () => {
    render(<FormRenderer definition={definition} onSubmit={() => {}} optionsProviders={{ plans }} />);
    const radio = () => screen.getByRole('radio', { name: 'Starter' }) as HTMLInputElement;
    await waitFor(() => expect(radio().disabled).toBe(false));
    fireEvent.change(screen.getByRole('textbox', { name: 'Seats' }), { target: { value: '9' } });
    await waitFor(() => expect(radio().disabled).toBe(true));
    expect(screen.getByText('Seats: 9')).toBeDefined();
  });
});
