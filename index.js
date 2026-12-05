export function randint(min, max) {
    if (typeof min === "number" && typeof max === "number"){
        return Math.floor(Math.random() * (max - min + 1)) + min
    }
    else {
        console.error("Error: one or both of the parameters are not numbers.")
    }
}
export function randfloat(min,max,dp){
    if (typeof min === "number" && typeof max === "number"){
        if (dp === undefined || dp === null || dp === "" || Number.isNaN(dp)){
            return (Math.random() * (max - min)) + min
        }
        else {
            const part = (Math.random() * (max - min)) + min
            const output = Number(part.toFixed(dp))
            return output
        }
    }
    else {
        console.error("Error: one or both of the parameters are not numbers.")
    }
}
export const minimum = Number.MIN_SAFE_INTEGER-1
export const maximum = Number.MAX_SAFE_INTEGER+1
export const letters = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
export function randrandint(){
    let min = randint(minimum,maximum)
    let max = randint(minimum,maximum)
    while (min>max){
        min = randint(minimum,maximum)
        max = randint(minimum,maximum)
    }
    return randint(min,max)
}
export function rand_colour_rgb(){
    return `${randint(0,255)} ${randint(0,255)} ${randint(0,255)}`
}
export function choice(array){
    if (Array.isArray(array)){
        return array[randint(0,array.length-1)]
    }
    else {
        console.error("Error: parameter is not an array")
    }
}
export function rand_colour_hex(){
    return `#${choice([0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f'])}${choice([0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f'])}${choice([0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f'])}${choice([0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f'])}${choice([0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f'])}${choice([0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f'])}`
}
export function rand_boolean(){
    return choice([true,false])
}
export function shuffle(array){
    try {
        let cloned = []
        while (array.length !== 0){
            let index = randint(0,array.length-1)
            cloned.push(array[index])
            array.splice(index,1)
        }
        array = cloned
        return
    } 
    catch (err) {
        if (err.message === "Assignment to constant variable."){
            console.log(`Use "let" instead of "const" to declare the array.`)
        }
        else {console.log(err)}
    }
}
export function weighted_choice(data){
    if (typeof data === "object"){
        let format = data.format ?? "percent"
        if (data.format in data) delete data.format
        if (format === "percent"){
            for (let i in data){
                data[i] = Number(data[i].slice(0,-1))
            }
        }
        else if (format === "decimal"){
            for (let i in data){
                data[i] *= 100
            }
        }
        const array = []
        for (let index of Object.entries(data)){
            if (!(Number.isNaN(index[1]))){
                for (let i = 1; i !== index[1]; i++){
                    array.push(index[0])
                }
            }
        }
        return choice(array)
    }
    else {console.error("Error: parameter is not an object.")}
}
export function randStr(options){
    let output = "", array = []
    if (!options.lngth) throw new Error("Needs length property to work.")
    switch (options.chars.includes()){
        case "w+":
            for (let i of letters){
                array.push(i)
            }
            array.push("_")
        case "d+":
            for (let i of [0,1,2,3,4,5,6,7,8,9]){
                array.push(i)
            }
        case "s+":
            array.push("\s")
    }
    for (let i = 1; i < options.lngth; i++){
        output += choice(array)
    }
    return output
}