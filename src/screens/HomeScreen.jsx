// HomeScreen.js
import React from 'react';
import { View, Text, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CounterDisplay from '../components/CounterDisplay';
import ActionButton from '../components/ActionButton';
import { useCounter } from '../hooks/useCounter';

const HomeScreen = () => {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 20,
        }}
      >
        {/* Header with gradient line */}
        <View style={{ position: 'absolute', top: 40, alignItems: 'center' }}>
          <Text
            style={{
              fontSize: 32,
              fontWeight: '700',
              color: '#2D3436',
              letterSpacing: 0.5,
            }}
          >
            Counter App
          </Text>
          <View
            style={{
              width: 60,
              height: 4,
              backgroundColor: '#249D8F',
              borderRadius: 2,
              marginTop: 8,
            }}
          />
        </View>

        <CounterDisplay value={count} />

        <ActionButton
          onIncrement={increment}
          onDecrement={decrement}
          onReset={reset}
        />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
