import elemento from "../interfaces/elemento";
import Visitante from "../interfaces/visitante";
import CalculoTres from "./calculoTres";

export default class MostrarMaior implements Visitante{
    visitar(elemento: elemento): void {
        let calculo = elemento as CalculoTres
        let numeros = [calculo.n1, calculo.n2, calculo.n3]
        let menor = Math.max(...numeros)
        console.log(`Maior número: ${menor}`);
    }
}

