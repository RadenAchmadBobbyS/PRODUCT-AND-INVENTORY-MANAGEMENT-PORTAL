export class SimulatedNetworkError extends Error {
  constructor(message = 'Simulated network failure (20% resilience check)') {
    super(message);
    this.name = 'SimulatedNetworkError';
  }
}

export function shouldSimulateFailure(failureRate = 0.2): boolean {
  return Math.random() < failureRate;
}
