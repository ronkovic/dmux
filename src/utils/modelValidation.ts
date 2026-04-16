const MODEL_NAME_RE = /^[a-z0-9-]+\/[a-z0-9._:-]+$/;

export function validateModelName(model: string): boolean {
  return MODEL_NAME_RE.test(model);
}

export function filterValidModels(models: string[], defaults: string[]): string[] {
  const valid = models.filter((m) => {
    if (validateModelName(m)) return true;
    process.stderr.write(`dmux: invalid model name "${m}" — must be provider/model-name (e.g. openai/gpt-4o-mini)\n`);
    return false;
  });
  return valid.length > 0 ? valid : defaults;
}

export function resolveModel(model: string | undefined, defaultModel: string): string {
  if (!model) return defaultModel;
  if (validateModelName(model)) return model;
  process.stderr.write(`dmux: invalid model name "${model}" — must be provider/model-name (e.g. openai/gpt-4o-mini)\n`);
  return defaultModel;
}
