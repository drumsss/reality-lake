import { useEffect, useState } from "react";
import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";

import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../../firebase";

import { getUser } from "../session";

export default function Chat() {

  const [msg, setMsg] = useState("");
  const [user, setUser] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {

    getUser().then(setUser);

    const q = query(
      collection(db, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsub = onSnapshot(q, (snap) => {
      setMessages(
        snap.docs.map(d => ({
          id: d.id,
          ...d.data()
        }))
      );
    });

    return unsub;

  }, []);

  const send = async () => {
    if (!msg.trim()) return;

    await addDoc(collection(db, "messages"), {
      text: msg,
      user,
      createdAt: serverTimestamp()
    });

    setMsg("");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>CHAT</Text>

      <FlatList
        data={messages}
        keyExtractor={(i) => i.id}
        style={{ flex: 1, width: "100%" }}
        renderItem={({ item }) => (
          <View style={styles.msgBox}>
            <Text style={styles.user}>{item.user}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.inputBox}>

        <TextInput
          value={msg}
          onChangeText={setMsg}
          placeholder="scrivi..."
          placeholderTextColor="#666"
          style={styles.input}
        />

        <TouchableOpacity onPress={send} style={styles.btn}>
          <Text style={{ color: "#fff" }}>➤</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = {

  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingTop: 60,
    padding: 10
  },

  title: {
    color: "#fff",
    fontSize: 24,
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "bold"
  },

  msgBox: {
    backgroundColor: "#111",
    padding: 10,
    borderRadius: 10,
    marginBottom: 8
  },

  user: {
    color: "#ff0033",
    fontWeight: "bold"
  },

  text: {
    color: "#fff"
  },

  inputBox: {
    flexDirection: "row",
    marginTop: 10
  },

  input: {
    flex: 1,
    backgroundColor: "#111",
    color: "#fff",
    padding: 10,
    borderRadius: 10
  },

  btn: {
    backgroundColor: "#ff0033",
    padding: 12,
    marginLeft: 10,
    borderRadius: 10
  }
};