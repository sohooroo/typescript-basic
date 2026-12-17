const logItems = (items:string[] | string):void=>{

    if(Array.isArray(items)){
        items.forEach((item)=>console.log(item))
    }else{
        console.log(items)
    }

}

logItems(["hello","world"])
logItems("hello")


const formatInput=(input:string | number):string=>{
    
    if(typeof input=="number"){
        return input.toFixed(3)

    }else if(typeof input=="string"){
        return input.toLowerCase()

    }else{
        return "숫자나 문자를 입력해주세요"
    }

}
console.log(formatInput("HELLO"))
console.log(formatInput(548039))
// console.log(formatInput(true))