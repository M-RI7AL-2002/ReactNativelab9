import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
  useColorScheme,
} from 'react-native';

export default function WelcomeScreen() {
  // Détecte le thème du système : 'light' | 'dark' | null
  const colorScheme = useColorScheme();

  // Politique : si ce n’est pas 'light', on considère sombre
  const effectiveIsLight = colorScheme === 'light';

  // Palette de couleurs selon le thème
  const palette = effectiveIsLight
    ? {
        background: '#EDEFEE',
        text: '#333333',
        accent: '#EE9972',
        card: '#FFFFFF',
      }
    : {
        background: '#333333',
        text: '#EDEFEE',
        accent: '#EE9972',
        card: '#1F2937',
      };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: palette.background },
      ]}
    >
      {/* Header */}
      <View
        style={[
          styles.headerWrapper,
          { backgroundColor: palette.accent },
        ]}
      >
        {/* Image optionnelle */}
        {/*
        <Image
          source={require('../assets/logo.png')}
          style={styles.image}
        />
        */}

        <Text style={[styles.headerText, { color: palette.text }]}>
          My Bistro
        </Text>
      </View>

      {/* Card principale */}
      <View style={[styles.card, { backgroundColor: palette.card }]}>
        <Text style={[styles.regularText, { color: palette.text }]}>
          My Bistro est une application de démonstration permettant d’explorer
          l’adaptation automatique du thème clair et sombre dans React Native.
        </Text>

        <Text style={[styles.secondaryText, { color: palette.text }]}>
          L’interface s’adapte automatiquement selon les paramètres du système
          de l’utilisateur.
        </Text>
      </View>

      {/* Barre d’accent */}
      <View
        style={[
          styles.accentBar,
          { backgroundColor: palette.accent },
        ]}
      />

      {/* Debug (très apprécié en TP) */}
      <Text style={[styles.debugText, { color: palette.text }]}>
        colorScheme détecté : {String(colorScheme)}
      </Text>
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
    justifyContent: 'center',
    paddingVertical: 40,
    marginBottom: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerText: {
    fontSize: 32,
    fontWeight: '700',
  },

  /* Card */
  card: {
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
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
    lineHeight: 22,
  },

  /* Accent */
  accentBar: {
    height: 8,
    marginHorizontal: 20,
    borderRadius: 6,
    marginBottom: 16,
  },

  /* Debug */
  debugText: {
    textAlign: 'center',
    fontSize: 14,
    marginBottom: 20,
    opacity: 0.7,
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
