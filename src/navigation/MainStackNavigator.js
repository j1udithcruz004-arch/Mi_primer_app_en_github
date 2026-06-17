import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BottomTabNavigator } from './BottomTabNavigator';
import { ChemicalTestsScreen } from '../screens/ChemicalTestsScreen';
import { ReflectionLetterScreen } from '../screens/ReflectionLetterScreen';
import { VideosScreen } from '../screens/VideosScreen';
import { GrandpatherAdviceScreen } from '../screens/GrandpatherAdviceScreen';
import GlossaryScreen  from '../screens/GlossaryScreen';
import { SynthesisScreen } from '../screens/SynthesisScreen';
import { InfographyScreen } from '../screens/InfographyScreen';

const Stack = createNativeStackNavigator();

export const MainStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BottomTabs" component={BottomTabNavigator} />
      <Stack.Screen name="ChemicalTests" component={ChemicalTestsScreen} />
      <Stack.Screen name="Videos" component={VideosScreen} />
      <Stack.Screen name="advice" component={GrandpatherAdviceScreen} />
      <Stack.Screen name="Glossary" component={GlossaryScreen} />
      <Stack.Screen name="ReflectionLetter" component={ReflectionLetterScreen} />
      <Stack.Screen name="Synthesis" component={SynthesisScreen} />
      <Stack.Screen name="Infography" component={InfographyScreen} />
    </Stack.Navigator>
  );
};

export default MainStackNavigator;
