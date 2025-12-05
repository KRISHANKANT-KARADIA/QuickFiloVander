import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Image, Text } from 'react-native';

export default function SplashScreen({ navigation }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate splash delay
    const timer = setTimeout(() => {
      setLoading(false);
      // Optional: navigate to Login or Home after splash
      navigation.replace('Home'); // या 'Home'
    }, 2000); // 2 seconds splash

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Image
        source={require('../assets/quick/SplashScreen.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* Overlay Content */}
      <View style={styles.overlay}>
        {loading && <ActivityIndicator size="large" color="#ffffff" />}
        <Text style={styles.versionText}>Version: 1.0.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    alignItems: 'center',
  },
  versionText: {
    color: '#999',
    fontSize: 14,
    marginTop: 10,
  },
});
