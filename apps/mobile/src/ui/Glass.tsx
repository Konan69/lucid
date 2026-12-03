import { BlurView } from 'expo-blur'
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect'
import type { ReactNode, Ref } from 'react'
import {
  Platform,
  StyleSheet,
  View,
  type StyleProp,
  type ViewInstance,
  type ViewStyle,
} from 'react-native'
import { useTheme } from '../theme'

/**
 * Whether this device draws real glass: iOS with the system's glass effect API. Asked once, at
 * load, because the answer cannot change while the app runs. Everywhere else, Android included,
 * glass is a solid bordered surface; nothing is blurred there.
 *
 * Ported from T3 Code mobile `src/native/native-glass.ts` and
 * `src/lib/native-glass-capability.ts` (`supportsNativeLiquidGlass`). The third check is from
 * Appllama's liquid-glass-chat-ui (`src/cookbooks/fable/components/ui/glass.tsx`, `GLASS`): the
 * API can be present on a build that was not compiled for liquid glass, where `GlassView` draws
 * nothing, so both are asked.
 */
export const GLASS_SUPPORTED =
  Platform.OS === 'ios' && isGlassEffectAPIAvailable() && isLiquidGlassAvailable()

/** The radius of a glass surface that states none of its own. */
const RADIUS = 32

/**
 * The frosted fill behind a shape that clips its children. iOS blurs what is under it and lays
 * the theme's `glass-fallback` over the blur; Android, which has no blur here, gets the same
 * colour at full strength so nothing shows through it.
 *
 * Ported from T3 Code mobile `src/components/GlassBackdrop.tsx` (`BlurView` at intensity 80 on
 * iOS only). Its `themeColorWithAlpha(color, 1)` becomes `opaque`: Android paints the theme's
 * solid `screen` instead of rewriting an rgba string at run time.
 *
 * Over the blur it lays `glass-surface` (74%), not the reference's `glass-fallback` (94%). On a
 * build without the system's liquid glass this fill is the glass the Person sees, and at 94% the
 * composer read as a solid slab with nothing under it (the owner, 26 October 2026: "liquid glass
 * opacity over the composer").
 */
export function GlassFill({ opaque }: { opaque?: string }) {
  const { colors: c, dark } = useTheme()
  const blurs = Platform.OS === 'ios'
  return (
    <>
      {blurs && (
        <BlurView
          pointerEvents="none"
          intensity={80}
          tint={dark ? 'dark' : 'default'}
          style={StyleSheet.absoluteFill}
        />
      )}
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: blurs ? c['glass-surface'] : (opaque ?? c.screen) },
        ]}
      />
    </>
  )
}

/**
 * Floating chrome: the bar at the top, the composer, a menu, a sheet's handle bar. It is the
 * only place glass is used; content never sits on a blurred card.
 *
 * - `bordered` (the default) has the theme's border and a soft cast shadow, which is what lifts
 *   it off the page.
 * - `bare` has neither, for glass that is already inside a bordered shape.
 * - `interactive` is for glass that is itself pressed (a round bar button): the system's glass
 *   answers the finger with its own highlight. From liquid-glass-chat-ui's `GlassButton`
 *   (`components/ui/glass-button.tsx`). It does nothing where glass is the solid fallback.
 *
 * Ported from T3 Code mobile `src/components/GlassSurface.tsx`: `GlassView` where the system has
 * glass, else a bordered surface over `GlassFill`; radius 32; shadow opacity 0.22 in dark and
 * 0.08 in light, radius 28, offset 14 down, elevation 12; its `chrome="none"` is `bare` here.
 * As there, Android casts no shadow: its elevation shadow cannot be tinted or softened and reads
 * as a dirty edge under a translucent fill.
 */
export function Glass({
  children,
  chrome = 'bordered',
  radius = RADIUS,
  interactive = false,
  style,
}: {
  children: ReactNode
  chrome?: 'bordered' | 'bare'
  radius?: number
  interactive?: boolean
  style?: StyleProp<ViewStyle>
}) {
  const { colors: c, dark } = useTheme()
  const lifted = chrome === 'bordered' && Platform.OS !== 'android'
  const outline: ViewStyle = {
    borderRadius: radius,
    borderCurve: 'continuous',
    borderWidth: chrome === 'bordered' ? 1 : 0,
    borderColor: c.border,
    shadowColor: '#000000',
    shadowOpacity: lifted ? (dark ? 0.22 : 0.08) : 0,
    shadowRadius: lifted ? 28 : 0,
    shadowOffset: { width: 0, height: lifted ? 14 : 0 },
  }
  if (GLASS_SUPPORTED) {
    return (
      <GlassView
        glassEffectStyle="regular"
        isInteractive={interactive}
        tintColor={c['glass-tint']}
        colorScheme={dark ? 'dark' : 'light'}
        style={[outline, { overflow: 'hidden', backgroundColor: c['glass-surface'] }, style]}
      >
        {children}
      </GlassView>
    )
  }
  return (
    <View style={[outline, { overflow: 'hidden' }, style]}>
      <GlassFill opaque={c['card-alt']} />
      {children}
    </View>
  )
}

/**
 * Glass as a passive material: laid behind content that is its sibling, not its child, and never
 * touched itself. The composer is this. Its controls stay out of the glass view's own layout, so
 * a field that grows or a button that appears never relays out the system's effect view.
 *
 * It has no tint, no fill and no border of its own where the system draws glass: the material is
 * exactly what iOS makes of what is behind it. Elsewhere it is the frosted fill every other glass
 * falls back to, also with no border: the shape it is laid behind carries its own edge, as the
 * ring of its shadow (`ui/elevation.ts`), and a border beside that ring would be a second line.
 *
 * Ported from T3 Code mobile `src/features/threads/ThreadComposer.tsx` (`ComposerSurface`: its
 * `AnimatedGlassSurface` with `chrome="none"`, `glassEffectStyle="regular"`,
 * `pointerEvents="none"`, `tintColor="transparent"`, and the fallback's
 * `border border-border bg-card-translucent`). It takes a `ref` so the caller can make it an
 * animated component, as the reference does, and move it with the shape around it.
 */
export function GlassMaterial({ ref, style }: {
  ref?: Ref<ViewInstance>
  style?: StyleProp<ViewStyle>
}) {
  const { colors: c, dark } = useTheme()
  if (GLASS_SUPPORTED) {
    return (
      <GlassView
        ref={ref}
        pointerEvents="none"
        glassEffectStyle="regular"
        tintColor="transparent"
        colorScheme={dark ? 'dark' : 'light'}
        style={[{ overflow: 'hidden' }, style]}
      />
    )
  }
  return (
    <View ref={ref} pointerEvents="none" style={[{ overflow: 'hidden' }, style]}>
      <GlassFill opaque={c['card-alt']} />
    </View>
  )
}
