import elemento from "../interfaces/elemento";
import Visitante from "../interfaces/visitante";
import CalculoTres from "./calculoTres";

export default class OrdemDecrescente implements Visitante{
    visitar(elemento: elemento): void {
        let calculo = elemento as CalculoTres
        let numeros = [calculo.n1, calculo.n2, calculo.n3]
        numeros.sort((a, b) => b - a)
        console.log(`Ordem Decrescente: ${numeros}`);
    }
}

