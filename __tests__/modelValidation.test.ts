import { describe, it, expect, vi, afterEach } from 'vitest';
import { validateModelName, filterValidModels, resolveModel } from '../src/utils/modelValidation.js';

describe('validateModelName', () => {
  it('accepts valid model names', () => {
    expect(validateModelName('openai/gpt-4o-mini')).toBe(true);
    expect(validateModelName('google/gemini-2.5-flash')).toBe(true);
    expect(validateModelName('x-ai/grok-4-fast:free')).toBe(true);
    expect(validateModelName('anthropic/claude-3.5-sonnet')).toBe(true);
    expect(validateModelName('mistralai/mistral-7b-instruct')).toBe(true);
  });

  it('rejects model names without a slash', () => {
    expect(validateModelName('gpt-4o-mini')).toBe(false);
    expect(validateModelName('gemini')).toBe(false);
  });

  it('rejects model names with uppercase letters', () => {
    expect(validateModelName('OpenAI/gpt-4o-mini')).toBe(false);
    expect(validateModelName('openai/GPT-4o-mini')).toBe(false);
  });

  it('rejects empty strings', () => {
    expect(validateModelName('')).toBe(false);
  });

  it('rejects model names with multiple slashes', () => {
    expect(validateModelName('a/b/c')).toBe(false);
  });

  it('rejects model names with spaces', () => {
    expect(validateModelName('openai/gpt 4o')).toBe(false);
  });
});

describe('filterValidModels', () => {
  const defaults = ['openai/gpt-4o-mini'];

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns valid models from a mixed array', () => {
    const result = filterValidModels(['openai/gpt-4o-mini', 'INVALID', 'google/gemini-2.5-flash'], defaults);
    expect(result).toEqual(['openai/gpt-4o-mini', 'google/gemini-2.5-flash']);
  });

  it('falls back to defaults when all models are invalid', () => {
    const result = filterValidModels(['INVALID', 'also-bad'], defaults);
    expect(result).toEqual(defaults);
  });

  it('returns the original array when all models are valid', () => {
    const models = ['openai/gpt-4o-mini', 'google/gemini-2.5-flash'];
    const result = filterValidModels(models, defaults);
    expect(result).toEqual(models);
  });

  it('falls back to defaults for an empty array', () => {
    const result = filterValidModels([], defaults);
    expect(result).toEqual(defaults);
  });
});

describe('resolveModel', () => {
  const defaultModel = 'openai/gpt-4o-mini';

  it('returns the model when it is valid', () => {
    expect(resolveModel('google/gemini-2.5-flash', defaultModel)).toBe('google/gemini-2.5-flash');
  });

  it('returns the default when model is undefined', () => {
    expect(resolveModel(undefined, defaultModel)).toBe(defaultModel);
  });

  it('returns the default when model is invalid', () => {
    expect(resolveModel('INVALID', defaultModel)).toBe(defaultModel);
  });

  it('returns the default when model is an empty string', () => {
    expect(resolveModel('', defaultModel)).toBe(defaultModel);
  });
});
