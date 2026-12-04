import { Pressable, StyleSheet, View } from 'react-native';
import { Check, ChevronRight } from 'lucide-react-native';
import { Student } from '../data/mock';
import { size, T, useColors } from '../theme';
import { BeltBadge } from './Belt';
import { Avatar } from './ui';

/**
 * Fila de asistencia (Figma: Attendance Row).
 * Un solo objetivo: toda la fila abre al alumno. La asistencia se muestra, no se toca aquí:
 * se marca en la hoja del alumno o al marcar una técnica.
 */
export function AttendanceRow({
  student, present, meta, onOpen,
}: {
  student: Student; present: boolean; meta: string; onOpen: () => void;
}) {
  const c = useColors();
  return (
    <Pressable
      onPress={onOpen}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: pressed ? c.colorBgSubtle : c.colorBgSurface, borderBottomColor: c.colorBorderDefault },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${student.name}, ${present ? 'here' : 'not checked in'}, ${meta}`}
      accessibilityHint="Opens check-in and techniques"
    >
      <Avatar initials={student.initials} />
      <View style={{ flex: 1, gap: size.spaceXs }}>
        <T v="titleSm" numberOfLines={1}>{student.name}</T>
        <View style={styles.meta}>
          <BeltBadge belt={student.belt} />
          <T v="labelSm" c="colorFgSecondary" numberOfLines={1} style={{ flexShrink: 1 }}>{meta}</T>
        </View>
      </View>
      {present && (
        <View style={styles.here}>
          <Check size={size.iconSm} color={c.colorAccentFg} strokeWidth={size.stroke3} />
          <T v="labelSm" c="colorAccentFg">Here</T>
        </View>
      )}
      <ChevronRight size={size.iconMd} color={c.colorFgTertiary} strokeWidth={size.stroke2} />
    </Pressable>
  );
}

/** Fila de requisito (Figma: Requirement Row). Toda la fila es el objetivo. */
export function RequirementRow({
  technique, category, shown, shownToday, onPress,
}: {
  technique: string; category: string; shown: boolean; shownToday: boolean; onPress: () => void;
}) {
  const c = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={[styles.req, { borderBottomColor: c.colorBorderDefault }]}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: shown }}
      accessibilityLabel={`${technique}, ${shown ? 'shown today' : 'not yet shown'}`}
      accessibilityHint={shown ? 'Tap to undo' : 'Tap when you see it'}
    >
      <View
        style={[
          styles.dot,
          shown ? { backgroundColor: c.colorSuccess } : { borderWidth: size.stroke15, borderColor: c.colorFgTertiary },
        ]}
      >
        {shown && <Check size={CHECK} color={c.colorFgOnAccent} strokeWidth={size.stroke3} />}
      </View>
      <View style={{ flex: 1, gap: size.space2 }}>
        <T v="bodyMd">{technique}</T>
        <T v="bodySm" c="colorFgSecondary">{category}</T>
      </View>
      <T v="dataSm" c={shown ? 'colorSuccess' : 'colorFgTertiary'}>
        {shownToday ? 'Shown · today' : 'Not yet shown'}
      </T>
    </Pressable>
  );
}

// Geometría del indicador copiada de Requirement Row en Figma (22 px, check 14 px).
const DOT = 22;
const CHECK = 14;
// Alturas de fila de los componentes de Figma (Attendance Row 72, Requirement Row 74).
const ROW_H = 72;
const REQ_H = 74;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', minHeight: ROW_H, gap: size.spaceSm + size.spaceXs,
    paddingVertical: size.spaceSm, paddingLeft: size.spaceMd, paddingRight: size.spaceSm, borderBottomWidth: size.strokeHairline,
  },
  meta: { flexDirection: 'row', alignItems: 'center', gap: size.spaceSm },
  here: { flexDirection: 'row', alignItems: 'center', gap: size.spaceXs },
  req: {
    flexDirection: 'row', alignItems: 'center', gap: size.spaceMd, minHeight: REQ_H,
    paddingHorizontal: size.spaceMd, borderBottomWidth: size.strokeHairline,
  },
  dot: { width: DOT, height: DOT, borderRadius: size.radiusFull, alignItems: 'center', justifyContent: 'center' },
});
