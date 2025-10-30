// function convertToSortedEven(stack) {
    
//     let tempStack = [];
//     while(stack.length > 0) {
//         let tmp = stack.pop();
        
//         while(tempStack.length > 0 && tempStack[tempStack.length-1] > tmp) {
//             stack.push(tempStack.pop())
//         }
//         tempStack.push(tmp);
//     }
//     return tempStack
// }

// console.log(convertToSortedEven([1,0,5,16,96]))


// var canJump = function(nums) {
//     for(let i = 0; i < nums.length-1; i++) {
//         let jumpCount = 0
//         let j = i;
//         for(let j = i; j < nums.length-1;) {
//             console.log(j, nums[j])
//             let num = nums[j]
//             if(num === 0) break;
//             j += num
//             if(j === nums.length-1) return true
//         }
//         console.log(i,'case not working')
//         if(i + nums[i] >= nums.length-1) return true
//     }
//     return false
// };

// console.log(canJump([3,2,1,0,4]))

function reverseStrStack(str='') {

    let stack = [...str];
    console.log(stack)
    for(let i = 0; i < str.length; i++) {
        let stackPop = stack.pop()
        str = str.slice(0, i) + stackPop + str.slice(i + 1);
        console.log(str[i], stackPop)
    } 
    return str
}

// console.log(reverseStrStack('sajjad'));


// sortStack = (stack=[]) => {

//     let tempStack = [];

//     while(stack.length) {

//         let temp = stack.pop();

//         while(tempStack.length > 0 && tempStack[tempStack.length-1] > temp) {

//             stack.push(tempStack.pop())
//         }
//         tempStack.push(temp)
//     }
//     return tempStack
// }


// class BSTNode {
//     constructor(val) {
//         this.key = val;
//         this.left = null;
//         this.right = null;
//     }
// }

// class BST {

//     constructor() {
//         this.root = null
//     }

//     insert(val) {

//         let newNode = new BSTNode(val);

//         if(this.root === null) {
//             this.root = newNode;
//         }
//         else{
//             this.insertNode(this.root, newNode);
//         }
//     }

//     insertNode(node, newNode) {

//         if(node.key > newNode.key) {

//             if(node.left === null) {
//                 node.left = newNode;
//             } 
//             else {
//                 this.insertNode(node.left, newNode)
//             }
//         }
//         else {
//             if(node.right === null) {
//                 node.right = newNode;
//             } 
//             else {
//                 this.insertNode(node.right, newNode)
//             }
//         }
//     }

//     deleteNode(val, node = this.root) {

//         if(!node) return null;
//         if(node.key > val) {
//             let deleted = this.deleteNode(val, node.left);
//             return node;
//         }
//         else if(node.key < val) {
//             let deleted = this.deleteNode(val, node.right);
//             return node;
//         }
//         else {
            
//             if(!node.left && !node.right) {
//                 return node = null;
//             }
//             if(!node.left) {
//                 return node = node.right;
//             }
//             else if(!node.right){
//                 return node = node.left;
//             }

//             let minRight = node.right;
//             while(minRight.left) {
//                 minRight = minRight.left;
//             }
//             node.key = minRight.key;
//             node.right = this.deleteNode(minRight.key, node.right);
//             return node;
//         }
//     }

//     kthSmallest(k) {
//         let inorder = this.inorder(this.root);
//         console.log(inorder)
//         return inorder[k-1]
//     }

//     inorder(node) {
//         if(!node)return []
//         return [
//             ...this.inorder(node.left),
//             node.key,
//             ...this.inorder(node.right)
//         ]
//     }


// }


// function ValidateBst(node, min= -Infinity, max= Infinity) {

//     if(!node) return true;

//     if(node.key <= min || node.key >= max) {
//         return false;
//     }
//     return ValidateBst(node.left) && ValidateBst(node.right)
// }


// let bst = new BST();

// [5,4,6,3,7,2,8,1,9].forEach(v => bst.insert(v));

// bst.deleteNode(1)
// console.log(bst.root)
// console.log(ValidateBst(bst.root))
// console.log(bst.kthSmallest(2))




    // class Heap {
        
    //     constructor() {
    //         this.heap = [];
    //     }
        
    //     parent(i) { return Math.floor((i-1) / 2) };
    //     left(i) {return i * 2 + 1};
    //     right(i) {return i * 2 + 2};
        
    //     insertNode(val) {
            
    //         this.heap.push(val);
    //         this.bubbleUp(this.heap.length-1);
    //     }
        
    //     bubbleUp(index) {
            
    //         while(index > 0) {
    //             let parentIndex = this.parent(index);
                
    //             if(this.heap[parentIndex] < this.heap[index]) break;
                
    //             [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]]
    //             index = parentIndex
    //         }
    //     }
        
    //     extractMin() {
    //         if(this.heap.length == 1) return this.heap.pop();

    //         let minVal = this.heap[0];
    //         this.heap[0] = this.heap.pop();
    //         this.bubbleDown(0);
    //         return minVal;
    //     };

    //     bubbleDown(index) {

    //         let leftIndex = this.left(index);
    //         let rightIndex = this.right(index);
    //         let smallest = index;

    //         if(leftIndex < this.heap.length && this.heap[smallest] > this.heap[leftIndex]) {
    //             smallest = leftIndex;
    //         }

    //         if(rightIndex < this.heap.length && this.heap[smallest] > this.heap[rightIndex]) {
    //             smallest = rightIndex
    //         }

    //         if(index !== smallest) {
    //             [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
    //             this.bubbleDown(smallest);
    //         }
    //     }
    // }

    // let heap = new Heap();
    // [3,2,1,5,6,4].forEach(v => heap.insertNode(v))
    // console.log(heap.heap)
    // kthSmallest(3)
    // console.log(heap.heap)

    // function kthSmallest(k) {
    //     let tempHeap = heap;
    //     let mins = []
    //     for(let i = 0; i < k-1; i++) {
    //         mins.push(tempHeap.extractMin());
    //     }
    //     console.log(tempHeap.heap[0])
    //     mins.forEach(v => heap.insertNode(v))
    //     return tempHeap.heap[0]
    // }


function merge(left, right) {

    let result = [];
    let i = 0;
    let j = 0;

    while(i < left.length && j < right.length) {
        if(left[i] < right[j]) {
            result.push(left[i++])
        }
        else {
            result.push(right[j++]);
        }
    }

    return [...result, ...left.slice(i), ...right.slice(j)]
}

console.log(merge([1,3,5,7], [2,4,6,8]));


