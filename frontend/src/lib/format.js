export const ms = (v) => {
  if (v == null) return "—";

  if (v < 1) {
    return `${(v * 1000).toFixed(0)}μs`;
  }

  if (v < 1000) {
    return `${v.toFixed(1)}ms`;
  }

  return `${(v / 1000).toFixed(2)}s`;
};

export const kb = (v) => {
  if (v == null) return "—";

  if (v < 1024) {
    return `${v.toFixed(1)} KB`;
  }

  return `${(v / 1024).toFixed(2)} MB`;
};

export const signalColor = (score) => {
  if (score >= 75) return "var(--fast)";
  if (score >= 40) return "var(--warn)";
  return "var(--slow)";
};

export const signalLabel = (score) => {
  if (score >= 75) return "FAST";
  if (score >= 40) return "AVG";
  return "SLOW";
};