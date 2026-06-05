/**
 * OAuth type definitions for the LADA OAuth client.
 */

export type OAuthTokens = {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number | null;
  scopes?: string[];
  tokenType?: string;
  /** Pre-fetched profile from the OAuth token exchange, if available */
  profile?: {
    account: {
      uuid: string;
      email: string;
      display_name?: string | null;
      created_at: string;
    };
    organization: {
      uuid: string;
      has_extra_usage_enabled?: boolean | null;
      billing_type?: string | null;
      subscription_created_at?: string | null;
    };
  };
  /** Account data from token exchange fallback when profile endpoint fails */
  tokenAccount?: {
    uuid: string;
    emailAddress: string;
    organizationUuid: string;
  };
};

export type OAuthProfile = {
  id: string;
  email?: string;
  name?: string;
  organizationId?: string;
  organizationUuid?: string;
};

export type OAuthConfig = {
  clientId: string;
  scopes: string[];
  redirectUri: string;
  authUrl: string;
  tokenUrl: string;
};
