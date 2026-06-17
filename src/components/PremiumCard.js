import React from 'react';
import { TouchableOpacity, Text, StyleSheet , View,Image,ImageBackground} from 'react-native';
import { colors } from '../styles/colors';
import { wp } from '../utils/responsive';



export const PremiumCard = ({ image, title, description, onPress }) => {
   return (
   <ImageBackground
  source={require('../../assets/images/decorations/mazahuaFondo.jpeg')}
  style={styles.borderFrame}
  imageStyle={styles.borderImage}
>
  <TouchableOpacity
    activeOpacity={0.85}

    onPress={onPress}
    style={styles.card}
  >
 <View style={styles.mazahuaBorder} />

      <View style={styles.topDecoration} />

      <View style={styles.imageContainer}>
        <Image source={image} style={styles.image} />
      </View>

      <Text style={styles.title}>{title}</Text>

      {description ? (
        <Text style={styles.description}>
          {description}
        </Text>
      ) : null}

    </TouchableOpacity>

      </ImageBackground>
  );
};

export default PremiumCard;

const styles = StyleSheet.create({
  card: {
    width: '220',
    backgroundColor: '#51251e',
    borderRadius: 24,
    padding: 18,
    marginBottom: 18,

    borderWidth: 1.5,
    borderColor: '#8B5A2B',

    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 7,

    minHeight: 210,
    overflow:'hidden',
    
  },
  mazahuaBorder: {
  position: 'absolute',
  top: 6,
  left: 6,
  right: 6,
  bottom: 6,

  borderWidth: 1.2,
  borderColor: '#D7B56D',
  borderRadius: 20,

  opacity: 0.7,
},

  topDecoration: {
    width: 50,
    height: 4,
    backgroundColor: '#D7B56D',
    borderRadius: 10,
    marginBottom: 14,
  },

  imageContainer: {
    width: '100%',
  height: 110,
  borderRadius: 18,
  overflow: 'hidden',
  marginBottom: 14,
  },

  image: {
    width: '100%',
  height: '100%',
  resizeMode: 'cover',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#D7B56D',
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: '#E8DCCB',
    lineHeight: 20,
  
    borderFrame: {
  width: '47%',
  marginBottom: 18,
  padding: 6,
},

borderImage: {
  borderRadius: 28,
  resizeMode: 'stretch',
},

card: {
  backgroundColor: '#4B1E1E',
  borderRadius: 24,
  padding: 18,

  shadowColor: '#000',
  shadowOpacity: 0.25,
  shadowRadius: 10,
  elevation: 7,
  Height: 280,


},

},
});