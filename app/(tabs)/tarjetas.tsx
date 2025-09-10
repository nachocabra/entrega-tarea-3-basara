import React from "react";
import { View, Text, StyleSheet, ImageBackground } from "react-native";
import Card from "../../components/Card"; 

export default function Index() {
  return (
    <ImageBackground
      source={require("../../assets/images/thrasher.jpg")}
      style={styles.fondo}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>Tarjetas</Text>

        <View style={styles.tarjetas}>
          {/* Sin map: simple y claro */}
          <Card label="TARJETA 1" />
          <Card label="TARJETA 2" />
          <Card label="TARJETA 3" />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fondo: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
  },
  titulo: {
    marginTop: "30%",
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },
  tarjetas: {
    flex: 1,
    flexDirection: "column",
    marginTop: "10%",
    gap: 60,
    alignItems: "center",
  },
});
