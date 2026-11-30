import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Boton from "./Boton";

type Producto = {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  emoji: string;
  etiqueta: string;
};

const CATALOGO: Producto[] = [
  {
    id: "hamburguesa",
    nombre: "Hamburguesa Especial",
    descripcion: "Doble carne artesanal, queso cheddar fundido, tocineta crocante y salsa de la casa.",
    precio: 18000,
    emoji: "🍔",
    etiqueta: "Más pedida",
  },
  {
    id: "combo-sena",
    nombre: "Combo Aprendiz SENA",
    descripcion: "Hamburguesa clásica + papas rústicas + bebida refrescante de 400 ml.",
    precio: 22500,
    emoji: "🍟",
    etiqueta: "Combo Top",
  },
  {
    id: "perro-gourmet",
    nombre: "Perro Gourmet XL",
    descripcion: "Salchicha premium ahumada, cebolla caramelizada, queso gratinado y ripio.",
    precio: 15500,
    emoji: "🌭",
    etiqueta: "Recomendado",
  },
];

type TarjetaPadreProps = {
  nombreProducto?: string;
  precioUnitario?: number;
};

export default function TarjetaPadre({
  nombreProducto,
  precioUnitario,
}: TarjetaPadreProps) {
  const insets = useSafeAreaInsets();
  const useNative = Platform.OS !== "web";

  const [productoActivo, setProductoActivo] = useState<Producto>(() => {
    if (nombreProducto && precioUnitario) {
      return {
        id: "custom",
        nombre: nombreProducto,
        descripcion: "Preparación artesanal fresca con ingredientes seleccionados al instante.",
        precio: precioUnitario,
        emoji: "🍔",
        etiqueta: "Especial del día",
      };
    }
    return CATALOGO[0];
  });

  const [cantidad, setCantidad] = useState<number>(1);
  const [mensajePedido, setMensajePedido] = useState<string>("");

  // Animaciones de entrada y transición
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(28)).current;
  const countScale = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const toastAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: useNative,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 7,
        tension: 65,
        useNativeDriver: useNative,
      }),
    ]).start();

    // Flotación continua suave del ícono del producto
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -7,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: useNative,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: useNative,
        }),
      ])
    ).start();
  }, []);

  const animarContador = () => {
    countScale.setValue(1.38);
    Animated.spring(countScale, {
      toValue: 1,
      friction: 4,
      tension: 180,
      useNativeDriver: useNative,
    }).start();
  };

  const incrementar = () => {
    setCantidad((prev) => prev + 1);
    animarContador();
  };

  const decrementar = () => {
    setCantidad((prev) => (prev > 1 ? prev - 1 : 1));
    animarContador();
  };

  const seleccionarProducto = (item: Producto) => {
    setProductoActivo(item);
    setCantidad(1);
    animarContador();
  };

  const confirmarPedido = () => {
    const total = (cantidad * productoActivo.precio).toLocaleString("es-CO");
    setMensajePedido(
      `¡Pedido confirmado! ${cantidad}x ${productoActivo.nombre} ($ ${total} COP)`
    );
    toastAnim.setValue(0);
    Animated.sequence([
      Animated.spring(toastAnim, {
        toValue: 1,
        friction: 6,
        tension: 120,
        useNativeDriver: useNative,
      }),
      Animated.delay(2400),
      Animated.timing(toastAnim, {
        toValue: 0,
        duration: 350,
        useNativeDriver: useNative,
      }),
    ]).start(() => setMensajePedido(""));
  };

  const valorTotal = cantidad * productoActivo.precio;
  const precioFormateado = productoActivo.precio.toLocaleString("es-CO");
  const totalFormateado = valorTotal.toLocaleString("es-CO");

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.contenedorPrincipal,
        {
          paddingTop: Platform.OS === "web" ? 88 : Math.max(insets.top + 16, 36),
          paddingBottom: Platform.OS === "web" ? 48 : Math.max(insets.bottom + 90, 110),
        },
      ]}
    >
      {/* Fondo decorativo */}
      <View pointerEvents="none" style={styles.orbTopRight} />
      <View pointerEvents="none" style={styles.orbBottomLeft} />

      <Animated.View
        style={[
          styles.wrapperContenido,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* Encabezado */}
        <View style={styles.header}>
          <View style={styles.badgeSena}>
            <Text style={styles.badgeSenaTexto}>SENA • ADSO INTERACTIVO</Text>
          </View>
          <Text style={styles.titulo}>App Sena Store</Text>
          <Text style={styles.subtituloHeader}>
            Toca los botones para probar las animaciones y calcular tu pedido al instante
          </Text>
        </View>

        {/* Selector rápido de menú con botones explosivos */}
        <View style={styles.selectorRow}>
          {CATALOGO.map((item) => {
            const activo = item.id === productoActivo.id;
            return (
              <Boton
                key={item.id}
                titulo={`${item.emoji} ${item.nombre.split(" ")[0]}`}
                variant={activo ? "gold" : "secondary"}
                onPress={() => seleccionarProducto(item)}
              />
            );
          })}
        </View>

        {/* Tarjeta principal del producto */}
        <View style={styles.tarjeta}>
          <View style={styles.tarjetaTopRow}>
            <View style={styles.tagProducto}>
              <Text style={styles.tagProductoTexto}>{productoActivo.etiqueta}</Text>
            </View>
            <Text style={styles.precioBadge}>$ {precioFormateado} COP</Text>
          </View>

          <Animated.View
            style={[
              styles.emojiCircle,
              { transform: [{ translateY: floatAnim }] },
            ]}
          >
            <Text style={styles.emojiTexto}>{productoActivo.emoji}</Text>
          </Animated.View>

          <Text style={styles.nombreProducto}>{productoActivo.nombre}</Text>
          <Text style={styles.descripcionProducto}>
            {productoActivo.descripcion}
          </Text>

          {/* Controles de cantidad con explosiones */}
          <View style={styles.filaControles}>
            <Boton
              titulo="−"
              variant="danger"
              accessibilityLabel="Disminuir cantidad"
              onPress={decrementar}
            />

            <View style={styles.cantidadBox}>
              <Text style={styles.cantidadLabel}>CANTIDAD</Text>
              <Animated.Text
                accessibilityLabel={`Cantidad: ${cantidad}`}
                style={[
                  styles.cantidad,
                  { transform: [{ scale: countScale }] },
                ]}
              >
                {cantidad}
              </Animated.Text>
            </View>

            <Boton
              titulo="+"
              variant="primary"
              accessibilityLabel="Aumentar cantidad"
              onPress={incrementar}
            />
          </View>
        </View>

        {/* Resumen del pedido */}
        <View style={styles.resumenCard}>
          <View style={styles.resumenFila}>
            <Text style={styles.resumenTitulo}>Resumen del Pedido</Text>
            <Text style={styles.resumenPill}>{cantidad} {cantidad === 1 ? "unidad" : "unidades"}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.resumenFila}>
            <Text style={styles.resumenTexto}>Precio unitario:</Text>
            <Text style={styles.resumenValorSecundario}>$ {precioFormateado} COP</Text>
          </View>

          <View style={styles.resumenFila}>
            <Text style={styles.totalLabel}>Total a pagar:</Text>
            <Text style={styles.totalValor}>$ {totalFormateado} COP</Text>
          </View>

          <View style={styles.ctaContainer}>
            <Boton
              titulo="🚀 Confirmar Pedido"
              variant="primary"
              size="lg"
              fullWidth
              onPress={confirmarPedido}
            />
          </View>
        </View>

        {/* Notificación animada al confirmar */}
        {mensajePedido !== "" && (
          <Animated.View
            style={[
              styles.toastCard,
              {
                opacity: toastAnim,
                transform: [
                  {
                    scale: toastAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.85, 1],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={styles.toastTexto}>{mensajePedido}</Text>
          </Animated.View>
        )}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#0B1120",
  },
  contenedorPrincipal: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 18,
    position: "relative",
    overflow: "hidden",
  },
  orbTopRight: {
    position: "absolute",
    top: -90,
    right: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "rgba(22, 163, 74, 0.18)",
  },
  orbBottomLeft: {
    position: "absolute",
    bottom: -100,
    left: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "rgba(37, 99, 235, 0.18)",
  },
  wrapperContenido: {
    width: "100%",
    maxWidth: 460,
    alignItems: "center",
    zIndex: 2,
  },
  header: {
    alignItems: "center",
    marginBottom: 18,
  },
  badgeSena: {
    backgroundColor: "rgba(74, 222, 128, 0.14)",
    borderColor: "rgba(74, 222, 128, 0.4)",
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 10,
  },
  badgeSenaTexto: {
    color: "#4ADE80",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
  titulo: {
    fontSize: 32,
    fontWeight: "900",
    color: "#F8FAFC",
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtituloHeader: {
    fontSize: 13,
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 6,
    maxWidth: 340,
    lineHeight: 18,
  },
  selectorRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginBottom: 20,
    zIndex: 20,
  },
  tarjeta: {
    width: "100%",
    backgroundColor: "#131C31",
    borderRadius: 24,
    padding: 22,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.18)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 8,
    zIndex: 15,
  },
  tarjetaTopRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  tagProducto: {
    backgroundColor: "rgba(245, 158, 11, 0.18)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagProductoTexto: {
    color: "#FBBF24",
    fontSize: 12,
    fontWeight: "700",
  },
  precioBadge: {
    color: "#4ADE80",
    fontSize: 15,
    fontWeight: "800",
  },
  emojiCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: "rgba(30, 41, 59, 0.95)",
    borderWidth: 2,
    borderColor: "rgba(74, 222, 128, 0.35)",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8,
  },
  emojiTexto: {
    fontSize: 46,
  },
  nombreProducto: {
    fontSize: 22,
    fontWeight: "800",
    color: "#F8FAFC",
    textAlign: "center",
    marginTop: 6,
  },
  descripcionProducto: {
    fontSize: 13.5,
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 20,
    lineHeight: 19,
  },
  filaControles: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    overflow: "visible",
    zIndex: 25,
  },
  cantidadBox: {
    minWidth: 84,
    backgroundColor: "#0F172A",
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.2)",
  },
  cantidadLabel: {
    color: "#64748B",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  cantidad: {
    fontSize: 26,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 2,
  },
  resumenCard: {
    width: "100%",
    marginTop: 18,
    backgroundColor: "#131C31",
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.3)",
    gap: 10,
    zIndex: 10,
  },
  resumenFila: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  resumenTitulo: {
    fontSize: 17,
    fontWeight: "800",
    color: "#F8FAFC",
  },
  resumenPill: {
    backgroundColor: "rgba(37, 99, 235, 0.22)",
    color: "#93C5FD",
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(148, 163, 184, 0.15)",
    marginVertical: 4,
  },
  resumenTexto: {
    fontSize: 14,
    color: "#94A3B8",
  },
  resumenValorSecundario: {
    fontSize: 14,
    color: "#CBD5E1",
    fontWeight: "600",
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#E2E8F0",
  },
  totalValor: {
    fontSize: 22,
    fontWeight: "900",
    color: "#4ADE80",
  },
  ctaContainer: {
    marginTop: 10,
    overflow: "visible",
    zIndex: 30,
  },
  toastCard: {
    marginTop: 14,
    backgroundColor: "#15803D",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#86EFAC",
    width: "100%",
  },
  toastTexto: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
    textAlign: "center",
  },
});
