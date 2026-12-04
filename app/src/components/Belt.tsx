import { StyleSheet, View } from 'react-native';
import { Belt, beltLabel } from '../data/mock';
import { size, T, useColors } from '../theme';

const fill = {
  white: 'colorBeltWhite', blue: 'colorBeltBlue', purple: 'colorBeltPurple',
  brown: 'colorBeltBrown', black: 'colorBeltBlack',
} as const;

/** Mini cinta + nombre (Figma: Belt Badge). Los colores de cinta solo significan cinta. */
export function BeltBadge({ belt }: { belt: Belt }) {
  const c = useColors();
  const body = c[fill[belt]];
  const sleeve = belt === 'black' ? c.colorBeltSleeveRed : c.colorBeltSleeve;
  return (
    <View style={styles.badge} accessible accessibilityLabel={beltLabel[belt]}>
      <View style={[styles.mini, { borderColor: c.colorBeltOutline, borderWidth: size.strokeBelt }]}>
        <View style={{ width: 20, backgroundColor: body }} />
        <View style={{ width: 6, backgroundColor: sleeve }} />
        <View style={{ width: 4, backgroundColor: body }} />
      </View>
      <T v="labelMd" c="colorFgPrimary">{beltLabel[belt]}</T>
    </View>
  );
}

// Geometría intrínseca de la mini cinta (como el grid de un icono), copiada de Figma Belt Badge.
const styles = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', gap: size.spaceSm },
  mini: { flexDirection: 'row', width: 30, height: 8, borderRadius: 2, overflow: 'hidden' },
});
