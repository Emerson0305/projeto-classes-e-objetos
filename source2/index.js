class Heroes{
    constructor(nome,idade,tipo){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }
    atacar(){
         let ataque 
         switch(this.tipo){

            case "guerreiro":
                ataque = "Martelo Relampago"
                break;

            case "arqueiro":
               ataque = "Flecha de fogo"
                break;

            case "mago":
                ataque = "Magia"
                break;

            case "ninja":
                ataque = "Rasengan"
                break;
                
                default:
                    ataque = "Poder errado"
        
         }
         console.log(` O ${this.tipo}:${this.nome} atacou usando o poder:${ataque} `)
    }

}
let heroi1 = new Heroes ("Thor",55,"guerreiro")
let heroi2 = new Heroes ("Gavião Arqueiro",40,"arqueiro")
let heroi3 = new Heroes ("loki",1050,"mago")
let heroi4 = new Heroes ("Naruto",35,"ninja")
heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()