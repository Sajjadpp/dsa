import MinHeap from "./Min.js";

function minToMax(arr=[]) {
    if(!arr.length) return null;
    if(arr.length === 1) return arr;

    for(let i = Math.floor((arr.length/2)-1); i >= 0; i--) {
        maxHeapify(arr, i);
    }
    return arr;

    function maxHeapify(arr=[], index, n=arr.length) {
        
        let leftIndex = index * 2 + 1;
        let rightIndex = index *2 + 2;
        let biggest = index;

        if(leftIndex < n && arr[leftIndex] > arr[biggest] ) {
            biggest = leftIndex;
        }

        if(rightIndex < n && arr[rightIndex] > arr[biggest]) {
            biggest = rightIndex;
        }

        if(index !== biggest) {
            [arr[index], arr[biggest]] = [arr[biggest], arr[index]];
            maxHeapify(arr, biggest);
        }
    }

}

let minHeap = new MinHeap();

[3,5,2,7,6,4].forEach(v => minHeap.insert(v));

console.log(minHeap.arr,"heap")

console.log(minToMax(minHeap.arr));
