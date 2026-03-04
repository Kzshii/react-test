import { gql } from '@apollo/client'

// ============================================================
// GraphQL Operations (ALREADY COMPLETE - DO NOT MODIFY)
// ============================================================

/**
 * Fetches all launches, optionally filtered by status
 */
export const GET_LAUNCHES = gql`
  query GetLaunches($status: String) {
    launches(status: $status) {
      id
      mission
      rocket
      launchDate
      status
      site
      isBooked
    }
  }
`

/**
 * Books a seat on a launch
 */
export const BOOK_LAUNCH = gql`
  mutation BookLaunch($launchId: ID!) {
    bookLaunch(launchId: $launchId) {
      success
      message
      launch {
        id
        mission
        isBooked
      }
    }
  }
`
