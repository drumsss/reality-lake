import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";

export default function Calendar() {

  const [data, setData] = useState({});

  const days = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday"
  ];

  useEffect(() => {

    const unsub = days.map(day =>
      onSnapshot(doc(db, "calendar", day), (snap) => {
        setData(prev => ({
          ...prev,
          [day]: snap.data()?.title || "Nessuna sfida"
        }));
      })
    );

    return () => unsub.forEach(u => u());

  }, []);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#000", padding: 20 }}>

      <Text style={{ color: "#fff", fontSize: 24, textAlign: "center", marginBottom: 20 }}>
        SFIDE SETTIMANA
      </Text>

      {days.map(day => (
        <View key={day} style={{
          backgroundColor: "#111",
          padding: 15,
          borderRadius: 10,
          marginBottom: 10
        }}>
          <Text style={{ color: "#ff0033" }}>{day.toUpperCase()}</Text>
          <Text style={{ color: "#fff" }}>
            {data[day]}
          </Text>
        </View>
      ))}

    </ScrollView>
  );
}