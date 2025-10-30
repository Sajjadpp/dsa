class Node{
    constructor(val){
        this.val = val;
        this.next = null;
    }
}

export default class Stack{

    constructor(){
        this.head = null
        console.log('worked')
    }

    push(val){

        if(!this.head) return this.head = new Node(val);

        let newNode = new Node(val);
        let current = this.head;
        
        while(current.next){
            current = current.next;
        }

        current.next = newNode;
    }

    peak(){
        if(!this.head) return;
        if(!this.head.next) return this.head;

        let current = this.head;
        while(current.next){
            current = current.next;
        }
        return current.val
    }

    pop(){
        if(!this.head) return;
        if(!this.head.next){

            let val = this.head.val
            this.head = null;
            return val;
        }

        let current = this.head;
        while(current.next.next){
            current = current.next;
        }
        let val = current.next.val
        current.next = null;
        return val;
    }

    isEmpty(){
        if(this.head) return false
        return true
    }
    size(){
        
        let current = this.head;
        let size = 0 
        while(current){
            current = current.next;
            size++;
        }
        return size
    }
}


