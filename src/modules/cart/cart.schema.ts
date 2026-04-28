import gql from 'graphql-tag';

export const cartTypeDefs = gql`
  type CartItem {
    id: ID!
    product: Product!
    quantity: Int!
    priceAtAdd: Float!
    lineTotal: Float!
    addedAt: String!
  }

  type Cart {
    id: ID!
    user: ID!
    items: [CartItem!]!
    subtotal: Float!
    totalQuantity: Int!
    createdAt: String!
    updatedAt: String!
  }

  input AddToCartInput {
    productId: ID!
    quantity: Int!
  }

  input UpdateCartItemInput {
    productId: ID!
    quantity: Int!
  }

  input RemoveFromCartInput {
    productId: ID!
  }

  extend type Query {
    cart: Cart!
  }

  extend type Mutation {
    addToCart(input: AddToCartInput!): Cart!
    updateCartItem(input: UpdateCartItemInput!): Cart!
    removeFromCart(input: RemoveFromCartInput!): Cart!
    clearCart: Cart!
  }
`;
