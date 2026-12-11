export type User = {
    uuid: string,
    name: string,
    username: string,
    email: string,
    password_hash: string,
    bio?: string | null
};