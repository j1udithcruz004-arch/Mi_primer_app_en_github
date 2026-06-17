import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';



export const CategoryCard = ({ title, icon, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={styles.title}>{title}</Text>
  </TouchableOpacity>
);

export default CategoryCard;

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: colors.whiteClear, borderRadius: 14, borderWidth: 1, borderColor: colors.borderLight, padding: 16, alignItems: 'center', marginBottom: 12 },
  icon: { fontSize: 28, marginBottom: 8 },
  title: { color: colors.greenNatural, fontWeight: 'bold' },
});
