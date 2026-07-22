/*
let nums = [10, 25, 23, 20, 7, 1, 30, 51, 40, 50];
let i = 0;

while (i < nums.length) {
    if (nums[i] % 2 === 0) {
        console.log(nums[i]);
    }
    i++;
} 

for (let i = 1; i < 11; i++) {
    
    if (i == 3) {
        continue;
    } else if (i == 6) {
        continue;
    }
    console.log(i);
}*/

let nums = [10, 25, 23, 20, 7, 1, 30, 51, 40, 50];

for (let i = 0; i < nums.length; i++) {

    for (let j = 0; j < nums.length - i - 1; j++) {
        
        if (nums[j] > nums[j + 1]) {
            let temp = nums[j];
            nums[j] = nums[j + 1];
            nums[j + 1] = temp;
        }
    } console.log(nums);
}