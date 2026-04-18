import 'dotenv/config'
import bodyParser from 'body-parser'
import cors from 'cors'
import express from 'express'
import path from 'path'
import api from './api'
import db from './db'

const PORT = process.env.PORT ?? 3000;

async function main() {
    console.log('Initializing database...');
    try {
        await db.initializeDatabase();
    } catch (error) {
        console.error('Error initializing database:', error);
        return;
    }

    const app = express();

    app.use(cors());
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));

    // serve client build
    app.use(express.static(path.resolve(__dirname, '../../client/dist')));

    // define API routes
    app.use('/api', api);

    // handle errors
    app.use((req, res) => res.status(404).send('Not Found'));

    app.listen(PORT, () => console.log(`App running on port ${PORT}!`));
}

main();
