// ==========================================
// PARTE 2: PROGRAMAÇÃO ORIENTADA A OBJETOS EM JS
// ==========================================



// Digitar o código (Feito pelo Professor - AQUI)

class cachorro {
    #nome
    #comida
    #sono

    //construtor (Executado automaticamente)
    // quando criamos um objeto
    //Eles recebe valores iniciais e salva
    //dentro dos atrbutos

    constructor(nome, comida, sono) {
        this.#nome = nome;
        this.#comida = comida;
        this.#sono = sono;
    }

    //metodo comer
    comer() {
        this.#comida -= 1;
    }

    //metodo dormir
    dormir() {
        this.#sono = false;
    }

    //getter para poder acessar
    getNome() {
        return this.#nome;
    }

    getComida() {
        return this.#comida;
    }

    getSono() {
        return this.#sono;
    }

}

//criando os objetos (instanciando a classe)
const cachorro1 = new cachorro("Bob", 5, false);
const cachorro2 = new cachorro("Luna", 8, true);

//Usando metodos
cachorro1.comer();
cachorro2.dormir();




// ==========================================
// EXIBINDO RESULTADOS NO NAVEGADOR
// ==========================================
// document.body.innerHTML altera o conteúdo
// HTML da página.
// ==========================================

// Fazer o teste trocando abaixo:

// Maneira correta de acessar a Classe encapsulada
// <strong>${cachorro1.getNome()}</strong>

//cachorro1.#nome -> ERRO (Olhar erro no Console)
// <strong>${cachorro1.#nome()}</strong>

document.body.innerHTML = `
    <h1>Resultados dos Cachorros (POO)</h1>

    <p>
        <strong>${cachorro1.getNome()}</strong>

        agora tem
        <strong>${cachorro1.getComida()}</strong>
        unidades de comida.
    </p>

    <p>
        <strong>${cachorro2.getNome()}</strong>
        está com sono?
        <strong>${cachorro2.getSono() ? "Sim" : "Não"}</strong>
    </p>
`;