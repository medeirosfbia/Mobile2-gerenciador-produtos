import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

import { CustomButton } from "../../components/CustomButton";
import { CustomInput } from "../../components/CustomInput";
import { useProductContext } from "../../contexts/ProductContext";

export default function EditProductScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const { products, updateProduct } = useProductContext();

  const productId = Array.isArray(params.id) ? params.id[0] : params.id;
  const product = products.find((currentProduct) => currentProduct.id === productId);

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [nomeErro, setNomeErro] = useState("");
  const [descricaoErro, setDescricaoErro] = useState("");
  const [precoErro, setPrecoErro] = useState("");
  const [quantidadeErro, setQuantidadeErro] = useState("");

  useEffect(() => {
    if (product) {
      setNome(product.nome);
      setDescricao(product.descricao);
      setPreco(String(product.preco));
      setQuantidade(String(product.quantidade));
    }
  }, [product]);

  if (!productId || !product) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Produto não encontrado</Text>
          <Text style={styles.subtitle}>O item solicitado não existe mais na lista local.</Text>
          <CustomButton title="Voltar para a lista" onPress={() => router.replace("/lista")} />
        </View>
      </View>
    );
  }

  const validateFields = () => {
    const nomeTrim = nome.trim();
    const descricaoTrim = descricao.trim();
    const precoTrim = preco.trim();
    const quantidadeTrim = quantidade.trim();
    const precoNumber = Number(preco.replace(",", "."));
    const quantidadeNumber = Number(quantidade);

    let isValid = true;

    if (!nomeTrim) {
      setNomeErro("Informe o nome do produto.");
      isValid = false;
    } else {
      setNomeErro("");
    }

    if (!descricaoTrim) {
      setDescricaoErro("Informe a descrição do produto.");
      isValid = false;
    } else {
      setDescricaoErro("");
    }

    if (!precoTrim) {
      setPrecoErro("Informe o preço do produto.");
      isValid = false;
    } else if (Number.isNaN(precoNumber)) {
      setPrecoErro("Preço inválido. Use apenas números.");
      isValid = false;
    } else {
      setPrecoErro("");
    }

    if (!quantidadeTrim) {
      setQuantidadeErro("Informe a quantidade do produto.");
      isValid = false;
    } else if (Number.isNaN(quantidadeNumber)) {
      setQuantidadeErro("Quantidade inválida. Use apenas números.");
      isValid = false;
    } else {
      setQuantidadeErro("");
    }

    return isValid;
  };

  const handleUpdate = () => {
    const nomeTrim = nome.trim();
    const descricaoTrim = descricao.trim();
    const precoNumber = Number(preco.replace(",", "."));
    const quantidadeNumber = Number(quantidade);

    if (!validateFields()) {
      Alert.alert("Campos obrigatórios", "Corrija os campos destacados para continuar.");
      return;
    }

    updateProduct(product.id, {
      nome: nomeTrim,
      descricao: descricaoTrim,
      preco: precoNumber,
      quantidade: quantidadeNumber,
    });

    Alert.alert("Sucesso", "Produto atualizado com sucesso.", [
      {
        text: "OK",
        onPress: () => {
          if (router.canGoBack()) {
            router.back();
            return;
          }

          router.replace("/lista");
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.tag}>Edição</Text>
        <Text style={styles.title}>Editar Produto</Text>
        <Text style={styles.subtitle}>Atualize os dados do produto selecionado e salve as alterações.</Text>
      </View>

      <View style={styles.card}>
        <CustomInput
          placeholder="Nome"
          value={nome}
          onChangeText={(text) => {
            setNome(text);
            if (nomeErro && text.trim()) {
              setNomeErro("");
            }
          }}
        />
        {!!nomeErro && <Text style={styles.errorText}>{nomeErro}</Text>}

        <CustomInput
          placeholder="Descrição"
          value={descricao}
          onChangeText={(text) => {
            setDescricao(text);
            if (descricaoErro && text.trim()) {
              setDescricaoErro("");
            }
          }}
          multiline
          numberOfLines={4}
        />
        {!!descricaoErro && <Text style={styles.errorText}>{descricaoErro}</Text>}

        <CustomInput
          placeholder="Preço"
          value={preco}
          onChangeText={(text) => {
            setPreco(text);
            if (precoErro && text.trim()) {
              setPrecoErro("");
            }
          }}
          keyboardType="decimal-pad"
        />
        {!!precoErro && <Text style={styles.errorText}>{precoErro}</Text>}

        <CustomInput
          placeholder="Quantidade"
          value={quantidade}
          onChangeText={(text) => {
            setQuantidade(text);
            if (quantidadeErro && text.trim()) {
              setQuantidadeErro("");
            }
          }}
          keyboardType="number-pad"
        />
        {!!quantidadeErro && <Text style={styles.errorText}>{quantidadeErro}</Text>}

        <CustomButton title="Salvar Alterações" onPress={handleUpdate} />
        <CustomButton
          title="Voltar"
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
              return;
            }

            router.replace("/lista");
          }}
        />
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
  header: {
    marginBottom: 22,
  },
  tag: {
    color: "#0F766E",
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
  errorText: {
    color: "#B91C1C",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 6,
    marginLeft: 4,
  },
});