class Node {
    constructor(val, nieghbors =[]) {
        this.val = val;
        this.nieghbors = nieghbors;
    }
}

function cloneGraph(node) {
    if(!node) return;
    const visited = new Map();
    function Dfs(curr) {
        if(visited.has(curr))return visited.get(curr);

        let clone = new Node(curr);
        visited.set(curr, clone);
        for(let neighbor of curr.nieghbors) {
            clone.nieghbors.push(Dfs(neighbor))
        }
        return clone
    }
    return Dfs(node)
}

let node1 = new Node(1);
let node2 = new Node(2)
let node3 = new Node(3)
let node4 = new Node(4)

node1.nieghbors = [node2, node4];
node2.nieghbors = [node1, node3];
node3.nieghbors = [node2, node4];
node4.nieghbors = [node1, node3];

console.log(cloneGraph(node1));