import React, { useEffect, useRef,useContext } from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet, Image,ImageBackground } from 'react-native';
import { colors } from '../styles/colors';
import { useAppContext } from '../context/AppContext';
import { texts } from '../translations/texts';



export const HomeScreen = ({ navigation }) => {
  const { language } = useAppContext();
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;


  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, [opacity, translateY]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity, transform: [{ translateY }] }]}> 


        <ImageBackground
          source={require('../../assets/images/decorations/inicio4.jpeg')}
          style={{ width: '100%', height: '100%', position: 'absolute', }}
        />
        <Image
          source={require('../../assets/images/decorations/inicio.png')}
                    style={{ width: 150, height: 150, position: 'relative',marginTop: 200, marginBottom: 12 }}

        />
        
        <Text style={styles.title}>{texts[language].homeTitle}</Text>
        <Text style={styles.subtitle}>{texts[language].homeSubtitle}</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.replace('MainApp')} activeOpacity={0.85}>
          <Text style={styles.buttonText}>{texts[language].start}</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.creamSoft, justifyContent: 'center', alignItems: 'center' },
  content: { width: '100%',height: '100%', alignItems: 'center' },
  logo: { fontSize: 80, marginBottom: 12,position: 'relative' },
  title: { fontSize: 30, fontWeight: 'bold', color: colors.coffee, textAlign: 'center' },
  subtitle: { fontSize: 15, color: colors.coffee, marginTop: 8, textAlign: 'center' },
  button: { marginTop: 34, backgroundColor: colors.greenNatural, width: '60%', height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },



});


