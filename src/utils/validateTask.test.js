import { describe, expect, it } from 'vitest';
import { toTaskPayload, validateTask } from './validateTask.js';

const structures = [{ id: 'str-1' }];
const valid = {
  structureId: 'str-1',
  purpose: 'Побудувати платформу ферми',
  durationHours: '3',
  needsHelp: false,
};
const check = (changes) => validateTask({ ...valid, ...changes }, structures);

describe('validateTask', () => {
  it('не повертає помилок для коректних даних', () => {
    expect(check({})).toEqual({});
  });

  it('відхиляє опис, коротший за 10 символів після trim', () => {
    expect(check({ purpose: '   коротко      ' }).purpose).toContain('занадто короткий');
  });

  it('відхиляє тривалість поза межами 1–8 та дробові значення', () => {
    for (const durationHours of ['0', '9', '2.5']) {
      expect(check({ durationHours }).durationHours).toContain('від 1 до 8');
    }
  });

  it('вимагає напарника лише для тривалості понад 4 години', () => {
    expect(check({ durationHours: '4' }).needsHelp).toBeUndefined();
    expect(check({ durationHours: '5' }).needsHelp).toContain('понад 4 години');
    expect(check({ durationHours: '5', needsHelp: true })).toEqual({});
  });

  it('відхиляє споруду, якої немає в каталозі', () => {
    expect(check({ structureId: 'str-99' }).structureId).toBe('Обрана споруда не існує в каталозі');
  });
});

describe('toTaskPayload', () => {
  it('обрізає пробіли та перетворює тривалість на число', () => {
    expect(toTaskPayload({ ...valid, purpose: '  Побудувати міст  ' })).toEqual({
      structureId: 'str-1',
      purpose: 'Побудувати міст',
      durationHours: 3,
      needsHelp: false,
    });
  });
});
