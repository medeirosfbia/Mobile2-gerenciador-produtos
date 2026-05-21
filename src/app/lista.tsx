import React from "react";
import { Alert, FlatList, Platform, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

import { CustomButton } from "../components/CustomButton";
import { ProductCard } from "../components/ProductCard";
import { useProductContext } from "../contexts/ProductContext";

export default function ListaScreen() {
  const router = useRouter();
  const { products, deleteProduct } = useProductContext();

  const handleDelete = (id: string) => {
    if (Platform.OS === "web" && typeof window !== "undefined") {
      const confirmed = window.confirm("Deseja excluir este produto?");

      if (confirmed) {
        deleteProduct(id);
      }

      return;
    }

    Alert.alert("Confirmar exclusão", "Deseja excluir este produto?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => deleteProduct(id),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.tag}>Listagem</Text>
          <Text style={styles.title}>Produtos cadastrados</Text>
          <Text style={styles.subtitle}>Visualize, edite ou exclua os itens armazenados em memória.</Text>
        </View>

        <View style={styles.headerButtons}>
          <CustomButton title="Novo Produto" onPress={() => router.push("/cadastro")} />
          <CustomButton title="Voltar ao Menu" onPress={() => router.push("/menu")} />
        </View>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onEdit={() => router.push(`/editar/${item.id}`)}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum produto cadastrado ainda.</Text>}
        contentContainerStyle={products.length === 0 ? styles.emptyContainer : styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 18,
  },
  headerButtons: {
    marginTop: 10,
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
    fontSize: 26,
    fontWeight: "900",
    marginTop: 8,
  },
  subtitle: {
    color: "#475569",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyContainer: {
    alignItems: "center",
    flexGrow: 1,
    justifyContent: "center",
    paddingBottom: 60,
  },
  emptyText: {
    color: "#64748B",
    fontSize: 16,
    textAlign: "center",
  },
});