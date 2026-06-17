import React, { useState, useRef } from 'react';
import {
View,
Text,
StyleSheet,
TouchableOpacity,
ImageBackground,
Animated,
} from 'react-native';

import reflections from '../data/reflections.json';
import { ScreenContainer } from '../components/ScreenContainer';
import { AppHeader } from '../components/AppHeader';

export const ReflectionLetterScreen = ({ navigation }) => {

const [reflection, setReflection] = useState(reflections[0]);

const scaleAnim = useRef(
new Animated.Value(1)
).current;

const showReflection = () => {

const random =
reflections[
Math.floor(
Math.random() * reflections.length
)
];

Animated.sequence([
Animated.timing(scaleAnim, {
toValue: 0.9,
duration: 120,
useNativeDriver: true,
}),
Animated.spring(scaleAnim, {
toValue: 1,
friction: 3,
useNativeDriver: true,
}),
]).start();

setReflection(random);
};

return (
<ImageBackground
source={require('../../assets/images/decorations/recoleccion.jpeg')}
style={styles.background}

>

<View style={styles.overlay}>

<ScreenContainer>

<AppHeader
title="Espejo del Pensamiento"
subtitle="Toca el espejo para descubrir una reflexión"
onMenuPress={() => navigation.openDrawer()}
/>

<Text style={styles.intro}>
"Las respuestas viven dentro de quien observa."
</Text>

<TouchableOpacity
activeOpacity={0.9}
onPress={showReflection}

>

<Animated.View
style={[
styles.mirror,
{
transform: [
{ scale: scaleAnim }
]
}
]}

>

<Text style={styles.mirrorIcon}>
🪞
</Text>

<Text style={styles.mirrorText}>
Toca el espejo
</Text>

</Animated.View>

</TouchableOpacity>

<View style={styles.reflectionCard}>

<Text style={styles.plantName}>
🌿 {reflection.planta}
</Text>

<Text style={styles.reflectionText}>
"{reflection.texto}"
</Text>

</View>

</ScreenContainer>

</View>

</ImageBackground>
);
};

export default ReflectionLetterScreen;

const styles = StyleSheet.create({

background: {
flex: 1,
},

overlay: {
flex: 1,
backgroundColor: 'rgba(255,248,240,0.50)',

},

intro: {
textAlign: 'center',
fontStyle: 'italic',
color: '#6A4F2D',
marginBottom: 20,
paddingHorizontal: 20,
marginTop: 100,
},

mirror: {
width: 220,
height: 280,
alignSelf: 'center',
borderRadius: 120,

backgroundColor: '#E6EEF5',

borderWidth: 6,
borderColor: '#9AA7B3',

justifyContent: 'center',
alignItems: 'center',

elevation: 12,
shadowColor: '#90CAF9',
shadowOpacity: 0.6,
shadowRadius: 20,
},

mirrorIcon: {
fontSize: 90,
},

mirrorText: {
marginTop: 10,
fontSize: 16,
fontWeight: 'bold',
color: '#455A64',
},

reflectionCard: {
backgroundColor: '#FFFFFF',
marginTop: 30,
padding: 25,
borderRadius: 25,

elevation: 8,
},

plantName: {
fontSize: 22,
fontWeight: 'bold',
textAlign: 'center',
color: '#2E7D32',
marginBottom: 15,
},

reflectionText: {
fontSize: 18,
lineHeight: 30,
textAlign: 'center',
fontStyle: 'italic',
color: '#5D4037',
},

});
