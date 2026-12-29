import dotenv from 'dotenv';

dotenv.config();

console.log('MongoDB URI chargée :', Boolean(process.env.MONGODB_URI));
import express from 'express';
import session from 'express-session';
import {connectDB, getDB} from './config/database.js';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import routes from './src/routes/routes.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Define the application environment
const NODE_ENV = process.env.NODE_ENV?.toLowerCase() || 'production';

const app = express();
app.set('trust proxy', 1); // Trust the first proxy if behind a reverse proxy

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
        maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
}));

// Define the port number the server will listen on
const PORT = process.env.PORT || 3000;

// Set EJS as the templating engine
app.set('view engine', 'ejs');

// Tell Express where to find your templates
app.set('views', join(__dirname, 'src', 'views'));

app.locals.NODE_ENV = NODE_ENV;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(join(__dirname, 'public')));



/**
 * Routes
 */
app.use('/', routes);

// recevoir les données du formulaire de contact


const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
            console.log(`Environment: ${NODE_ENV}`);
        });
    } catch (error) {
        console.error('Impossible de démarrer le serveur :', error);
        process.exit(1);
    }
};

startServer();