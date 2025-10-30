class MaxHeap {

    constructor() {
        this.arr = [];
    }

    parent(i) {return Math.floor((i-1)/2)};
    left(i) {return i * 2 + 1}
    right(i) {return i * 2 + 2}

    insert(val) {

        this.arr.push(val);
        this.bubbleUp(this.arr.length-1);
    };

    bubbleUp(index) {

        
        while( index > 0 ) {
            
            let parentIndex = this.parent(index);
            if(this.arr[parentIndex] >= this.arr[index]) break;
            [this.arr[parentIndex], this.arr[index]] = [this.arr[index], this.arr[parentIndex]];
            index = parentIndex;
        }
    };

    delete(val) {
        let n = this.arr.length;
        let index = this.arr.indexOf(val);
        [this.arr[index], this.arr[n - 1]] = [this.arr[n - 1], this.arr[index]];
        this.arr.pop();
        
        this.bubbleUp(index);
        this.heapify(index);
    }

    extractMax() {

        if(!this.arr.length) return null;
        if(!this.arr.length === 1) return this.arr.pop();

        let max = this.arr[0];
        this.arr[0] = this.arr[this.arr.length-1];
        this.arr.pop();
        this.heapify(0);

        return max;
    }

    heapify(index) {

        let biggest = index
        let leftIndex = this.left(index);
        let rightIndex = this.right(index);

        if( leftIndex < this.arr.length && this.arr[leftIndex] > this.arr[biggest] ) {
            biggest = leftIndex;
        };

        if( rightIndex < this.arr.length && this.arr[rightIndex] > this.arr[biggest] ) {
            biggest = rightIndex;
        }

        if( index !== biggest ) {
            [this.arr[index], this.arr[biggest]] = [this.arr[biggest], this.arr[index]];
            this.heapify(biggest);
        }

    }
}

let h = new MaxHeap();
h.insert(3);
h.insert(5);    
h.insert(1);
h.insert(8);
h.insert(2);
h.insert(7);
console.log(h.arr);
console.log(h.delete(3));
console.log(h.arr);