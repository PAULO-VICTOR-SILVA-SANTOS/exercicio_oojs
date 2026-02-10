class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
}

class Aluno extends Pessoa {
    constructor(nome, idade, curso) {
        super(nome, idade);
        this.curso = curso;
    }

    estudar() {
        return `${this.nome} está estudando ${this.curso}.`;
    }
}

class Professor extends Pessoa {
    constructor(nome, idade, disciplina) {
        super(nome, idade);
        this.disciplina = disciplina;
    }

    ensinar() {
        return `${this.nome} está ensinando ${this.disciplina}.`;
    }
}

const pessoa1 = new Pessoa("Carlos", 40);
const aluno1 = new Aluno("Paulo", 22, "JavaScript");
const professor1 = new Professor("Ana", 35, "Programação Web");

console.log(pessoa1.apresentar());
console.log(aluno1.apresentar());
console.log(aluno1.estudar());
console.log(professor1.apresentar());
console.log(professor1.ensinar());