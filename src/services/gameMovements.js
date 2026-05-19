/**
 *   0  1  2  3
 *   4  5  6  7
 *   8  9 10 11
 *  12 13 14 15
 */

export function moveUp(arr) {
  for (let i = 0; i < 12; i++) {
    if (arr[i] === null && arr[i + 4] !== null) {
      arr[i] = arr[i + 4];
      arr[i + 4] = null;
      let ind = i;
      while (ind > 3 && arr[ind - 4] === null) {
        arr[ind - 4] = arr[ind];
        arr[ind] = null;
        ind -= 4;
      }
    }
  }

  return arr;
}

export function moveDown(arr) {
  for (let i = 15; i > 3; i--) {
    if (arr[i] === null && arr[i - 4] !== null) {
      arr[i] = arr[i - 4];
      arr[i - 4] = null;
      let ind = i;
      while (ind < 12 && arr[ind + 4] === null) {
        arr[ind + 4] = arr[ind];
        arr[ind] = null;
        ind += 4;
      }
    }
  }

  return arr;
}
// export function moveRight(arr) {}
// export function moveLeft(arr) {}
