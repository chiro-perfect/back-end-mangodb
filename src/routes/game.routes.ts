import { Router } from 'express';
import { GameController } from '../controllers/game.controller';

const router = Router();
const gameController = new GameController();

// Route pour la recherche (doit être avant /:id pour ne pas être confondue)
router.get('/search', gameController.search);

// Routes CRUD
router.post('/', gameController.create);
router.get('/', gameController.list);
router.get('/:id', gameController.getById);

export default router;
