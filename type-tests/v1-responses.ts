import { UnipileClient, AccountStatusWebhook, HostedAuthNotification, isAccountConnectionPendingBody } from '../dist/cjs/index.js';
declare const client: UnipileClient;
declare const body: unknown;
const webhook: AccountStatusWebhook = { AccountStatus: { account_id: 'a', account_type: 'LINKEDIN', message: 'CREDENTIALS' } };
const notification: HostedAuthNotification = { account_id: 'a', status: 'RECONNECTED' };
if (isAccountConnectionPendingBody(body)) { const status: 404 = body.status; }
async function check() {
  const result = await client.account.solveCodeCheckpoint({ provider: 'LINKEDIN', account_id: 'a', code: 'TRY_ANOTHER_WAY' });
  if (result.object === 'Checkpoint' && result.checkpoint.type === 'OTP') {
    const index: number | undefined = result.checkpoint.available_sources?.[0]?.index;
    const canSwitch: boolean | undefined = result.checkpoint.can_try_another_way;
  }
  type Mail = Awaited<ReturnType<typeof client.email.send>>;
  const legacy: Mail = {object:'EmailSent', tracking_id:'a'};
  const current: Mail = {...legacy, provider_id: 'a', provider_immutable_id: null};
  const id: string | null | undefined = current.provider_id;
}

type Connection = Awaited<ReturnType<typeof client.account.connect>>;
type Reconnection = Awaited<ReturnType<typeof client.account.reconnect>>;
type Solve = Awaited<ReturnType<typeof client.account.solveCodeCheckpoint>>;
function verifyOtp(result: Connection | Reconnection | Solve) {
  if (result.object !== 'Checkpoint' || result.checkpoint.type !== 'OTP') return;
  const source: 'EMAIL' | 'SMS' | 'WHATSAPP' | undefined = result.checkpoint.source;
  const approval: boolean | undefined = result.checkpoint.can_approve_from_another_device;
  const delay: number | undefined = result.checkpoint.resend_available_in_seconds;
}

type Email = Awaited<ReturnType<typeof client.email.getOne>>;
type ListItem = Awaited<ReturnType<typeof client.email.getAll>>['items'][number];
function verifyEmail(mail: Email | ListItem) {
  if (mail.kind === '1_meta') {
    const parentId: string | undefined = mail.parent_mail?.provider_immutable_id;
    const subject: string | undefined = mail.parent_mail?.subject;
  }
  if (mail.kind === '2_full') {
    const categories: string[] | undefined = mail.categories;
    const id: string | undefined = mail.provider_immutable_id;
  }
}
