import React from 'react'
import ReactDOM from 'react-dom/client'
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client'
import App from './App'
import { link } from './graphql/mockLink'
import './styles.css'

// Apollo Client configured with mock GraphQL link
// Cache is set up with type policies for proper normalization
const client = new ApolloClient({
  link,
  cache: new InMemoryCache({
    typePolicies: {
      Launch: {
        keyFields: ['id'],
      },
    },
  }),
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>,
)
