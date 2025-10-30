class Node {

    constructor(key){
        this.key = key;
        this.left = null;
        this.right = null;
    }
}

class BTS{

    constructor(){
        this.root = null;
    }

    insert(key){
        let newNode = new Node(key);
        if(!this.root) {
            return this.root = newNode;
        }
        else{
            this.inserNode(this.root, newNode)
        }
        
    }

    inserNode(node, newNode){

        if(newNode.key < node.key){
            if(!node.left){
                node.left = newNode
            }
            else{
                this.inserNode(node.left, newNode)
            }
        }
        else{
            if(!node.right){
                node.right = newNode;
            }
            else{
                this.inserNode(node.right, newNode)
            }
        }
    }
    print(){
        console.log(this.root)
    }

    inorder(node = this.root){

        if(node){
            this.inorder(node.left);
            console.log(node.key)
            this.inorder(node.right)
        }
    }
    
    preorder(node= this.root){
        if(node){
            console.log(node.key);
            this.preorder(node.left);
            this.preorder(node.right)
        }
    }

    postorder(node=this.root){

        if(node){
            this.postorder(node.right);
            console.log(node.key);
            this.postorder(node.left)
        }
    }
}


let bts1 = new BTS();

bts1.insert(50)
bts1.insert(60)
bts1.insert(3)
bts1.insert(10)
bts1.insert(20)
bts1.insert(5)
bts1.inorder()

bts1.print()
bts1.postorder()
