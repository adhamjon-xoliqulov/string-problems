// 1)
// let input = 'v85hbiu9r8'
// let count = 0

// for(const el of input){
//     if(el >= '0' && el <= '9'){
//         count++
//     }
// }
// console.log(count)





// 2)
// let input = '123abc*!'
// let count_let = 0, count_num = 0, count_char = 0

// for(const el of input){
//     if(el >= '0' && el <= '9'){
//         count_num++
//     }else if((el >= 'a' && el <= 'z') || (el >= 'A' && el <= 'Z')){
//         count_let++
//     }else{count_char++}
// }
// console.log(count_num, count_let, count_char)




// 3)
// let input = "salom hello privet"
// let length_arr = []
// arr = input.trim().split(" ")

// for(let i = 0; i < arr.length; i++){
//     length_arr[i] = arr[i].length
// }
// console.log(...length_arr)




// 4)
// let count = 0

// for(const el of input){
//     if(el == sign){
//         count++
//     }
// }
// console.log(count)



// 5)
// let S = 'Salom dunyo!', k = 'o'

// arr = S.split(k)
// S = arr.join('')
// console.log(S, arr)




// 6)
// let S = 'example', k = 2, s = 'k'
// let res = ''
// for(let i = 0; i < S.length; i++){
//     if(i % k == 0){
//         res += s
//     }else{res += S[i]}
// }
// console.log(res)




// 7)
// let input = "Dunyo seni tog'angmas!"
// let unikal = ""
// let max = 0, most_used = ''

// for(let i = 0; i < input.length; i++){
//     if(input[i] == ' '){
//         continue
//     }else if(!unikal.includes(input[i])){
//         unikal += input[i]
//     }
// }

// let temp = 0

// for(let i = 0; i < unikal.length; i++){
//     temp = 0
//     for(let j = 0; j < input.length; j++){
//         if(unikal[i] == input[j]){
//             temp++
//         }
//     }
//     if(temp > max || (temp == max && unikal[i] < most_used)){
//         max = temp
//         most_used = unikal[i]
//     }
// }

// console.log(most_used, max)




// 8)
let input = 'ds_forrest'
let sum = 0

for(const el of input){
    sum += el.charCodeAt()
}
console.log((sum / input.length).toFixed(3))