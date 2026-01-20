import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Home from '../screens/Home';
import Tabs from './Tabs';
import WordSearch from '../screens/WordSearch';
import CreateAccount from '../screens/CreateAccount';
import AccountTools from '../screens/AccountTools' ;
import History from '../screens/History' ;
import Ideas from '../screens/Ideas';
import Study from '../screens/Study';
import Settings from '../screens/Settings';
import InteractiveStory from '../screens/InteractiveStory';
import CardboardFun from '../screens/CardboardFun';


const Stack = createStackNavigator();

export default function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen name="WordSearch" component={WordSearch} />
        <Stack.Screen name="CreateAccount" component={CreateAccount} />
        <Stack.Screen name="AccountTools" component={AccountTools} /> 
        <Stack.Screen name="History" component={History} />
        <Stack.Screen name="Ideas" component={Ideas} />
        <Stack.Screen name="Study" component={Study} />
        <Stack.Screen name="Settings" component={Settings} />
        <Stack.Screen name="InteractiveStory" component={InteractiveStory} />
        <Stack.Screen name="CardboardFun" component={CardboardFun} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}