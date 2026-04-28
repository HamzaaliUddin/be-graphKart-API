import gql from 'graphql-tag';

export const productTypeDefs = gql`
  type Product {
    id: ID!
    title: String!
    slug: String!
    description: String
    price: Float!
    compareAtPrice: Float
    currency: String!
    sku: String
    stock: Int!
    images: [String!]!
    brand: Brand
    collections: [Collection!]!
    tags: [String!]!
    isActive: Boolean!
    isFeatured: Boolean!
    rating: Float!
    reviewsCount: Int!
    createdAt: String!
    updatedAt: String!
  }

  type ProductList {
    items: [Product!]!
    total: Int!
    page: Int!
    limit: Int!
    totalPages: Int!
    hasNext: Boolean!
    hasPrev: Boolean!
  }

  input CreateProductInput {
    title: String!
    slug: String!
    description: String
    price: Float!
    compareAtPrice: Float
    currency: String
    sku: String
    stock: Int
    images: [String!]
    brand: ID
    collections: [ID!]
    tags: [String!]
    isActive: Boolean
    isFeatured: Boolean
  }

  input UpdateProductInput {
    title: String
    slug: String
    description: String
    price: Float
    compareAtPrice: Float
    currency: String
    sku: String
    stock: Int
    images: [String!]
    brand: ID
    collections: [ID!]
    tags: [String!]
    isActive: Boolean
    isFeatured: Boolean
  }

  input ProductFilterInput {
    search: String
    brand: ID
    collection: ID
    tag: String
    minPrice: Float
    maxPrice: Float
    inStock: Boolean
    isActive: Boolean
    isFeatured: Boolean
  }

  enum ProductSortField {
    createdAt
    price
    title
    rating
    stock
  }

  input ProductSortInput {
    field: ProductSortField = createdAt
    order: SortOrder = DESC
  }

  extend type Query {
    product(id: ID!): Product!
    productBySlug(slug: String!): Product!
    products(
      filter: ProductFilterInput
      pagination: PaginationInput
      sort: ProductSortInput
    ): ProductList!
    productCount(filter: ProductFilterInput): Int!
  }

  extend type Mutation {
    createProduct(input: CreateProductInput!): Product!
    updateProduct(id: ID!, input: UpdateProductInput!): Product!
    deleteProduct(id: ID!): Boolean!
  }
`;
