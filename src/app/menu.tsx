import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

import { CustomButton } from "../components/CustomButton";

export default function MenuScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.tag}>Menu Principal</Text>
        <Text style={styles.title}>Gerenciador de Produtos</Text>
        <Text style={styles.subtitle}>Escolha uma ação para continuar trabalhando com os dados locais.</Text>
      </View>

      <View style={styles.card}>
        <CustomButton title="Cadastrar Produto" onPress={() => router.push("/cadastro")} />
        <CustomButton title="Gerenciar Produtos" onPress={() => router.push("/lista")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  hero: {
    marginBottom: 22,
  },
  tag: {
    color: "#1D4ED8",
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  title: {
    color: "#0F172A",
    fontSize: 28,
    fontWeight: "900",
    marginTop: 8,
  },
  subtitle: {
    color: "#475569",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E2E8F0",
    borderRadius: 22,
    borderWidth: 1,
    elevation: 3,
    padding: 20,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
  },
});