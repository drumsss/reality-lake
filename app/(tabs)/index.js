import { useEffect, useState } from "react";
import { Animated, Text, TouchableOpacity, View } from "react-native";

import { router } from "expo-router";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";

export default function Home() {

  const [beauties, setBeauties] = useState(0);
  const [licata, setLicata] = useState(0);

  const [timeLeft, setTimeLeft] = useState(0);
  const [active, setActive] = useState(false);

  const anim1 = useState(new Animated.Value(1))[0];
  const anim2 = useState(new Animated.Value(1))[0];

  const animate = (a) => {

    Animated.sequence([
      Animated.timing(a, {
        toValue: 1.2,
        duration: 120,
        useNativeDriver: true
      }),

      Animated.timing(a, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true
      })

    ]).start();
  };

  useEffect(() => {

    const unsub1 = onSnapshot(
      doc(db, "teams", "beauties"),
      (snap) => {

        setBeauties(snap.data()?.totalPoints || 0);
        animate(anim1);

      }
    );

    const unsub2 = onSnapshot(
      doc(db, "teams", "licatadrums"),
      (snap) => {

        setLicata(snap.data()?.totalPoints || 0);
        animate(anim2);

      }
    );

    const unsub3 = onSnapshot(
      doc(db, "challenge", "current"),
      (snap) => {

        const d = snap.data();

        if (!d) return;

        setActive(d.active);

        const updateTimer = () => {

          const diff = d.endTime - Date.now();

          setTimeLeft(diff > 0 ? diff : 0);

        };

        updateTimer();

        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);

      }
    );

    return () => {

      unsub1();
      unsub2();
      unsub3();

    };

  }, []);

  const format = (ms) => {

    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    const sec = s % 60;

    return `${m}:${sec < 10 ? "0" : ""}${sec}`;
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        REALITY SHOW
      </Text>

      {/* TIMER */}
      <View style={styles.timerBox}>

        <Text style={styles.timerLabel}>
          TIMER
        </Text>

        <Text style={styles.timer}>
          {active ? format(timeLeft) : "STOP"}
        </Text>

      </View>

      {/* CLASSIFICA */}
      <View style={styles.board}>

        {/* BEAUTIES */}
        <Animated.View
          style={[
            styles.card,
            { transform: [{ scale: anim1 }] }
          ]}
        >

          <Text style={styles.beautiesTeam}>
            BEAUTIES
          </Text>

          <Text style={styles.beautiesPoints}>
            {beauties}
          </Text>

        </Animated.View>

        {/* LICATADRUMS */}
        <Animated.View
          style={[
            styles.card,
            { transform: [{ scale: anim2 }] }
          ]}
        >

          <Text style={styles.licataTeam}>
            LICATADRUMS
          </Text>

          <Text style={styles.licataPoints}>
            {licata}
          </Text>

        </Animated.View>

      </View>

      {/* ADMIN */}
      <TouchableOpacity
        style={styles.adminBtn}
        onPress={() => router.push("/admin")}
      >

        <Text style={styles.adminTxt}>
          ADMIN PANEL
        </Text>

      </TouchableOpacity>

    </View>
  );
}

const styles = {

  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    paddingTop: 70
  },

  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold"
  },

  timerBox: {
    marginTop: 20,
    backgroundColor: "#111",
    padding: 18,
    borderRadius: 15,
    width: "85%",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#ffd700"
  },

  timerLabel: {
    color: "#ffd700",
    fontSize: 12,
    fontWeight: "bold"
  },

  timer: {
    color: "#ffd700",
    fontSize: 42,
    fontWeight: "bold"
  },

  board: {
    width: "85%",
    marginTop: 25
  },

  card: {
    backgroundColor: "#111",
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between"
  },

  beautiesTeam: {
    color: "#00bfff",
    fontSize: 18,
    fontWeight: "bold"
  },

  beautiesPoints: {
    color: "#00bfff",
    fontSize: 24,
    fontWeight: "bold"
  },

  licataTeam: {
    color: "#a020f0",
    fontSize: 18,
    fontWeight: "bold"
  },

  licataPoints: {
    color: "#a020f0",
    fontSize: 24,
    fontWeight: "bold"
  },

  adminBtn: {
    marginTop: 25,
    backgroundColor: "#ffd700",
    padding: 12,
    borderRadius: 10,
    width: "85%"
  },

  adminTxt: {
    color: "#000",
    textAlign: "center",
    fontWeight: "bold"
  }

};