import { createContext, ReactNode, useContext } from 'react';
import { Text, TextProps } from 'react-native';
import { useFonts } from 'expo-font';
// Import por peso: así solo se empaquetan las 7 fuentes que usa el sistema.
import { Geist_400Regular } from '@expo-google-fonts/geist/400Regular';
import { Geist_500Medium } from '@expo-google-fonts/geist/500Medium';
import { Geist_600SemiBold } from '@expo-google-fonts/geist/600SemiBold';
import { GeistMono_500Medium } from '@expo-google-fonts/geist-mono/500Medium';
import { BricolageGrotesque_600SemiBold } from '@expo-google-fonts/bricolage-grotesque/600SemiBold';
import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque/700Bold';
import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque/800ExtraBold';
import { ColorToken, lightColors, matColors, shadow, size, text, TextToken } from './tokens';

export { shadow, size, text };
export type { ColorToken, TextToken };

/** Light para operar; Mat solo en ceremonia (invitación, resultado, promoción). */
export type Mode = 'light' | 'mat';

const ModeContext = createContext<Mode>('light');

export function ModeProvider({ mode, children }: { mode: Mode; children: ReactNode }) {
  return <ModeContext.Provider value={mode}>{children}</ModeContext.Provider>;
}

export function useColors() {
  return useContext(ModeContext) === 'mat' ? matColors : lightColors;
}

export function useAppFonts() {
  const [loaded, error] = useFonts({
    Geist_400Regular,
    Geist_500Medium,
    Geist_600SemiBold,
    GeistMono_500Medium,
    BricolageGrotesque_600SemiBold,
    BricolageGrotesque_700Bold,
    BricolageGrotesque_800ExtraBold,
  });
  // Si una fuente falla, la app sigue con la del sistema en lugar de quedarse en blanco.
  return loaded || !!error;
}

type TProps = TextProps & { v: TextToken; c?: ColorToken };

/** Texto con estilo y color del sistema. Nunca tamaños ni colores sueltos. */
export function T({ v, c = 'colorFgPrimary', style, ...rest }: TProps) {
  const colors = useColors();
  return <Text {...rest} style={[text[v], { color: colors[c] }, style]} />;
}
