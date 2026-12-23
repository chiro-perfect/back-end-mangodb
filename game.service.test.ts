import { GameService } from './src/services/game.service';

describe('GameService', () => {

  it('devrait pouvoir être instancié', () => {
    const gameService = new GameService();
    // Si aucune erreur n'est levée, le test passe.
    expect(gameService).toBeInstanceOf(GameService);
  });

});