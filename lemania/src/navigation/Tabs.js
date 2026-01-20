import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import Account from '../screens/Account';
import Games from '../screens/Games';
import Achievements from '../screens/Achievements';
import Menu from '../screens/Menu'



const Tab = createMaterialTopTabNavigator();

export default function Tabs() {
  return (
    <Tab.Navigator
    initialRouteName="Jogos"
      screenOptions={{
        swipeEnabled: false,
        tabBarActiveTintColor: '#F97316',
        tabBarInactiveTintColor: '#555',
        tabBarIndicatorStyle: { backgroundColor: '#F97316' },
        tabBarStyle: { backgroundColor: '#f7debfff' },
        tabBarLabelStyle: { fontWeight: 'bold' },
      }}
    >
      <Tab.Screen name="Conta" component={Account} />
      <Tab.Screen name="Jogos" component={Games} />
      <Tab.Screen name="Conquistas" component={Achievements} />
      <Tab.Screen name="Menu" component= {Menu} />
    </Tab.Navigator>
  );
}
