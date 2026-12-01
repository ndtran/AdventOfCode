const fs = require('fs')

try {
    const data = fs.readFileSync('day18.txt', 'UTF-8')
    const lines = data.split('\n')

    
    
    let acTimes = 0
    let ac = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1],
    ]

    // PART 1

    let cubes = []
    let adjacentCubes = []
    
    lines.forEach((line) => {
        let [x, y, z] = line.split(',').map((i) => parseInt(i))

        cubes.push(line)
        for (let i = 0; i < ac.length; i++) {
            let adjacentCube = [x + ac[i][0], y + ac[i][1], z + ac[i][2]].join()
            adjacentCubes.push(adjacentCube)
        }
    })
    let ans1 = adjacentCubes.filter((i) => !cubes.includes(i)).length

    // PART 2

    let ans2 = 0

    // TBD

    // Answers
    console.log('Part1 - What is the surface area of your scanned lava droplet?', ans1)
    console.log('Part2 - What is the exterior surface area of your scanned lava droplet?', ans2)
} catch (err) {
    console.error(err)
}
