import graph from './adjecencyList.js';

function Dfs(node, graph, visited = new Set()) {

    if(visited.has(node)) return;

    visited.add(node)
    for(let neighbor of graph[node]) {
        Dfs(neighbor, graph, visited);
    }
    return visited
}

function DfsInIterate(graph, start) {

    let stack = [start];
    let visited = new Set();

    while(stack.length) {
        let node = stack.pop()

        if(visited.has(node)) continue;
        visited.add(node);

        for(let neighbor of graph[node]){
            if(visited.has(graph[node])) continue;
            stack.push(neighbor);
        };
    }
    return visited

}   

function Bfs(graph ,start) {

    let queue = [start];
    let visited = new Set();

    while(queue.length) {

        let node = queue.shift();

        if(visited.has(start)) continue;
        for(let neighbor of graph[node]) {
            if(visited.has(neighbor)) continue;
            
            visited.add(neighbor);
            queue.push(neighbor);
        }
    }
    return visited;
}

["A", "B", "C", "D", "E"].forEach(c => graph.addVertex(c));

graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "E");

console.log(graph.adjacencyList,'adjecency')

console.log(DfsInIterate( graph.adjacencyList, "A"));
console.log(Bfs( graph.adjacencyList, "A"));