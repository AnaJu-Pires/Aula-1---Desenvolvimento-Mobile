interface Livro{
    titulo: string;
    autor: string;
    ano: number;
    disponivel: boolean;
}

const biblioteca: Livro[] = [
    {titulo: "Farenheit 451", autor: "Ray Bradbury", ano: 1953, disponivel: true},
    {titulo: "1984", autor: "George Orwell", ano: 1949, disponivel: false},
    {titulo: "Quem é você, Alasca?", autor: "John Green", ano: 2005, disponivel: true},
    {titulo: "A sombra do corvo", autor: "Brandon Sanderson", ano: 2017, disponivel: false},
    {titulo: "O nome do vento", autor: "Patrick Rothfuss", ano: 2007, disponivel: true}
];

function listarTitulosDisponiveis(livros: Livro[]): string[] {
  return livros.filter((l) => l.disponivel).map((l) => l.titulo);
}

console.log("Livros disponíveis:", listarTitulosDisponiveis(biblioteca));