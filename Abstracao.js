// Abstração

class Personagem {
    // Atributos (default - automático)
    nome;
    poderDeAtaque;
    #hp;

    // Métodos
    constructor(nome, poderAtaque) {
        this.nome = nome;
        this.poderDeAtaque = Number(poderAtaque);
        this.#hp = 100;
    }

    receberDano(valor) {
        this.#hp -= valor;
        if (this.#hp <= 0) {
            this.#hp = 0;
            return `${this.nome} recebeu dano e morreu! HP: ${this.#hp}.`;
        } else return `${this.nome} recebeu ${valor} de dano! HP: ${this.#hp}.`;
    }

    // Encapsulamento

    exibirStatus() {
        if (this.#hp <= 0) {
            return `${this.nome} foi derrotado! HP do personagem: ${this.#hp}.`;
        } else {
            return `${this.nome} está vivo. HP do personagem: ${this.#hp}.`;
        }
    }
}

// Exemplo com personagem -> Morrer

const personagem1 = new Personagem('Evie Sage', 60);

console.log(personagem1.receberDano(70));
console.log(personagem1.exibirStatus());
console.log('');

// Herança
// Guerreiro

class Guerreiro extends Personagem {
    constructor(nome, poderAtaque, forcaFisica) {
        super(nome, poderAtaque);
        this.forcaFisica = forcaFisica;
   }
    atacar(alvo) {
        const dano = this.poderDeAtaque + this.forcaFisica;

        return `${this.nome} atacou ${alvo} causando ${dano} de dano em alvo com um golpe de espada!`;
   }
}


const guerreiro1 = new Guerreiro('Trystan Maverine', 50, 30);
console.log(guerreiro1.atacar('Tom Griffin'));


// Mago
class Mago extends Personagem {
    constructor(nome, poderAtaque, poderMagico) {
        super(nome, poderAtaque);
        this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + (this.poderMagico * 2);

        return `${this.nome} atacou ${alvo} causando ${dano} de dano em alvo com magia de fogo!`;
    }
}

const mago1 = new Mago('Mike Starfire', 40, 20);
console.log(mago1.atacar('Evie Sage'));


// Polimorfismo
// Batalha

console.log(`--------- Início - Batalha ---------`);

console.log(mago1.exibirStatus());
console.log(guerreiro1.exibirStatus());

console.log(`--------- Durante a Batalha ---------`);

console.log(mago1.atacar(guerreiro1.nome));
const danoDoMago = mago1.poderDeAtaque + (mago1.poderMagico * 2);
console.log(guerreiro1.receberDano(danoDoMago));
console.log(guerreiro1.exibirStatus());

console.log(guerreiro1.atacar(mago1.nome));
const danoDoGuerreiro = guerreiro1.poderDeAtaque + guerreiro1.forcaFisica;
console.log(mago1.receberDano(danoDoGuerreiro));
console.log(mago1.exibirStatus());
