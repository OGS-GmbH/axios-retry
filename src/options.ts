import { AXIOS_RETRY_BACKOFF_TYPES } from "./constants.js";
import {
  AXIOS_RETRY_DEFAULT_BACKOFF_TYPE,
  AXIOS_RETRY_DEFAULT_COUNT,
  AXIOS_RETRY_DEFAULT_EXPONENTIAL_DELAY,
  AXIOS_RETRY_DEFAULT_LINEAR_DELAY,
  AXIOS_RETRY_DEFAULT_WHEN
} from "./defaults.js";
import type { AxiosRetryOptions } from "./types.js";

function getOptions(provided?: Partial<AxiosRetryOptions>): AxiosRetryOptions {
  const type = provided?.type ?? AXIOS_RETRY_DEFAULT_BACKOFF_TYPE;

  return {
    type,
    count: provided?.count ?? AXIOS_RETRY_DEFAULT_COUNT,
    delay:
      (provided?.delay ?? type === AXIOS_RETRY_BACKOFF_TYPES.exponential)
        ? AXIOS_RETRY_DEFAULT_EXPONENTIAL_DELAY
        : AXIOS_RETRY_DEFAULT_LINEAR_DELAY,
    when: provided?.when ?? AXIOS_RETRY_DEFAULT_WHEN
  };
}

export { getOptions };
