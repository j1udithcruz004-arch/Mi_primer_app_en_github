import React, { useEffect, useRef } from 'react';
import { Text, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';
import { wp } from '../utils/responsive';

const flowerSize = wp(70);
const petalWidth = flowerSize * 0.27;
const petalHeight = flowerSize * 0.36;
const centerSize = flowerSize * 0.2;

const petals = [
  { id: 1, top: flowerSize * 0.00, left: flowerSize * 0.36 },
  { id: 2, top: flowerSize * 0.27, left: flowerSize * 0.68 },
  { id: 3, top: flowerSize * 0.65, left: flowerSize * 0.55 },
  { id: 4, top: flowerSize * 0.65, left: flowerSize * 0.17 },
  { id: 5, top: flowerSize * 0.27, left: flowerSize * 0.03 },
];

export const FlowerMenu = ({ onSelect }) => {
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();
  }, [opacity, scale]);

  return (
    <Animated.View style={[styles.container, { opacity, transform: [{ scale }] }]}> 
      {petals.map((petal) => (
        <TouchableOpacity key={petal.id} activeOpacity={0.8} onPress={() => onSelect(petal.id)} style={[styles.petal, { top: petal.top, left: petal.left }]}> 
          <Text style={styles.petalText}>{petal.id}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity activeOpacity={0.8} onPress={() => onSelect(0)} style={styles.center}>
        <Text style={styles.centerText}>🌿</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default FlowerMenu;

const styles = StyleSheet.create({
  container: { width: 260, height: 260, alignSelf: 'center', marginTop: 20, marginBottom: 30, position: 'relative' },
  petal: { position: 'absolute', width: 70, height: 95, backgroundColor: '#21A7C9', borderRadius: 40, borderWidth: 3, borderColor: colors.greenNatural, justifyContent: 'center', alignItems: 'center', transform: [{ rotate: '45deg' }] },
  petalText: { color: '#fff', fontSize: 18, fontWeight: 'bold', transform: [{ rotate: '-45deg' }] },
  center: { position: 'absolute', top: 105, left: 105, width: 50, height: 50, borderRadius: 25, backgroundColor: colors.yellowWarm, borderWidth: 3, borderColor: colors.greenNatural, justifyContent: 'center', alignItems: 'center' },
  centerText: { fontSize: 22 },
});
