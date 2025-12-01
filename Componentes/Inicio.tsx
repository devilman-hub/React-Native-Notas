import React, { useState } from "react";
import { View, Text, TextInput, ImageBackground } from "react-native";
import estilos from "../Estilos/Style";
import { Picker } from "@react-native-picker/picker";

export default function Inicio() {
  const [miembro, setMiembro] = useState('');

  return (
    <ImageBackground
      source={require('./Assets/calendario.jpg')} resizeMode="cover" style={estilos.fondo}>
        
      <View>
        <Text style={estilos.text}>Usuario</Text>
        <TextInput style={estilos.textinput} />

        <Text style={estilos.text}>Password</Text>
        <TextInput style={estilos.textinput} secureTextEntry />

        <Text style={estilos.text}>Membresía</Text>

        <Picker selectedValue={miembro} onValueChange={setMiembro}>
          <Picker.Item label="Usuario" value="Usuario" />
          <Picker.Item label="Miembro" value="Miembro" />
        </Picker>
      </View>
    </ImageBackground>
  );
}