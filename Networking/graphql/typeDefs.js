

export const typeDefs = `
  #graphql

  type Author {
    id: ID!
    name: String!
  }


  type Books {
    id: ID!
    title: String!
    publishedYear: Int 
  }

  type Query {
    authors: [Author]
    books: [Books ]
  }

`