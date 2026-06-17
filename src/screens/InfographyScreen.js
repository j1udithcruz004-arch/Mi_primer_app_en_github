import React from 'react';
import { ScreenContainer } from '../components/ScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { EmptyState } from '../components/EmptyState';

export const InfographyScreen = ({ navigation }) => (
  <ScreenContainer>
    <AppHeader title="Infografía General" subtitle="Vista visual" onMenuPress={() => navigation.openDrawer()} />
    <EmptyState title="Infografía en desarrollo" message="Aquí puedes agregar una imagen, diagrama o recurso visual interactivo." />
  </ScreenContainer>
);

export default InfographyScreen;
