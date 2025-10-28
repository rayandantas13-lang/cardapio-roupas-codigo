export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Camiseta Básica Preta",
    category: "Camisetas",
    price: 49.90,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    description: "Camiseta 100% algodão, confortável e versátil. Perfeita para o dia a dia.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Branco", "Cinza"],
  },
  {
    id: "2",
    name: "Calça Jeans Azul",
    category: "Calças",
    price: 129.90,
    image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=crop",
    description: "Calça jeans clássica com ajuste perfeito. Durável e confortável.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Azul Escuro", "Azul Claro"],
  },
  {
    id: "3",
    name: "Vestido Floral",
    category: "Vestidos",
    price: 159.90,
    image: "https://images.unsplash.com/photo-1595777712802-5b5c9f11b893?w=500&h=500&fit=crop",
    description: "Vestido elegante com estampa floral. Ideal para ocasiões especiais.",
    sizes: ["P", "M", "G"],
    colors: ["Rosa", "Azul", "Verde"],
  },
  {
    id: "4",
    name: "Jaqueta Jeans",
    category: "Jaquetas",
    price: 189.90,
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop",
    description: "Jaqueta jeans clássica e versátil. Combina com qualquer look.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Azul", "Preto"],
  },
  {
    id: "5",
    name: "Blusa Branca Social",
    category: "Blusas",
    price: 79.90,
    image: "https://images.unsplash.com/photo-1551215728-1f93b1a9a138?w=500&h=500&fit=crop",
    description: "Blusa social branca, perfeita para ambientes corporativos.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Branco", "Bege"],
  },
  {
    id: "6",
    name: "Shorts Jeans",
    category: "Shorts",
    price: 89.90,
    image: "https://images.unsplash.com/photo-1506629082632-401017062e57?w=500&h=500&fit=crop",
    description: "Shorts jeans confortável para o verão. Estilo casual e moderno.",
    sizes: ["P", "M", "G"],
    colors: ["Azul", "Preto"],
  },
  {
    id: "7",
    name: "Camiseta Estampada",
    category: "Camisetas",
    price: 59.90,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb12dd?w=500&h=500&fit=crop",
    description: "Camiseta com estampa exclusiva. Conforto e estilo em um só lugar.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Branco", "Preto", "Cinza"],
  },
  {
    id: "8",
    name: "Calça Social Cinza",
    category: "Calças",
    price: 149.90,
    image: "https://images.unsplash.com/photo-1473100356510-8caf6ea9ac29?w=500&h=500&fit=crop",
    description: "Calça social cinza, elegante e profissional. Ideal para o trabalho.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Cinza", "Preto"],
  },
  {
    id: "9",
    name: "Cardigan Bege",
    category: "Casacos",
    price: 119.90,
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop",
    description: "Cardigan confortável em tons neutros. Perfeito para camadas.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Bege", "Branco", "Cinza"],
  },
  {
    id: "10",
    name: "Saia Midi Preta",
    category: "Saias",
    price: 99.90,
    image: "https://images.unsplash.com/photo-1595777712802-5b5c9f11b893?w=500&h=500&fit=crop",
    description: "Saia midi preta, elegante e versátil. Combine com qualquer blusa.",
    sizes: ["P", "M", "G"],
    colors: ["Preto", "Azul Marinho"],
  },
  {
    id: "11",
    name: "Polo Azul",
    category: "Polos",
    price: 69.90,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    description: "Polo azul clássica, perfeita para casual ou semi-formal.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Azul", "Branco", "Preto"],
  },
  {
    id: "12",
    name: "Legging Preta",
    category: "Leggings",
    price: 59.90,
    image: "https://images.unsplash.com/photo-1506629082632-401017062e57?w=500&h=500&fit=crop",
    description: "Legging confortável e resistente. Ideal para atividades físicas.",
    sizes: ["P", "M", "G"],
    colors: ["Preto", "Cinza"],
  },
];

export const categories = [
  "Todos",
  "Camisetas",
  "Calças",
  "Vestidos",
  "Jaquetas",
  "Blusas",
  "Shorts",
  "Casacos",
  "Saias",
  "Polos",
  "Leggings",
];

