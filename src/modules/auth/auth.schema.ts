import gql from 'graphql-tag';

export const authTypeDefs = gql`
  enum Role {
    USER
    ADMIN
  }

  type User {
    id: ID!
    name: String!
    email: String!
    phone: String
    avatar: String
    address: String
    role: Role!
    createdAt: String!
    updatedAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input SignUpInput {
    name: String!
    email: String!
    password: String!
    phone: String
  }

  input SignInInput {
    email: String!
    password: String!
  }

  extend type Query {
    me: User!
  }

  extend type Mutation {
    signUp(input: SignUpInput!): AuthPayload!
    signIn(input: SignInInput!): AuthPayload!
  }
`;
