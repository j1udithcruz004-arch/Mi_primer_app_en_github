import { View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import { colors } from '../styles/colors';

export const AppHeader = ({ title, subtitle, onMenuPress }) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
        <Text style={styles.menuText}>☰</Text>
      </TouchableOpacity>

      <View style={styles.textBox}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>


<View style={styles.overlay}></View>
      <View style={styles.iconCircle}>
        <Image
          source={require('../../assets/images/icons/LOGOPRINCIPAL.png')}
          style={{ width: 40, height: 40 }}
        />        
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: 'transparent',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    minHeight: 70,
    position:'absolute',
    top: 40,
    left: 20,
    right: 20,
    zIndex:10,
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  menuText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: -2,
  },
  textBox: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    color: '#b39a0b',
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#171402',
    fontSize: 15,
    marginTop: 2,
    opacity: 0.9,
  },
  iconCircle: {
    width: 48,
    height: 50,
    borderRadius: 24,
    borderWidth:2,
    borderColor:'#D7B56D',
    backgroundColor: colors.whiteClear,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  icon: {
    fontSize: 40,
  },
});