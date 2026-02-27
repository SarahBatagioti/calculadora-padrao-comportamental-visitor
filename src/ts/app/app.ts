import Entrada from "../io/entrada";
import CalculoDois from "../negocio/calculoDois";
import CalculoTres from "../negocio/calculoTres";
import Divisao from "../negocio/divisao";
import MostrarMaior from "../negocio/mostrarMaior";
import MostrarMenor from "../negocio/mostrarMenor";
import Multiplicacao from "../negocio/multiplicacao";
import OrdemCrescente from "../negocio/ordemCrescente";
import OrdemDecrescente from "../negocio/ordemDecrescente";
import Soma from "../negocio/soma";
import Subtracao from "../negocio/subtracao";

console.log(`Bem-vindo(a) a melhor calculadora/processadora do mundo`)

let execucao = true
let opcoesDoisNumeros = [1, 2, 3, 4]
let opcoesTresNumeros = [5, 6, 7, 8]

while (execucao) {
    console.log(`------------------------------`);
    console.log(`Opções para dois números: `);
    console.log(`1 - Somar`);
    console.log(`2 - Subtrair`);
    console.log(`3 - Multiplicar`);
    console.log(`4 - Dividir`);
    console.log(`------------------------------`);
    console.log(`Opções para três números: `);
    console.log(`5 - Mostrar o menor`);
    console.log(`6 - Mostrar o maior`);
    console.log(`7 - Todos em ordem crescente`);
    console.log(`8 - Todos em ordem decrescente`);
    console.log(`------------------------------`);
    console.log(`0 - Sair`);
    console.log(`------------------------------`);

    let entrada = new Entrada()
    let opcao = entrada.receberNumero(`Por favor, escolha uma opção: `)

    if (opcoesDoisNumeros.includes(opcao)) {
        let numero1 = entrada.receberNumero(`Por favor, digite o primeiro numero `)
        let numero2 = entrada.receberNumero(`Por favor, digite o segundo numero `)
        let calculo = new CalculoDois(numero1, numero2)
        switch (opcao) {
            case 1:
                calculo.aceitar(new Soma())
                break;
            case 2:
                calculo.aceitar(new Subtracao)
                break;
            case 3:
                calculo.aceitar(new Multiplicacao)
                break;
            case 4:
                calculo.aceitar(new Divisao)
                break;
        }
    } else if (opcoesTresNumeros.includes(opcao)){
        let numero1 = entrada.receberNumero(`Por favor, digite o primeiro numero `)
        let numero2 = entrada.receberNumero(`Por favor, digite o segundo numero `)
        let numero3 = entrada.receberNumero(`Por favor, digite o terceiro numero `)
        let calculo = new CalculoTres(numero1, numero2, numero3)
        switch (opcao) {
            case 5:
                calculo.aceitar(new MostrarMenor)
                break;
            case 6:
                calculo.aceitar(new MostrarMaior)
                break;
            case 7:
                calculo.aceitar(new OrdemCrescente)
                break;
            case 8:
                calculo.aceitar(new OrdemDecrescente)
                break;
        }
    }
    else if(opcao == 0){
        execucao = false
        console.log(`Até mais!`);
        
    }else{
        console.log(`Operação não entendida :(`);
    }
}