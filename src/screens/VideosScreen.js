import React, { useState } from 'react';
import {
View,
Text,
StyleSheet,
TouchableOpacity,
Image,
ImageBackground,
} from 'react-native';

import { ScreenContainer } from '../components/ScreenContainer';
import { AppHeader } from '../components/AppHeader';

const videos = [
{
id: 1,
title: 'Preparación',
phrase: 'La paciencia también es medicina.',
},

{
id: 2,
title: 'Recolección',
phrase: 'La tierra guarda la memoria.',
},

{
id: 3,
title: 'Análisis',
phrase: 'Observar también es aprender.',
},

{
id: 4,
title: 'Resultados',
phrase: 'La naturaleza habla con datos.',
},

{
id: 5,
title: 'Conclusiones',
phrase: 'El conocimiento florece al compartirse.',
},
];

export const VideosScreen = ({ navigation }) => {
const [selected, setSelected] = useState(videos[0]);

return (
<ImageBackground
source={require('../../assets/images/decorations/FONDO.jpeg')}
style={styles.background}
> <ScreenContainer>


    <AppHeader
      title="Constelación Mazahua"
      subtitle="Evidencias Audiovisuales"
      onMenuPress={() => navigation.openDrawer()}
    />

    

    <View style={styles.constellation}>

      <TouchableOpacity
        style={[styles.star, styles.top]}
        onPress={() => setSelected(videos[0])}
      >
        <Text style={styles.starText}>✨</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.star, styles.left]}
        onPress={() => setSelected(videos[1])}
      >
        <Text style={styles.starText}>✨</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.star, styles.right]}
        onPress={() => setSelected(videos[2])}
      >
        <Text style={styles.starText}>✨</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.star, styles.bottomLeft]}
        onPress={() => setSelected(videos[3])}
      >
        <Text style={styles.starText}>✨</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.star, styles.bottomRight]}
        onPress={() => setSelected(videos[4])}
      >
        <Text style={styles.starText}>✨</Text>
      </TouchableOpacity>

      <View style={styles.centerFlower}>
        <Image
          source={require('../../assets/images/plants/Manzanilla.png')}
          style={styles.flower}
        />
      </View>

    </View>

    <View style={styles.infoCard}>
      <Text style={styles.title}>
        {selected.title}
      </Text>

      <Text style={styles.phrase}>
        "{selected.phrase}"
      </Text>

      <View style={styles.videoPlaceholder}>
        <Text style={styles.camera}>
          🎥
        </Text>

        <Text style={styles.pending}>
          Video pendiente
        </Text>

        <Text style={styles.pendingText}>
           agregar el archivo MP4.
        </Text>
      </View>
    </View>

  </ScreenContainer>
</ImageBackground>


);
};

export default VideosScreen;

const styles = StyleSheet.create({

background: {
flex: 1,
},

description: {
textAlign: 'center',
color: '#4A4038',
marginBottom: 20,
},

constellation: {
height: 380,
justifyContent: 'center',
alignItems: 'center',
},

centerFlower: {
width: 120,
height: 120,


borderRadius: 60,

backgroundColor: '#F4C430',

justifyContent: 'center',
alignItems: 'center',

elevation: 12,
marginTop: 90,

},

flower: {
width: 105,
height: 105,
borderRadius: 55,
},

star: {
position: 'absolute',


width: 65,
height: 65,

borderRadius: 40,

backgroundColor: '#FFF8DC',

justifyContent: 'center',
alignItems: 'center',

elevation: 8,

},

starText: {
fontSize: 28,
},

top: {
top: 100,
},

left: {
left: 20,
top: 190,
},

right: {
right: 20,
top: 190,
},

bottomLeft: {
left: 60,
bottom: 20,
},

bottomRight: {
right: 60,
bottom: 20,
},

infoCard: {
backgroundColor: '#FFFFFF',


borderRadius: 24,

padding: 20,

marginTop: 20,

elevation: 6,

},

title: {
fontSize: 24,
fontWeight: 'bold',


color: '#1B4332',


},

phrase: {
marginTop: 10,


fontStyle: 'italic',

color: '#6A4F2D',


},

videoPlaceholder: {
marginTop: 20,


padding: 25,

backgroundColor: '#F5F5F5',

borderRadius: 18,

alignItems: 'center',


},

camera: {
fontSize: 48,
},

pending: {
marginTop: 10,


fontSize: 18,

fontWeight: 'bold',


},

pendingText: {
marginTop: 8,


textAlign: 'center',

color: '#666',


},

});
