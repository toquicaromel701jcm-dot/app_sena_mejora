import React, { useRef, useState } from "react";
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Particle = {
  id: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
  anim: Animated.Value;
};

type BotonProps = {
  titulo: string;
  onPress: () => void;
  accessibilityLabel?: string;
  variant?: "primary" | "secondary" | "danger" | "gold";
  size?: "md" | "lg";
  fullWidth?: boolean;
};

const PALETTES: Record<NonNullable<BotonProps["variant"]>, { bg: string; shadow: string; particles: string[] }> = {
  primary: {
    bg: "#16A34A",
    shadow: "#15803D",
    particles: ["#4ADE80", "#FACC15", "#FFFFFF", "#22C55E", "#38BDF8"],
  },
  secondary: {
    bg: "#2563EB",
    shadow: "#1D4ED8",
    particles: ["#60A5FA", "#FDE047", "#FFFFFF", "#38BDF8", "#A78BFA"],
  },
  danger: {
    bg: "#E11D48",
    shadow: "#BE123C",
    particles: ["#FDA4AF", "#FACC15", "#FFFFFF", "#FB7185", "#F97316"],
  },
  gold: {
    bg: "#F59E0B",
    shadow: "#D97706",
    particles: ["#FEF08A", "#FFFFFF", "#FB923C", "#4ADE80", "#FACC15"],
  },
};

export default function Boton({
  titulo,
  onPress,
  accessibilityLabel,
  variant = "primary",
  size = "md",
  fullWidth = false,
}: BotonProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rippleScale = useRef(new Animated.Value(0.4)).current;
  const rippleOpacity = useRef(new Animated.Value(0)).current;
  const [particles, setParticles] = useState<Particle[]>([]);
  const nextId = useRef(0);

  const palette = PALETTES[variant];
  const useNative = Platform.OS !== "web";

  const dispararExplosion = () => {
    // 1. Rebote elástico del botón
    scaleAnim.setValue(0.84);
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 180,
      useNativeDriver: useNative,
    }).start();

    // 2. Onda expansiva (shockwave)
    rippleScale.setValue(0.5);
    rippleOpacity.setValue(0.75);
    Animated.parallel([
      Animated.timing(rippleScale, {
        toValue: 1.9,
        duration: 460,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: useNative,
      }),
      Animated.timing(rippleOpacity, {
        toValue: 0,
        duration: 460,
        easing: Easing.out(Easing.quad),
        useNativeDriver: useNative,
      }),
    ]).start();

    // 3. Explosión radial de 14 partículas
    const count = 14;
    const batch: Particle[] = Array.from({ length: count }).map((_, i) => {
      const baseAngle = (Math.PI * 2 * i) / count;
      const jitter = (Math.random() - 0.5) * 0.35;
      return {
        id: nextId.current++,
        angle: baseAngle + jitter,
        distance: 36 + Math.random() * 34,
        size: 6 + Math.random() * 6,
        color: palette.particles[i % palette.particles.length],
        anim: new Animated.Value(0),
      };
    });

    setParticles((prev) => [...prev, ...batch]);

    Animated.parallel(
      batch.map((p) =>
        Animated.timing(p.anim, {
          toValue: 1,
          duration: 540,
          easing: Easing.out(Easing.exp),
          useNativeDriver: useNative,
        })
      )
    ).start(() => {
      const ids = new Set(batch.map((b) => b.id));
      setParticles((prev) => prev.filter((item) => !ids.has(item.id)));
    });
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      friction: 6,
      tension: 200,
      useNativeDriver: useNative,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      tension: 160,
      useNativeDriver: useNative,
    }).start();
  };

  const handlePress = () => {
    dispararExplosion();
    onPress();
  };

  return (
    <View style={[styles.wrapper, fullWidth && styles.fullWidth]}>
      {/* Onda expansiva */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.ripple,
          {
            borderColor: palette.bg,
            opacity: rippleOpacity,
            transform: [{ scale: rippleScale }],
          },
        ]}
      />

      {/* Partículas de explosión */}
      <View pointerEvents="none" style={styles.particlesLayer}>
        {particles.map((p) => {
          const translateX = p.anim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, Math.cos(p.angle) * p.distance],
          });
          const translateY = p.anim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, Math.sin(p.angle) * p.distance],
          });
          const opacity = p.anim.interpolate({
            inputRange: [0, 0.7, 1],
            outputRange: [1, 0.9, 0],
          });
          const scale = p.anim.interpolate({
            inputRange: [0, 0.3, 1],
            outputRange: [0.4, 1.25, 0.15],
          });

          return (
            <Animated.View
              key={p.id}
              style={[
                styles.particle,
                {
                  width: p.size,
                  height: p.size,
                  borderRadius: p.size / 2,
                  backgroundColor: p.color,
                  opacity,
                  transform: [{ translateX }, { translateY }, { scale }],
                },
              ]}
            />
          );
        })}
      </View>

      {/* Botón interactivo */}
      <Animated.View
        style={[
          fullWidth && styles.fullWidth,
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Pressable
          style={[
            styles.boton,
            size === "lg" && styles.botonLg,
            fullWidth && styles.fullWidth,
            {
              backgroundColor: palette.bg,
              borderBottomColor: palette.shadow,
            },
          ]}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handlePress}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel || titulo}
        >
          <Text style={[styles.texto, size === "lg" && styles.textoLg]}>
            {titulo}
          </Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    overflow: "visible",
    zIndex: 10,
  },
  fullWidth: {
    width: "100%",
  },
  ripple: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: 16,
    borderWidth: 3,
  },
  particlesLayer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    overflow: "visible",
    zIndex: 20,
  },
  particle: {
    position: "absolute",
  },
  boton: {
    minWidth: 54,
    minHeight: 52,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
    borderBottomWidth: 4,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  botonLg: {
    minHeight: 56,
    paddingHorizontal: 26,
    paddingVertical: 14,
    borderRadius: 16,
  },
  texto: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  textoLg: {
    fontSize: 17,
  },
});
