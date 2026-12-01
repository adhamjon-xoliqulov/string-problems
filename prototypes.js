// push
// Array.prototype.myPush = function(...arr){
//     let i = this.length
//     for(let j = 0; j < arr.length; j++){
//         this[i] = arr[j]
//         i++
//     }

//     return this.length
// };

// let arr = [1, 2, 3]
// arr.myPush(4, 5)
// console.log(arr)




// pop
// Array.prototype.myPop = function(){
//     let i = 0
//     for(; i < this.length - 1; i++){}
//     let cut = this[i]
//     this.length = this.length - 1
//     return cut
// }

// let arr = [1,2,3,4,5]
// console.log(arr.myPop(), arr)




//shift
// Array.prototype.myShift = function(){
//     let cut = this[0]
//     for(let i = 0; i < this.length - 1; i++){
//         this[i] = this[i + 1]
//     }
//     this.length = this.length - 1

//     return cut
// }

// let arr = [1,2,3,4,5]
// console.log(arr.myShift(), arr)




//unshift
// Array.prototype.myUnshift = function(...arr){
//     let copy = [...this]
//     let i = 0
//     for(; i < arr.length; i++){
//         this[i] = arr[i]
//     }

//     for(let j = 0; j < copy.length; j++){
//         this[i] = copy[j]
//         i++
//     }

//     return this.length
// }

// let arr = [3,4,5]
// console.log(arr.myUnshift(1,2), arr)




// includes
// Array.prototype.myIncludes = function (value, index) {
//     if(index != undefined){
//         for(let i = index; i < this.length; i++){
//             if(this[i] == value){
//                 return true
//             }
//         }
//         return false
//     }else{
//         for(let i = 0; i < this.length; i++){
//             if(this[i] == value){
//                 return true
//             }
//         }
//         return false
//     }
// }

// let arr = [1, 2, 3, 4, 5, 1]
// console.log(arr.myIncludes(4, 4))






// at
// Array.prototype.myAt = function(index){
//     if(index >= 0){
//         for(let i in this){
//             if(i == index){
//                 return this[i]
//             }
//         }
//         return undefined
//     }else if(index < 0){
//         let teskari = []
//         let j = 0
//         for(let i = this.length - 1; i >= 0; i--){
//             teskari[j] = this[i]
//             j++
//         }
//         index = -(index)
//         for(let i = 0; i < teskari.length; i++){
//             if(i == index){
//                 return teskari[i - 1]
//             }
//         }
//         return undefined
//     }
// }


// let arr = [1,2,3,4,5]
// console.log(arr.myAt(-2))






// length
// Array.prototype.myLength = function(){
//     let count = 0
//     for(let el of this){
//         count++
//     }
//     return count
// }

// let arr = [1,2,3,4,5]
// console.log(arr.myLength())





