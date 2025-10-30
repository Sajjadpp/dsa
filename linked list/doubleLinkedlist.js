class Node{

    constructor(val){
        this.prev = null
        this.val = val;
        this.next = null;
    }


}


class LinkedList{

    constructor(){
        this.tail = null;
        this.head = null;
    }


    push(val){

        let newNode = new Node(val)
        if(!this.head) this.head = this.tail = newNode;

        this.tail.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;
        

        // console.log(this.head)
    }

    pop(){
        this.tail.prev.next = null;
        this.tail = this.tail.prev
        // console.log(this.head)
        
    }

    removeElement(val){
       let current = this.head;
       
       while(current.next){
            if(current.next.val === val){
                current.next = current.next.next;
                return 
            }
            current = current.next
        }
    }

    print(){

        let str = '';  
        let current = this.head;
        
        while(current){
            str += current.val + ' <-> '
            current = current.next
        }
        console.log(str + "null")
    }

    shift(val){
        
        let newNode = new Node(val);
        if(!this.head) return this.head = newNode;

        this.head.prev = newNode;
        newNode.next = this.head;
        this.head = newNode
    }
    
    lowestValue(head=this.head){
        
        let current = head;
        let lowest = current.val

        while(current.next){
            current = current.next;
            if(current.val < lowest) lowest = current.val;
        }
        
        return lowest;
    }
    changeElement(lowest, val){

        let current = this.head;
        while(current){
            if(current.val === lowest) return current.val = val;
            current = current.next;
        }
    }

    selectionSort(){

        let current = this.head;
        while(current){
            let lowest = this.lowestValue(current);
            console.log(lowest,'lowest');
            this.changeElement(lowest, current.val);
            current.val = lowest;
            this.print()
            current = current.next;
        }
    }
}

let linkedList = new LinkedList();

linkedList.push(9);
linkedList.push(93);
linkedList.shift(6);
linkedList.push(3);
linkedList.push(4);
console.log(linkedList.lowestValue())
linkedList.print()
// linkedList.pop()
linkedList.selectionSort()
linkedList.print()