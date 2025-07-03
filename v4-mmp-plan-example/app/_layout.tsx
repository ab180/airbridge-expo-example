import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  Text,
  View,
  Pressable
} from 'react-native';

import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from './../constants/Colors';

import {
  Airbridge,
  AirbridgeCategory,
  AirbridgeAttribute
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

      <SafeAreaView style={{ flex: 1, padding: 16 }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text
            style={{
                color: colorScheme === 'dark' ? Colors.dark.text : Colors.light.text,
                fontSize: 20,
                fontWeight: 900
              }}>Airbridge MMP plan example</Text>
          <Pressable
            style={
              {
                backgroundColor: '#000',
                flexDirection: 'row',
                alignItems: 'center',
                borderRadius: 8,
                paddingHorizontal: 16,
                marginVertical: 8,
                marginHorizontal: 8,
                height: 32
              }
            }
            onPress={() => {
              Airbridge.trackEvent(
                AirbridgeCategory.ORDER_COMPLETED, 
                {
                  [AirbridgeAttribute.VALUE]: 11,
                  [AirbridgeAttribute.TRANSACTION_ID]: '8065ef16-162b-4a82-b683-e51aefdda7d5',
                  [AirbridgeAttribute.CURRENCY]: 'USD',
                  [AirbridgeAttribute.IN_APP_PURCHASED]: true,
                  [AirbridgeAttribute.PRODUCTS]: [
                    {
                      [AirbridgeAttribute.PRODUCT_ID]: '0117b32a-5a6c-4d4c-b64c-7858e07dba78',
                      [AirbridgeAttribute.PRODUCT_NAME]: 'PlasticHammer',
                      [AirbridgeAttribute.PRODUCT_PRICE]: 10,
                      [AirbridgeAttribute.PRODUCT_QUANTITY]: 1,
                      [AirbridgeAttribute.PRODUCT_CURRENCY]: 'USD',
                    },
                    {
                      [AirbridgeAttribute.PRODUCT_ID]: 'd6ab2fbe-decc-4362-b719-d257a131e91e',
                      [AirbridgeAttribute.PRODUCT_NAME]: 'PlasticFork',
                      [AirbridgeAttribute.PRODUCT_PRICE]: 1,
                      [AirbridgeAttribute.PRODUCT_QUANTITY]: 1,
                      [AirbridgeAttribute.PRODUCT_CURRENCY]: 'USD',
                    },
                  ],
                },
              )
            }}>
            <Text
              style={{
                color: '#fff',
                flex: 1,
                fontSize: 14,
              }
              }>Send Event</Text>
          </Pressable>
        </View>

        <MessageDialog
          ref={deeplinkRef}
          title={'Deeplink'}
          message={deeplink} />
      </SafeAreaView>

    </ThemeProvider>
  );
}
