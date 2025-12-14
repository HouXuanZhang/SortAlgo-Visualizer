import { BarStatus, AlgorithmType, AlgorithmInfo } from './types';

export const COLORS = {
  [BarStatus.Default]: '#3b82f6', // Blue-500
  [BarStatus.Compare]: '#eab308', // Yellow-500
  [BarStatus.Swap]: '#ef4444',    // Red-500
  [BarStatus.Overwrite]: '#a855f7', // Purple-500
  [BarStatus.Sorted]: '#22c55e',  // Green-500
};

export const ALGO_INFO: Record<AlgorithmType, AlgorithmInfo> = {
  [AlgorithmType.Bubble]: {
    name: AlgorithmType.Bubble,
    description: "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
    code: [
      "for i from 0 to n-1:",
      "  for j from 0 to n-i-1:",
      "    if A[j] > A[j+1]:",
      "      swap(A[j], A[j+1])",
      "mark n-i-1 as sorted"
    ]
  },
  [AlgorithmType.Selection]: {
    name: AlgorithmType.Selection,
    description: "Divides the input list into two parts: a sorted sublist of items which is built up from left to right.",
    code: [
      "for i from 0 to n-1:",
      "  min_idx = i",
      "  for j from i+1 to n:",
      "    if A[j] < A[min_idx]:",
      "      min_idx = j",
      "  swap(A[i], A[min_idx])"
    ]
  },
  [AlgorithmType.Insertion]: {
    name: AlgorithmType.Insertion,
    description: "Builds the final sorted array (or list) one item at a time.",
    code: [
      "for i from 1 to n:",
      "  key = A[i]",
      "  j = i - 1",
      "  while j >= 0 and A[j] > key:",
      "    A[j + 1] = A[j]",
      "    j = j - 1",
      "  A[j + 1] = key"
    ]
  },
  [AlgorithmType.Shell]: {
    name: AlgorithmType.Shell,
    description: "A generalization of insertion sort that allows the exchange of items that are far apart.",
    code: [
      "gap = n/2",
      "while gap > 0:",
      "  for i from gap to n:",
      "    temp = A[i]",
      "    j = i",
      "    while j >= gap and A[j-gap] > temp:",
      "      A[j] = A[j-gap]",
      "      j -= gap",
      "    A[j] = temp",
      "  gap /= 2"
    ]
  },
  [AlgorithmType.Quick]: {
    name: AlgorithmType.Quick,
    description: "Selects a 'pivot' element and partitions the other elements into two sub-arrays.",
    code: [
      "partition(low, high):",
      "  pivot = A[high]",
      "  i = low - 1",
      "  for j = low to high - 1:",
      "    if A[j] < pivot:",
      "      i++, swap(A[i], A[j])",
      "  swap(A[i+1], A[high])",
      "  return i + 1"
    ]
  },
  [AlgorithmType.Merge]: {
    name: AlgorithmType.Merge,
    description: "Divides the input array into two halves, calls itself for the two halves, and then merges the two sorted halves.",
    code: [
      "mergeSort(arr, l, r):",
      "  if l >= r: return",
      "  m = (l+r)/2",
      "  mergeSort(arr, l, m)",
      "  mergeSort(arr, m+1, r)",
      "  merge(arr, l, m, r)"
    ]
  },
  [AlgorithmType.Heap]: {
    name: AlgorithmType.Heap,
    description: "Converts the array into a heap data structure (max-heap), then repeatedly extracts the max.",
    code: [
      "buildMaxHeap(arr)",
      "for i from n-1 down to 1:",
      "  swap(arr[0], arr[i])",
      "  heapify(arr, 0, i)",
      "mark i as sorted"
    ]
  },
  [AlgorithmType.Counting]: {
    name: AlgorithmType.Counting,
    description: "Integer sorting algorithm that operates by counting the number of objects that have each distinct key value.",
    code: [
      "count = array of zeros",
      "for x in input: count[x]++",
      "total = 0",
      "for i in 0..k:",
      "  oldCount = count[i]",
      "  count[i] = total",
      "  total += oldCount",
      "for x in input: output[count[x]] = x"
    ]
  },
  [AlgorithmType.Bucket]: {
    name: AlgorithmType.Bucket,
    description: "Distributes the elements of an array into a number of buckets.",
    code: [
      "create empty buckets",
      "for each element in array:",
      "  insert element into bucket",
      "for each bucket:",
      "  sort bucket",
      "concatenate buckets"
    ]
  },
  [AlgorithmType.Radix]: {
    name: AlgorithmType.Radix,
    description: "Sorts the elements by processing individual digits.",
    code: [
      "max_val = getMax(arr)",
      "exp = 1",
      "while max_val / exp > 0:",
      "  countingSort(arr, exp)",
      "  exp *= 10"
    ]
  }
};
