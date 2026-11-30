import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Boton from '../../components/Boton';

export default function ExploreScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={[
        styles.contentContainer,
        {
          paddingTop: Platform.OS === 'web' ? 92 : Math.max(safeAreaInsets.top + 20, 40),
          paddingBottom: Platform.OS === 'web' ? 48 : Math.max(safeAreaInsets.bottom + 95, 115),
        },
      ]}
    >
      <View style={styles.container}>
        <View style={styles.heroCard}>
          <Text style={styles.badge}>ARQUITECTURA MULTIPLATAFORMA</Text>
          <Text style={styles.title}>App Sena • Web & Móvil</Text>
          <Text style={styles.subtitle}>
            Proyecto desarrollado en Expo + React Native + TypeScript con animaciones físicas y partículas interactivas en cada botón.
          </Text>

          <View style={styles.heroButtons}>
            <Boton
              titulo="🍔 Ir a Pedidos"
              variant="primary"
              onPress={() => router.push('/')}
            />
            <Boton
              titulo="💥 Probar Explosión"
              variant="gold"
              onPress={() => {}}
            />
          </View>
        </View>

        <View style={styles.grid}>
          <View style={styles.featureCard}>
            <Text style={styles.featureEmoji}>📱</Text>
            <Text style={styles.featureTitle}>Compatible con Celular</Text>
            <Text style={styles.featureDesc}>
              Ejecutable en Android e iOS mediante Expo Go escaneando el código QR desde la terminal.
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Text style={styles.featureEmoji}>🌐</Text>
            <Text style={styles.featureTitle}>Versión Página Web</Text>
            <Text style={styles.featureDesc}>
              Renderizado fluido en navegador web con barra de navegación superior y diseño adaptable.
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Text style={styles.featureEmoji}>🎆</Text>
            <Text style={styles.featureTitle}>Botones Explosivos</Text>
            <Text style={styles.featureDesc}>
              Cada botón dispara 14 partículas radiales, onda expansiva (shockwave) y rebote elástico.
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#0B1120',
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  container: {
    width: '100%',
    maxWidth: 680,
    gap: 18,
  },
  heroCard: {
    backgroundColor: '#131C31',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.3)',
    alignItems: 'center',
  },
  badge: {
    color: '#4ADE80',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    backgroundColor: 'rgba(74, 222, 128, 0.14)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#F8FAFC',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    maxWidth: 480,
  },
  heroButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 14,
    marginTop: 22,
    zIndex: 30,
  },
  grid: {
    gap: 14,
  },
  featureCard: {
    backgroundColor: '#131C31',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.18)',
  },
  featureEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
  },
});
