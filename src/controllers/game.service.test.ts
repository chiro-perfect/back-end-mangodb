import { GameService } from '../services/game.service';
import GameModel from '../models/game.model';

// On "mock" (simule) le modèle Mongoose pour isoler notre service
jest.mock('../models/game.model');

describe('GameService', () => {
  let gameService: GameService;

  // Avant chaque test, on crée une nouvelle instance du service
  beforeEach(() => {
    gameService = new GameService();
    // On nettoie les mocks pour que les tests soient indépendants
    jest.clearAllMocks();
  });

  it('devrait pouvoir être instancié', () => {
    expect(gameService).toBeInstanceOf(GameService);
  });

  describe('create', () => {
    it('devrait créer et sauvegarder un nouveau jeu', async () => {
      // 1. Préparation (Arrange)
      const gameData = {
        title: 'Test Game',
        platform: 'Test Platform',
        genre: 'Test Genre',
        releaseYear: 2025,
      };

      // 2. Action (Act)
      await gameService.create(gameData);

      // 3. Vérification (Assert)
      // On vérifie que le constructeur du modèle a été appelé avec les bonnes données
      expect(GameModel).toHaveBeenCalledWith(gameData);
      // On vérifie que la méthode save() a bien été appelée sur l'instance du modèle
      expect(GameModel.prototype.save).toHaveBeenCalledTimes(1);
    });
  });
});