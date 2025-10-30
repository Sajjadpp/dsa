class Graph {

    constructor() {
        this.list = {};
    }

    addVertex(vertex) {
        console.log(vertex,'vertex')
        if(this.list[vertex]) return
        this.list[vertex] = new Set();
    }

    addEdge(vertex1, vertex2) {

        [vertex1, vertex2].forEach(v => !this.list[v] && this.addVertex(v));
        console.log(this.list)
        this.list[vertex1].add(vertex2)
        this.list[vertex2].add(vertex1)
    }

    shortestPathBfs(start, target) {
        let queue = [[start]];
        let visited = new Set();
        
        while(queue.length) {
            let path = queue.shift();
            let node = path[path.length-1];

            if(node === target) return path;

            for(let neighbor of this.list[node]) {
                if(!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push([...path, neighbor]);
                };
            }
        }
    }

}

let graph = new Graph();

graph.addEdge('A', "B")
graph.addEdge('A', "C")
graph.addEdge('B', "D")
graph.addEdge('C', "D")
graph.addEdge('D', "E");
console.log(graph.shortestPathBfs("A", "E"))
console.log(graph.list)