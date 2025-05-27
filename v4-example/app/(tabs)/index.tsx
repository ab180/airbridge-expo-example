import { Image } from 'expo-image';
import { Pressable, Text, StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

import {
  Airbridge,
  AirbridgeCategory,
  AirbridgeAttribute
} from 'airbridge-react-native-sdk';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Airbridge Expo example!</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
      <Pressable
          style={
            {
              backgroundColor: '#000',
              flexDirection: 'row',
              alignItems: 'center',
              borderRadius: 8,
              paddingHorizontal: 16,
              marginVertical: 4,
              marginHorizontal: 0,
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
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
