const inEqual = <T>(a:T,b:T):boolean=>{
    return a===b
}

console.log(inEqual<number>(5,4))
console.log(inEqual<string>("a","a"))
console.log(inEqual<string>("a","5"))


const getFirsstElement = <T>(arr:T[]):T=>{

    return arr[0]
}

const firstNum = getFirsstElement([10, 20, 30])
const firstStr = getFirsstElement(["hello", "world","type"])

console.log(firstNum)
console.log(firstStr)


const getProperty=<T,K extends keyof T>(obj:T, key:K):T[K]=>{
    return obj[key]
}

const user={
    name:"Alice",
    age:30
}

const name=getProperty(user,"name")
const age=getProperty(user,"age")

console.log(name)
console.log(age)