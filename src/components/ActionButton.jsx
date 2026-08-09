// ActionButton.js
import React from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';

const ActionButton = ({ onIncrement, onDecrement, onReset }) => {
  const scaleIn = new Animated.Value(1);
  const scaleDe = new Animated.Value(1);
  const scaleRe = new Animated.Value(1);

  const animateButton = (scaleAnim, callback) => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.92,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => callback());
  };

  return (
    <View
      style={{ alignItems: 'center', justifyContent: 'center', width: '100%' }}
    >
      {/* Top Row: Increment & Decrement Buttons */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <Animated.View style={{ transform: [{ scale: scaleIn }] }}>
          <TouchableOpacity
            activeOpacity={1}
            style={{
              backgroundColor: '#249D8F',
              paddingVertical: 16,
              paddingHorizontal: 32,
              borderRadius: 50,
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: 8,
              minWidth: 130,
              shadowColor: '#249D8F',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}
            onPress={() => animateButton(scaleIn, onIncrement)}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>
              + Increment
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View style={{ transform: [{ scale: scaleDe }] }}>
          <TouchableOpacity
            activeOpacity={1}
            style={{
              backgroundColor: '#E76F51',
              paddingVertical: 16,
              paddingHorizontal: 32,
              borderRadius: 50,
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: 8,
              minWidth: 130,
              shadowColor: '#E76F51',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}
            onPress={() => animateButton(scaleDe, onDecrement)}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>
              - Decrement
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Bottom Row: Reset Button */}
      <Animated.View style={{ transform: [{ scale: scaleRe }], width: '100%' }}>
        <TouchableOpacity
          activeOpacity={1}
          style={{
            backgroundColor: 'transparent',
            paddingVertical: 14,
            paddingHorizontal: 40,
            borderRadius: 50,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 4,
            borderWidth: 2,
            borderColor: '#BDC3C7',
          }}
          onPress={() => animateButton(scaleRe, onReset)}
        >
          <Text style={{ color: '#7F8C8D', fontSize: 15, fontWeight: '600' }}>
            ↻ Reset
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default ActionButton;
