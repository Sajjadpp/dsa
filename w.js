class Node {
    constructor(val) {
        this.val = val
        this.next = null
    }
}

class LinkedList {
    constructor() {
        this.head = null
    }

    insert(val) {
        const newNode = new Node(val);

        if(!this.head) return this.head = newNode;

        let current = this.head;

        while(current.next) {
            current = current.next;
        }

        current.next = newNode;
    }

    
    findMiddle() {
        if(this.head === null) return undefined;

        return isMiddle(this.head, this.head);

        function isMiddle(slow, fast) {
            if(!fast.next) return slow;
            return isMiddle(slow.next, fast.next.next)
        }
    }

}

const linkedlist = new LinkedList();

[1,2,3,4,5,6,7].forEach(v =>linkedlist.insert(v))

console.log(linkedlist.findMiddle())