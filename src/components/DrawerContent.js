import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image,ImageBackground} from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { colors } from '../styles/colors';
import { useAppContext } from '../context/AppContext';

 const items = (language) => [
  {
    label: language === 'es' ? 'Inicio' : 'Jmuru',
    icon: '🏠',
    route: 'BottomTabs',
    params: { screen: 'TabHome' },
  },
  {
    label: language === 'es' ? 'Plantas' : 'Xita',
    icon: '🌿',
    route: 'BottomTabs',
    params: { screen: 'TabPlants' },
  },
  {
    label: language === 'es' ? 'Análisis Químico' : 'Análisis Químico',
    icon: '🧪',
    route: 'ChemicalTests',
  },
  {
    label: language === 'es' ? 'Contenido Visual' : 'Contenido Visual',
    icon: '🎥',
    route: 'Videos',
  },
  {
    label: language === 'es' ? 'Consejos del Abuelo' : 'Consejos del Abuelo',
    icon: '💚',
    route: 'advice',
  },
  {
    label: language === 'es' ? 'Vocabulario' : 'Vocabulario',
    icon: '📖',
    route: 'Glossary',
  },
  {
    label: language === 'es' ? 'Reflexiones' : 'Reflexiones',
    icon: '✨',
    route: 'ReflectionLetter',
  },
  {
    label: language === 'es' ? 'Síntesis' : 'Síntesis',
    icon: '🧠',
    route: 'Synthesis',
  },
  {
    label: language === 'es' ? 'Infografía' : 'Infografía',
    icon: '📊',
    route: 'Infography',
  },
  {
    label: language === 'es' ? 'Legal' : 'Legal',
    icon: '⚖️',
    route: 'BottomTabs',
    params: { screen: 'TabLegal' },
  },
];

export const DrawerContent = ({ navigation }) => {
  const { language, toggleLanguage } = useAppContext();

  const go = (item) => {
    navigation.navigate('MainStack', {
      screen: item.route,
      params: item.params,
    });
  };

  return (
    <DrawerContentScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image
                  source={require('../../assets/images/icons/LOGOPRINCIPAL.png')}
                  style={{ width: 28, height: 20 }}
        />   
        <Text style={styles.title}>Herbolaria Mazahua</Text>
        <Text style={styles.subtitle}>Sabiduría ancestral</Text>
        <ImageBackground
  source={require('../../assets/images/decorations/fondito.jpeg')}
  style={{ flex: 1 }}
></ImageBackground>
      </View>




     {items(language).map((item,index) => (
  <TouchableOpacity
    key={`${index}-${item.label}`}
    style={styles.item}
    onPress={() => go(item)}
    activeOpacity={0.85}
  >
    <Text style={styles.itemIcon}>{item.icon}</Text>
    <Text style={styles.itemLabel}>{item.label}</Text>
  </TouchableOpacity>
))}

<TouchableOpacity
  style={styles.languageButton}
  onPress={toggleLanguage}
>
  <Text style={styles.languageText}>
    {language === 'es'
      ? 'Cambiar a Mazahua'
      : 'Jñatrjo Mazahua'}
  </Text>
</TouchableOpacity>

</DrawerContentScrollView>
  );

};

export default DrawerContent;

const styles = StyleSheet.create({
  
  content: { padding: 16 },
  header: { padding: 16, borderRadius: 20, backgroundColor: colors.greenNatural, marginBottom: 18 },
  logo: { fontSize: 38 },
  title: { color: '#fff', fontWeight: 'bold', fontSize: 20, marginTop: 8 },
  subtitle: { color: '#fff', opacity: 0.9, marginTop: 4 },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.85)', padding: 14, borderRadius: 14, marginBottom: 10, borderWidth: 1, borderColor: colors.borderLight ,shadowColor: '#000',
shadowOpacity: 0.1,
shadowRadius: 6,
elevation: 4,},
  itemIcon: { fontSize: 20, marginRight: 12 },
  itemLabel: { color: colors.textPrimary, fontSize: 15, fontWeight: '600' },

  languageButton: {
  backgroundColor: '#2E7D32',
  padding: 12,
  borderRadius: 10,
  marginTop: 15,
  alignItems: 'center',
},

languageText: {
  color: '#fff',
  fontWeight: 'bold',
},
});
