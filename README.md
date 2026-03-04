# 🚀 React — Live Coding Test

**Time: 20 minutes**

Build a SpaceX Launch Tracker focusing on component architecture, state management, and React patterns.

---

## 📋 Setup

```bash
npm install
npm run dev
```

---

## ✅ Already Provided

- Data fetching layer (Apollo Client)
- GraphQL queries (`GET_LAUNCHES`, `BOOK_LAUNCH`)
- Base styling

---

## 🎯 Your Tasks

### Task 1: Custom Hook
**File:** `src/hooks/useLaunches.js`

Create a `useLaunches(status)` hook that wraps data fetching:

```javascript
// Should return:
const { launches, loading, error, refetch } = useLaunches(status)
```

**Requirements:**
- Use `useQuery` from `@apollo/client` with `GET_LAUNCHES`
- Pass `status` as a query variable
- Return a clean, normalized API (array of launches, not raw data object)
- Handle undefined data gracefully

---

### Task 2: LaunchList Component (8 min)
**File:** `src/components/LaunchList.jsx`

Build the main list component with proper state handling:

**Requirements:**
1. Use your `useLaunches` hook
2. Implement **all four UI states:**
   - Loading → spinner
   - Error → error message + Retry button (calls `refetch`)
   - Empty → "No launches found" message
   - Success → render launch cards
3. Render each launch using the provided `<LaunchCard />` component
4. Don't forget `key` props when mapping

---

### Task 3: Booking Feature with Local State (7 min)
**File:** `src/components/LaunchList.jsx`

Add interactive booking functionality:

**Requirements:**
1. Track which launch is currently being booked (`bookingId` state)
2. Create `handleBookLaunch(launch)` async function
3. Use `useMutation` to call `BOOK_LAUNCH`
4. Show loading state on the specific card being booked
5. **Bonus:** Add optimistic UI update (button shows "Booked" immediately)

**The `<LaunchCard />` component accepts these props:**
```jsx
<LaunchCard 
  launch={launch}
  onBook={handleBookLaunch}      // Called when user clicks Book
  isBooking={bookingId === launch.id}  // Shows loading on this card
/>
```

---

## 📁 Files to Edit

```
src/
├── hooks/
│   └── useLaunches.js      # ⭐ Task 1: Custom hook
└── components/
    └── LaunchList.jsx      # ⭐ Tasks 2 & 3: Component + booking
```

---

## 🧩 API Quick Reference

```javascript
// Data fetching hook
import { useQuery, useMutation } from '@apollo/client'
import { GET_LAUNCHES, BOOK_LAUNCH } from '../graphql/operations'

// Fetching data
const { data, loading, error, refetch } = useQuery(GET_LAUNCHES, {
  variables: { status },  // filter parameter
})
// data shape: { launches: [...] }

// Mutation
const [bookLaunch, { loading: isBooking }] = useMutation(BOOK_LAUNCH)
await bookLaunch({ variables: { launchId: launch.id } })
```

---

## 🎨 UI Components (Copy-Paste)

```jsx
// Loading
<div className="loading-container">
  <div className="loading-spinner" />
  <p className="loading-text">Loading launches...</p>
</div>

// Error
<div className="error-container">
  <div className="error-icon">⚠️</div>
  <h3 className="error-title">Something went wrong</h3>
  <p className="error-message">{error.message}</p>
  <button className="book-btn" onClick={() => refetch()}>Retry</button>
</div>

// Empty
<div className="empty-state">
  <div className="empty-icon">🔭</div>
  <p>No launches found</p>
</div>
```

---

## ✅ Evaluation Criteria

| Criteria | Weight |
|----------|--------|
| **Custom hook design** — clean API, proper abstraction | 25% |
| **Conditional rendering** — all states handled correctly | 25% |
| **State management** — tracking booking per item | 20% |
| **Component composition** — proper prop passing, keys | 15% |
| **Code quality** — readable, follows React conventions | 15% |

---

## 💡 Hints

- Wrap fetched data: `data?.launches ?? []`
- Loading state: check `loading` from the hook
- Error state: check `error` from the hook  
- Track booking: `useState` for `bookingId`
- Pass callbacks: `onBook={handleBookLaunch}`

---

Good luck! ⚡
