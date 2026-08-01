# GraphQL Server Example

A simple GraphQL API built with Apollo Server, featuring games, authors, and reviews with full CRUD support.

## Tech Stack

- [Apollo Server v5](https://www.apollographql.com/docs/apollo-server/) — GraphQL server
- [GraphQL](https://graphql.org/) — query language
- [Node.js](https://nodejs.org/) with ES Modules (`"type": "module"`)
- [Nodemon](https://nodemon.io/) — auto-restart on file changes

## Project Structure

```
graphql-server-example/
├── index.js      # Apollo Server setup and resolvers
├── schema.js     # GraphQL type definitions
├── _db.js        # In-memory dummy data
└── package.json
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the server

```bash
npm start
```

The server runs at `http://localhost:4000`. Open it in a browser to access the Apollo Sandbox explorer.

## Schema

### Types

| Type     | Fields                                      |
|----------|---------------------------------------------|
| `Game`   | `id`, `title`, `platform: [String]`, `reviews` |
| `Author` | `id`, `name`, `verified`, `reviews`         |
| `Review` | `id`, `rating`, `content`, `game`, `author` |

### Queries

```graphql
# Fetch all
games
authors
reviews

# Fetch by ID
game(id: ID!)
author(id: ID!)
review(id: ID!)
```

### Mutations

```graphql
# Add a game
addGame(game: AddGameInput!)

# Delete a game
deleteGame(id: ID!)

# Update a game
updateGame(id: ID!, edits: EditGameInput!)
```

## Example Queries

**Get all games with their reviews:**
```graphql
query {
  games {
    title
    platform
    reviews {
      rating
      content
    }
  }
}
```

**Get a single review with author and game:**
```graphql
query {
  review(id: "1") {
    rating
    content
    author {
      name
      verified
    }
    game {
      title
    }
  }
}
```

**Add a new game:**
```graphql
mutation {
  addGame(game: { title: "Cyberpunk 2077", platform: ["PC", "PS5"] }) {
    id
    title
  }
}
```
