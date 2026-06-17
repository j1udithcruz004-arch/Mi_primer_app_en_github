import React from 'react';
import { View, Text, StyleSheet ,ImageBackground,ScrollView} from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { PremiumCard } from '../components/PremiumCard';
import { colors } from '../styles/colors';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppContext } from '../context/AppContext';
import { texts } from '../translations/texts';


const menuItems = [
  { title: 'Plantas', description: 'Explora especies medicinales.', image: require('../../assets/images/icons/plantas.jpeg'), route: 'TabPlants', type: 'tab' },
  { title: 'Análisis Químico', description: 'Consulta pruebas y resultados.',  image: require('../../assets/images/icons/analisisquimico.jpeg'), route: 'ChemicalTests', type: 'stack' },
  { title: 'Videos', description: 'Contenido visual educativo.',  image: require('../../assets/images/icons/videos.jpeg'), route: 'Videos', type: 'stack' },
  { title: 'Consejos del Abuelo', description: 'Sabiduría tradicional.',  image: require('../../assets/images/icons/consejosdelabuelo.jpeg'), route: 'advice', type: 'stack' },
  { title: 'Vocabulario', description: 'Términos y significados.',  image: require('../../assets/images/icons/vocabulario.jpeg'), route: 'Glossary', type: 'stack' },
  { title: 'Reflexiones', description: 'Textos culturales y sagrados.',  image: require('../../assets/images/icons/reflexiones.jpeg'), route: 'ReflectionLetter', type: 'stack' },
  { title: 'Galería fotográfica', description: 'Resumen de aprendizaje.',  image: require('../../assets/images/icons/galeriafotografica.jpeg'), route: 'Synthesis', type: 'stack' },
  { title: 'Infografía', description: 'Vista visual general.',  image: require('../../assets/images/icons/infografia.jpeg'), route: 'Infography', type: 'stack' },
  { title: 'Legal', description: 'Términos y condiciones.',  image: require('../../assets/images/icons/terminolegal.jpeg'), route: 'TabLegal', type: 'tab' },
];

export const MainMenuScreen = ({ navigation }) => {
    const { language } = useAppContext();

  const goToScreen = (item) => {
    if (item.type === 'tab') {
      navigation.navigate('BottomTabs', { screen: item.route });
    } else {
      navigation.navigate(item.route);
    }
  };

  
    return (
  <ImageBackground
    source={require('../../assets/images/decorations/FONDO.jpeg')}
    style={styles.background}
    resizeMode="cover"
  >

    <ScreenContainer style={styles.screenOverlay}>

      <AppHeader onMenuPress={() => navigation.openDrawer()} />

      <ImageBackground
        source={require('../../assets/images/decorations/mazahuaFondo.jpeg')}
        style={styles.hero}
        imageStyle={{ borderRadius: 30 }}
      >

        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.overlay}
        >

          <Text style={styles.heroSubtitle}>
            {texts[language].cultura}
          </Text>

          <Text style={styles.heroTitle}>
            HERBOLARIA
            {'\n'}
            MAZAHUA
          </Text>

          <Text style={styles.heroText}>
              {texts[language].descripcionPrincipal}

          </Text>

        </LinearGradient>

      </ImageBackground>

      <View style={styles.separatorContainer}>
        <View style={styles.separatorLine} />
        <Text style={styles.separatorText}>
          {texts[language].sabiduria}
        </Text>
        <View style={styles.separatorLine} />
      </View>

      <Text style={styles.sectionTitle}>
        {texts[language].explora}
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carousel}
      >
        {menuItems.map((item) => (
          <PremiumCard
            key={item.route}
            image={item.image}
            title={item.title}
            description={item.description}
            onPress={() => goToScreen(item)}
          />
        ))}
      </ScrollView>

    </ScreenContainer>

  </ImageBackground>
);
};

export default MainMenuScreen;

const styles = StyleSheet.create({
  banner: { backgroundColor: colors.yellowWarm, borderRadius: 20, padding: 20, marginBottom: 22 },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: colors.textPrimary },
  bannerText: { marginTop: 8, fontSize: 14, color: colors.textPrimary, lineHeight: 21 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' , paddingBottom:120},
  hero: {
  height: 420,
  marginBottom: 24,
  justifyContent: 'flex-end',
  shadowColor: '#000',
  shadowOpacity: 0.35,
  shadowRadius: 12,
  elevation: 10,
},

overlay: {
  flex: 1,
  justifyContent: 'flex-end',
  padding: 24,
  borderRadius: 28,
},

heroSubtitle: {
  color: '#F5E6CC',
  fontSize: 18,
  marginBottom: 10,
},

heroTitle: {
  color: '#fff',
  fontSize: 41,
  fontWeight: 'bold',
  lineHeight: 46,
  letterSpacing: 2,
},

heroText: {
  color: '#fff',
  marginTop: 12,
  fontSize: 16,
  lineHeight: 24,
},
imageContainer: {
  width: 70,
  height: 70,
  borderRadius: 20,
  backgroundColor: 'rgba(255,255,255,0.08)',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 16,
},

image: {
  width: 42,
  height: 42,
  resizeMode: 'contain',
},

carousel: {
  paddingBottom: 10,
  paddingRight: 20,
},

separatorContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 25,
  marginTop: 5,
},

separatorLine: {
  flex: 1,
  height: 1,
  backgroundColor: '#B88952',
},

separatorText: {
  marginHorizontal: 10,
  color: '#8B5A2B',
  fontSize: 14,
  fontWeight: '600',
  letterSpacing: 1,
},
sectionTitle: {
  fontSize: 32,
  fontWeight: 'bold',
  color: '#4B1E1E',
  marginBottom: 20,
  letterSpacing: 1,
},
background: {
  flex: 1,
},

screenOverlay: {
  backgroundColor: 'rgba(245,239,230,0.92)',
},

});
