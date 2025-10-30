
function islandNums(grid = [[]]) {

    let rows = grid.length;
    let col = grid[0].length;
    let island = 0;

    function Dfs(i, j) {

        console.log('dfs called on', i, j)
        if(i < 0 || j < 0 || i >= rows || j >= col || grid[i][j] === 0) {
            return;
        }   
        console.log('visiting', i, j)

        grid[i][j] = 0;

        Dfs(i+1, j) // downwards
        Dfs(i-1, j) // upwards
        Dfs(i, j-1) // left
        Dfs(i, j+1) // right
    };

    for(let i = 0; i < rows; i++) {
        for(let j = 0; j < col; j++) {

            if(grid[i][j] === 1) {
                island++;
                Dfs(i, j);
            }
         }
    }
    return island;
}

console.log(islandNums([[1,1,0,0,0],[1,0,0,1,1],[0,0,0,1,0],[0,0,0,0,0],[1,1,0,0,1]]))
