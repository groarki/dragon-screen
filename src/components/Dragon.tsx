import LottieView from 'lottie-react-native';
import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, useAnimatedValue, useWindowDimensions } from 'react-native';

import { createFlight } from '../utils/flight';

export default function Dragon() {
  const { width, height } = useWindowDimensions();
  const [flight, setFlight] = useState(() => createFlight(width, height));
  const progress = useAnimatedValue(0);

  useEffect(() => {
    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: flight.duration,
      easing: Easing.linear,
      useNativeDriver: true,
    });
    animation.start();

    const timer = setTimeout(() => setFlight(createFlight(width, height)), 5000);

    return () => {
      clearTimeout(timer);
      animation.stop();
    };
  }, [flight, progress, width, height]);

  const follow = <T extends number | string>(outputRange: T[]) =>
    progress.interpolate({ inputRange: flight.progress, outputRange });

  return (
    <Animated.View
      style={[
        styles.dragon,
        {
          width: flight.size,
          height: flight.size * 0.75,
          transform: [
            { translateX: follow(flight.x) },
            { translateY: follow(flight.y) },
            { rotate: follow(flight.rotation) },
          ],
        },
      ]}
    >
      <LottieView
        source={require('../../assets/animations/dragon_animation.json')}
        autoPlay
        loop
        style={styles.animation}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dragon: {
    position: 'absolute',
    top: 0,
    left: 0,
    pointerEvents: 'none',
  },
  animation: {
    width: '100%',
    height: '100%',
  },
});
