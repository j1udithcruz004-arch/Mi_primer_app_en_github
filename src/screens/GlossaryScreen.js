import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
  ImageBackground,
} from 'react-native';

import glossary from '../data/glossary.json';
import { imagesapp } from '../utils/imagesapp';
import { AppHeader } from '../components/AppHeader';

export const GlossaryScreen = ({ navigation }) => {
  const [selectedTerm, setSelectedTerm] = useState(null);

  return (
    <ImageBackground
      source={require('../../assets/images/decorations/bordadoazul.jpeg')}
      style={styles.background}
    >
      <View style={styles.overlay}>

        <AppHeader
          title="Camino del Conocimiento"
          subtitle="Sabiduría Mazahua"
          onMenuPress={() => navigation.openDrawer()}
        />

        <ScrollView contentContainerStyle={styles.pathContainer}>

          

          {glossary.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.node,
                index % 2 === 0
                  ? styles.leftNode
                  : styles.rightNode,
              ]}
              onPress={() => setSelectedTerm(item)}
            >
              <Image
                source={imagesapp[item.termino]}
                style={styles.image}
              />

              <Text style={styles.nodeTitle}>
                {item.termino}
              </Text>

              <Text style={styles.tapText}>
                Tocar para descubrir
              </Text>
            </TouchableOpacity>
          ))}

        </ScrollView>

        <Modal
          visible={selectedTerm !== null}
          transparent
          animationType="fade"
        >
          <View style={styles.modalContainer}>

            <View style={styles.card}>

              {selectedTerm && (
                <>
                  <Image
                    source={
                      imagesapp[selectedTerm.termino]
                    }
                    style={styles.cardImage}
                  />

                  <Text style={styles.cardTitle}>
                    {selectedTerm.termino}
                  </Text>

                  <Text style={styles.cardText}>
                    {selectedTerm.definicion}
                  </Text>

                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setSelectedTerm(null)}
                  >
                    <Text style={styles.closeText}>
                      Continuar explorando
                    </Text>
                  </TouchableOpacity>
                </>
              )}

            </View>

          </View>
        </Modal>

      </View>
    </ImageBackground>
  );
};

export default GlossaryScreen;

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(255,248,240,0.92)',
  },

  pathContainer: {
    paddingBottom: 80,
    paddingTop: 20,
    marginTop: 80,
  },

  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#4E342E',
    marginBottom: 30,
  },

  node: {
    width: 230,
    backgroundColor: '#FFF',
    borderRadius: 25,
    padding: 15,
    marginVertical: 15,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },

  leftNode: {
    alignSelf: 'flex-start',
    marginLeft: 20,
  },

  rightNode: {
    alignSelf: 'flex-end',
    marginRight: 20,
  },

  image: {
    width: '100%',
    height: 140,
    borderRadius: 18,
  },

  nodeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 12,
    color: '#5D4037',
  },

  tapText: {
    textAlign: 'center',
    marginTop: 8,
    color: '#8D6E63',
  },

  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  card: {
    width: '100%',
    backgroundColor: '#FFF8E7',
    borderRadius: 30,
    padding: 20,
  },

  cardImage: {
    width: '100%',
    height: 220,
    borderRadius: 20,
  },


  cardText: {
    fontSize: 17,
    lineHeight: 28,
    color: '#3E2723',
    marginTop: 15,
    textAlign: 'justify',
  },

  closeButton: {
    backgroundColor: '#6D4C41',
    marginTop: 20,
    padding: 14,
    borderRadius: 15,
  },

  closeText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});