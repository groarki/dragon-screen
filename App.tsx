import { useFonts } from 'expo-font';
import * as ScreenOrientation from 'expo-screen-orientation';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { MEDIEVAL_FONT } from './src/fonts';
import TavernScreen from './src/screens/TavernScreen';
import { GameInfoResult, loadGameInfo } from './src/utils/gameInfo';

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    [MEDIEVAL_FONT]: require('./assets/fonts/Kings-Regular.ttf'),
  });
  const [gameInfo, setGameInfo] = useState<GameInfoResult | null>(null);

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch((error) =>
      console.warn('Nie udało się zablokować orientacji ekranu:', error),
    );
    loadGameInfo().then(setGameInfo);
  }, []);

  // Gdy czcionka się nie wczyta, gra działa dalej z czcionką systemową.
  const ready = (fontsLoaded || fontError) && gameInfo;

  return (
    <SafeAreaProvider>
      {ready ? (
        <TavernScreen gameInfo={gameInfo} />
      ) : (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#ffdf9e" />
        </View>
      )}
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2b1c10',
  },
});
