import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { ParentalSettingsContext } from '../context/ParentalSettingsContext';

export default function SleepGuard({ children }) {
  const { sleepMode, sleepStart, sleepEnd } = useContext(ParentalSettingsContext);

  const hour = new Date().getHours();

  const sleeping =
    sleepMode &&
    (hour >= sleepStart || hour < sleepEnd);

  if (sleeping) {
    return (
      <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
        <Text style={{ fontSize: 22 }}> Hora de descansar</Text>
        <Text>O app está em modo dormir</Text>
      </View>
    );
  }

  return children;
}