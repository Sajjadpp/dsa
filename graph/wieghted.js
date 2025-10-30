class Graph {
    constructor() {
        this.adjacencyList = {}
    }       
    addVertex(vertex) {
        if(!this.adjacencyList[vertex]) {
            this.adjacencyList[vertex] = new Map();
        }  
    }

    addEdge(vertex1, vertex2, weight) {     
        [vertex1, vertex2].forEach(v => {
            if(!this.adjacencyList[v]) this.addVertex(v); 
        })
        this.adjacencyList[vertex1].set(vertex2, weight)
        this.adjacencyList[vertex2].set(vertex1, weight)
    }
    
    shortestPathDijkstra(start, target) {
        let distance = {};
        let previous = {};
        let visited = new Set();

        for(let vertex in this.adjacencyList) {
            distance[vertex] = Infinity;
            previous[vertex] = null;
        }
        distance[start] = 0;
        console.log(visited.size, Object.keys(this.adjacencyList).length);
        while(visited.size  < Object.keys(this.adjacencyList).length) {
            let current = null;
            let minDist = Infinity;

            for(let node in distance) {
                if(!visited.has(node) && distance[node] < minDist) {
                    minDist = distance[node];
                    current = node;
                }
            }

            if(current === null) break;
            console.log(current,'current')

            visited.add(current);
            
            let graph = this.adjacencyList[current]
            console.log(graph, 'graph')
            for (let neighbor in graph) {
                let weight = graph[neighbor];
                let alt = distance[current] + weight;
                if (alt < distance[neighbor]) {
                    distance[neighbor] = alt;
                    previous[neighbor] = current;
                }
                console.log(weight, alt,"visit")
            }

        }
        return { distance, previous };
    }
}

let graph = new Graph();

graph.addEdge('A', "B", 5);
graph.addEdge('A', "C", 2);
graph.addEdge('C', "D", 4);
graph.addEdge('B', "D", 3);
graph.addEdge('D', "E", 1);
console.log(graph.adjacencyList);
console.log(graph.shortestPathDijkstra("A", "E"));