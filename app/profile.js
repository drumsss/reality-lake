import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Profile() {

  const { playerId } = useLocalSearchParams();

  return (
    <View style={{
      flex: 1,
      backgroundColor: "#000",
      justifyContent: "center",
      padding: 20
    }}>

      <Text style={{
        color: "#ff0033",
        fontSize: 30,
        textAlign: "center"
      }}>
        PROFILO
      </Text>

      <View style={{
        backgroundColor: "#111",
        padding: 20,
        borderRadius: 20,
        marginTop: 30
      }}>

        <Text style={{ color: "#fff", fontSize: 22 }}>
          {playerId}
        </Text>

        <Text style={{ color: "#aaa", marginTop: 10 }}>
          Squadra e punti verranno collegati dopo
        </Text>

      </View>

    </View>
  );
}