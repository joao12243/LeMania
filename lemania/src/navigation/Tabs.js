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
        tabBarActiveTintColor: '#f1b926',
        tabBarInactiveTintColor: '#ffffff',
        tabBarIndicatorStyle: { backgroundColor: '#f1b926' },
        tabBarStyle: { backgroundColor: '#395845' },
        tabBarLabelStyle: { fontWeight: 'bold' },
      }}
    >
      <Tab.Screen name="Conta" component={Account} />
      <Tab.Screen name="Jogos" component={Games} />
      <Tab.Screen name="Conquista" component={Achievements} />
      <Tab.Screen name="Menu" component={Menu} />
    </Tab.Navigator>
  );
}
