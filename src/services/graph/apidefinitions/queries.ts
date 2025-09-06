import { gql } from "graphql-request";

// Define your GraphQL queries and mutations
export const CREATE_ADMIN_USER = gql`
  mutation CreateAdminUser($input: CreateAdminUserInput!) {
    createAdminUser(input: $input) {
      id
      email
      firstName
      lastName
      role
      createdAt
      updatedAt
    }
  }
`;

export const GET_USER_PROFILE = gql`
  query GetUserProfile($id: ID!) {
    userProfile(id: $id) {
      id
      email
      firstName
      lastName
      role
      avatar
      createdAt
      updatedAt
    }
  }
`;

export const GET_ALL_USERS = gql`
  query GetCharacters {
    characters(page: 1) {
      info {
        count
        pages
        next
        prev
      }
      results {
        id
        name
        status
        species
        type
        gender
        origin {
          name
          type
          dimension
        }
        location {
          name
          type
          dimension
        }
        image
        episode {
          id
          name
          episode
        }
        created
      }
    }
  }
`;

export const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {
    updateUser(id: $id, input: $input) {
      id
      email
      firstName
      lastName
      role
      updatedAt
    }
  }
`;

export const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id) {
      success
      message
    }
  }
`;
export const GET_FILTERED_USERS = gql`
  query GetFilteredUsers(
    $role: String
    $status: String
    $search: String
    $limit: Int
    $offset: Int
  ) {
    users(
      role: $role
      status: $status
      search: $search
      limit: $limit
      offset: $offset
    ) {
      nodes {
        id
        email
        firstName
        lastName
        role
        status
        createdAt
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;
