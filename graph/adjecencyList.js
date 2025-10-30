class Graph {
    constructor() {
        this.adjacencyList = {}
    }

    addVertex(vertex) {
        if(!this.adjacencyList[vertex]) {
            this.adjacencyList[vertex] = new Set();
        }
    }

    addEdge(vertex1, vertex2) {
        
        [vertex1, vertex2].forEach(v => {
            if(!this.adjacencyList[v]) this.addVertex(v); 
        })
        this.adjacencyList[vertex1].add(vertex2)
        this.adjacencyList[vertex2].add(vertex1)
    }

    hasEdge(vertex1, vertex2) { 
        return this.adjacencyList[vertex1].has(vertex2) && true
    }

    removeEdge(vertex1, vertex2) {

        this.adjacencyList[vertex1].delete(vertex2)
        this.adjacencyList[vertex2].delete(vertex1)
    }

    removeVertex(vertex) {

        if(!this.adjacencyList[vertex]) {
            return false;
        }
        for(let adjVertex of this.adjacencyList[vertex]) {
            this.removeEdge(vertex, adjVertex)
        }

        return delete this.adjacencyList[vertex];
    }
} 

let adjacentList = new Graph();
adjacentList.addVertex('A');
adjacentList.addVertex('B');
adjacentList.addVertex('C');

adjacentList.addEdge('A', "B")
adjacentList.addEdge('C', "B")
console.log(adjacentList.adjacencyList)
// console.log(adjacentList.hasEdge("A", "C"))
// console.log(adjacentList.hasEdge("A", "B"))
// adjacentList.removeVertex("B");
// console.log(adjacentList.adjacencyList)

export default new Graph();