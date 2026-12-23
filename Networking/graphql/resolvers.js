


export const authors = [
  {
    id: 1,
    name: 'Chirag Goel',

  },
]

export const books = [
  {
    id: 1,
    title: 'Namaste FSD',
    publishedYear: 2024
  },
  {
    id: 2,
    title: 'City of Glass',
    author: 'Paul Auster',
  },
];

export const resolvers = {
  Query: {
    authors: () => {
      return authors
    },
    books: () => {
      return books
    }
  }
}