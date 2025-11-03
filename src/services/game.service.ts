import GameModel, { IGame } from '../models/game.model';

// Interface pour les filtres de recherche (Principe Ouvert/Fermé)
export interface ISearchFilters {
  keyword?: string;
  genre?: string;
}

export class GameService {

  // Créer un nouveau jeu
  public async create(gameData: Partial<IGame>): Promise<IGame> {
    const newGame = new GameModel(gameData);
    return newGame.save();
  }

  // Trouver un jeu par son ID
  public async findById(id: string): Promise<IGame | null> {
    return GameModel.findById(id).exec();
  }

  // Lister tous les jeux (avec pagination simple)
  public async list(page: number = 1, limit: number = 10): Promise<IGame[]> {
    return GameModel.find()
      .limit(limit)
      .skip((page - 1) * limit)
      .exec();
  }

  public async search(filters: ISearchFilters): Promise<IGame[]> {

    const query: any = {};

    // 1. Recherche par mot-clé sur 'title' et 'platform' (insensible à la casse)
    if (filters.keyword) {
      query.$or = [
        { title: { $regex: filters.keyword, $options: 'i' } },
        { platform: { $regex: filters.keyword, $options: 'i' } }
      ];
    }

    // 2. Filtre additionnel sur le genre
    if (filters.genre) {
      query.genre = { $regex: filters.genre, $options: 'i' };
    }

    return GameModel.find(query).exec();
  }
}
