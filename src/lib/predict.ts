import model from "@/data/model.json";

export const FEATURES: string[] = model.features;
export const CLASSES: string[] = model.classes;
export const MODEL_NAME: string = model.model_name;

const THETA = model.theta as number[][];
const VAR = model.var as number[][];
const PRIOR = model.class_prior as number[];

export type Prediction = { disease: string; probability: number };

/** Gaussian Naive Bayes inference, mirroring sklearn's GaussianNB.predict_proba. */
export function predict(vector: number[]): Prediction[] {
  const jointLogLikelihood = PRIOR.map((prior, c) => {
    let logProb = Math.log(prior);
    const theta = THETA[c] ?? [];
    const variances = VAR[c] ?? [];
    for (let f = 0; f < vector.length; f++) {
      const variance = variances[f] ?? 1e-9;
      const diff = (vector[f] ?? 0) - (theta[f] ?? 0);
      logProb += -0.5 * (Math.log(2 * Math.PI * variance) + (diff * diff) / variance);
    }
    return logProb;
  });

  const max = Math.max(...jointLogLikelihood);
  const exps = jointLogLikelihood.map((l) => Math.exp(l - max));
  const sum = exps.reduce((a, b) => a + b, 0);

  return CLASSES.map((disease, i) => ({ disease, probability: (exps[i] ?? 0) / sum }))
    .sort((a, b) => b.probability - a.probability);
}

export function toVector(selected: Set<string>): number[] {
  return FEATURES.map((f) => (selected.has(f) ? 1 : 0));
}

export function labelOf(feature: string): string {
  return feature.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
