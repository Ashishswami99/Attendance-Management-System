import React, { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
  // Simple counter used to force re-renders across pages after data mutations
  const [version, setVersion] = useState(0)
  const refresh = useCallback(() => setVersion(v => v + 1), [])

  return (
    <AppContext.Provider value={{ version, refresh }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
