import { useQuery } from '@apollo/client'
import { GET_LAUNCHES } from '../graphql/operations'

// ============================================================
// TASK 1: Custom Hook
// ============================================================
//
// Create a hook that fetches launches and returns a clean API.
//
// Requirements:
// - Accept 'status' parameter (string or null)
// - Use useQuery with GET_LAUNCHES
// - Return { launches, loading, error, refetch }
// - 'launches' should be an array (not undefined)
//
// useQuery API:
//   const { data, loading, error, refetch } = useQuery(QUERY, {
//     variables: { status },
//   })
//
// ============================================================

export function useLaunches(status) {
  // TODO: Call useQuery with GET_LAUNCHES and pass status as variable

  // TODO: Return normalized data
  // - launches: array of launch objects (data?.launches ?? [])
  // - loading: boolean
  // - error: error object or null
  // - refetch: function to retry the query

  return {
    launches: [],
    loading: false,
    error: null,
    refetch: () => { },
  }
}
