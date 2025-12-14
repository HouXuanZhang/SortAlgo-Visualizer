import { TraceStep } from '../types';

// Helper to create a deep copy of the array for the trace
const copy = (arr: number[]) => [...arr];

// Helper to push a step to the trace
const addStep = (
  trace: TraceStep[],
  array: number[],
  compareIndices: number[] = [],
  swapIndices: number[] = [],
  sortedIndices: number[] = [],
  description: string = '',
  codeLine: number = -1
) => {
  trace.push({
    array: copy(array),
    compareIndices: copy(compareIndices),
    swapIndices: copy(swapIndices),
    sortedIndices: copy(sortedIndices),
    description,
    codeLine
  });
};

export const generateTrace = (type: string, initialArray: number[]): TraceStep[] => {
  const trace: TraceStep[] = [];
  const array = copy(initialArray);
  const n = array.length;
  
  // Initialize
  addStep(trace, array, [], [], [], "Initial State", -1);

  switch (type) {
    case 'Bubble Sort': {
      const sorted: number[] = [];
      for (let i = 0; i < n; i++) {
        addStep(trace, array, [], [], sorted, `Starting pass ${i + 1}`, 0);
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
          addStep(trace, array, [j, j + 1], [], sorted, `Comparing indices ${j} and ${j + 1}`, 1);
          if (array[j] > array[j + 1]) {
            addStep(trace, array, [j, j + 1], [], sorted, `${array[j]} > ${array[j + 1]}, ready to swap`, 2);
            const temp = array[j];
            array[j] = array[j + 1];
            array[j + 1] = temp;
            swapped = true;
            addStep(trace, array, [], [j, j + 1], sorted, `Swapped indices ${j} and ${j + 1}`, 3);
          }
        }
        sorted.push(n - i - 1);
        addStep(trace, array, [], [], sorted, `Item at index ${n - i - 1} is sorted`, 4);
        if(!swapped) {
            // Optimization: if no swaps, rest is sorted
            for(let k=0; k < n - i - 1; k++) {
                if(!sorted.includes(k)) sorted.push(k);
            }
             addStep(trace, array, [], [], sorted, `No swaps detected, array sorted`, 4);
             break;
        }
      }
      // Ensure all marked sorted
      for(let i=0; i<n; i++) if(!sorted.includes(i)) sorted.push(i);
      addStep(trace, array, [], [], sorted, "Sort Complete", -1);
      break;
    }

    case 'Selection Sort': {
      const sorted: number[] = [];
      for (let i = 0; i < n; i++) {
        let minIdx = i;
        addStep(trace, array, [i], [], sorted, `Assuming minimum at index ${i}`, 1);
        
        for (let j = i + 1; j < n; j++) {
          addStep(trace, array, [minIdx, j], [], sorted, `Comparing current min (${array[minIdx]}) with ${array[j]}`, 2);
          if (array[j] < array[minIdx]) {
            minIdx = j;
            addStep(trace, array, [minIdx], [], sorted, `New minimum found at index ${j}`, 3);
          }
        }
        
        if (minIdx !== i) {
          const temp = array[i];
          array[i] = array[minIdx];
          array[minIdx] = temp;
          addStep(trace, array, [], [i, minIdx], sorted, `Swapped index ${i} with minimum ${minIdx}`, 4);
        }
        sorted.push(i);
        addStep(trace, array, [], [], sorted, `Index ${i} is sorted`, -1);
      }
      addStep(trace, array, [], [], sorted, "Sort Complete", -1);
      break;
    }

    case 'Insertion Sort': {
        const sorted: number[] = [0]; // First element is trivially sorted
        for (let i = 1; i < n; i++) {
            let key = array[i];
            let j = i - 1;
            addStep(trace, array, [i], [], sorted, `Selected key ${key} at index ${i}`, 1);

            while (j >= 0 && array[j] > key) {
                addStep(trace, array, [j, j+1], [], sorted, `${array[j]} > ${key}, shifting ${array[j]} right`, 2);
                array[j + 1] = array[j];
                addStep(trace, array, [], [j+1], sorted, `Moved ${array[j]} to index ${j+1}`, 3);
                j = j - 1;
            }
            array[j + 1] = key;
            if(!sorted.includes(i)) sorted.push(i);
             // Everything up to i is now relatively sorted
            const currentSorted = [];
            for(let k=0; k<=i; k++) currentSorted.push(k);
            addStep(trace, array, [], [j+1], currentSorted, `Inserted ${key} at index ${j+1}`, 5);
        }
        addStep(trace, array, [], [], Array.from({length: n}, (_, i) => i), "Sort Complete", -1);
        break;
    }

    case 'Shell Sort': {
        let gap = Math.floor(n / 2);
        const sorted: number[] = []; // Shell sort doesn't strictly sort indices until the end
        while (gap > 0) {
            addStep(trace, array, [], [], [], `Gap is now ${gap}`, 1);
            for (let i = gap; i < n; i++) {
                let temp = array[i];
                let j = i;
                addStep(trace, array, [i], [], [], `Checking element at ${i} (gap ${gap})`, 2);
                
                while (j >= gap && array[j - gap] > temp) {
                     addStep(trace, array, [j, j-gap], [], [], `Comparing ${array[j-gap]} > ${temp}`, 4);
                     array[j] = array[j - gap];
                     addStep(trace, array, [], [j], [], `Shifted ${array[j-gap]} to ${j}`, 5);
                     j -= gap;
                }
                array[j] = temp;
                addStep(trace, array, [], [j], [], `Placed temp at ${j}`, 7);
            }
            gap = Math.floor(gap / 2);
        }
        addStep(trace, array, [], [], Array.from({length: n}, (_, i) => i), "Sort Complete", -1);
        break;
    }

    case 'Quick Sort': {
        const quickSort = (arr: number[], low: number, high: number) => {
            if (low < high) {
                const pi = partition(arr, low, high);
                // Mark pivot as sorted
                // (Quick sort guarantees pivot is in final place)
                // Note: We need to pass down a global 'sorted' set if we want to visualize strictly. 
                // For simplicity, we just visualize active partition.
                quickSort(arr, low, pi - 1);
                quickSort(arr, pi + 1, high);
            }
        };

        const partition = (arr: number[], low: number, high: number) => {
            const pivot = arr[high];
            addStep(trace, array, [high], [], [], `Pivot selected: ${pivot}`, 1);
            let i = (low - 1);

            for (let j = low; j < high; j++) {
                addStep(trace, array, [j, high], [], [], `Comparing ${arr[j]} with pivot ${pivot}`, 3);
                if (arr[j] < pivot) {
                    i++;
                    const temp = arr[i];
                    arr[i] = arr[j];
                    arr[j] = temp;
                    addStep(trace, array, [], [i, j], [], `Swapped ${arr[i]} and ${arr[j]}`, 4);
                }
            }
            const temp = arr[i + 1];
            arr[i + 1] = arr[high];
            arr[high] = temp;
            addStep(trace, array, [], [i+1, high], [], `Placed pivot at correct position ${i + 1}`, 5);
            return i + 1;
        };
        
        quickSort(array, 0, n - 1);
        addStep(trace, array, [], [], Array.from({length: n}, (_, i) => i), "Sort Complete", -1);
        break;
    }

    case 'Merge Sort': {
         const merge = (arr: number[], l: number, m: number, r: number) => {
             const n1 = m - l + 1;
             const n2 = r - m;
             const L = new Array(n1);
             const R = new Array(n2);

             for (let i = 0; i < n1; i++) L[i] = arr[l + i];
             for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];
             
             addStep(trace, array, [], [], [], `Merging subarrays index ${l}-${m} and ${m+1}-${r}`, 5);

             let i = 0, j = 0, k = l;
             while (i < n1 && j < n2) {
                 addStep(trace, array, [l + i, m + 1 + j], [], [], `Comparing L:${L[i]} R:${R[j]}`, 5);
                 if (L[i] <= R[j]) {
                     arr[k] = L[i];
                     addStep(trace, array, [], [k], [], `Overwrite index ${k} with ${L[i]}`, 5);
                     i++;
                 } else {
                     arr[k] = R[j];
                     addStep(trace, array, [], [k], [], `Overwrite index ${k} with ${R[j]}`, 5);
                     j++;
                 }
                 k++;
             }
             while (i < n1) {
                 arr[k] = L[i];
                 addStep(trace, array, [], [k], [], `Overwrite index ${k} with remaining L:${L[i]}`, 5);
                 i++; k++;
             }
             while (j < n2) {
                 arr[k] = R[j];
                 addStep(trace, array, [], [k], [], `Overwrite index ${k} with remaining R:${R[j]}`, 5);
                 j++; k++;
             }
         };

         const mergeSort = (arr: number[], l: number, r: number) => {
             if (l >= r) return;
             const m = l + Math.floor((r - l) / 2);
             addStep(trace, array, [m], [], [], `Split at index ${m}`, 3);
             mergeSort(arr, l, m);
             mergeSort(arr, m + 1, r);
             merge(arr, l, m, r);
         };

         mergeSort(array, 0, n - 1);
         addStep(trace, array, [], [], Array.from({length: n}, (_, i) => i), "Sort Complete", -1);
         break;
    }

    case 'Heap Sort': {
        const heapify = (arr: number[], N: number, i: number) => {
            let largest = i;
            const l = 2 * i + 1;
            const r = 2 * i + 2;

            if (l < N) {
                addStep(trace, array, [i, l], [], [], `Comparing root ${arr[i]} with left child ${arr[l]}`, 3);
                if(arr[l] > arr[largest]) largest = l;
            }
            if (r < N) {
                addStep(trace, array, [largest, r], [], [], `Comparing largest ${arr[largest]} with right child ${arr[r]}`, 3);
                if(arr[r] > arr[largest]) largest = r;
            }

            if (largest !== i) {
                const temp = arr[i];
                arr[i] = arr[largest];
                arr[largest] = temp;
                addStep(trace, array, [], [i, largest], [], `Swapped root with largest child`, 3);
                heapify(arr, N, largest);
            }
        };

        // Build heap
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
             addStep(trace, array, [i], [], [], `Heapify node ${i}`, 0);
             heapify(array, n, i);
        }

        // Extract
        const sorted: number[] = [];
        for (let i = n - 1; i > 0; i--) {
            const temp = array[0];
            array[0] = array[i];
            array[i] = temp;
            sorted.push(i);
            addStep(trace, array, [], [0, i], sorted, `Moved max ${temp} to end`, 2);
            heapify(array, i, 0);
        }
        sorted.push(0);
        addStep(trace, array, [], [], sorted, "Sort Complete", -1);
        break;
    }

    case 'Counting Sort': {
        // Find max
        let max = array[0];
        for(let i=1; i<n; i++) if(array[i] > max) max = array[i];
        addStep(trace, array, [], [], [], `Found max value: ${max}`, 0);

        const count = new Array(max + 1).fill(0);
        for(let i=0; i<n; i++) {
            count[array[i]]++;
            addStep(trace, array, [i], [], [], `Counted occurrence of ${array[i]}`, 1);
        }

        for(let i=1; i<=max; i++) {
            count[i] += count[i-1];
            addStep(trace, array, [], [], [], `Accumulating count for ${i}`, 3);
        }

        const output = new Array(n);
        for (let i = n - 1; i >= 0; i--) {
            output[count[array[i]] - 1] = array[i];
            count[array[i]]--;
            addStep(trace, array, [i], [], [], `Placing ${array[i]} into correct position`, 7);
        }

        for(let i=0; i<n; i++) {
            array[i] = output[i];
            addStep(trace, array, [], [i], [], `Copying to original array index ${i}`, 7);
        }
        addStep(trace, array, [], [], Array.from({length: n}, (_, i) => i), "Sort Complete", -1);
        break;
    }

    case 'Bucket Sort': {
        // Simplified bucket sort for integers
        if (n <= 0) return trace;
        
        let minValue = array[0];
        let maxValue = array[0];
        for (let i = 1; i < n; i++) {
          if (array[i] < minValue) minValue = array[i];
          if (array[i] > maxValue) maxValue = array[i];
        }
        
        // 5 buckets roughly
        const bucketCount = 5;
        const buckets: number[][] = Array.from({ length: bucketCount }, () => []);
        const range = (maxValue - minValue) / bucketCount;

        addStep(trace, array, [], [], [], `Dividing into ${bucketCount} buckets`, 0);

        for (let i = 0; i < n; i++) {
           const idx = Math.floor((array[i] - minValue) / range);
           const bucketIdx = idx === bucketCount ? bucketCount - 1 : idx; // Edge case for max val
           buckets[bucketIdx].push(array[i]);
           addStep(trace, array, [i], [], [], `Placed ${array[i]} into bucket ${bucketIdx}`, 2);
        }

        let k = 0;
        for (let i = 0; i < bucketCount; i++) {
            // Sort individual bucket (using simple sort)
            buckets[i].sort((a, b) => a - b);
            addStep(trace, array, [], [], [], `Sorted bucket ${i}`, 4);
            
            for (let j = 0; j < buckets[i].length; j++) {
                array[k] = buckets[i][j];
                addStep(trace, array, [], [k], [], `Restoring from bucket to index ${k}`, 5);
                k++;
            }
        }
        addStep(trace, array, [], [], Array.from({length: n}, (_, i) => i), "Sort Complete", -1);
        break;
    }

    case 'Radix Sort': {
         const getMax = (arr: number[]) => {
            let max = arr[0];
            for(let i=1; i<arr.length; i++) if(arr[i] > max) max = arr[i];
            return max;
         }

         const countSort = (arr: number[], exp: number) => {
             const output = new Array(n).fill(0);
             const count = new Array(10).fill(0);

             for(let i=0; i<n; i++) {
                 const digit = Math.floor(arr[i] / exp) % 10;
                 count[digit]++;
                 addStep(trace, array, [i], [], [], `Counting digit ${digit} at exp ${exp}`, 3);
             }

             for(let i=1; i<10; i++) count[i] += count[i-1];

             for(let i=n-1; i>=0; i--) {
                 const digit = Math.floor(arr[i] / exp) % 10;
                 output[count[digit] - 1] = arr[i];
                 count[digit]--;
             }

             for(let i=0; i<n; i++) {
                 arr[i] = output[i];
                 addStep(trace, array, [], [i], [], `Sorted based on digit place ${exp}`, 3);
             }
         }

         const m = getMax(array);
         for(let exp = 1; Math.floor(m / exp) > 0; exp *= 10) {
             addStep(trace, array, [], [], [], `Sorting with exp = ${exp}`, 2);
             countSort(array, exp);
         }
         addStep(trace, array, [], [], Array.from({length: n}, (_, i) => i), "Sort Complete", -1);
         break;
    }
  }

  return trace;
};