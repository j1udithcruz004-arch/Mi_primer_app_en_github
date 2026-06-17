import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainMenuScreen } from '../screens/MainMenuScreen';
import { PlantsScreen } from '../screens/PlantsScreen';
import { LegalScreen } from '../screens/LegalScreen';
import { BottomTabBar } from '../components/BottomTabBar';

const Tab = createBottomTabNavigator();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator initialRouteName="TabHome" tabBar={(props) => <BottomTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tab.Screen name="TabPlants" component={PlantsScreen} />
      <Tab.Screen name="TabHome" component={MainMenuScreen} />
      <Tab.Screen name="TabLegal" component={LegalScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
