import { Logger as PowertoolsLogger } from '@aws-lambda-powertools/logger'

const logger = new PowertoolsLogger({ serviceName: 'SlackIncomingWebHook', logLevel: 'DEBUG' })

export default class Logger {
  public static error (message: string): void {
    logger.error(message)
  }

  public static info (message: string): void {
    logger.info(message)
  }

  public static warn (message: string): void {
    logger.warn(message)
  }

  public static debug (message: string): void {
    logger.debug(message)
  }
}
