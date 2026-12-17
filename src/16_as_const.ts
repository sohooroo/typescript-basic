type Size = "S" | "M" | "L"

const orderCoffee =(size:Size):string=>{
    return `${size} 사이즈 주문`
}

console.log(orderCoffee("S"))


const JOBS=["warrior","mage","archer"] as const
type Job=(typeof JOBS)[number]

const pick:Job="warrior"


type Action=
| {type:"CREATE",text:string}
| {type:"DELETE",id:number}

function reducer(list:string[],action:Action){
    switch(action.type){
        case "CREATE":
            return [...list, action.text]
        case "DELETE":
            return list.filter((_,i)=>i !==action.id)
    }
}

console.log(reducer(["a"],{
    type:"CREATE",
    text:"b"
}))