
function bubbleSort(arr=[]){
    let n = arr.length;

    for(let i = 0; i < n-1; i++){

        let swaped = false;
        for(let j = 0; j < n-i-1; j++){

            if(arr[j] > arr[j+1]){
                [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
                swaped = true
            }
        }
        if(!swaped) return arr
    }
}

let arr = [1,54,33,77,9,15,400,6]

console.log(bubbleSort(arr))