import {
  describe, it, expect, beforeEach, vi, type Mock,
} from 'vitest';
import type { SQSEvent, Context } from 'aws-lambda';
import { handler } from './app';
import UsedMessageIds from './used_messageids';
import MessageInfo from './message_info';
import Webhook from './webhook';

vi.mock('./used_messageids');
vi.mock('./message_info');
vi.mock('./webhook');
vi.mock('./logger');

describe('app', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it.each`
    testName                    | contains | webhookName | sendMessageResult | calledSend
    ${'Success'}                | ${false} | ${'ABC'}    | ${'Success'}      | ${1}
    ${'Already used messageId'} | ${true}  | ${'ABC'}    | ${'Success'}      | ${0}
    ${'Empty whebhookname'}     | ${false} | ${''}       | ${'Success'}      | ${0}
    ${'Send error'}             | ${false} | ${'ABC'}    | ${'NeedRetry'}    | ${1}
  `('handler: $testName', async ({
    _testName, contains, webhookName, sendMessageResult, calledSend,
  }) => {
    const UsedMessageIdsMock = UsedMessageIds as Mock;
    const MessageInfoMock = MessageInfo as Mock;

    function usedMessageIdsMockConstructor() {
      return {
        contains: async () => contains,
        add: async () => {},
      };
    }
    UsedMessageIdsMock.mockImplementation(usedMessageIdsMockConstructor);

    function messageInfoMockConstructor() {
      return {
        getWebhookName: () => webhookName,
        getMessage: () => ('hello'),
      };
    }
    MessageInfoMock.mockImplementation(messageInfoMockConstructor);

    const sendMessageMock = vi.fn(() => Promise.resolve(sendMessageResult));
    const webhookMock = {
      sendMessage: sendMessageMock,
    } as unknown as Webhook;

    vi.spyOn(Webhook, 'create').mockImplementation(async () => webhookMock);

    const event = {
      Records: [{
        body: 'BODY',
        messageId: 'MESSAGEID',
      }],
    } as SQSEvent;

    const context = {} as Context;

    await handler(event, context, () => {});

    expect(sendMessageMock).toHaveBeenCalledTimes(calledSend);
  });

  it('error occured', async () => {
    const UsedMessageIdsMock = UsedMessageIds as Mock;

    function usedMessageIdsMockConstructor() {
      return {
        contains: async () => { throw new Error(); },
      };
    }
    UsedMessageIdsMock.mockImplementation(usedMessageIdsMockConstructor);
    const sendMessageMock = vi.fn(() => Promise.resolve('Success'));
    const webhookMock = {
      sendMessage: sendMessageMock,
    } as unknown as Webhook;
    vi.spyOn(Webhook, 'create').mockImplementation(async () => webhookMock);

    const event = {
      Records: [{
        body: 'BODY',
        messageId: 'MESSAGEID',
      }],
    } as SQSEvent;

    const context = {} as Context;

    await handler(event, context, () => {});

    expect(sendMessageMock).not.toHaveBeenCalled();
  });
});
