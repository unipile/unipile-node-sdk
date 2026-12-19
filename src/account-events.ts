/** Default account status webhook payload. Custom webhook projections may omit fields. */
export type AccountStatusWebhook = {
  AccountStatus: {
    account_id: string;
    account_type: string;
    message: string;
  };
};

/** JSON posted to Hosted Auth notify_url, separate from the initial link response. */
export type HostedAuthNotification = {
  status: string;
  account_id: string;
  account_type?: string;
  name?: string;
};

export type AccountConnectionPendingBody = {
  status: 404;
  type: 'errors/resource_not_found';
  title: 'Account connection pending';
  detail?: string;
};

/** Only retry when polling the same account during an active UniLogin checkpoint. */
export function isAccountConnectionPendingBody(body: unknown): body is AccountConnectionPendingBody {
  if (!body || typeof body !== 'object') return false;
  const value = body as Record<string, unknown>;
  return (
    value.status === 404 &&
    value.type === 'errors/resource_not_found' &&
    value.title === 'Account connection pending' &&
    (!('detail' in value) || typeof value.detail === 'string')
  );
}
