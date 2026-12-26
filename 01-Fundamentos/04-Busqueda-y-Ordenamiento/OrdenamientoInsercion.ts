const arr: number[] = [12, 11, 13, 5, 6];

for (let i = 1; i < arr.length; i++) {
  const actual: number = arr[i];
  let j: number = i - 1;

  while (j >= 0 && arr[j] > actual) {
    arr[j + 1] = arr[j];
    j--;
  }
  arr[j + 1] = actual;
}

console.log("Ordenado (Insercion):", arr);
