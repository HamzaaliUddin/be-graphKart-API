import gql from 'graphql-tag';

export const collectionTypeDefs = gql`
  type Collection {
    id: ID!
    title: String!
    slug: String!
    description: String
    image: String
    isFeatured: Boolean!
    isActive: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  type CollectionList {
    items: [Collection!]!
    total: Int!
    page: Int!
    limit: Int!
    totalPages: Int!
    hasNext: Boolean!
    hasPrev: Boolean!
  }

  input CreateCollectionInput {
    title: String!
    slug: String!
    description: String
    image: String
    isFeatured: Boolean
    isActive: Boolean
  }

  input UpdateCollectionInput {
    title: String
    slug: String
    description: String
    image: String
    isFeatured: Boolean
    isActive: Boolean
  }

  input CollectionFilterInput {
    search: String
    isFeatured: Boolean
    isActive: Boolean
  }

  extend type Query {
    collection(id: ID!): Collection!
    collections(filter: CollectionFilterInput, pagination: PaginationInput): CollectionList!
    collectionCount(filter: CollectionFilterInput): Int!
  }

  extend type Mutation {
    createCollection(input: CreateCollectionInput!): Collection!
    updateCollection(id: ID!, input: UpdateCollectionInput!): Collection!
    deleteCollection(id: ID!): Boolean!
  }
`;
