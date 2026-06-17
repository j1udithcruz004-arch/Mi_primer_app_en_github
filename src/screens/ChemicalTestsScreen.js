import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Image,
  ImageBackground,
  Dimensions,
} from 'react-native';

import { AppHeader } from '../components/AppHeader';

const { width } = Dimensions.get('window');

const petalData = {
  ruda: {
    icon: '🌿',
    title: 'Ruda',
    value: '76.66 °C',
    detail: 'M1: 71° | M2: 85° | M3: 74°',
    color: '#E65100',
    phrase: 'La tierra guarda la memoria de nuestros abuelos.',
  },

  ph: {
    icon: '🧪',
    title: 'Nivel de pH',
    value: '6',
    detail: 'M1: 6 | M2: 5 | M3: 7',
    color: '#1565C0',
    phrase: 'Todas las plantas son sagradas.',
  },

  tiempo: {
    icon: '⏱️',
    title: 'Tiempo',
    value: '5 min 20 s',
    detail: 'Promedio de preparación',
    color: '#6A1B9A',
    phrase: 'La paciencia también es medicina.',
  },

  cantidad: {
    icon: '💧',
    title: 'Cantidad',
    value: '233 ml',
    detail: 'M1:299 ml | M2:275 ml | M3:125 ml',
    color: '#00897B',
    phrase: 'Cada planta tiene un equilibrio propio.',
  },

  color: {
    icon: '🎨',
    title: 'Color',
    value: 'Nivel 2',
    detail: 'Coloración media observada',
    color: '#F9A825',
    phrase: 'No se puede amar lo que no se conoce.',
  },

  sabor: {
    icon: '😋',
    title: 'Sabor',
    value: 'Nivel 2',
    detail: 'Intensidad media',
    color: '#C62828',
    phrase: 'La naturaleza habla a través de los sentidos.',
  },

  consistencia: {
    icon: '🥄',
    title: 'Consistencia',
    value: 'Nivel 2',
    detail: 'Consistencia media',
    color: '#2E7D32',
    phrase: 'La sabiduría se transmite observando.',
  },

  concentracion: {
    icon: '⚗️',
    title: 'Concentración',
    value: 'Nivel 2',
    detail: 'Concentración media observada',
    color: '#6D4C41',
    phrase: 'Toda preparación requiere equilibrio.',
  },
};

export const ChemicalTestsScreen = ({ navigation }) => {
  const [selectedPetal, setSelectedPetal] =
    useState('temperatura');


    
    const particles = Array.from({ length: 12 });
  const scaleAnim = useRef(
    new Animated.Value(0.8)
  ).current;

  const floatAnim = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const selected =
    petalData[selectedPetal];

  return (
    <ImageBackground
      source={require('../../assets/images/decorations/sabiduria.jpeg')}
      style={styles.background}
    >
      <View style={styles.overlay}>

        <AppHeader
          title="Análisis Fisicoquímico"
          subtitle="Infusión de Manzanilla"
          onMenuPress={() =>
            navigation.openDrawer()
          }
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
        >

          <View style={styles.flowerContainer}>
{particles.map((_, index) => (
  <View
    key={index}
    style={{
      position: 'absolute',
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: '#FFD54F',
      top: Math.random() * 330,
      left: Math.random() * 330,
      opacity: 0.4,
    }}
  />
))}
            <TouchableOpacity
              style={[styles.petal, styles.top]}
              onPress={() =>
                setSelectedPetal('temperatura')
              }
            >
              <Text style={styles.petalEmoji}>
                🌡️
              </Text>

              <Text style={styles.petalName}>
                Temp.
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.petal, styles.topRight]}
              onPress={() =>
                setSelectedPetal('ph')
              }
            >
              <Text style={styles.petalEmoji}>
                🧪
              </Text>

              <Text style={styles.petalName}>
                pH
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.petal, styles.right]}
              onPress={() =>
                setSelectedPetal('tiempo')
              }
            >
              <Text style={styles.petalEmoji}>
                ⏱️
              </Text>

              <Text style={styles.petalName}>
                Tiempo
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.petal, styles.bottomRight]}
              onPress={() =>
                setSelectedPetal('cantidad')
              }
            >
              <Text style={styles.petalEmoji}>
                💧
              </Text>

              <Text style={styles.petalName}>
                Cant.
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.petal, styles.bottom]}
              onPress={() =>
                setSelectedPetal('color')
              }
            >
              <Text style={styles.petalEmoji}>
                🎨
              </Text>

              <Text style={styles.petalName}>
                Color
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.petal, styles.bottomLeft]}
              onPress={() =>
                setSelectedPetal('sabor')
              }
            >
              <Text style={styles.petalEmoji}>
                😋
              </Text>

              <Text style={styles.petalName}>
                Sabor
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.petal, styles.left]}
              onPress={() =>
                setSelectedPetal('consistencia')
              }
            >
              <Text style={styles.petalEmoji}>
                🥄
              </Text>

              <Text style={styles.petalName}>
                Cons.
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.petal, styles.topLeft]}
              onPress={() =>
                setSelectedPetal('concentracion')
              }
            >
              <Text style={styles.petalEmoji}>
                ⚗️
              </Text>

              <Text style={styles.petalName}>
                Conc.
              </Text>
            </TouchableOpacity>

            <Animated.View
              style={[
                styles.centerFlower,
                {
                  transform: [
                    { scale: scaleAnim },
                    {
                      translateY:
                        floatAnim,
                    },
                  ],
                },
              ]}
            >
              <Image
                source={require('../../assets/images/plants/Manzanilla.png')}
                style={styles.flowerImage}
              />
            </Animated.View>

          </View>

          <View
            style={[
              styles.infoCard,
              {
                borderLeftWidth: 8,
                borderLeftColor:
                  selected.color,
              },
            ]}
          >
            <Text style={styles.infoIcon}>
              {selected.icon}
            </Text>

            <Text style={styles.infoTitle}>
              {selected.title}
            </Text>

            <Text style={styles.infoValue}>
              {selected.value}
            </Text>

            <Text style={styles.infoDetail}>
              {selected.detail}
            </Text>

            <Text
              style={styles.ancestralPhrase}
            >
              "{selected.phrase}"
            </Text>
          </View>

          <View style={styles.reflectionCard}>
            <Text
              style={styles.reflectionTitle}
            >
              🌿 Reflexión Mazahua
            </Text>

            <Text
              style={styles.reflectionText}
            >
              Todas las plantas son
              sagradas; ellas
              materializan la vida y la
              memoria de nuestros
              pueblos.
            </Text>
          </View>

        </ScrollView>

      </View>
    </ImageBackground>
  );
};

