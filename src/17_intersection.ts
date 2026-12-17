type Person = {name:string}
type Employee = {employeeId:number}

type Staff = Person & Employee

const worker:Staff={
    name:'Alice',
    employeeId:1
}


interface Car {
    brane : string
}

interface Electric {
    battery:number
}

type ElectricCar = Car & Electric

const myCar:ElectricCar={
    brane:"Kia",
    battery:85
}


type Logger={
    log:()=>void
}
type Timestamp = {
    time:Date
}
const printLog=(item:Logger & Timestamp)=>{
    item.log()
    console.log(item.time.toLocaleDateString())
}

printLog({
    log:()=>console.log('Lodding...'),
    time:new Date()
})