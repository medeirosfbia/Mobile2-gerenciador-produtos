export type Product = {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  quantidade: number;
};

export type ProductInput = Omit<Product, "id">;