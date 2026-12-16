import { error } from "node:console"

type Status = "success" | "error" | "loadin"

type ApiResponse = {
    status:Status
    date?:any
    error?:string
}

const handleResponse=(response:ApiResponse)=>{
    if(response.status=="success"){
        console.log(`Id:${response.date.id}, Name:${response.date.name}`)
    }else if(response.status=="error"){
        console.log(`Data:${response.error}`)
    }else{
        console.log("Loading중,,,,")
    }

}

handleResponse({
    status:"success",
    date:{
        id:1,
        name:'alice'
    }
})
handleResponse({
    status:"error",
    error:"잘못됬습니다"
})
handleResponse({
    status:'loading'
})

type Shape ={
    area:()=>number
}
type Circle = Shape & {
    radius:number
}

const circle:Circle={
    radius: 5,
    area:function(){
        return Number((Math.PI*this.radius**2).toFixed(2))
    }
}

console.log(`Circle Area: ${circle.area()}`)


type Product = {
    id: number,
    name: string,
    price: number
}

const products: Product[] = [
    { id: 1, name: "Laptop", price: 1500 },
    { id: 2, name: "Mouse", price: 200 }
]

const calculateTotal=(products:Product[]):number=>{
    return products.reduce((sum,product)=>sum+product.price,0)
}

console.log(`Total Price: ${calculateTotal(products)}`)


type Person = { name: string };
type Account = { email: string };

// 두 타입을 조합하여 UserInfo 타입을 만드세요.
type UserInfo = Person & Account;

const info: UserInfo = {
    name: "Kim",
    email: "kim@example.com"
};