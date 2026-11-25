/**
 * SAUDARO API client. The browser talks to the gateway's single GraphQL endpoint (POST /graphql) only.
 * Operations mirror packages/graphql-contracts; keep the field lists in sync with that contract.
 */

export type ApiError = Error & { code?: string; requestId?: string; retryable?: boolean };

export type TokenPair = { accessToken: string; refreshToken: string };
export type Viewer = { userId: string; companyId: string | null; permissions: string[] };
export type Company = { id: string; legalName: string; countryCode: string; roleKey: string };

type GraphQLError = { message: string; extensions?: { code?: string; requestId?: string; retryable?: boolean } };
type GraphQLResponse<T> = { data?: T | null; errors?: GraphQLError[] };

const UNREACHABLE_MESSAGE = 'Cannot reach the SAUDARO server. Make sure the backend is running.';

const VIEWER_QUERY = `query Viewer { viewer { userId companyId permissions } }`;
const REGISTER_MUTATION = `mutation Register($input: RegisterInput!) { register(input: $input) }`;
const LOGIN_MUTATION = `mutation Login($input: LoginInput!) { login(input: $input) { accessToken refreshToken } }`;
const REFRESH_MUTATION = `mutation Refresh($refreshToken: String!, $companyId: ID) { refresh(refreshToken: $refreshToken, companyId: $companyId) { accessToken refreshToken } }`;
const LOGOUT_MUTATION = `mutation Logout($refreshToken: String!) { logout(refreshToken: $refreshToken) }`;
const CREATE_COMPANY_MUTATION = `mutation CreateCompany($input: CreateCompanyInput!) { createCompany(input: $input) { id legalName countryCode roleKey } }`;
const MY_COMPANIES_QUERY = `query MyCompanies { myCompanies { id legalName countryCode roleKey } }`;

function apiError(message: string, extensions?: GraphQLError['extensions']): ApiError {
  const error: ApiError = new Error(message);
  error.code = extensions?.code;
  error.requestId = extensions?.requestId;
  error.retryable = extensions?.retryable;
  return error;
}

class ApiClient {
  private readonly baseUrl: string;
  private readonly getToken: () => string | null;

  constructor(baseUrl: string, getToken: () => string | null) {
    this.baseUrl = baseUrl;
    this.getToken = getToken;
  }

  private async execute<T>(query: string, variables: Record<string, unknown>, token?: string | null): Promise<T> {
    const accessToken = token ?? this.getToken();
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

    let res: Response;
    try {
      res = await fetch(`${this.baseUrl}/graphql`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ query, variables }),
      });
    } catch {
      throw apiError(UNREACHABLE_MESSAGE);
    }

    const body = (await res.json().catch(() => null)) as GraphQLResponse<T> | null;
    if (!body) throw apiError(`The server sent an unexpected response (HTTP ${res.status}).`);
    const failure = body.errors?.[0];
    if (failure) throw apiError(failure.message, failure.extensions);
    if (body.data == null) throw apiError('The server returned no data for this request.');
    return body.data;
  }

  async register(email: string, password: string, locale = 'en'): Promise<boolean> {
    const data = await this.execute<{ register: boolean }>(REGISTER_MUTATION, { input: { email, password, locale } });
    return data.register;
  }

  async login(email: string, password: string): Promise<TokenPair> {
    const data = await this.execute<{ login: TokenPair }>(LOGIN_MUTATION, { input: { email, password } });
    return data.login;
  }

  async refresh(refreshToken: string, companyId?: string): Promise<TokenPair> {
    const data = await this.execute<{ refresh: TokenPair }>(REFRESH_MUTATION, { refreshToken, companyId: companyId ?? null });
    return data.refresh;
  }

  async logout(refreshToken: string): Promise<void> {
    await this.execute<{ logout: boolean }>(LOGOUT_MUTATION, { refreshToken });
  }

  async viewer(accessToken: string): Promise<Viewer> {
    const data = await this.execute<{ viewer: Viewer | null }>(VIEWER_QUERY, {}, accessToken);
    if (!data.viewer) throw apiError('Your session is not valid. Sign in again.');
    return data.viewer;
  }

  async createCompany(legalName: string, countryCode: string, id: string): Promise<Company> {
    const data = await this.execute<{ createCompany: Company }>(CREATE_COMPANY_MUTATION, {
      input: { id, legalName, countryCode },
    });
    return data.createCompany;
  }

  async listMyCompanies(): Promise<Company[]> {
    const data = await this.execute<{ myCompanies: Company[] }>(MY_COMPANIES_QUERY, {});
    return data.myCompanies;
  }
}

export { ApiClient };
