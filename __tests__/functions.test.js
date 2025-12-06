const {sumArray , countWords, findMax,isDivisible} = require("../js/functions")

describe('test of practice Jest', () => {
    it('Should sum an array of numbers', () =>{
        const numbers = [1,2,3,4,5]
        const numbers1 = [-1,-2,-3,-4,-5]
        const numbers2 = []
        const numbers3 = [0]
        expect(sumArray(numbers)).toBe(15)
        expect(sumArray(numbers1)).toBe(-15)
        expect(sumArray(numbers2)).toBe(0)
        expect(sumArray(numbers3)).toBe(0)
    })

    it('Should count as words in a chain',() =>{
        const words = "Hola estoy practicando con Jest"
        const words1 = " Hola estoy practicando con Jest "
        const words2 = " "
        const words3 = "Hola  estoypracticando  conJest" 
        expect(countWords(words)).toBe(5)
        expect(countWords(words1)).toBe(5)
        expect(countWords(words2)).toBe(0)
        expect(countWords(words3)).toBe(3)
    })

    it('Should find the max number in an array',() => {
        const array1 = [11,55,33,44,66]
        const array2 = [-1,-23,-64,-32,-53]
        const array3 = []
        const array4 = [23,23,23,23,23]
        expect(findMax(array1)).toBe(66)
        expect(findMax(array2)).toBe(-1)
        expect(findMax(array3)).toBe(null)
        expect(findMax(array4)).toBe(23) 
    })

    it('Should divide two numbers',()=>{
        expect(isDivisible(10,2)).toBe(true)
        expect(isDivisible(14,3)).toBe(false)
        expect(isDivisible(10,0)).toBe("No se puede dividir entre cero")
        expect(isDivisible(-10,-2)).toBe(true)
    })
    
})