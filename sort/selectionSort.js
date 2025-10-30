
function selectionSort(arr=[]){

    let n = arr.length;
    
    for(let i = 0; i < n-1; i++){

        let minIndex = i;
        for(let j = i; j < n; j++){

            if(arr[j] < arr[minIndex]){
                minIndex = j;
            }
        }
        if(minIndex !== i) [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
    
    return arr
}

let arr = [1,54,33,77,9,15,400,6]
console.log(selectionSort(arr))