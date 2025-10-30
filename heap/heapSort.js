class HeapSort {

    parent(i) { return Math.floor((i - 1)/2)};
    left(i) { return i * 2 + 1 };
    right(i) { return i * 2 + 2};

    sort(arr = []) {
    // Build max heap
        for(let i = Math.floor(arr.length/2) - 1; i >= 0; i--) {
            this.heapify(i, arr, arr.length);
            console.log(i, arr);
        }

        // Extract elements one by one
        for(let i = arr.length - 1; i >= 0; i--) {
            [arr[i], arr[0]] = [arr[0], arr[i]];
            this.heapify(0, arr, i);
        }
        
        return arr;
    }

    heapify(index, arr=[], heapSize) {

        let biggest = index;
        let leftIndex = this.left(index);
        let rightIndex = this.right(index);

        if(leftIndex < heapSize && arr[leftIndex] >= arr[biggest]) {
            biggest = leftIndex;
        }
        
        if(rightIndex < heapSize && arr[rightIndex] >= arr[biggest]) {
            biggest = rightIndex;
        }

        if(index !== biggest) {
            [arr[index], arr[biggest]] = [arr[biggest], arr[index]];
            this.heapify(biggest, arr, heapSize);
        }
    }
}

let hs = new HeapSort();
console.log(hs.sort([4,7,2,8,5,9]))