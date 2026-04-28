import gql from 'graphql-tag';

export const brandTypeDefs = gql`
  type Brand {
    id: ID!
    name: String!
    slug: String!
    description: String
    logo: String
    isActive: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  type BrandList {
    items: [Brand!]!
    total: Int!
    page: Int!
    limit: Int!
    totalPages: Int!
    hasNext: Boolean!
    hasPrev: Boolean!
  }

  input CreateBrandInput {
    name: String!
    slug: String!
    description: String
    logo: String
    isActive: Boolean
  }

  input UpdateBrandInput {
    name: String
    slug: String
    description: String
    logo: String
    isActive: Boolean
  }

  input BrandFilterInput {
    search: String
    isActive: Boolean
  }

  extend type Query {
    brand(id: ID!): Brand!
    brands(filter: BrandFilterInput, pagination: PaginationInput): BrandList!
    brandCount(filter: BrandFilterInput): Int!
  }

  extend type Mutation {
    createBrand(input: CreateBrandInput!): Brand!
    updateBrand(id: ID!, input: UpdateBrandInput!): Brand!
    deleteBrand(id: ID!): Boolean!
  }
`;
