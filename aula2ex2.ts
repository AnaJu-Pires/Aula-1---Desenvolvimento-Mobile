type Sucesso = { tipo: "sucesso"; dados: string[] };
type Erro = { tipo: "erro"; mensagem: string };
type Resultado = Sucesso | Erro;


function exibirResultado(r: Resultado): void {
    if (r.tipo === "sucesso") {
        console.log("Dados:", r.dados);
    } else {
        console.log("Erro:", r.mensagem);
    }
}

const resultado1: Resultado = { tipo: "sucesso", dados: ["1", "2"] };
const resultado2: Resultado = { tipo: "erro", mensagem: "Algo deu errado" };

exibirResultado(resultado1);
exibirResultado(resultado2);