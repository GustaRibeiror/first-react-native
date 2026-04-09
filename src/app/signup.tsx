import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Link } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Signup() {
  return (
    <ScrollView>
      <View style={styles.container}>
        <Image
          source={require("@/assets/img2.0.png")}
          style={styles.illustration}
        />
        <Text style={styles.title}>Cadastrar</Text>
        <Text style={styles.subtitle}>Crie sua conta para acessar.</Text>
        <View style={styles.form}>
          <Input placeholder="Nome" />
          <Input placeholder="Email" />
          <Input placeholder="Senha" secureTextEntry />
          <Input placeholder="Confirmar senha" secureTextEntry />
          <Button label="Cadastrar" />
        </View>
        <Text style={styles.footer}>
          Já tem uma conta?{" "}
          <Link href="/" style={{ color: "#476ddf" }}>
            Faça login aqui.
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
  },
  illustration: {
    width: "100%",
    height: 300,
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
    marginTop: 24,
    textAlign: "center",
  },
});
