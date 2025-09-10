import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, Modal, TextInput } from "react-native";

export default function ContadorScreen() {
  const [nombre, setNombre] = useState("Ignacio Basara");
  const [visible, setVisible] = useState(false);
  const [draft, setDraft] = useState(nombre);

  const abrirModal = () =>{
    setDraft(nombre);
    setVisible(true);
  }
  const guardar = () => {
    const limpio = draft.trim();
    if (limpio.length > 0) setNombre(limpio); // evita dejarlo vacío
    setVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Perfil</Text>
      <Text style={styles.nombre}>{nombre}</Text>

      <Pressable style={styles.boton} onPress={abrirModal}>
        <Text style={styles.botonTexto}>Cambiar nombre</Text>
      </Pressable>


 <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.card}>
            <Text style={styles.label}>Nuevo nombre</Text>
            <TextInput
              style={styles.input}
              value={draft}
              onChangeText={setDraft}
              placeholder="Escribí tu nombre y apellido"
              placeholderTextColor="#9ca3af"
              autoFocus
              returnKeyType="done"
              onSubmitEditing={guardar}
            />

            <Pressable style={styles.boton} onPress={guardar}>
              <Text style={styles.botonTexto}>Guardar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",      
    justifyContent: "center",            
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
    
  },
  nombre: {
    fontSize: 40,
    textAlign: "center",
    marginBottom: 30,
  },
  boton: {
    backgroundColor: "darkblue",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    marginTop: 10,
  },
  botonTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  // --- Modal ---
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-start",           
    alignItems: "center",
    paddingTop: "60%",             
  },
  card: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    elevation: 5,                     
    shadowColor: "#000",               
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginBottom: 16,
  },
});

