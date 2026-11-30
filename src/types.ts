import type { AxiosError, AxiosResponse } from "axios";

const JITTER_TYPES = {
  /**
   * Random Value between zero and the Current backoff delay
   */
  full: "full",
  /**
   * Half the current backoff delay plus a random value between zero and the other half.
   */
  equal: "equal"
} as const;

type JitterType = (typeof JITTER_TYPES)[keyof typeof JITTER_TYPES];

/**
 * Lifecycle for retries
 *
 * @since 1.0.0
 * @author Simon Kovtyk
 * @category Types
 */
type AxiosRetryEvents = {
  /**
   * Whenever a retry will happen
   *
   * @since 1.0.0
   * @author Simon Kovtyk
   */
  onRetry: (attempts: number, error?: AxiosError, response?: AxiosResponse) => void;
  /**
   * If a retry fails for some reason
   *
   * @since 1.0.0
   * @author Simon Kovtyk
   */
  onRetryFailed: (attempts: number, error: AxiosError) => void;
  /**
   * If the last retry is called
   *
   * @since 1.0.0
   * @author Simon Kovtyk
   */
  onMaxRetry: (attempts: number, error?: AxiosError, response?: AxiosResponse) => void;
  /**
   * If a retry was called but exceeds the retry count
   *
   * @since 1.0.0
   * @author Simon Kovtyk
   */
  onMaxRetryExceeded: (attempts: number, error?: AxiosError, response?: AxiosResponse) => void;
};

/**
 * A simple function to determine based on a HTTP response code if a retry will be made.
 * @param response - Previous HTTP response
 * @returns If a retry should be made
 *
 * @since 1.0.0
 * @author Simon Kovtyk
 * @category Types
 */
type AxiosRetryWhenFn = (response: AxiosResponse) => boolean;

const AXIOS_RETRY_BACKOFF_TYPES = {
  /** Increases the backoff delay by a fixed amount with each retry. */
  linear: "linear",
  /** Doubles the backoff delay with each retry. */
  exponential: "exponential",
  /** Delay stays the same for each Attempt */
  static: "static"
} as const;

/**
 * Available strategies for retrying
 *
 * @since 1.0.0
 * @author Simon Kovtyk
 * @category Types
 */
type AxiosRetryBackoffType =
  (typeof AXIOS_RETRY_BACKOFF_TYPES)[keyof typeof AXIOS_RETRY_BACKOFF_TYPES];

type BackoffComputation = (attempt: number, baseDelayInMilliseconds: number) => number;

/**
 * Options to configure the retry behavior
 *
 * @since 1.0.0
 * @author Simon Kovtyk
 * @category Types
 */
type AxiosRetryOptions = {
  /**
   * Check {@link AxiosRetryBackoffType}
   */
  type: AxiosRetryBackoffType;
  /**
   * Max count of retries, that'll be made
   * @default `3`
   *
   * @since 1.0.0
   * @author Simon Kovtyk
   */
  count: number;
  /**
   * Strategy by which the delay gets randomized to prevent thundering-herd-problem
   *
   * @since 1.2.0
   * @author Ian Wenneckers
   */
  jitter?: JitterType;
  /**
   * Delay between retries in relation to `type`
   * @default `3000` for linear and `1000` for exponential
   *
   * @since 1.0.0
   * @author Simon Kovtyk
   */
  delay: number;
  /**
   * `Array` of HTTP status codes or {@link AxiosRetryWhenFn} to determine when a retry should happen.
   *
   * @since 1.0.0
   * @author Simon Kovtyk
   */
  when: number[] | AxiosRetryWhenFn;
} & Partial<AxiosRetryEvents>;

export type {
  AxiosRetryEvents,
  AxiosRetryWhenFn,
  AxiosRetryBackoffType,
  AxiosRetryOptions,
  JitterType,
  BackoffComputation
};
export { JITTER_TYPES, AXIOS_RETRY_BACKOFF_TYPES };
