// CounterDisplay.js
import React from 'react';
import { View, Text, Animated } from 'react-native';

const CounterDisplay = ({ value = 0 }) => {
  // Scale animation on value change
  const scaleValue = new Animated.Value(1);

  React.useEffect(() => {
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 1.1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  }, [value]);

  return (
    <View
      style={{
        marginBottom: 40,
        alignItems: 'center',
        justifyContent: 'center',
        width: 180,
        height: 180,
        backgroundColor: '#FFFFFF',
        borderRadius: 90,
        shadowColor: '#249D8F',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 8,
        borderWidth: 2,
        borderColor: '#249D8F',
      }}
    >
      <Animated.Text
        style={{
          fontSize: 56,
          fontWeight: '700',
          color: '#249D8F',
          transform: [{ scale: scaleValue }],
        }}
      >
        {String(value).padStart(2, '0')}
      </Animated.Text>

      <Text
        style={{
          fontSize: 12,
          color: '#95A5A6',
          fontWeight: '500',
          letterSpacing: 2,
          textTransform: 'uppercase',
          marginTop: 4,
        }}
      >
        Count
      </Text>
    </View>
  );
};

export default CounterDisplay;
