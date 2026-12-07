const sum = (nums: number[]) : number  => {
    return nums.reduce((acc, num: number) => {
        return acc + num
    })
}

console.log(sum([10,10]))

console.log(sum([]))

