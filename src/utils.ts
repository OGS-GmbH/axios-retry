import { JITTER_TYPES } from "./constants.js";
import {
  type AxiosRetryBackoffType,
  type AxiosRetryOptions,
  type BackoffComputation,
  type JitterType
} from "./types.js";

function withJitter(delayInMilliseconds: number, jitterType: JitterType): number {
  switch (jitterType) {
    case JITTER_TYPES.full: {
      return Math.random() * delayInMilliseconds;
    }
    case JITTER_TYPES.equal: {
      const half = delayInMilliseconds / 2;
      return half + Math.random() * half;
    }
  }
}

const BACKOFF_COMPUTATIONS: Record<AxiosRetryBackoffType, BackoffComputation> = {
  exponential: (attempt, baseDelayInMilliseconds) => (2 ** attempt - 1) * baseDelayInMilliseconds,
  linear: (attempt, baseDelayInMilliseconds) => attempt * baseDelayInMilliseconds,
  static: (_, baseDelayInMilliseconds) => baseDelayInMilliseconds
};

function getDelay(options: AxiosRetryOptions, attempt: number): number {
  const computeDelay = BACKOFF_COMPUTATIONS[options.type];
  const delay = computeDelay(attempt, options.delay);
  const jitter = options.jitter;

  return jitter === undefined ? delay : withJitter(delay, jitter);
}

export { getDelay };
