
function findMinimum() {

  let minimum = arr[0];

  for (let i = 0; i < arr.length; i++){
    if (arr[i] < minimum) {
      minimum = arr[i];
    }
  }
  return minimum;
}

let arr = [5,0,7,10,8,17,1]
let result = findMinimum(arr);
console.log(result);
