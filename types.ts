export enum AlgorithmType {
  Bubble = 'Bubble Sort',
  Selection = 'Selection Sort',
  Insertion = 'Insertion Sort',
  Shell = 'Shell Sort',
  Quick = 'Quick Sort',
  Merge = 'Merge Sort',
  Heap = 'Heap Sort',
  Counting = 'Counting Sort',
  Bucket = 'Bucket Sort',
  Radix = 'Radix Sort',
}

export enum BarStatus {
  Default = 0,
  Compare = 1, // Yellow
  Swap = 2,    // Red
  Sorted = 3,  // Green
  Overwrite = 4 // Purple (for non-comparison sorts)
}

export interface SortState {
  array: number[];
  highlights: number[]; // Indices involved in current action
  status: BarStatus; // What kind of action is happening
  description: string;
  lineIndex: number; // For pseudo-code
  sortedIndices: number[]; // Indices that are permanently sorted
}

export interface AlgorithmInfo {
  name: AlgorithmType;
  code: string[];
  description: string;
}

export interface TraceStep {
  array: number[];
  compareIndices: number[];
  swapIndices: number[];
  sortedIndices: number[];
  description: string;
  codeLine: number;
}