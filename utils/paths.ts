import path from 'path';

// read by the "authenticated" project
export const STORAGE_STATE = path.join(__dirname, '..', 'playwright', '.auth', 'user.json');
