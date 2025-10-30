
class Node{

    constructor(val){
        this.val = val;
        this.next = null
    }
}


class LinkedList{

    constructor(){
        this.head = null
    }

    push(val){

        let newNode = new Node(val);
        if(!this.head) return this.head = newNode;

        let current = this.head;
        while(current.next){
            current = current.next
        }
        current.next = newNode;
    }

    deleteLastVal(){

        if(!this.head || !this.head.next) return this.head = null

        let current = this.head;

        while(current.next && current.next.next){
            current = current.next;
        }
        current.next = null;
    }

    print(){
        let str = '';

        let current = this.head;
        while(current){
            str += '-> '+current.val;
            current = current.next
        }

        console.log(str)
    }

    removeFirstNode(){

        if(!this.head) return;
        if(!this.head.next) return this.head = null;

        this.head = this.head.next;
    }

    length(){

        let l = 0;
        let current = this.head;
    
        while(current){
            current = current.next;
            l++
        }
        return l
    }
}

let linkedlist = new LinkedList();


linkedlist.push(1)
linkedlist.push(3)
linkedlist.push(4)
linkedlist.push(2)
linkedlist.print()
// linkedlist.deleteLastVal()
// linkedlist.removeFirstNode()
// linkedlist.print()
linkedlist.bubbleSort()
linkedlist.print()

