import gql from 'graphql-tag';

export const rootTypeDefs = gql`
  scalar JSON

  enum SortOrder {
    ASC
    DESC
  }

  input PaginationInput {
    page: Int = 1
    limit: Int = 20
  }

  type Query {
    health: String!
  }

  type Mutation {
    _empty: String
  }
`;

export const rootResolvers = {
  Query: {
    health: () => 'OK',
  },
  Mutation: {
    _empty: () => null,
  },
};
