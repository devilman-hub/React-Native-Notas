import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ImageBackground,
  Button,
  Alert,
} from "react-native";
import estilos from "../Estilos/Style";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../App";

type InicioScreenNavigationProp = StackNavigationProp<RootStackParamList, "Inicio">;

type Props = {
  navigation: InicioScreenNavigationProp;
};

export default function Inicio({ navigation }: Props) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [miembro, setMiembro] = useState("");

  const handleLogin = async () => {
    if (usuario === "admin" && password === "1234") {
      await AsyncStorage.setItem("userToken", "logueado");
      await AsyncStorage.setItem("rol", miembro);
      navigation.replace("Tablero");
    } else {
      Alert.alert("Error", "Usuario o contraseña incorrectos");
    }
  };

  return (
    <ImageBackground
      source={require("./Assets/calendario.jpg")}
      resizeMode="cover"
      style={estilos.fondo}
    >
      <View>
        <Text style={estilos.text}>Usuario</Text>
        <TextInput
          style={estilos.textinput}
          value={usuario}
          onChangeText={setUsuario}
        />

        <Text style={estilos.text}>Password</Text>
        <TextInput
          style={estilos.textinput}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={estilos.text}>Membresía</Text>
        <Picker selectedValue={miembro} onValueChange={setMiembro}>
          <Picker.Item label="Selecciona una opción..." value="" />
          <Picker.Item label="Usuario" value="Usuario" />
          <Picker.Item label="Miembro" value="Miembro" />
        </Picker>

        <Button title="Iniciar sesión" onPress={handleLogin} />
      </View>
    </ImageBackground>
  );
}
