import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  ImageBackground,
  Animated,
  FlatList,
  TouchableOpacity,
  Modal,
  StatusBar,
} from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';

const { width, height } = Dimensions.get('window');
const ITEM_WIDTH = width * 0.8;
const SPACING = 20;

const memories = [
  {
    image: require('../../assets/images/gallery/1.jpeg'),
    title: 'Raíces Mazahuas',
    description: 'La tierra recuerda lo que nuestros abuelos enseñaron.',
  },
  {
    image: require('../../assets/images/gallery/2.jpeg'),
    title: 'Tradición Ancestral',
    description: 'Las manos que preparan remedios conservan la sabiduría del pueblo.',
  },
  {
    image: require('../../assets/images/gallery/3.jpeg'),
    title: 'Mujeres de la Tierra',
    description: 'Las abuelas han sido guardianas de la memoria y de las plantas.',
  },
  {
    image: require('../../assets/images/gallery/4.jpeg'),
    title: 'Memoria Cultural',
    description: 'Recordar también es una forma de preservar.',
  },
  {
    image: require('../../assets/images/gallery/5.jpeg'),
    title: 'Espiritualidad Mazahua',
    description: 'Cada gesto y ceremonia guarda una enseñanza ancestral.',
  },
];

export const SynthesisScreen = () => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (image) => {
    setSelectedImage(image);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedImage(null);
  };

  return (
    <ImageBackground
      source={require('../../assets/images/decorations/caja.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar hidden />
      <View style={styles.overlay}>
        <ScreenContainer>
          {/* Título emocional */}
          <View style={styles.header}>
            <Text style={styles.mainTitle}>Huellas de Nuestra Memoria</Text>
            <Text style={styles.mainPhrase}>
              Cada fotografía guarda una historia, una enseñanza y una parte del corazón mazahua.
            </Text>
          </View>

          {/* Galería horizontal */}
          <Animated.FlatList
            data={memories}
            keyExtractor={(_, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={ITEM_WIDTH + SPACING}
            decelerationRate="fast"
            contentContainerStyle={{ paddingHorizontal: (width - ITEM_WIDTH) / 2 }}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: true }
            )}
            renderItem={({ item, index }) => {
              const inputRange = [
                (index - 1) * (ITEM_WIDTH + SPACING),
                index * (ITEM_WIDTH + SPACING),
                (index + 1) * (ITEM_WIDTH + SPACING),
              ];

              const scale = scrollX.interpolate({
                inputRange,
                outputRange: [0.8, 1, 0.8],
                extrapolate: 'clamp',
              });

              const translateY = scrollX.interpolate({
                inputRange,
                outputRange: [50, 0, 50],
                extrapolate: 'clamp',
              });

              return (
                <TouchableOpacity activeOpacity={0.9} onPress={() => openModal(item.image)}>
                  <Animated.View
                    style={[
                      styles.card,
                      {
                        transform: [{ scale }, { translateY }],
                      },
                    ]}
                  >
                    <Image source={item.image} style={styles.image} />
                    <View style={styles.caption}>
                      <Text style={styles.cardTitle}>{item.title}</Text>
                      <Text style={styles.cardDescription}>{item.description}</Text>
                    </View>
                  </Animated.View>
                </TouchableOpacity>
              );
            }}
          />
        </ScreenContainer>

        {/* Modal de imagen */}
        <Modal visible={modalVisible} transparent animationType="fade">
          <View style={styles.modalContainer}>
            <TouchableOpacity style={styles.modalCloseArea} activeOpacity={1} onPress={closeModal}>
              <Image source={selectedImage} style={styles.modalImage} />
              <Text style={styles.modalText}>Toca cualquier parte para regresar</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </View>
    </ImageBackground>
  );
};

export default SynthesisScreen;

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  header: {
    marginTop: 70,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  mainTitle: {
    fontSize: 32,
    color: '#F4E6C8',
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 2,
  },
  mainPhrase: {
    marginTop: 12,
    fontSize: 16,
    color: '#FFF8E1',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  card: {
    width: ITEM_WIDTH,
    marginHorizontal: SPACING / 2,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: '#D4AF37',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  image: {
    width: '100%',
    height: height * 0.55,
    resizeMode: 'cover',
  },
  caption: {
    padding: 14,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFD966',
  },
  cardDescription: {
    marginTop: 6,
    fontSize: 14,
    color: '#FFF8E1',
    lineHeight: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalImage: {
    width: width * 0.92,
    height: height * 0.72,
    borderRadius: 22,
    borderWidth: 4,
    borderColor: '#FFD966',
  },
  modalText: {
    marginTop: 20,
    fontSize: 14,
    fontStyle: 'italic',
    color: '#FFF8E1',
    textAlign: 'center',
  },
});