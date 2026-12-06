import { APIRequestContext, expect } from '@playwright/test';
import { getApiUrl } from './env';

// ai found endpoint for it and it's too tempting not to use it to make test more stable
export async function clearCart(request: APIRequestContext, username: string) {
    const response = await request.post(`${getApiUrl()}/deletecart`, { data: { cookie: username } });
    expect(response.ok(), `delete cart failed with ${response.status()}`).toBeTruthy();
}

export async function loginViaApi(request: APIRequestContext, username: string, password: string): Promise<string> {
    const response = await request.post(`${getApiUrl()}/login`, {
        data: { username, password: Buffer.from(password, 'utf8').toString('base64') },
    });
    expect(response.ok(), `login failed with ${response.status()}`).toBeTruthy();

    const body = await response.json();
    if (typeof body !== 'string' || !body.startsWith('Auth_token: ')) {
        throw new Error(`login failed: ${JSON.stringify(body)}`);
    }
    return body.replace('Auth_token: ', '');
}
