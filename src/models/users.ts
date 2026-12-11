import pool from '../config/db.js';
import type { User } from '../types/user.types.js';

async function createUser({name, username, email, password_hash, bio}: Omit<User, 'uuid'>): Promise<Omit<User, 'password_hash'>>{
    const insert_query = 'INSERT INTO users(name, username, email, password_hash, bio) VALUES ($1, $2, $3, $4, $5) RETURNING uuid, name, username, email, bio, created_at';
    try{
        const {rows} = await pool.query(insert_query, [name, username, email, password_hash, bio]);
        return rows[0];
    }
    catch(error){
        console.log(error);
        throw error;
    }
}

async function updateUser(){
    console.log('Endpoint not yet made');
}

async function deleteUser(uuid: User['uuid']): Promise<Pick<User, 'uuid' | 'name' | 'username' | 'email'> | null>{
    const delete_query = `
    DELETE FROM users
    WHERE uuid = $1
    RETURNING uuid, name, username, email
    `
    try{
        const { rows } = await pool.query(delete_query, [uuid]);
        return rows[0] || null;
    }
    catch(error){
        console.error(error);
        throw error;
    }
}

export {createUser, updateUser, deleteUser};