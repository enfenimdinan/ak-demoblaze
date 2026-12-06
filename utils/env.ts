function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing env variable ${name}. Copy .env.example to .env and fill it in (see README).`);
    }
    return value;
}

export function getTestUser() {
    return {
        username: requireEnv('CUSTOMER_USERNAME'),
        password: requireEnv('CUSTOMER_PASSWORD'),
    };
}

export function getBaseUrl(): string {
    return requireEnv('BASE_URL');
}

export function getApiUrl(): string {
    return requireEnv('API_URL');
}
