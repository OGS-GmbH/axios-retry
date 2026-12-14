const JITTER_TYPES = {
  /**
   * Random Value between zero and the Current backoff delay
   * @since 1.2.0
   * @author Ian Wenneckers
   */
  full: "full",
  /**
   * Half the current backoff delay plus a random value between zero and the other half.
   * @since 1.2.0
   * @author Ian Wenneckers
   */
  equal: "equal"
} as const;

const AXIOS_RETRY_BACKOFF_TYPES = {
  /** Increases the backoff delay by a fixed amount with each retry. */
  linear: "linear",
  /** Doubles the backoff delay with each retry. */
  exponential: "exponential",
  /** Delay stays the same for each Attempt */
  static: "static"
} as const;

export { JITTER_TYPES, AXIOS_RETRY_BACKOFF_TYPES };