export default ChemicalTestsScreen;

const styles = StyleSheet.create({

  background: {
  flex: 1,
},

overlay: {
  flex: 1,
},

flowerContainer: {
  width: 320,
  height: 320,
  alignSelf: 'center',
  marginTop: 190,
  marginBottom: 30,
  
},


petal: {
  position: 'absolute',

  width: 95,
  height: 95,

  borderRadius: 50,

  backgroundColor: '#FFFDF7',

  justifyContent: 'center',
  alignItems: 'center',

  borderWidth: 2,
  borderColor: '#F4C430',

  shadowColor: '#000',
  shadowOpacity: 0.18,
  shadowRadius: 8,
  shadowOffset: {
    width: 0,
    height: 4,
  },

  elevation: 8,
},

petalEmoji: {
  fontSize: 28,
},

petalName: {
  fontSize: 12,
  fontWeight: '700',
  color: '#4A4038',
  marginTop: 3,
},

top: {
  top: 0,
  left: 115,
},

topRight: {
  top: 18,
  right: 18,
},

right: {
  top: 110,
  right: 0,
},

bottomRight: {
  bottom: 20,
  right: 20,
},

bottom: {
  bottom: 0,
  left: 110,
},

bottomLeft: {
  bottom: 30,
  left: 20,
},

left: {
  top: 100,
  left: 0,
},

topLeft: {
  top: 8,
  left: 20,
},

centerFlower: {
  position: 'absolute',

  top: 100,
  left: 95,

  width: 130,
  height: 130,

  borderRadius: 65,

  backgroundColor: '#F4C430',

  justifyContent: 'center',
  alignItems: 'center',

  borderWidth: 5,
  borderColor: '#FFE082',

  shadowColor: '#FFD54F',
  shadowOpacity: 1,
  shadowRadius: 25,
  shadowOffset: {
    width: 0,
    height: 0,
  },

  elevation: 20,
},

flowerImage: {
  width: 118,
  height: 118,
  borderRadius: 60,
},

infoCard: {
  backgroundColor: '#FFFFFF',

  marginHorizontal: 20,
  marginTop: 10,

  borderRadius: 25,

  padding: 25,

  elevation: 8,

  shadowColor: '#000',
  shadowOpacity: 0.1,
  shadowRadius: 8,
},

infoIcon: {
  fontSize: 42,
},

infoTitle: {
  fontSize: 24,
  fontWeight: 'bold',

  color: '#2E7D32',

  marginTop: 10,
},

infoValue: {
  fontSize: 34,
  fontWeight: 'bold',

  color: '#222',

  marginTop: 10,
},

infoDetail: {
  fontSize: 16,
  color: '#666',

  marginTop: 10,

  lineHeight: 22,
},

ancestralPhrase: {
  marginTop: 16,

  fontStyle: 'italic',

  color: '#6A4F2D',

  lineHeight: 24,

  fontSize: 15,
},

reflectionCard: {
  marginHorizontal: 20,
  marginTop: 20,

  backgroundColor: '#E8F5E9',

  borderRadius: 20,

  padding: 20,

  marginBottom: 60,

  borderLeftWidth: 6,
  borderLeftColor: '#2E7D32',
},

reflectionTitle: {
  fontSize: 18,
  fontWeight: 'bold',

  color: '#2E7D32',
},

reflectionText: {
  marginTop: 10,

  fontStyle: 'italic',

  color: '#444',

  lineHeight: 24,
},

  

});