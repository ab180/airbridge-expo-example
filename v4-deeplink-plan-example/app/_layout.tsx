import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  Text,
  View,
} from 'react-native';

import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from './../constants/Colors';

import {
  Airbridge
} from 'airbridge-react-native-sdk';

import MessageDialog from './../components/MessageDialog'

export default function RootLayout() {
  
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  const deeplinkRef = useRef(null);
  const [deeplink, setDeeplink] = useState('');
  
  useEffect(() => { 
    Airbridge.setOnDeeplinkReceived((result) => {
      console.log(`[DeepLink] ${result}`)
      
      setDeeplink(result)
      var ref = deeplinkRef.current
      if (!!ref && typeof ref === 'object' && typeof (ref as MessageDialog).show === 'function') {
        (ref as MessageDialog).show()
      }
    })
  }, []);

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar style="auto" />

      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text
          style={{
              color: colorScheme === 'dark' ? Colors.dark.text : Colors.light.text,
              fontSize: 20,
              fontWeight: 900
            }}>Airbridge Deeplink plan example</Text>
        </View>

        <MessageDialog
          ref={deeplinkRef}
          title={'Deeplink'}
          message={deeplink} />
      </SafeAreaView>

    </ThemeProvider>
  );
}
