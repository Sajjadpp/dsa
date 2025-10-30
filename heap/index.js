class MinHeap {

    constructor() {
        this.arr = [];
    }

    left(i) {
        return 2 * i + 1;
    }
    right(i) {
        return 2 * i + 2;
    }       
    parent(i) {
        return Math.floor((i - 1) / 2);
    }
    
    insert(k) {
        
        this.arr.push(k);
        this.bubbleUp(this.arr.length - 1);

    }

    bubbleUp(index) {

        let parentIndex = this.parent(index);

        while(index > 0) {

            if(this.arr[parentIndex] <= this.arr[index]) break;

            [this.arr[parentIndex], this.arr[index]] = 
            [this.arr[index], this.arr[parentIndex]]

            index = parentIndex;
        }
    }

    extractMin() {
        if(this.arr.length === 0) return null;
        if(this.arr.length === 1) return this.arr.pop()

        let min = this.arr[0];
        this.arr[0] = this.arr.pop();

        this.bubblesDown(0);
        return min;
    }

    bubblesDown(index) {

        let smallest = index;
        let leftIndex  = this.left(index);
        let rightIndex  = this.right(index);

        // compare with the left 
        if(leftIndex < this.arr.length && this.arr[leftIndex] < this.arr[smallest]) {
            smallest = leftIndex;
        }

        // compare with right 
        if(rightIndex < this.arr.length && this.arr[rightIndex] < this.arr[smallest]) {
            smallest = rightIndex;
        }

        if(smallest !== index) {

            [this.arr[smallest], this.arr[index]] = [this.arr[index], this.arr[smallest]];
            this.bubblesDown(smallest)
        }
    }    
}

let minHeap = new MinHeap();

minHeap.insert(2);
minHeap.insert(4);
minHeap.insert(1);
minHeap.insert(9);
minHeap.insert(3);
console.log(minHeap.arr)
console.log(minHeap.parent(2))
console.log(minHeap.parent(9))
// console.log(minHeap.extractMin())

