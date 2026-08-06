// Digitar o código (Feito pelo Professor - AQUI)
class cachorro {
    #nome

    constructor(nome) {
        this.#nome = nome
    }

    //getters para acessar
    getNome() {
        return this.#nome
    }
}

const rex = new cachorro('Rex')

document.body.innerHTML ='
    <h1>Encapsulamento</h1>
    <p>Nome: ${rex.getNome()}</p>
    '