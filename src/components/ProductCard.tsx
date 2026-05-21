import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Product } from "../types/Product";

type ProductCardProps = {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
};

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{product.nome}</Text>
      <Text style={styles.description}>{product.descricao}</Text>

      <View style={styles.detailsRow}>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Preço</Text>
          <Text style={styles.detailValue}>{currencyFormatter.format(product.preco)}</Text>
        </View>

        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Quantidade</Text>
          <Text style={styles.detailValue}>{product.quantidade}</Text>
        </View>
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity style={[styles.actionButton, styles.editButton]} activeOpacity={0.85} onPress={onEdit}>
          <Text style={styles.actionText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} activeOpacity={0.85} onPress={onDelete}>
          <Text style={styles.actionText}>Deletar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E2E8F0",
    borderRadius: 18,
    borderWidth: 1,
    elevation: 2,
    marginBottom: 14,
    padding: 16,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  title: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "800",
  },
  description: {
    color: "#475569",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  detailsRow: {
    flexDirection: "row",
    marginTop: 14,
  },
  detailBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    flex: 1,
    marginRight: 12,
    padding: 12,
  },
  detailLabel: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  detailValue: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 4,
  },
  actionsRow: {
    flexDirection: "row",
    marginTop: 16,
  },
  actionButton: {
    alignItems: "center",
    borderRadius: 12,
    flex: 1,
    justifyContent: "center",
    paddingVertical: 12,
  },
  editButton: {
    backgroundColor: "#0F766E",
    marginRight: 12,
  },
  deleteButton: {
    backgroundColor: "#DC2626",
  },
  actionText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});