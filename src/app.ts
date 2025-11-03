import express, { Application } from 'express';
import cors from 'cors';
import connectDB from './config/database';
import gameRoutes from './routes/game.routes';
import { errorHandler } from './middlewares/errorHandler';


const app: Application = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(cors()); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Bienvenue sur l\'API de jeux vidéo !');
});

app.use('/games', gameRoutes); 

// Middleware de gestion des erreurs (doit être le dernier)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
