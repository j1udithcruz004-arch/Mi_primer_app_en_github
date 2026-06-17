import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

export const ScreenContainer = ({ children, scroll = true }) => {
  if (scroll) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return <SafeAreaView style={styles.safe}>{children}</SafeAreaView>;
};

export default ScreenContainer;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.creamSoft },
  container: { flex: 1, backgroundColor: colors.creamSoft },
  content: { padding: 16, paddingBottom: 40 },
});
