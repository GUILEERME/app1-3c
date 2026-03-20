import { useState } from "react";
import { Text, View, Button, TextInput } from "react-native";
import Paragraph from "./components/paragraph";

export default function Index() {

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  function validarLogin(){

    if(email === "" || senha === ""){
      setMensagem("Preencha todos os campos");
      return;
    }

    if(email === "gui@outlook.com" && senha === "aaabbbccc"){
      setMensagem("Login realizado com sucesso!");
    } else {
      setMensagem("Email ou senha incorretos");
    }

  }

  return (
    <View style={{
      flex: 1, 
      justifyContent: "center",
      padding: 20,
      backgroundColor: 'black'
    }}>

      <Text style={{
        fontSize: 22,
        marginBottom: 20,
        textAlign: "center",
        color:'white'
      }}>
        Tela de Login
      </Text>

      <TextInput
        placeholder="Digite seu email"
        value={email}
        onChangeText={setEmail}
        style={{
          height: 40,
          borderWidth: 1,
          borderColor: "gray",
          marginBottom: 10,
          paddingHorizontal: 10,
          backgroundColor:'white'
        }}
      />

      <TextInput
        placeholder="Digite sua senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={true}
        style={{
          height: 40,
          borderWidth: 1,
          borderColor: "gray",
          marginBottom: 20,
          paddingHorizontal: 10,
          backgroundColor:'white'
        }}
      />

      <Button
        title="Entrar"
        onPress={validarLogin}
      />

      <Text style={{
        marginTop: 20,
        textAlign: "center",
        color: "white"
      }}>
        {mensagem}
      </Text>

    </View>
  );
}