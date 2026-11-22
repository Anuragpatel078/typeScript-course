function getChai(kind:string |number){
    if(typeof kind==='string'){
        return `Making ${kind} chai...`
    }
    return `chai order:${kind}`;

}
function serveChai(msg?:string){
    if(msg){
        return `serving ${msg}`;
    }
    return `serving default masala chai`
}

function orderChai (size:"small" | "medium" | "large"){
    if(size==="small"){
        return `small cutting chai...`
    }
    if(size==="medium" || size==="large"){
        return `make extra chai`
    }
    return `chai order #&{size}`
}




class KulhadChai{
    serve(){
        return `serving kulhad chai`
    }
}
class Cutting{
    serve(){
        return `serving cutting chai`
    }
}
function serve(chai :KulhadChai | Cutting){
    if(chai instanceof KulhadChai){
        return chai.serve();
    }
}



type ChaiOrder={
    type:string;
    sugar:number
}

function isChaiOrder(obj:any):obj is ChaiOrder{
    return(
        typeof obj==="object" && 
        obj!==null && 
        typeof obj.type==="string" &&
        typeof obj.sugar==="number"
    )
}
function serveOrder(item:ChaiOrder| string){
    if(isChaiOrder(item)){
        return `serving ${item.type} chai with ${item.sugar} sugar`
    }
    return `serving custom chai:${item}`

} 

type MasalaChai ={type:"masala";spicelevel:number};
type GingerChai ={type:"ginger";amount:number};
type ElaichiChai ={type:"elaichi";aroma:number};

type Chai=MasalaChai | GingerChai | ElaichiChai
function MakeChai(order:Chai){
    switch(order.type){
        case "masala":
            return `Masala chai`
            break;
        case "elaichi":
            return `elaichi chai`
            break;
        case "ginger":
            return `ginger chai`
            break;

    }
}
function brew(order:MasalaChai | GingerChai){
    if("spicelevel" in order){

    }
}

function isStringArray(arr:unknown):arr is string[]{

}