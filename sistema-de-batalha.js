// Abstração

class Personagem {
    // Atributos (default - automático)
    nome;
    poderAtaque;
    #hp;

    // Métodos
    constructor(nome, poderAtaque) {
        this.nome = nome;
        this.poderAtaque = Number(poderAtaque);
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
        const dano = this.poderAtaque + this.forcaFisica;

        return `${this.nome} atacou ${alvo} causando ${dano} de dano em alvo com um golpe de espada!`;
   }
}


const guerreiro1 = new Guerreiro('Trystan Maverine', 50, 50);
console.log(guerreiro1.atacar('Tom Griffin'));


// Mago
class Mago extends Personagem {
    constructor(nome, poderAtaque, poderMagico) {
        super(nome, poderAtaque);
        this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        const dano = this.poderAtaque + (this.poderMagico * 2);

        return `${this.nome} atacou ${alvo} causando ${dano} de dano em alvo com magia de fogo!`;
    }
}

const mago1 = new Mago('Mike Starfire', 40, 20);
console.log(mago1.atacar('Evie Sage'));
console.log(''); 


// Polimorfismo
// Batalha

console.log(`--------- Início - Batalha ---------`);
console.log(''); 

console.log(mago1.exibirStatus());
console.log(guerreiro1.exibirStatus());
console.log('');

console.log(`--------- Durante a Batalha ---------`);
console.log(''); 

// Mago ataca primeiro 
console.log(mago1.atacar(guerreiro1.nome));
const danoDoMago1 = mago1.poderAtaque + (mago1.poderMagico * 2);
console.log(guerreiro1.receberDano(danoDoMago1));
console.log(guerreiro1.exibirStatus());
console.log('');

// Guerreiro contra-ataca se estiver vivo

if (guerreiro1.exibirStatus().includes('vivo')) {
    console.log(guerreiro1.atacar(mago1.nome));
    const danoDoGuerreiro1 = guerreiro1.poderAtaque + guerreiro1.forcaFisica;
    console.log(mago1.receberDano(danoDoGuerreiro1));
    console.log(mago1.exibirStatus());
}
console.log('');

console.log(`--------- Fim - Batalha ---------`); 
console.log(''); 

// Resultados finais

console.log(mago1.exibirStatus()); 
console.log(guerreiro1.exibirStatus()); 

if (mago1.exibirStatus().includes('derrotado')) {
    console.log(`🏆${guerreiro1.nome} venceu a batalha!`); 
} else if (guerreiro1.exibirStatus().includes('derrotado')) {
    console.log(`🏆${mago1.nome} venceu a batalha!`); 
} else {
    console.log(`A batalha terminou sem vencedores! Ambos os personagen estão vivos!`);
}