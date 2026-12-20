import { describe, it, expect, beforeEach, vi } from 'vitest'
import logger from './logger'

const { errorFunc, infoFunc, warnFunc, debugFunc } = vi.hoisted(() => ({
  errorFunc: vi.fn(),
  infoFunc: vi.fn(),
  warnFunc: vi.fn(),
  debugFunc: vi.fn(),
}))

vi.mock('@aws-lambda-powertools/logger', () => ({
  Logger: function Logger () {
    return {
      error: errorFunc,
      info: infoFunc,
      warn: warnFunc,
      debug: debugFunc,
    }
  },
}))

describe('logger', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('error', () => {
    logger.error('ABC')
    expect(errorFunc).toHaveBeenCalledWith('ABC')
  })

  it('info', () => {
    logger.info('ABC')
    expect(infoFunc).toHaveBeenCalledWith('ABC')
  })

  it('warn', () => {
    logger.warn('ABC')
    expect(warnFunc).toHaveBeenCalledWith('ABC')
  })

  it('debug', () => {
    logger.debug('ABC')
    expect(debugFunc).toHaveBeenCalledWith('ABC')
  })
})
