import React from 'react';
import Routes from './src/navigation';
import { ParentalSettingsProvider } from './src/context/ParentalSettingsContext';

export default function App() {
  return (
    <ParentalSettingsProvider>
      <Routes />
    </ParentalSettingsProvider>
  );
}