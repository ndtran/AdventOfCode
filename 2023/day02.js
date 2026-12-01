const fs = require('fs')

try {
    let data = fs.readFileSync('day02.example.txt', 'UTF-8')
    let lines = data.split('\n')

    // PART 1
    let p1 = 0
    lines.forEach((line) => {
        const numbers = line.match(/\d/g)
        const calibration = numbers[0] + numbers[numbers.length - 1]
        p1 += parseInt(calibration)
    })
    console.log('Part1 - What is the sum of all of the calibration values?', p1)

    // PART 2
    // data = fs.readFileSync('day01.example2.txt', 'UTF-8')
    // lines = data.split(/\r?\n/)
    const digits = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
    let p2 = 0

    lines.forEach((line) => {
        // console.log(line)
        let numbers = line.match(/\d|[a-z]+/g)
        numbers = numbers
            .flatMap((s) => {
                if (!isNaN(s)) return s
                return digits
                    .flatMap((d, i) => (s.includes(d) ? [...s.matchAll(new RegExp(d, 'gi'))].map((pos) => [i, pos.index]) : null)) // ie: 3ninegcnrtwotljnbkkftfourthreefour
                    .filter(Boolean)
                    .sort((a, b) => a[1] - b[1])
                    .map((p) => p[0].toString())
            })
            .filter(Boolean)
        // console.log(numbers)
        const calibration = numbers[0] + numbers[numbers.length - 1]
        // console.log(calibration)
        p2 += parseInt(calibration)
        //console.log(p2)
    })
    console.log('Part2 - What is the sum of all of the calibration values?', p2)
} catch (err) {
    console.error(err)
}
