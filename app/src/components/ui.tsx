import { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ArrowLeft, Check, CircleAlert, Ellipsis, Info } from 'lucide-react-native';
import { shadow, size, T, useColors } from '../theme';
import { t } from '../i18n';

export function Avatar({ initials }: { initials: string }) {
  const c = useColors();
  return (
    <View style={[styles.avatar, { backgroundColor: c.colorAccentSubtle }]}>
      <T v="labelMd" c="colorAccentFg">{initials}</T>
    </View>
  );
}

export function TopBar({ title, onBack, onAction }: { title: string; onBack?: () => void; onAction?: () => void }) {
  const c = useColors();
  return (
    <View style={styles.topBar}>
      <Pressable onPress={onBack} style={styles.iconHit} accessibilityRole="button" accessibilityLabel={t.back}>
        <ArrowLeft size={size.iconLg} color={c.colorFgPrimary} strokeWidth={size.stroke2} />
      </Pressable>
      <T v="titleMd" style={styles.topTitle} numberOfLines={1} accessibilityRole="header">{title}</T>
      <Pressable onPress={onAction} style={styles.iconHit} accessibilityRole="button" accessibilityLabel={t.more}>
        <Ellipsis size={size.iconLg} color={c.colorFgPrimary} strokeWidth={size.stroke2} />
      </Pressable>
    </View>
  );
}

/** Círculo de check-in: área táctil de 56 px, círculo visible de 40 px. */
export function CheckCircle({ on }: { on: boolean }) {
  const c = useColors();
  return (
    <View
      style={[
        styles.circle,
        on
          ? { backgroundColor: c.colorAccentDefault }
          : { borderWidth: size.strokeFocus, borderColor: c.colorFgTertiary },
      ]}
    >
      {on && <Check size={size.iconLg} color={c.colorFgOnAccent} strokeWidth={size.stroke2} />}
    </View>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const c = useColors();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      style={[
        styles.chip,
        selected
          ? { backgroundColor: c.colorBgInverse }
          : { borderWidth: size.strokeHairline, borderColor: c.colorBorderStrong, backgroundColor: c.colorBgSurface },
      ]}
    >
      <T v="labelMd" c={selected ? 'colorFgOnInverse' : 'colorFgPrimary'}>{label}</T>
    </Pressable>
  );
}

export function Button({ label, onPress, kind = 'primary' }: { label: string; onPress: () => void; kind?: 'primary' | 'secondary' }) {
  const c = useColors();
  const primary = kind === 'primary';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={[
        styles.button,
        primary
          ? { backgroundColor: c.colorAccentDefault }
          : { borderWidth: size.strokeHairline, borderColor: c.colorBorderStrong, backgroundColor: c.colorBgSurface },
      ]}
    >
      <T v="titleSm" c={primary ? 'colorFgOnAccent' : 'colorFgPrimary'}>{label}</T>
    </Pressable>
  );
}

export function Toast({ message, action, onAction }: { message: string; action?: string; onAction?: () => void }) {
  const c = useColors();
  return (
    <View
      style={[styles.toast, { backgroundColor: c.colorBgInverse, boxShadow: shadow.shadowMd }]}
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
    >
      <Info size={size.iconMd} color={c.colorFgOnInverse} strokeWidth={size.stroke2} />
      <T v="bodySm" c="colorFgOnInverse" style={{ flex: 1 }}>{message}</T>
      {action && (
        <Pressable onPress={onAction} style={styles.toastAction} accessibilityRole="button">
          <T v="labelMd" c="colorFgOnInverse">{action}</T>
        </Pressable>
      )}
    </View>
  );
}

export function Banner({ title, body }: { title: string; body: string }) {
  const c = useColors();
  return (
    <View style={[styles.banner, { backgroundColor: c.colorWarningSubtle }]} accessibilityRole="alert">
      <CircleAlert size={size.iconMd} color={c.colorWarning} strokeWidth={size.stroke2} />
      <View style={{ flex: 1, gap: size.spaceXs }}>
        <T v="labelMd" c="colorWarning">{title}</T>
        <T v="bodySm" c="colorFgSecondary">{body}</T>
      </View>
    </View>
  );
}

export function Section({ children }: { children: ReactNode }) {
  return <View style={styles.section}>{children}</View>;
}

const CHIP_HEIGHT = 36;

const styles = StyleSheet.create({
  avatar: { width: size.size40, height: size.size40, borderRadius: size.radiusFull, alignItems: 'center', justifyContent: 'center' },
  topBar: { height: size.touchLarge, flexDirection: 'row', alignItems: 'center', paddingHorizontal: size.spaceXs },
  topTitle: { flex: 1, textAlign: 'center' },
  iconHit: { width: size.touchComfortable, height: size.touchComfortable, alignItems: 'center', justifyContent: 'center' },
  circle: { width: size.size40, height: size.size40, borderRadius: size.radiusFull, alignItems: 'center', justifyContent: 'center' },
  // Figma Chip mide 36 px y no hay token de tamaño para 36: pendiente de decidir (¿size/36 o usar 32/40?).
  chip: { height: CHIP_HEIGHT, paddingHorizontal: size.spaceMd, borderRadius: size.radiusFull, justifyContent: 'center' },
  button: { height: size.touchLarge, borderRadius: size.radiusMd, alignItems: 'center', justifyContent: 'center' },
  toast: {
    flexDirection: 'row', alignItems: 'center', gap: size.spaceSm, minHeight: size.touchLarge,
    paddingLeft: size.spaceMd, borderRadius: size.radiusMd,
  },
  toastAction: { minWidth: size.touchMin, height: size.touchLarge, paddingHorizontal: size.spaceMd, justifyContent: 'center' },
  banner: { flexDirection: 'row', gap: size.spaceSm, paddingHorizontal: size.spaceLg, paddingVertical: size.spaceSm },
  section: { paddingHorizontal: size.spaceLg },
});
