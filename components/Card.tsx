// components/Card.jsx
import { useState } from "react";
import { Pressable, Text, StyleSheet } from "react-native";

/** Props:
 *  - label: string (texto a mostrar)
 */
export default function Card({ label }) {
  const [selected, setSelected] = useState(false);

  return (
    <Pressable
      style={[
        styles.card,
        { backgroundColor: selected ? "lightgray" : "darkblue" },
      ]}
      onPress={() => setSelected((s) => !s)}
    >
      <Text
        style={[
          styles.text,
          { color: selected ? "black" : "white" },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 40,
    paddingHorizontal: 60,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    margin: 5,
  },
  text: {
    fontSize: 30,
    fontWeight: "bold",
  },
});
