import { ApolloLink, Observable } from '@apollo/client'

// ============================================================
// MOCK DATA - Simulates a GraphQL backend
// DO NOT MODIFY THIS FILE
// ============================================================

const launches = [
  {
    __typename: 'Launch',
    id: '1',
    mission: 'Starlink Group 6-42',
    rocket: 'Falcon 9',
    launchDate: '2024-02-15T14:30:00Z',
    status: 'SUCCESS',
    site: 'Kennedy Space Center',
    isBooked: false,
  },
  {
    __typename: 'Launch',
    id: '2',
    mission: 'Crew Dragon Demo-3',
    rocket: 'Falcon 9',
    launchDate: '2024-02-20T08:00:00Z',
    status: 'UPCOMING',
    site: 'Cape Canaveral',
    isBooked: false,
  },
  {
    __typename: 'Launch',
    id: '3',
    mission: 'Mars Sample Return',
    rocket: 'Falcon Heavy',
    launchDate: '2024-03-01T12:00:00Z',
    status: 'UPCOMING',
    site: 'Vandenberg AFB',
    isBooked: false,
  },
  {
    __typename: 'Launch',
    id: '4',
    mission: 'Lunar Gateway Module',
    rocket: 'Falcon Heavy',
    launchDate: '2024-01-28T16:45:00Z',
    status: 'SUCCESS',
    site: 'Kennedy Space Center',
    isBooked: false,
  },
  {
    __typename: 'Launch',
    id: '5',
    mission: 'GPS III SV07',
    rocket: 'Falcon 9',
    launchDate: '2024-02-10T22:15:00Z',
    status: 'FAILED',
    site: 'Cape Canaveral',
    isBooked: false,
  },
  {
    __typename: 'Launch',
    id: '6',
    mission: 'Transporter-10',
    rocket: 'Falcon 9',
    launchDate: '2024-03-15T10:00:00Z',
    status: 'UPCOMING',
    site: 'Vandenberg AFB',
    isBooked: false,
  },
  {
    __typename: 'Launch',
    id: '7',
    mission: 'Axiom Space-4',
    rocket: 'Falcon 9',
    launchDate: '2024-04-02T09:00:00Z',
    status: 'UPCOMING',
    site: 'Kennedy Space Center',
    isBooked: true, // Pre-booked for testing
  },
]

// ============================================================
// MOCK RESOLVER
// ============================================================

function resolveOperation(operation) {
  const { operationName, variables } = operation

  return new Promise((resolve) => {
    // Simulate network delay (300-600ms)
    const delay = 300 + Math.random() * 300

    setTimeout(() => {
      // GET_LAUNCHES query
      if (operationName === 'GetLaunches') {
        let result = launches.map(l => ({ ...l }))

        if (variables?.status) {
          result = result.filter(l => l.status === variables.status)
        }

        resolve({ data: { launches: result } })
        return
      }

      // GET_LAUNCH query (single)
      if (operationName === 'GetLaunch') {
        const launch = launches.find(l => l.id === variables?.id)
        resolve({ data: { launch: launch ? { ...launch } : null } })
        return
      }

      // BOOK_LAUNCH mutation
      if (operationName === 'BookLaunch') {
        const launch = launches.find(l => l.id === variables?.launchId)

        if (!launch) {
          resolve({
            data: {
              bookLaunch: {
                __typename: 'BookingResponse',
                success: false,
                message: 'Launch not found',
                launch: null,
              },
            },
          })
          return
        }

        if (launch.isBooked) {
          resolve({
            data: {
              bookLaunch: {
                __typename: 'BookingResponse',
                success: false,
                message: 'Launch already booked',
                launch: { ...launch },
              },
            },
          })
          return
        }

        // Actually book the launch (persist in memory)
        launch.isBooked = true

        resolve({
          data: {
            bookLaunch: {
              __typename: 'BookingResponse',
              success: true,
              message: `Successfully booked seat on ${launch.mission}!`,
              launch: {
                __typename: 'Launch',
                id: launch.id,
                mission: launch.mission,
                isBooked: true,
              },
            },
          },
        })
        return
      }

      // Unknown operation
      resolve({
        errors: [{
          message: `Unknown operation: ${operationName}. Check your query/mutation operation name.`
        }]
      })
    }, delay)
  })
}

// ============================================================
// APOLLO LINK
// ============================================================

export const link = new ApolloLink((operation) => {
  return new Observable((observer) => {
    resolveOperation(operation)
      .then((result) => {
        observer.next(result)
        observer.complete()
      })
      .catch((error) => {
        observer.error(error)
      })
  })
})
