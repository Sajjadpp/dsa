import Stack from "./stack.js";


function balancedParanthisis(str=''){
    
    let stack = new Stack();
    let map = {
        "}": "{",
        "]": "[",
        ")": "("
    }

    for(let i = 0; i < str.length; i++){
        let char = str[i]
        if(char === "{" || char === "[" || char === "("){
            stack.push(char)
        }
        else if(char === "}" || char === "]" || char === ")"){
            if(stack.size() === 0 || stack.pop() !== map[char]) return false
        }
        else{
            return false
        }

    }
    return stack.size() === 0
}

console.log(balancedParanthisis('{([])}'))