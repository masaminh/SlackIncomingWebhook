import {
  describe, it, expect, beforeEach, vi,
} from 'vitest';
import logger from './logger';

const { errorFunc, infoFunc, debugFunc } = vi.hoisted(() => ({
  errorFunc: vi.fn(),
  infoFunc: vi.fn(),
  debugFunc: vi.fn(),
}));

vi.mock('bunyan', () => ({
  default: {
    DEBUG: 20,
    createLogger: () => ({
      error: errorFunc,
      info: infoFunc,
      debug: debugFunc,
      level: vi.fn(),
    }),
  },
}));

describe('logger', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('error', () => {
    logger.error('ABC');
    expect(errorFunc).toHaveBeenCalledTimes(1);
  });

  it('info', () => {
    logger.info('ABC');
    expect(infoFunc).toHaveBeenCalledTimes(1);
  });

  it('debug', () => {
    logger.debug('ABC');
    expect(debugFunc).toHaveBeenCalledTimes(1);
  });
});
