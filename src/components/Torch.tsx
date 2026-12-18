import LottieView from 'lottie-react-native';
import { StyleSheet, View } from 'react-native';

export default function Torch() {
  return (
    <View style={styles.torch}>
      <LottieView
        source={require('../../assets/animations/torch_animation.json')}
        autoPlay
        loop
        style={styles.animation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  torch: {
    width: 70,
    height: 140,
  },
  animation: {
    width: '100%',
    height: '100%',
  },
});
