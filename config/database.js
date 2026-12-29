import 'dotenv/config.js';
import { MongoClient } from 'mongodb';

if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined in the environment variables.');
}

const client = new MongoClient(process.env.MONGODB_URI);

let db;

const connectDB = async () => {
    try {
        await client.connect();
        db = client.db('loubomo');

        console.log('MongoDB connecte avec succès');
        return db;
    }

    catch (error) {
        console.error('Erreur de connexion à MongoDB :', error);
        throw error;
    }
};

const getDB = () => db;

export { connectDB, getDB };