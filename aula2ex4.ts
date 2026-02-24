function obterPrimeiro<T>(lista: T[]): T{
    return lista[0];
}

interface Produto {
  nome: string;
  preco: number;
}
    
const produto1: Produto = { nome: "Camiseta", preco: 29.99 };
const produto2: Produto = { nome: "Calça", preco: 59.99 };

const primeiroPreco = obterPrimeiro<number>([produto1.preco, produto2.preco]);
const primeiroNome = obterPrimeiro<string>([produto1.nome, produto2.nome]);
const primeiroProduto = obterPrimeiro<Produto>([produto1, produto2]);

console.log("Primeiro preço:", primeiroPreco);
console.log("Primeiro nome:", primeiroNome);
console.log("Primeiro produto:", primeiroProduto);  