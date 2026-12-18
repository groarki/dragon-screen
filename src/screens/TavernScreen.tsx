import { Alert, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Dragon from '../components/Dragon';
import StartButton from '../components/StartButton';
import Torch from '../components/Torch';
import { MEDIEVAL_FONT } from '../fonts';
import { GameInfoResult } from '../utils/gameInfo';

type Props = {
  gameInfo: GameInfoResult;
};

export default function TavernScreen({ gameInfo }: Props) {
  const { info, error } = gameInfo;

  return (
    <ImageBackground
      source={require('../../assets/images/medieval_wood.jpg')}
      resizeMode="cover"
      style={styles.background}
    >
      <Dragon />

      <SafeAreaView style={styles.container}>
        <Torch />

        <View style={styles.content}>
          <View>
            <Text style={styles.title}>{info.name}</Text>
            <Text style={styles.version}>wersja {info.version}</Text>
          </View>

          <StartButton
            label="Start"
            onPress={() => Alert.alert(info.name, 'Przygoda się rozpoczyna!')}
          />

          {error && <Text style={styles.error}>{error}</Text>}
        </View>

        <Torch />
      </SafeAreaView>
    </ImageBackground>
  );
}

const textShadow = {
  textShadowColor: '#000',
  textShadowOffset: { width: 0, height: 2 },
  textShadowRadius: 8,
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    gap: 36,
  },
  title: {
    fontFamily: MEDIEVAL_FONT,
    fontSize: 48,
    textAlign: 'center',
    color: '#ffdf9e',
    ...textShadow,
  },
  version: {
    fontFamily: MEDIEVAL_FONT,
    fontSize: 20,
    textAlign: 'center',
    color: '#f3e3c3',
    ...textShadow,
  },
  error: {
    padding: 10,
    borderRadius: 8,
    overflow: 'hidden',
    textAlign: 'center',
    color: '#ffd9d2',
    backgroundColor: 'rgba(60, 8, 4, 0.85)',
  },
});
