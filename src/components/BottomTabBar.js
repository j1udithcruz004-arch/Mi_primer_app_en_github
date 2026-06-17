import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

const icons = {
  TabPlants: '🌿',
  TabHome: '🏠',
  TabLegal: '⚖️',
};

const labels = {
  TabPlants: 'Plantas',
  TabHome: 'Inicio',
  TabLegal: 'Legal',
};

export const BottomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
        };
        return (
          <TouchableOpacity key={route.key} onPress={onPress} style={[styles.item, isFocused && styles.active]} activeOpacity={0.85}>
            <Text style={styles.icon}>{icons[route.name] || '•'}</Text>
            <Text style={[styles.label, isFocused && styles.activeLabel]}>{labels[route.name] || route.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomTabBar;

const styles = StyleSheet.create({
  container: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: colors.borderLight, paddingVertical: 8, paddingHorizontal: 12 },
  item: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 16 },
  active: { backgroundColor: 'rgba(116,140,79,0.12)' },
  icon: { fontSize: 20 },
  label: { marginTop: 2, fontSize: 12, color: colors.textSecondary },
  activeLabel: { color: colors.greenNatural, fontWeight: 'bold' },
});
