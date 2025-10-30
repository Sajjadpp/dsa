class MinHeap {

    constructor() {
        this.arr = [];
    }

    parent(i) {return Math.floor((i-1)/2)};
    left(i) { return i * 2 + 1}
    right(i) { return i * 2 + 2}

    insert(val) {

        this.arr.push(val);
        this.bubbleUp(this.arr.length-1);
    }

    bubbleUp(index) {   
        
        while( index > 0 ) {

            let parentIndex = this.parent(index);

            if(this.arr[parentIndex] <= this.arr[index]) break;

            [this.arr[parentIndex], this.arr[index]] = [this.arr[index], this.arr[parentIndex]];

            index = parentIndex;
        }
    }

    extractMin(val) {
        
        if(this.arr.length === 0) return null;
        if(this.arr.length === 1) return this.arr.pop(val);

        let min = this.arr[0];
        this.arr[0] = this.arr.pop();

        this.bubbleDown(0);
        return min;
    }

    bubbleDown(index) {
        let smallest = index;
        let leftIndex = this.left(index);
        let rightIndex = this.right(index);

        if(leftIndex < this.arr.length && this.arr[leftIndex] < this.arr[smallest]) {
            smallest = leftIndex;
        }

        if(rightIndex < this.arr.length && this.arr[rightIndex] < this.arr[smallest]) {
            smallest = rightIndex;
        }

        if(index !==  smallest) {
            [this.arr[index], this.arr[smallest]] = [this.arr[smallest], this.arr[index]];
            this.bubbleDown(smallest)
        }
    }
}

let h = new MinHeap();

// h.insert(1)
// h.insert(23)
// h.insert(24);
// h.insert(25);
[5,20,10,30,50,40].forEach(v => h.insert(v))

console.log(h.arr) // [1, 23, 24, 25]
// console.log(h.extractMin())

// console.log(h.arr) // [1, 23, 24, 25]

export default MinHeap; 