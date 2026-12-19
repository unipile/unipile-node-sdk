import { isAccountConnectionPendingBody } from './index.js';
import { MailSentApiResponseValidator } from './mails/mail.send.types.js';
import { AccountSolveCheckpointApiResponseValidator } from './accounts/accounts-reconnect.types.js';

test('accepts both legacy and current EmailSent responses', () => {
  const sent = { object: 'EmailSent', tracking_id: 'tracking' };
  for (const fields of [{}, { provider_id: 'id', provider_immutable_id: null }, { provider_id: null, provider_immutable_id: 'id' }]) {
    expect(MailSentApiResponseValidator.Check({ ...sent, ...fields })).toBe(true);
  }
  expect(MailSentApiResponseValidator.Check({ ...sent, provider_id: 1 })).toBe(true);
});

test('accepts OTP with and without channel selection', () => {
  const check = (fields: object) => AccountSolveCheckpointApiResponseValidator.Check({
    object: 'Checkpoint', account_id: 'account', checkpoint: { type: 'OTP', ...fields },
  });
  expect(check({})).toBe(true);
  expect(check({ can_try_another_way: true })).toBe(true);
  expect(check({ available_sources: [{ index: 0 }, { index: 1, source: 'SMS', target: '***' }] })).toBe(true);
  // Unknown response extensions were ignored in 1.9.3 even with strict validation.
  expect(check({ available_sources: [{ source: 'SMS' }] })).toBe(true);
  expect(check({ can_try_another_way: null })).toBe(true);
});

test('distinguishes a pending connection from ordinary 404s and terminal errors', () => {
  const pending = { status: 404, type: 'errors/resource_not_found', title: 'Account connection pending' };
  expect(isAccountConnectionPendingBody(pending)).toBe(true);
  expect(isAccountConnectionPendingBody({ ...pending, detail: 'Retry later' })).toBe(true);
  for (const body of [null, 'missing', { ...pending, title: 'Not found' }, { ...pending, type: 'other' },
    { ...pending, status: 409 }, { ...pending, status: 410 }, { ...pending, detail: 1 }]) {
    expect(isAccountConnectionPendingBody(body)).toBe(false);
  }
});
