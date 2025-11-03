import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { GameService, ISearchFilters } from '../services/game.service';

// Instancier le service pour l'utiliser dans le contrôleur
const gameService = new GameService();

export class GameController {
  // Les méthodes sont maintenant enveloppées dans asyncHandler pour la gestion d'erreurs
  public create = asyncHandler(async (req: Request, res: Response) => {
    console.log(`[Controller] Requête pour créer un jeu avec les données:`, req.body);
    // Validation simple
    const { title, platform, genre, releaseYear } = req.body;
    if (!title || !platform || !genre || !releaseYear) {
      console.warn('[Controller] Tentative de création de jeu avec des données manquantes.');
      res.status(400);
      throw new Error('Les champs title, platform, genre et releaseYear sont requis.');
    }

    const newGame = await gameService.create(req.body);
    console.log(`[Controller] Jeu créé avec succès avec l'ID: ${newGame._id}`);
    res.status(201).json(newGame);
  });

  public getById = asyncHandler(async (req: Request, res: Response) => {
    const game = await gameService.findById(req.params.id);
    if (!game) {
      console.warn(`[Controller] Jeu non trouvé pour l'ID: ${req.params.id}`);
      res.status(404);
      throw new Error('Jeu non trouvé.');
    }
    res.status(200).json(game);
  });

  public list = asyncHandler(async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const games = await gameService.list(page, limit);
    res.status(200).json(games);
  });

  public search = asyncHandler(async (req: Request, res: Response) => {
    const filters: ISearchFilters = {
      keyword: req.query.keyword as string,
      genre: req.query.genre as string,
    };

    if (!filters.keyword && !filters.genre) {
      res.status(400);
      throw new Error('Veuillez fournir un mot-clé (keyword) ou un genre (genre) pour la recherche.');
    }

    const games = await gameService.search(filters);
    res.status(200).json(games);
  });
}