import { useState } from 'react'
import { useMutation } from '@apollo/client'
import { BOOK_LAUNCH } from '../graphql/operations'
// TODO: Import useLaunches from '../hooks/useLaunches'

// ============================================================
// TASK 2 & 3: LaunchList Component
// ============================================================
//
// TASK 2 - Build the list with proper state handling:
// 1. Use useLaunches(status) hook
// 2. Handle loading state → show spinner
// 3. Handle error state → show error + Retry button
// 4. Handle empty state → show "No launches found"
// 5. Handle success → map launches to LaunchCard components
//
// TASK 3 - Add booking functionality:
// 1. Track bookingId with useState
// 2. Create handleBookLaunch(launch) function
// 3. Call mutation: bookLaunch({ variables: { launchId } })
// 4. Pass onBook and isBooking props to LaunchCard
//
// ============================================================

function LaunchList({ status }) {
  // State for tracking which launch is being booked
  const [bookingId, setBookingId] = useState(null)

  // TODO: Use your useLaunches hook
  // const { launches, loading, error, refetch } = useLaunches(status)

  // Mutation for booking (already set up)
  const [bookLaunch] = useMutation(BOOK_LAUNCH, {
    refetchQueries: ['GetLaunches'],
  })

  // TODO: Create booking handler
  const handleBookLaunch = async (launch) => {
    // 1. Set bookingId to show loading state
    // 2. Call bookLaunch with variables
    // 3. Clear bookingId when done
  }

  // TODO: Handle loading state
  // if (loading) return <LoadingUI />

  // TODO: Handle error state (with Retry button)
  // if (error) return <ErrorUI />

  // TODO: Handle empty state
  // if (launches.length === 0) return <EmptyUI />

  // TODO: Render launches
  // return launches.map(launch => <LaunchCard key={...} ... />)

  return (
    <div className="launch-list">
      <div className="placeholder-text">
        <p>Implement this component!</p>
        <p style={{ marginTop: '0.5rem', opacity: 0.7, fontSize: '0.9rem' }}>
          Task 2: Hook → states → render cards
        </p>
        <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>
          Task 3: Booking handler → loading per card
        </p>
      </div>
    </div>
  )
}

// ============================================================
// LaunchCard Component (COMPLETE)
// ============================================================
//
// Props:
//   launch    - Launch object with id, mission, rocket, etc.
//   onBook    - Callback when Book button is clicked
//   isBooking - True if this card is currently being booked
//
// ============================================================

function LaunchCard({ launch, onBook, isBooking }) {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <article className="launch-card">
      <div className="launch-header">
        <span className={`status-badge ${launch.status.toLowerCase()}`}>
          {launch.status}
        </span>
        <span className="rocket-name">{launch.rocket}</span>
      </div>

      <h3 className="mission-name">{launch.mission}</h3>

      <div className="launch-details">
        <div className="detail">
          <span className="detail-icon">📅</span>
          <span>{formatDate(launch.launchDate)}</span>
        </div>
        <div className="detail">
          <span className="detail-icon">📍</span>
          <span>{launch.site}</span>
        </div>
      </div>

      {launch.status === 'UPCOMING' && (
        <button
          className="book-btn"
          onClick={() => onBook?.(launch)}
          disabled={isBooking || launch.isBooked}
        >
          {launch.isBooked
            ? '✓ Booked'
            : isBooking
              ? 'Booking...'
              : '🎫 Book Seat'
          }
        </button>
      )}
    </article>
  )
}

export default LaunchList
export { LaunchCard }
