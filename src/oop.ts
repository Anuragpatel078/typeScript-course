// class Chai{
//     flavour:string;
//     price:number

//     // constructor(flavour:string,price:number){
//     //     this.flavour=flavour
//     //     this.price=price
//     // }

//      constructor(flavour:string){
//         this.flavour=flavour

//     }
// }
// const masalaChai=new Chai("Ginger",20 )
// masalaChai.flavour="masala"


   class Chai{
    public flavor:string="masala"

    private secretIngredients="Cardamom"

    reveal(){
        return this.secretIngredients
    }

    protected shopName="Chai corner"
   }
   class Shop{
    protected shopName="chai corner"
   }

   class Branch extends Shop{
    getName(){
        return this.shopName
    }
   }
   new Branch().


   class Walet{
    #balance=100

    getBalance(){
        return this.#balance
    }
   }
   const w=new walet()


   class Cup{
    readonly capacity:number=250

    constructor(capacity:number){
        this.capacity=capacity
    }
   }

   class ModernChai{
     private _sugar=2

     get sugar(){
        return this.sugar
     }
     set sugar(value:number){
        if(value>5) throw new Error("too much sugar")
            this._sugar=value
     }
   }

   const c=new ModernChai()
   c.sugar=3

class EkChai{
    static shopName='Chaicode caffe'

    constructor(public flavour:string){
    }
}
console.log(EkChai.shopName)
abstract class Drink{

}

class MyChai extends Drink{
    make(){
        console.log("brewing chai")
    }
}

class Heater{
    heat(){}
}

class ChaiMaker{
    constructor(private heater:Heater){
        make(){
            this.heater.heat
    }
}
   
