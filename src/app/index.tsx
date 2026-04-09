import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Link } from "expo-router";
import { useState } from "react";
import { Alert, Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSignIn() {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Erro", "Preencha o campo de e-mail e senha");
    } else {
      Alert.alert("Entrar", `Entrando na conta de: ${email}`);
      console.log(email);
    }
  }

  return (
    <ScrollView>
      <View style={styles.container}>
        <Image
          source={require("@/assets/img1.0.png")}
          style={styles.illustration}
        />

        <Text style={styles.title}>Entrar</Text>
        <Text style={styles.subtitle}>
          Acesse sua conta com e-mail e senha.
        </Text>

        <View style={styles.form}>
          <Input
            placeholder="E-mail"
            keyboardType="email-address"
            onChangeText={setEmail}
          />

          <Input
            placeholder="Senha"
            secureTextEntry
            onChangeText={setPassword}
          />

          <Button label="Entrar" onPress={handleSignIn} />
        </View>

        <Text style={styles.footer}>
          Não tem uma conta?
          <Link href="/signup" style={{ color: "#476ddf" }}>
            Cadastre-se aqui.
          </Link>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 32,
    backgroundColor: "#FDFDFD",
    height: "100%",
  },
  illustration: {
    width: "100%",
    height: 330,
    resizeMode: "contain",
    marginTop: 62,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
  },
  subtitle: {
    fontSize: 16,
  },
  form: {
    marginTop: 24,
    gap: 16,
  },
  footer: {
    fontSize: 16,
    marginTop: 20,
    textAlign: "center",
  },
});
