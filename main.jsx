import React from 'react'
import ReactDOM from 'react-dom/client'
import AppRouter from './ProductCatalog' // This imports the custom router we built

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>,
)