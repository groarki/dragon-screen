import { Animated, Pressable, StyleSheet, Text, useAnimatedValue } from 'react-native';

import { MEDIEVAL_FONT } from '../fonts';

type Props = {
  label: string;
  onPress: () => void;
};

export default function StartButton({ label, onPress }: Props) {
  const scale = useAnimatedValue(1);

  const animateTo = (toValue: number) =>
    Animated.spring(scale, { toValue, speed: 40, bounciness: 10, useNativeDriver: true }).start();

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        onPressIn={() => animateTo(0.9)}
        onPressOut={() => animateTo(1)}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        {({ pressed }) => (
          <Text style={[styles.label, pressed && styles.labelPressed]}>{label}</Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
    borderWidth: 2,
    borderBottomWidth: 6,
    borderColor: '#4a0f0a',
    backgroundColor: '#9c2a1c',
  },
  buttonPressed: {
    marginTop: 4,
    borderBottomWidth: 2,
    backgroundColor: '#6f1b11',
  },
  label: {
    fontFamily: MEDIEVAL_FONT,
    fontSize: 30,
    color: '#ffe9b8',
  },
  labelPressed: {
    color: '#e0b96a',
  },
});
