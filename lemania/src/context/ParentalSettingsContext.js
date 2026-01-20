import React, { createContext, useState } from 'react';

export const ParentalSettingsContext = createContext();

export function ParentalSettingsProvider({ children }) {
  const [allowGames, setAllowGames] = useState(true);
  const [allowSharpObjects, setAllowSharpObjects] = useState(false);
  const [ageRestriction, setAgeRestriction] = useState(6);

  return (
    <ParentalSettingsContext.Provider
      value={{
        allowGames,
        setAllowGames,
        allowSharpObjects,
        setAllowSharpObjects,
        ageRestriction,
        setAgeRestriction,
      }}
    >
      {children}
    </ParentalSettingsContext.Provider>
  );
}
