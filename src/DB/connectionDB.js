import { MongoClient } from 'mongodb'

const client = new MongoClient('mongodb://localhost:27017');

export const db = client.db("MongoApp");

export const checkConnectionDB = async () => {

    try {
        await client.connect();
        console.log('Connected successfully to DB');
    } catch (error) {
        console.error('Connection to database failed', error.message);
    }
}