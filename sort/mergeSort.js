
function mergeSort(arr=[]){

    if(arr.length <= 1) return arr;

    let mid = Math.floor(arr.length/2);
    let left = arr.slice(0, mid);
    let right = arr.slice(mid);

    return merge(mergeSort(left), mergeSort(right))
}

function merge(left=[], right=[]){

    let result = [];
    let i = 0, j = 0;

    while(left.length > i && right.length > j){

        if(left[i] < right[j]){
            result.push(left[i++]);
        }
        else{
            result.push(right[j++])
        }
    }
    return [...result, ...left.slice(i), ...right.slice(j)];
}

let arr = [1,54,33,77,9,15,400,6]
console.log(mergeSort(arr))