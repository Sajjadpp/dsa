

function heapSort(arr) {
    let StartMs = Date.now()
    let heap = []
    // convert to a heap binary
    for(val of arr) {

        // bubble up the val
        heap.push(val);
        bubbleUp(heap.length-1)
    }
    console.log(heap)
    // declare the arr
    let newArr = [];

    // extract minOneByOne;
    while(newArr.length !== arr.length) {
        let min = heap[0];
        heap[0] = heap.pop();
        if(heap.length) {

            heapify();
        }
        newArr.push(min);
    }
    console.log(Date.now()- StartMs)
    return newArr

    function bubbleUp(index) {
    
        let parentIndex = Math.floor((index-1)/2);
        
        if(index > 0 && heap[parentIndex] > heap[index]) {
            [heap[index], heap[parentIndex]] = [heap[parentIndex], heap[index]];
            bubbleUp(parentIndex);
        }
    }

    function heapify(index = 0) {

        let leftIndex = index * 2 + 1;
        let rightIndex = index * 2 + 2;
        let smallest = index;

        if(leftIndex < heap.length && heap[leftIndex] < heap[smallest]) {
            smallest = leftIndex;
        }
        if(rightIndex < heap.length && heap[rightIndex] < heap[smallest]) {
            smallest = rightIndex;
        }
        if(index !== smallest) {
            [heap[smallest], heap[index]] = [heap[index], heap[smallest]];
            heapify(smallest)
        }
    }
}

function insertionSort(arr) {
    const startMs = Date.now();
    let n = arr.length;

    for(let i = 1; i < n; i++) {

        let key = arr[i];
        let j = i-1;

        while(j >= 0 && arr[j+1] < arr[j]) {

            arr[j+1] = arr[j];
            j--;
        }

        arr[j+1] = key;
    }
    console.log(Date.now()- startMs)
    return arr
}

function quickSort(arr=[], first) {
    let startMs = Date.now()
    let n = arr.length;
    if(n <= 1) return arr
    let pivot = arr[arr.length-1];
    let left = [];
    let right = []
    for(let i = 0; i < n-1; i++) {

        if(pivot > arr[i]) left.push(arr[i])
        else right.push(arr[i])
    }
    first && console.log(Date.now() - startMs)
    return [...quickSort(left), pivot, ...quickSort(right)];
};

function selectionSort(arr=[]) {
    let startMs = Date.now()
    let n = arr.length;

    for(let i = 0; i < arr.length; i++) {
        let minIndex = i;
        for(let j = i; j < n; j++) {

            if(arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        if(i !== minIndex) {
            [arr[minIndex], arr[i]] = [arr[i], arr[minIndex]];
        }
    }
    console.log(Date.now() - startMs)
    return arr
}

function mergeSort(arr, first) {

    if(arr.length <= 1) return arr
    let startMs = Date.now();
    let n = arr.length;
    let mid = Math.floor(n/2);
    let left = arr.slice(0,mid);
    let right = arr.slice(mid);
    first && console.log(Date.now()- startMs);
    return merge(mergeSort(left), mergeSort(right));
}

function merge(left, right) {

    let result = [];
    let i = 0;
    let j = 0;

    while(i < left.length && j < right.length) {

        if(left[i] < right[j]) {
            result.push(left[i++]);
        }
        else {
            result.push(right[j++]);
        }
    }

    return [...result, ...left.slice(i), ...right.slice(j)];
}

function bubbleSort(arr= []) {

    let n = arr.length;

    for(let i = 0; i < n; i++) {

        let swapped = false;

        for(let j = 0; j <= n.length; j++) {
            if(arr[j] > arr[j+1]) {
                [arr[j], arr[j+1]] = [arr[j+1], arr[j]]
                swapped = true;
            }
        }
        swapped = true;
        if(!swapped) {
            return arr
        }
    }
    return arr;
}

console.log(heapSort([1,0,5,16,96]), 'heap');
console.log(insertionSort([1,0,5,16,96]));
console.log(quickSort([1,0,5,16,96], 'd'));
console.log(selectionSort([1,0,5,16,96]))
console.log(mergeSort([1,0,5,16,96], 'dd'))
console.log(bubbleSort([1,0,5,16,96], 'dd'))