// app/(tabs)/contador.tsx
import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function ContadorScreen() {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador</Text>
      <Text style={styles.numero}>{contador}</Text>

      <Pressable style={styles.boton} onPress={() => setContador(c => c + 1)}>
        <Text style={styles.texto}>Sumar</Text>
      </Pressable>

      <Pressable style={styles.boton} onPress={() => setContador(c => c - 1)}>
        <Text style={styles.texto}>Restar</Text>
      </Pressable>

      <Pressable style={[styles.boton, styles.botonClaro]} onPress={() => setContador(0)}>
        <Text style={[styles.texto, styles.textoOscuro]}>Reset</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16, backgroundColor: "#f5f5f5" },
  titulo: { fontSize: 26, fontWeight: "bold" },
  numero: { fontSize: 64, fontWeight: "bold", marginVertical: 8 },
  boton: {
    backgroundColor: "darkblue",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 10,
    alignItems: "center",
    width: 180,
  },
  botonClaro: { backgroundColor: "#e5e7eb" },
  texto: { color: "white", fontSize: 18, fontWeight: "bold" },
  textoOscuro: { color: "#111827" },
});
