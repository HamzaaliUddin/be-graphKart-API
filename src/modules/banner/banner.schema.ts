import gql from 'graphql-tag';

export const bannerTypeDefs = gql`
  enum BannerPosition {
    HOME_TOP
    HOME_MIDDLE
    CATEGORY
    SIDEBAR
    FOOTER
  }

  type Banner {
    id: ID!
    title: String!
    subtitle: String
    image: String!
    link: String
    position: BannerPosition!
    order: Int!
    isActive: Boolean!
    startsAt: String
    endsAt: String
    createdAt: String!
    updatedAt: String!
  }

  type BannerList {
    items: [Banner!]!
    total: Int!
    page: Int!
    limit: Int!
    totalPages: Int!
    hasNext: Boolean!
    hasPrev: Boolean!
  }

  input CreateBannerInput {
    title: String!
    subtitle: String
    image: String!
    link: String
    position: BannerPosition
    order: Int
    isActive: Boolean
    startsAt: String
    endsAt: String
  }

  input UpdateBannerInput {
    title: String
    subtitle: String
    image: String
    link: String
    position: BannerPosition
    order: Int
    isActive: Boolean
    startsAt: String
    endsAt: String
  }

  input BannerFilterInput {
    search: String
    position: BannerPosition
    isActive: Boolean
  }

  extend type Query {
    banner(id: ID!): Banner!
    banners(filter: BannerFilterInput, pagination: PaginationInput): BannerList!
    bannerCount(filter: BannerFilterInput): Int!
  }

  extend type Mutation {
    createBanner(input: CreateBannerInput!): Banner!
    updateBanner(id: ID!, input: UpdateBannerInput!): Banner!
    deleteBanner(id: ID!): Boolean!
  }
`;
