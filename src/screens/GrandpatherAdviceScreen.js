import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  Animated,
} from 'react-native';

const historias = [
  "La tierra presta sus plantas, nosotros solo debemos cuidarlas.",
  "Antes de cortar una planta, agradécele por compartir sus dones.",
  "La paciencia también forma parte de la medicina.",
  "Quien escucha al bosque aprende más que quien corre por él.",
  "Las plantas hablan a quien aprende a observar.",
  "La naturaleza sana cuando también la protegemos.",
];

export const GrandpatherAdviceScreen = ({ navigation }) => {
  const [index, setIndex] = useState(0);
  const fadeAnim = useState(new Animated.Value(1))[0];

  const siguienteHistoria = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();

    setIndex((prev) => (prev + 1) % historias.length);
  };

  return (
    <ImageBackground
      source={require('../../assets/images/decorations/nocheBosque.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>

        {/* BOTÓN MENÚ */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.openDrawer()}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>

        {/* TÍTULO */}
        <View style={styles.header}>
          <Text style={styles.title}>
            Consejos del Abuelo
          </Text>

          <Text style={styles.subtitle}>
            Historias junto al fuego
          </Text>
        </View>

        {/* BURBUJA DE HISTORIA */}
        <Animated.View
          style={[
            styles.storyBubble,
            { opacity: fadeAnim },
          ]}
        >
          <Text style={styles.storyText}>
            "{historias[index]}"
          </Text>

          <Text style={styles.signature}>
            — Abuelo Mazahua
          </Text>
        </Animated.View>

        {/* ESCENA */}
        <View style={styles.sceneContainer}>

          <TouchableOpacity
            activeOpacity={0.95}
            onPress={siguienteHistoria}
          >
            <Image
              source={require('../../assets/images/decorations/abueloFogata.png')}
              style={styles.sceneImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.helpText}>
            Toca la fogata para escuchar otra historia
          </Text>

        </View>

        {/* INDICADORES */}
        <View style={styles.indicators}>
          {historias.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                index === i && styles.activeDot,
              ]}
            />
          ))}
        </View>

      </View>
    </ImageBackground>
  );
};

export default GrandpatherAdviceScreen;

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingTop: 60,
    paddingBottom: 30,
    justifyContent: 'space-between',
  },

  menuButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 100,
  },

  menuIcon: {
    color: '#FFF',
    fontSize: 30,
  },

  header: {
    alignItems: 'center',
    marginTop: 30,
  },

  title: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: '#FFD180',
    fontSize: 16,
    marginTop: 6,
    fontStyle: 'italic',
  },

  storyBubble: {
    alignSelf: 'center',
    width: '88%',
    backgroundColor: 'rgba(255,248,225,0.95)',
    borderRadius: 30,
    padding: 15,

    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },

  storyText: {
    fontSize: 22,
    lineHeight: 34,
    textAlign: 'center',
    color: '#4E342E',
    fontStyle: 'italic',
  },

  signature: {
    marginTop: 18,
    textAlign: 'right',
    color: '#8D6E63',
    fontSize: 15,
  },

  sceneContainer: {
    alignItems: 'center',
  },

  sceneImage: {
    width: 360,
    height: 360,
  },

  helpText: {
    marginTop: 10,
    color: '#FFE082',
    fontSize: 14,
    textAlign: 'center',
  },

  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#999',
    marginHorizontal: 4,
  },

  activeDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FFB74D',
  },
});