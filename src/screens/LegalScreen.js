import React from 'react';
import {
View,
Text,
StyleSheet,
ImageBackground,
ScrollView,
} from 'react-native';

import { AppHeader } from '../components/AppHeader';

export const LegalScreen = ({ navigation }) => {
return (
<ImageBackground
source={require('../../assets/images/decorations/legal.jpeg')}
style={styles.background}

>

<View style={styles.overlay}>

<AppHeader
title="Pergamino Ancestral"
subtitle="Reconocimientos y uso responsable"
onMenuPress={() => navigation.openDrawer()}
/>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={styles.scrollContent}

>

<View style={styles.parchment}>

<Text style={styles.icon}>
📜
</Text>

<Text style={styles.mainTitle}>
Pergamino Ancestral
</Text>

<Text style={styles.intro}>
Este proyecto busca preservar, valorar y difundir
los conocimientos relacionados con la herbolaria y
la cultura mazahua mediante herramientas digitales
de aprendizaje.
</Text>

<View style={styles.section}>

<Text style={styles.sectionTitle}>
🌿 Propósito Educativo
</Text>

<Text style={styles.sectionText}>
La información presentada tiene fines educativos,
académicos y culturales. Su objetivo es fomentar el
aprendizaje sobre las plantas medicinales y la riqueza
del conocimiento tradicional.
</Text>

</View>

<View style={styles.section}>

<Text style={styles.sectionTitle}>
🤝 Reconocimiento Cultural
</Text>

<Text style={styles.sectionText}>
Se reconoce y respeta la importancia de los saberes
transmitidos por generaciones dentro de las comunidades
mazahuas, así como su contribución al patrimonio cultural.
</Text>

</View>

<View style={styles.section}>

<Text style={styles.sectionTitle}>
⚖️ Uso Responsable
</Text>

<Text style={styles.sectionText}>
La información mostrada no sustituye el diagnóstico,
tratamiento ni orientación de profesionales de la salud.
El uso de plantas medicinales debe realizarse de manera
informada y responsable.
</Text>

</View>

<View style={styles.section}>

<Text style={styles.sectionTitle}>
© Créditos
</Text>

<Text style={styles.sectionText}>
Herbolaria Mazahua Interactiva

Proyecto educativo desarrollado con fines académicos.

2026 </Text>

</View>

<Text style={styles.footer}>
"La sabiduría crece cuando se comparte."
</Text>

</View>

</ScrollView>

</View>

</ImageBackground>
);
};

export default LegalScreen;

const styles = StyleSheet.create({

background: {
flex: 1,
},

overlay: {
flex: 1,
},

scrollContent: {
padding: 20,
paddingBottom: 50,
marginTop: 100,
},

parchment: {
backgroundColor: '#F8E8C8',

borderRadius: 30,

padding: 25,

borderWidth: 3,

borderColor: '#C8A97E',

elevation: 10,

shadowColor: '#8B6B3F',
shadowOpacity: 0.25,
shadowRadius: 12,
},

icon: {
fontSize: 60,
textAlign: 'center',
},

mainTitle: {
fontSize: 28,
fontWeight: 'bold',
textAlign: 'center',
color: '#5D4037',
marginTop: 10,
marginBottom: 20,
},

intro: {
textAlign: 'center',
lineHeight: 24,
color: '#4E342E',
fontStyle: 'italic',
marginBottom: 25,
},

section: {
marginBottom: 22,
},

sectionTitle: {
fontSize: 20,
fontWeight: 'bold',
color: '#6D4C41',
marginBottom: 8,
},

sectionText: {
fontSize: 16,
lineHeight: 24,
color: '#3E2723',
},

footer: {
marginTop: 20,
textAlign: 'center',
fontStyle: 'italic',
fontSize: 16,
color: '#6A4F2D',
},

});
