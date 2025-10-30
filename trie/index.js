class TrieNode {

    constructor() {
        this.children = {};
        this.isEndOfWord = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word) {

        let node = this.root;
        for(let char of word) {

            if(!node.children[char]) {
                node.children[char] = new TrieNode();
            }
            node = node.children[char];
        }
        node.isEndOfWord = true;    
    }

    search(word) {
        let currNode = this.root;
        for(let char of word) {
            if(!currNode.children[char]) {
                return false;
            }
            currNode = currNode.children[char];
        }
        return currNode.isEndOfWord;
    }

        startWith(prefix) {
            let currNode = this.root;
            for(let char of prefix) {
                if(!currNode.children[char]) {
                    return false;
                };
                currNode = currNode.children[char];
            }
            return true;
        }

    delete(word) {
        console.log(word)
        const deleteHelper = (currNode = new TrieNode(), word, depth) =>{
            // console.log(currNode, word, depth)
            if(!currNode) return false;
            if(word.length === depth) {
                if(!currNode.isEndOfWord) return false;
                currNode.isEndOfWord = false;
                console.log(Object.keys(currNode.children));
                return Object.keys(currNode.children).length === 0;
            }

            let char = [word[depth]];
            if(deleteHelper(currNode.children[char], word, depth+1)){
                delete currNode.children[char];
                return Object.keys(currNode.children).length === 0 && !currNode.isEndOfWord;
            }
            return false;
        }
        return deleteHelper(this.root,word, 0)
    }

    iterateNode(node, prefix) {
        let results = [];
        console.log(node, 'node')
        
        if(node.isEndOfWord) results.push(prefix)
        for(let [char, cNode] of Object.entries(node.children)) {
            console.log(char, 'neee....', cNode)
            if(Object.keys(node.children).length) {
                results.push(...this.iterateNode(cNode, prefix + char))
            }        }
        console.log(results)
        return results

    }

    autoComplete(prefix) {
        let currNode = this.root;
        let results = [];

        for(let char of prefix) {
            if(!currNode.children[char]) return;
            currNode = currNode.children[char];
        }
        // console.log(currNode)
        let arr = this.iterateNode(currNode, prefix);
        console.log(arr);
    }


    longestCommonPrefix() {         
        let prefix = '';
        let currNode = this.root;
        console.log(currNode)
        while(Object.keys(currNode.children).length === 1 && !currNode.isEndOfWord) {
            
            let char = Object.keys(currNode.children)[0];
            console.log(char);
            prefix += char;
            currNode = currNode.children[char]
        }
        return prefix;
    }
}

let trie = new Trie();

// trie.insert('ant')
// trie.insert('ants')
// trie.insert('and')
// trie.insert('bat')
const words = ["flower","flow","flight"];
words.forEach(w => trie.insert(w));
console.log(trie.startWith('and'));
console.log(trie.autoComplete('an'));
console.log(trie.longestCommonPrefix());
console.log(trie.search('flight'))

