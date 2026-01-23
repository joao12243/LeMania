import React, { createContext, useState, useEffect } from 'react';

export const ParentalSettingsContext = createContext();

export function ParentalSettingsProvider({ children }) {
  const [allowGames, setAllowGames] = useState(true);
  const [allowSharpObjects, setAllowSharpObjects] = useState(false);
  const [ageRestriction, setAgeRestriction] = useState(6);

  const [dailyLimit, setDailyLimit] = useState(60); // minutos
  const [timeUsedToday, setTimeUsedToday] = useState(0);

  //  NOVO SISTEMA GLOBAL DE BLOQUEIO
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [blockedToday, setBlockedToday] = useState(false);

  const [bedtimeMode, setBedtimeMode] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [calmMode, setCalmMode] = useState(false);
  const [educationalMode, setEducationalMode] = useState(false);
  const [difficulty, setDifficulty] = useState('Fácil');

  //  INICIA O CRONÔMETRO QUANDO OS PAIS DEFINEM UM LIMITE
  useEffect(() => {
    if (dailyLimit > 0) {
      setRemainingSeconds(dailyLimit * 60);
      setBlockedToday(false);
    }
  }, [dailyLimit]);

  // ⏱ CONTADOR GLOBAL
  useEffect(() => {
    if (!timerRunning) return;
    if (remainingSeconds <= 0) {
      setTimerRunning(false);
      setBlockedToday(true); //  BLOQUEIA TUDO
      return;
    }

    const timer = setInterval(() => {
      setRemainingSeconds(prev => prev - 1);
      setTimeUsedToday(prev => prev + 1 / 60);
    }, 1000);

    return () => clearInterval(timer);
  }, [timerRunning, remainingSeconds]);

  // 🌙 RESET AUTOMÁTICO A CADA 24H
  useEffect(() => {
    const resetTimer = setInterval(() => {
      setBlockedToday(false);
      setRemainingSeconds(dailyLimit * 60);
      setTimeUsedToday(0);
    }, 86400000);

    return () => clearInterval(resetTimer);
  }, [dailyLimit]);

  return (
    <ParentalSettingsContext.Provider
      value={{
        allowGames, setAllowGames,
        allowSharpObjects, setAllowSharpObjects,
        ageRestriction, setAgeRestriction,
        dailyLimit, setDailyLimit,
        timeUsedToday, setTimeUsedToday,

        remainingSeconds, setRemainingSeconds,
        timerRunning, setTimerRunning,
        blockedToday, setBlockedToday,

        bedtimeMode, setBedtimeMode,
        voiceEnabled, setVoiceEnabled,
        calmMode, setCalmMode,
        educationalMode, setEducationalMode,
        difficulty, setDifficulty,
      }}
    >
      {children}
    </ParentalSettingsContext.Provider>
  );
}
