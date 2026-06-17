import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';
import { imagesapp } from '../utils/imagesapp';

  export const PlantCard = ({ plant, onPress }) => {

  console.log(plant.imagen);
  console.log(imagesapp[plant.imagen]);

  return (
    <TouchableOpacity
      style={styles.wrapper}
      activeOpacity={0.9}
      onPress={onPress}
    >
      {/* IMAGEN FLOTANTE */}
      <Image
        source={ imagesapp[plant.imagendescripcion]}       
         style={styles.image}
      />

      {/* CARD */}
      <View style={styles.card}>
        <View style={styles.innerBorder}>

          <Text numberOfLines={1} style={styles.name}>
            {plant.nombreComun}
          </Text>

          <Text numberOfLines={3} style={styles.description}>
            {plant.descripcion}
          </Text>

        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '48%',
    marginBottom: 26,
  },

  image: {
    width: 95,
    height: 95,
    resizeMode: 'contain',
    position: 'absolute',
    top: -28,
    alignSelf: 'center',
    zIndex: 10,
  },

  card: {
    backgroundColor: '#18110D',
    borderRadius: 28,
    padding: 5,
    height: 220,
  },

  innerBorder: {
    flex: 1,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#D68B45',

    paddingTop: 60,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },

  name: {
    color: '#FFF4E8',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  description: {
    color: '#D5C1AE',
    fontSize: 11,
    lineHeight: 16,
  },

  price: {
    color: '#FFF4E8',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 'auto',
  },
});