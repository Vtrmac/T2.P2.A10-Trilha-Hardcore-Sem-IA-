

class TorreDeControle {
    // 1. Variável estática para guardar a única instância
    static instanciaUnica;

    constructor() {
        // 2. Trava do Singleton: se já existe uma instância, retorne-a
        if (TorreDeControle.instanciaUnica) {
            return TorreDeControle.instanciaUnica;
        }

        // Configuração inicial (executada apenas na primeira vez)
        this.nome = "Torre Central";
        this.pistaOcupada = false;

        // 3. Salva esta instância recém-criada na variável estática
        TorreDeControle.instanciaUnica = this;
    }

    autorizarPouso(voo) {
        if (this.pistaOcupada) {
            return `Pista ocupada, ${voo} arremeta!`;
        }
        this.pistaOcupada = true;
        return `Pouso autorizado para ${voo}.`;
    }
}

export default TorreDeControle;