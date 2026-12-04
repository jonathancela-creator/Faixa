import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AttendanceScreen, DemoState } from './src/screens/AttendanceScreen';
import { ModeProvider, size, T, useAppFonts, useColors } from './src/theme';

/**
 * En web (la vista previa) la app se muestra dentro de un marco de teléfono,
 * con un panel de demo al lado para ver cada estado. En el teléfono, solo la app.
 *
 * Modo test (EXPO_PUBLIC_TEST=1): sin panel, para sesiones con profesores.
 * La conexión es la real del dispositivo (modo avión = sin conexión) y recargar reinicia.
 */
const TEST = process.env.EXPO_PUBLIC_TEST === '1';

function useDeviceOffline() {
  const [offline, setOffline] = useState(
    Platform.OS === 'web' && typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  return offline;
}
export default function App() {
  const fontsReady = useAppFonts();
  const [demo, setDemo] = useState<DemoState>('ready');
  const [demoOffline, setOffline] = useState(false);
  const deviceOffline = useDeviceOffline();
  const offline = TEST ? deviceOffline : demoOffline;
  const [key, setKey] = useState(0);

  if (!fontsReady) return null;

  const screen = (
    <AttendanceScreen key={key} demo={demo} offline={offline} onRetry={() => setDemo('ready')} />
  );

  return (
    <SafeAreaProvider>
      <ModeProvider mode="light">
        <StatusBar style="dark" />
        {Platform.OS === 'web' && TEST ? (
          <TestFrame>{screen}</TestFrame>
        ) : Platform.OS === 'web' ? (
          <Preview
            demo={demo}
            setDemo={setDemo}
            offline={offline}
            setOffline={setOffline}
            reset={() => { setKey((k) => k + 1); setDemo('ready'); setOffline(false); }}
          >
            {screen}
          </Preview>
        ) : (
          screen
        )}
      </ModeProvider>
    </SafeAreaProvider>
  );
}

/** Modo test: solo el teléfono. En pantallas angostas (un teléfono real) ocupa todo. */
function TestFrame({ children }: { children: React.ReactNode }) {
  const c = useColors();
  const { width, height } = useWindowDimensions();
  const narrow = width < PHONE_W + size.spaceLg * 2;
  return (
    <View style={[styles.testPage, { backgroundColor: narrow ? c.colorBgCanvas : c.colorBgSubtle }]}>
      <View
        style={[
          styles.phone,
          narrow ? { width, height, borderRadius: 0, borderWidth: 0 } : { borderColor: c.colorBorderStrong },
          { backgroundColor: c.colorBgCanvas },
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const STATES: { id: DemoState; label: string }[] = [
  { id: 'ready', label: 'Class' },
  { id: 'loading', label: 'Loading' },
  { id: 'empty', label: 'Empty' },
  { id: 'error', label: 'Error' },
];

function Preview({
  children, demo, setDemo, offline, setOffline, reset,
}: {
  children: React.ReactNode; demo: DemoState; setDemo: (d: DemoState) => void;
  offline: boolean; setOffline: (o: boolean) => void; reset: () => void;
}) {
  const c = useColors();
  const { width, height } = useWindowDimensions();
  // En un teléfono real la app ocupa toda la pantalla; el panel queda debajo.
  const narrow = width < PHONE_W + size.spaceLg * 2;
  const phone = narrow
    ? { width, height, borderRadius: 0, borderWidth: 0 }
    : { borderColor: c.colorBorderStrong };
  return (
    <View style={[styles.page, narrow && styles.pageNarrow, { backgroundColor: c.colorBgSubtle }]}>
      <View style={[styles.phone, phone, { backgroundColor: c.colorBgCanvas }]}>{children}</View>
      <View style={styles.panel}>
        <T v="titleSm">Faixa · Attendance (professor)</T>
        <T v="bodySm" c="colorFgSecondary">
          Prototype with fictitious data. Nothing is saved between visits. This panel is not part of the app.
        </T>
        <T v="labelSm" c="colorFgSecondary" style={{ marginTop: size.spaceSm }}>State</T>
        <View style={styles.seg}>
          {STATES.map((s) => (
            <Pressable
              key={s.id}
              onPress={() => setDemo(s.id)}
              style={[styles.segItem, { borderColor: c.colorBorderStrong, backgroundColor: demo === s.id ? c.colorBgInverse : c.colorBgSurface }]}
            >
              <T v="labelMd" c={demo === s.id ? 'colorFgOnInverse' : 'colorFgPrimary'}>{s.label}</T>
            </Pressable>
          ))}
        </View>
        <Pressable
          onPress={() => setOffline(!offline)}
          style={[styles.segItem, { borderColor: c.colorBorderStrong, backgroundColor: offline ? c.colorWarningSubtle : c.colorBgSurface }]}
        >
          <T v="labelMd" c={offline ? 'colorWarning' : 'colorFgPrimary'}>{offline ? 'Offline · tap to reconnect' : 'Go offline'}</T>
        </Pressable>
        <Pressable onPress={reset} style={[styles.segItem, { borderColor: c.colorBorderStrong, backgroundColor: c.colorBgSurface }]}>
          <T v="labelMd">Reset</T>
        </Pressable>
      </View>
    </View>
  );
}

// Marco del teléfono para la vista previa web: 390 × 844 (iPhone 14/15).
const PHONE_W = 390;
const PHONE_H = 844;
const PANEL_W = 280;

const styles = StyleSheet.create({
  page: {
    flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'center',
    gap: size.spaceXl, padding: size.spaceLg,
  },
  testPage: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  pageNarrow: { padding: 0, gap: size.spaceLg, paddingBottom: size.spaceXl },
  phone: {
    width: PHONE_W, height: PHONE_H, maxWidth: '100%', borderWidth: size.strokeHairline,
    borderRadius: size.radiusXl, overflow: 'hidden',
  },
  panel: { width: PANEL_W, maxWidth: '100%', gap: size.spaceSm, paddingHorizontal: size.spaceMd },
  seg: { flexDirection: 'row', flexWrap: 'wrap', gap: size.spaceSm },
  segItem: {
    minHeight: size.touchMin, paddingHorizontal: size.spaceMd, borderRadius: size.radiusSm,
    borderWidth: size.strokeHairline, justifyContent: 'center', alignItems: 'center',
  },
});
