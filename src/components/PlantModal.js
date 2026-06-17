import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { View, Text, Modal, Image,ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';
import { useAppContext } from '../context/AppContext';
import { ImageBackground } from 'react-native';
import { imagesapp } from '../utils/imagesapp';

export const PlantModal = ({ visible, plant, onClose }) => {
  const { toggleFavorite, isFavorite } = useAppContext();
  const fadeAnim = useRef(new Animated.Value(0)).current;
const scaleAnim = useRef(new Animated.Value(0.4)).current;
const translateY = useRef(new Animated.Value(50)).current;

useEffect(() => {
  fadeAnim.setValue(0);
scaleAnim.setValue(0.4);
translateY.setValue(50);
  Animated.parallel([

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }),
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }),
    Animated.timing(translateY, {
      toValue: 0,
      duration: 1500,
      useNativeDriver: true,
    }),
  ]).start();
}, [plant]);

  if (!visible || !plant) return null;

  const favorite = isFavorite(plant.id);

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <ImageBackground
    source={require('../../assets/images/decorations/TAPETE.jpeg')}
    style={{ flex: 1 }}
    resizeMode="cover"
  >
    <View style={{
  flex:1,
}}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>

          <ImageBackground
  source={require('../../assets/images/decorations/bordadito.jpeg')}
  style={styles.bordadito}
  resizeMode="stretch"
>



          <TouchableOpacity onPress={onClose}><Text style={styles.headerAction}>←</Text></TouchableOpacity>
          <Text style={styles.headerTitle}>Detalle de planta</Text>
          <TouchableOpacity onPress={() => toggleFavorite(plant)}><Text style={styles.headerAction}>{favorite ? '❤️' : '♡'}</Text></TouchableOpacity>

          </ImageBackground>
        </View>

        <Animated.View
                style={[
                 styles.hero,
         {
                opacity: fadeAnim,
                 transform: [
                  { scale: scaleAnim },
                  { translateY:translateY},
                 ],
    },
  ]}
>

<View style={styles.imageContainer}>
  <Image
    source={require('../../assets/images/decorations/bordadocircular.png')}
    style={styles.bordado}
    resizeMode="contain"
  />

          <Image
              source={imagesapp[plant.imageninicio]}
              style={styles.plantImage}
              resizeMode="cover"
              
/>
</View>
          <Text style={styles.name}>{plant.nombreComun}</Text>
          <Text style={styles.scientific}>{plant.nombreCientifico}</Text>
          <Text style={styles.mazahua}>Mazahua: {plant.nombreMazahua}</Text>
                  </Animated.View>


        <Section title="Descripción" text={plant.descripcion} />
        <Section title="Usos recomendados" text={plant.usoMedicinal} />
        <Section title="Origen" text={plant.origen} />
        <Section title="Importancia cultural" text={plant.importanciaCultural} />

        <View style={styles.poemCard}>
          <Text style={styles.poemTitle}>Composición poética</Text>
          
          <Text style={styles.poem}>“{plant.composicionPoetica}”</Text>
        </View>
      </ScrollView>
      </View>

        </ImageBackground>

    </Modal>
  );
};

const Section = ({ title, text }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <Text style={styles.sectionText}>{text}</Text>
  </View>
);

export default PlantModal;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent'},
  content: { paddingBottom: 30 },

imageContainer: {
  width: 300,
  height: 300,
  justifyContent: 'center',
  alignItems: 'center',
  
},

bordado: {
  position: 'absolute',
  width: 320,
  height: 320,
    zIndex: 1,

},

plantImage: {
  width: 210,
  height: 210,
  borderRadius: 105,
    zIndex: 2,

},
  
  header: {
  width: '100%',
  height: 120,
  position: 'relative',
},



  headerTitle: { color: '#121111', fontSize: 22, fontWeight: 'bold' },
  headerAction: { color: '#0d0d0d', fontSize: 28, fontWeight: 'bold' },
hero: {
  margin: 16,
  backgroundColor: 'rgba(252, 253, 232, 0.88)',
  borderRadius: 28,
  padding: 24,
  alignItems: 'center',
  shadowColor: '#000',
  shadowOpacity: 0.08,
  shadowRadius: 12,
  elevation: 5,
},  name: { fontSize: 28, fontWeight: 'bold', color: colors.greenNatural, marginTop: 8 },
  scientific: { fontSize: 14, fontStyle: 'italic', color: colors.textSecondary, marginTop: 4 },
  mazahua: { fontSize: 14, color: colors.textPrimary, marginTop: 4 },
  section: { marginHorizontal: 16, marginBottom: 14, backgroundColor: '#f0f0d7', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.borderLight },
  sectionTitle: { color: colors.greenNatural, fontWeight: 'bold', fontSize: 16, marginBottom: 6 },
  sectionText: { color: colors.textPrimary, fontSize: 14, lineHeight: 21 },
  poemCard: { marginHorizontal: 16, backgroundColor: colors.yellowWarm, borderRadius: 16, padding: 18 },
  poemTitle: { fontWeight: 'bold', color: colors.textPrimary, marginBottom: 8 },
  poem: { fontStyle: 'italic', color: colors.textPrimary, textAlign: 'center', lineHeight: 22 },
  
  plantImage: {
  width: 220,
  height: 220,
  borderRadius: 110,
}


});
