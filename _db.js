let games = [
    { id: '1', title: 'The Legend of Zelda: Breath of the Wild', platform: ['Nintendo Switch', 'Wii U'] },
    { id: '2', title: 'God of War', platform: ['PS4', 'PS5', 'PC'] },
    { id: '3', title: 'Halo Infinite', platform: ['Xbox Series X', 'Xbox One', 'PC'] },
    { id: '4', title: 'Hollow Knight', platform: ['PC', 'Nintendo Switch', 'PS4', 'Xbox One'] },
    { id: '5', title: 'Elden Ring', platform: ['PS4', 'PS5', 'Xbox One', 'Xbox Series X', 'PC'] },
];

let authors = [
    { id: '1', name: 'Ben Awad', verified: true },
    { id: '2', name: 'Sarah Chen', verified: true },
    { id: '3', name: 'Mario Rossi', verified: false },
    { id: '4', name: 'Priya Patel', verified: true },
    { id: '5', name: 'Tom Walker', verified: false },
];

let reviews = [
    { id: '1', rating: 9, content: 'An absolute masterpiece. The open world feels alive and every corner has something to discover.', game_id: '1', author_id: '1' },
    { id: '2', rating: 10, content: 'God of War delivers an emotional story with breathtaking combat. One of the best games ever made.', game_id: '2', author_id: '2' },
    { id: '3', rating: 7, content: 'Halo Infinite has a great campaign but the multiplayer progression needs work.', game_id: '3', author_id: '3' },
    { id: '4', rating: 10, content: 'Hollow Knight is a stunning achievement in indie game design. Tight controls and a hauntingly beautiful world.', game_id: '4', author_id: '4' },
    { id: '5', rating: 8, content: 'Elden Ring is brutally challenging but deeply rewarding. The lore-rich world keeps you hooked.', game_id: '5', author_id: '5' },
    { id: '6', rating: 6, content: 'Decent game but feels repetitive after a few hours. Not for everyone.', game_id: '2', author_id: '1' },
];

export default { games, authors, reviews };