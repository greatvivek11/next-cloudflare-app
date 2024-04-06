interface IEnv {
    ENV: string;
    VERSION: number;
    TURSO_CONNECTION_URL: string;
    TURSO_AUTH_TOKEN: string;
}

export function getEnvValue(key: ValueOf<IEnv>) {
    if (!process.env[key]) throw new Error(`Missing environment variable ${key}`);
    return process.env[key];
}

type ValueOf<T> = T[keyof T];
