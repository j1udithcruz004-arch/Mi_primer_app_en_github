import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet,ImageBackground } from 'react-native';
import plantsData from '../data/plants.json';
import { PlantCard } from '../components/PlantCard';
import { PlantModal } from '../components/PlantModal';
import { colors } from '../styles/colors';
import { normalizeText } from '../utils/helpers';
import { useAppContext } from '../context/AppContext';
import { imagesapp } from '../utils/imagesapp';

export const PlantsScreen = () => {
  const [query, setQuery] = useState('');
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const { isFavorite } = useAppContext();

  const plants = useMemo(() => {
    const q = normalizeText(query);

    return plantsData
      .filter((plant) => normalizeText(plant.nombreComun).includes(q) || normalizeText(plant.descripcion).includes(q))
      .sort((a, b) => a.nombreComun.localeCompare(b.nombreComun));
  }, [query]);

  const openPlant = (plant) => {
    setSelectedPlant(plant);
    setModalVisible(true);
  };

   return (
      <ImageBackground
    source={require('../../assets/images/decorations/calabaza.jpeg')}
    style={styles.background}
    resizeMode="cover"
  >

    <View style={styles.container}>

      <Text style={styles.title}>
        Plantas Sagradas
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Buscar planta..."
        placeholderTextColor="#D7B899"
        value={query}
        onChangeText={setQuery}
      />

    <FlatList
  data={plants}
  keyExtractor={(item) => item.id.toString()}
  numColumns={2}
  columnWrapperStyle={{
    justifyContent: 'space-between',

    
  }
}
  
  contentContainerStyle={{
    paddingTop: 70,
    paddingBottom: 120,
  }}
  showsVerticalScrollIndicator={false}
  renderItem={({ item }) => (
    <PlantCard
      plant={item}
      favorite={isFavorite(item.id)}
      onPress={() => openPlant(item)}
    />
  )}
/>

<PlantModal
  visible={modalVisible}
  plant={selectedPlant}
  onClose={() => {
    setModalVisible(false);
    setSelectedPlant(null);
  }}
/>
    </View>
    </ImageBackground>
  );
};

export default PlantsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 55,
    paddingHorizontal: 16,
  },
background: {
  flex: 1,
},

overlay: {
  flex: 1,
  paddingTop: 55,
  paddingHorizontal: 16,

  // opcional para oscurecer un poco
  backgroundColor: 'rgba(0,0,0,0.50)',
},

  title: {
    color: '#FFF2E3',
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 18,
    letterSpacing: 1,
  },

  search: {
    backgroundColor: '#2B1711',
  borderRadius: 20,
  paddingHorizontal: 20,
  paddingVertical: 14,
  color: '#FFF',

  borderWidth: 2,
  borderColor: '#C58B52',

  marginBottom: 40,
  },

  row: {
    justifyContent: 'space-between',
  },

  list: {
    paddingBottom: 120,
    paddingTop: 55,
  },
});