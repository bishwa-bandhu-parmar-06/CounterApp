import React, { useEffect, useRef } from 'react';
import { View, Text, Image, Animated, Easing } from 'react-native';

const SplashScreen = () => {
  // Animation values
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const nameScale = useRef(new Animated.Value(0)).current;
  const nameOpacity = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Sequence of animations
    Animated.parallel([
      // Logo animation (scale + fade in)
      Animated.timing(logoScale, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 600,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // After logo animation, animate the name with zoom in
      Animated.parallel([
        Animated.timing(nameScale, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.back(2)),
          useNativeDriver: true,
        }),
        Animated.timing(nameOpacity, {
          toValue: 1,
          duration: 500,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(subtitleOpacity, {
          toValue: 1,
          duration: 600,
          delay: 300,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* Animated Logo */}
      <Animated.Image
        source={require('../assets/my-logo.png')}
        style={{
          width: 150,
          height: 150,
          marginBottom: 30,
          transform: [{ scale: logoScale }],
          opacity: logoOpacity,
        }}
        resizeMode="contain"
      />

      {/* Animated Name with Zoom In - Single Line */}
      <Animated.Text
        style={{
          fontSize: 28,
          fontWeight: '700',
          color: '#249D8F',
          letterSpacing: 1.5,
          transform: [{ scale: nameScale }],
          opacity: nameOpacity,
          textAlign: 'center',
        }}
      >
        Bishwa Bandhu Parmar
      </Animated.Text>

      {/* Animated Subtitle */}
      <Animated.View
        style={{
          marginTop: 15,
          opacity: subtitleOpacity,
          alignItems: 'center',
        }}
      >
        <View
          style={{
            width: 50,
            height: 3,
            backgroundColor: '#249D8F',
            borderRadius: 2,
            marginBottom: 10,
          }}
        />
        <Text
          style={{
            fontSize: 13,
            color: '#666666',
            letterSpacing: 3,
            textTransform: 'uppercase',
            fontWeight: '400',
          }}
        >
          Welcome
        </Text>
      </Animated.View>
    </View>
  );
};

export default SplashScreen;
