import { router } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

import { setUser } from "./session";

export default function Login() {

  const [name, setName] = useState("");

  const login = async () => {
    if (!name.trim()) return;

    await setUser(name.toLowerCase().trim());

    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>REALITY SHOW</Text>
      <Text style={styles.subtitle}>ENTRA NEL GIOCO</Text>

      <View style={styles.card}>

        <Text style={styles.label}>NOME</Text>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="scrivi il tuo nome"
          placeholderTextColor="#666"
          style={styles.input}
        />

        <TouchableOpacity onPress={login} style={styles.btn}>
          <Text style={styles.btnText}>ENTRA</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = {

  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },

  title: {
    color: "#ff0033",
    fontSize: 36,
    fontWeight: "bold",
    letterSpacing: 2
  },

  subtitle: {
    color: "#666",
    marginBottom: 30,
    marginTop: 5
  },

  card: {
    width: "90%",
    backgroundColor: "#111",
    padding: 20,
    borderRadius: 15
  },

  label: {
    color: "#fff",
    marginBottom: 8
  },

  input: {
    backgroundColor: "#000",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15
  },

  btn: {
    backgroundColor: "#ff0033",
    padding: 14,
    borderRadius: 10
  },

  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold"
  }
};