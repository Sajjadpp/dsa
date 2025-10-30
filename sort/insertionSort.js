function insertionSort(arr=[]){

    let n = arr.length;

    for(let i = 1; i < n; i++){

        let key  = arr[i]
        let j = i-1;
        let count = 0;
        console.log(arr[j], key, "i and key")
        while(j >= 0 && arr[j] > key){
            count++
            arr[j+1] = arr[j];
            j--
        };
        console.log(count, j)
        arr[j+1] = key
    }
    return arr
}

let arr = [1,54,33,77,9,15,400,6]

console.log(insertionSort(arr))