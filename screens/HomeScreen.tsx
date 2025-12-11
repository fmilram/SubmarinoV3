import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useNavigation } from "@react-navigation/native";

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "HomeScreen"
>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [size, setSize] = useState("2");

  const handleStartGame = () => {
    const boardSize = parseInt(size);
    if (isNaN(boardSize) || boardSize < 2) {
      alert("Introduzca un tamaño válido.");
      return;
    }
    navigation.navigate("GameScreen", { boardSize });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Introduzca el tamaño del tablero:</Text>
      <TextInput
        style={styles.input}
        onChangeText={setSize}
        value={size}
        keyboardType="numeric"
      />
      <View style={styles.buttonContainer}>
        <Button title="Jugar" onPress={handleStartGame} />
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: 100,
    padding: 5,
    marginVertical: 10,
    textAlign: "center",
  },
  buttonContainer: {
    width: 150,
    marginTop: 10,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    textAlign: "center",
  },
});
