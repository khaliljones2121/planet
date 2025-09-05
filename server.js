  import dotenv from 'dotenv';
  import express from 'express';
  import mongoose from 'mongoose';
  import methodOverride from 'method-override';
  import morgan from 'morgan';
  import session from 'express-session';
  import path from 'path';
  import { fileURLToPath } from 'url';
  import planetsController from './controllers/planets.js';
  import authController from './controllers/auth.js';
  dotenv.config();

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const app = express();

  // View engine and static files
  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, 'views'));
  app.use(express.static('public'));

  // Middleware
  app.use(express.urlencoded({ extended: true }));
  app.use(methodOverride('_method'));
  app.use(morgan('dev'));
  app.use(session({
    secret: process.env.SESSION_SECRET || 'defaultsecret',
    resave: false,
    saveUninitialized: true,
  }));

  // MongoDB connection
  if (!process.env.MONGODB_URI) {
    console.error('ERROR: MONGODB_URI is not defined in environment variables.');
    process.exit(1);
  }
  mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  const db = mongoose.connection;
  db.on('error', err => console.log('ERROR: ', err));
  db.on('connected', () => console.log(`Connected to MongoDB ${mongoose.connection.name}.`));
  db.on('disconnected', () => console.log('mongo disconnected'));

  app.get('/test', (req, res) => res.send('Server is running!'));
  app.get('/', (req, res) => res.render('home'));
  app.get('/landing', (req, res) => res.render('landing'));
  app.get('/planet', (req, res) => res.redirect('/planets'));

  // Controllers
  app.use('/planets', planetsController);
  app.use('/auth', authController);

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server is listening on PORT: ${PORT}`);
  });
