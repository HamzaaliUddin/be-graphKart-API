import gql from 'graphql-tag';

export const profileTypeDefs = gql`
  input UpdateProfileInput {
    name: String
    phone: String
    avatar: String
    address: String
  }

  extend type Query {
    profile: User!
  }

  extend type Mutation {
    updateProfile(input: UpdateProfileInput!): User!
  }
`;
