import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';

export default function WelcomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: isDark ? '#111827' : '#EDEFEE' },
      ]}
    >
      {/* Header / Hero */}
      <View
        style={[
          styles.headerWrapper,
          { backgroundColor: isDark ? '#374151' : '#EE9972' },
        ]}
      >
        {/* Logo optionnel */}
        {/* 
        <Image
          source={require('../assets/logo.png')}
          style={styles.image}
        />
        */}

        <Text
          style={[
            styles.headerText,
            { color: isDark ? '#F9FAFB' : '#111827' },
          ]}
        >
          My Bistro
        </Text>

        <Text
          style={[
            styles.tagline,
            { color: isDark ? '#D1D5DB' : '#374151' },
          ]}
        >
          Mediterranean Experience
        </Text>
      </View>

      {/* Card content */}
      <View
        style={[
          styles.card,
          { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' },
        ]}
      >
        <Text
          style={[
            styles.regularText,
            { color: isDark ? '#E5E7EB' : '#1F2937' },
          ]}
        >
          My Bistro est une application de démonstration permettant d’explorer
          l’adaptation automatique du thème clair et sombre dans React Native.
        </Text>

        <Text
          style={[
            styles.secondaryText,
            { color: isDark ? '#9CA3AF' : '#4B5563' },
          ]}
        >
          Elle met en pratique les composants de base, la gestion du style et
          l’ergonomie d’une application mobile moderne.
        </Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Découvrir l’application</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },

  /* Header */
  headerWrapper: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerText: {
    fontSize: 34,
    fontWeight: '700',
    marginTop: 8,
  },
  tagline: {
    fontSize: 16,
    marginTop: 6,
  },

  /* Card */
  card: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  regularText: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 26,
  },
  secondaryText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },

  /* Button */
  button: {
    backgroundColor: '#F59E0B',
    paddingVertical: 14,
    borderRadius: 12,
  },
  buttonText: {
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

  /* Image */
  image: {
    width: 90,
    height: 90,
    borderRadius: 16,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
});
