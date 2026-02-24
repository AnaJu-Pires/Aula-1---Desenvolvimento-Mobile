interface Usuario {
    id: number;
    nome: string;
    email: string;
    senha: string;
}

type UsuarioSemSenha = Omit<Usuario, "senha">;
type UsuarioAtualizacao = Partial<Usuario>;

function exibirPerfil(usuario: UsuarioSemSenha): void {
    console.log(`ID: ${usuario.id}\nNome: ${usuario.nome}\nEmail: ${usuario.email}\n`);
}

function atualizarUsuario(id: number, atualizacoes: UsuarioAtualizacao): void {
    console.log(`Atualizando usuário ${id} com:`, atualizacoes, '\n');
}

const usuario1: Usuario = {
    id: 1,
    nome: "Ana Pires",
    email: "anaju@gmail.com",
    senha: "senha123",
};

const usuario2: UsuarioSemSenha = {
    id: 2,
    nome: "Duda",
    email: "duda@gmail.com"
};
console.log('Exibindo usuario sem senha:');
exibirPerfil(usuario2);

console.log('Atualizando usuario:');
exibirPerfil(usuario1);
atualizarUsuario(1, { nome: "Ana Júlia", email: "anaju@gmail.com" });




