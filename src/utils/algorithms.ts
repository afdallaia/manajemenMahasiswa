export interface AlgorithmLog {
    step: number;
    description: string;
    highlightIndices: number[]; // Indices to highlight during visualization
    compareIndices?: number[]; // Indices being compared
    swapIndices?: number[]; // Indices being swapped
    dataSnapshot?: any[]; // Snapshot of data at this step
}

export interface SearchResult {
    foundIndex: number;
    logs: AlgorithmLog[];
    count: number; // Number of steps/comparisons
}

export interface SortResult<T> {
    sortedData: T[];
    logs: AlgorithmLog[];
}

// Helper to check sorting key
const getValue = (item: any, key: string) => {
    const val = item[key];
    return typeof val === 'string' ? val.toLowerCase() : val;
};

// --- SEARCH ALGORITHMS ---

export class SearchAlgorithms {
    static linearSearch<T>(data: T[], key: string, value: string | number): SearchResult {
        const logs: AlgorithmLog[] = [];
        const searchValue = typeof value === 'string' ? value.toLowerCase() : value;
        let foundIndex = -1;
        let count = 0;

        for (let i = 0; i < data.length; i++) {
            count++;
            const itemValue = getValue(data[i], key);

            logs.push({
                step: count,
                description: `Comparing index ${i} (${itemValue}) with ${searchValue}`,
                highlightIndices: [i],
                compareIndices: [i]
            });

            if (String(itemValue).includes(String(searchValue))) {
                foundIndex = i;
                logs.push({
                    step: ++count,
                    description: `Match found at index ${i}!`,
                    highlightIndices: [i],
                    dataSnapshot: [...data] // Just for refernce
                });
                break; // Stop at first match or remove break for find all (but usually search finds specific)
            }
        }

        if (foundIndex === -1) {
            logs.push({
                step: ++count,
                description: `Value ${searchValue} not found in the list.`,
                highlightIndices: []
            });
        }

        return { foundIndex, logs, count };
    }

    // Sequential Search is effectively Linear Search
    static sequentialSearch<T>(data: T[], key: string, value: string | number): SearchResult {
        return this.linearSearch(data, key, value);
    }

    static binarySearch<T>(data: T[], key: string, value: string | number): SearchResult {
        // Note: Data must be sorted for binary search!
        // We assume data passed here is already sorted by the key, or we sort a copy (but indices would change).
        // For visualization purposes, usually we assume sorted input. 
        // If not, binary search logic fails visually.
        // Let's perform a check or sort strictly for the search execution context? 
        // Actually, traditionally Binary Search should just run.

        // We will perform a soft sort just to ensure it technically works for the demo, 
        // OR just run it and let it fail if unsorted. 
        // Let's simplisticly assume user clicked "Sort" first or data is arguably sorted.
        // BUT, for robust demo, let's work on a sorted copy to find the item, mapping back original index is hard.
        // Let's just run logic on 'data' as is.

        const logs: AlgorithmLog[] = [];
        const searchValue = typeof value === 'string' ? value.toLowerCase() : value;
        let low = 0;
        let high = data.length - 1;
        let foundIndex = -1;
        let count = 0;

        while (low <= high) {
            count++;
            const mid = Math.floor((low + high) / 2);
            const midValue = getValue(data[mid], key);

            logs.push({
                step: count,
                description: `Checking middle index ${mid} (${midValue}). Range [${low}, ${high}]`,
                highlightIndices: [mid],
                compareIndices: [low, high]
            });

            if (String(midValue) === String(searchValue) || String(midValue).includes(String(searchValue))) {
                foundIndex = mid;
                logs.push({
                    step: ++count,
                    description: `Match found at index ${mid}!`,
                    highlightIndices: [mid]
                });
                break;
            }

            if (midValue < searchValue) {
                logs.push({
                    step: count,
                    description: `${midValue} < ${searchValue}, moving Right. New Low is ${mid + 1}`,
                    highlightIndices: [mid]
                });
                low = mid + 1;
            } else {
                logs.push({
                    step: count,
                    description: `${midValue} > ${searchValue}, moving Left. New High is ${mid - 1}`,
                    highlightIndices: [mid]
                });
                high = mid - 1;
            }
        }

        if (foundIndex === -1) {
            logs.push({
                step: ++count,
                description: `Value ${searchValue} not found.`,
                highlightIndices: []
            });
        }

        return { foundIndex, logs, count };
    }
}

// --- SORT ALGORITHMS ---

export class SortAlgorithms {
    static bubbleSort<T>(data: T[], key: string, ascending: boolean = true): SortResult<T> {
        const arr = [...data];
        const logs: AlgorithmLog[] = [];
        let count = 0;
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                count++;
                const valA = getValue(arr[j], key);
                const valB = getValue(arr[j + 1], key);

                logs.push({
                    step: count,
                    description: `Comparing index ${j} (${valA}) and ${j + 1} (${valB})`,
                    highlightIndices: [j, j + 1],
                    compareIndices: [j, j + 1],
                    dataSnapshot: [...arr]
                });

                const condition = ascending ? valA > valB : valA < valB;
                if (condition) {
                    // Swap
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    logs.push({
                        step: count,
                        description: `Swapped index ${j} and ${j + 1}`,
                        highlightIndices: [j, j + 1],
                        swapIndices: [j, j + 1],
                        dataSnapshot: [...arr]
                    });
                }
            }
        }
        return { sortedData: arr, logs };
    }

    static selectionSort<T>(data: T[], key: string, ascending: boolean = true): SortResult<T> {
        const arr = [...data];
        const logs: AlgorithmLog[] = [];
        let count = 0;
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            for (let j = i + 1; j < n; j++) {
                count++;
                const valCur = getValue(arr[j], key);
                const valMin = getValue(arr[minIdx], key);

                logs.push({
                    step: count,
                    description: `Comparing current minimum (${valMin}) with index ${j} (${valCur})`,
                    highlightIndices: [minIdx, j],
                    compareIndices: [minIdx, j],
                    dataSnapshot: [...arr]
                });

                const condition = ascending ? valCur < valMin : valCur > valMin;
                if (condition) {
                    minIdx = j;
                    logs.push({
                        step: count,
                        description: `New minimum found at index ${j}`,
                        highlightIndices: [j],
                        dataSnapshot: [...arr]
                    });
                }
            }
            if (minIdx !== i) {
                [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
                logs.push({
                    step: count,
                    description: `Swapping index ${i} with new minimum at index ${minIdx}`,
                    highlightIndices: [i, minIdx],
                    swapIndices: [i, minIdx],
                    dataSnapshot: [...arr]
                });
            }
        }
        return { sortedData: arr, logs };
    }

    static insertionSort<T>(data: T[], key: string, ascending: boolean = true): SortResult<T> {
        const arr = [...data];
        const logs: AlgorithmLog[] = [];
        let count = 0;
        const n = arr.length;

        for (let i = 1; i < n; i++) {
            let current = arr[i];
            let j = i - 1;
            const currentVal = getValue(current, key);

            logs.push({
                step: ++count,
                description: `Taking element at index ${i} (${currentVal}) to insert`,
                highlightIndices: [i],
                dataSnapshot: [...arr]
            });

            while (j >= 0) {
                const valJ = getValue(arr[j], key);
                const condition = ascending ? valJ > currentVal : valJ < currentVal;

                if (condition) {
                    arr[j + 1] = arr[j];
                    logs.push({
                        step: ++count,
                        description: `Moving ${valJ} to index ${j + 1}`,
                        highlightIndices: [j, j + 1],
                        swapIndices: [j, j + 1],
                        dataSnapshot: [...arr]
                    });
                    j--;
                } else {
                    break;
                }
            }
            arr[j + 1] = current;
            logs.push({
                step: ++count,
                description: `Inserted (${currentVal}) at index ${j + 1}`,
                highlightIndices: [j + 1],
                dataSnapshot: [...arr]
            });
        }
        return { sortedData: arr, logs };
    }

    // Shell Sort
    static shellSort<T>(data: T[], key: string, ascending: boolean = true): SortResult<T> {
        const arr = [...data];
        const logs: AlgorithmLog[] = [];
        let count = 0;
        const n = arr.length;

        for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
            for (let i = gap; i < n; i++) {
                let temp = arr[i];
                let j;
                const tempVal = getValue(temp, key);

                logs.push({
                    step: ++count,
                    description: `Shell Sort: Gap ${gap}. Checking index ${i} (${tempVal})`,
                    highlightIndices: [i],
                    dataSnapshot: [...arr]
                });

                for (j = i; j >= gap; j -= gap) {
                    const valGap = getValue(arr[j - gap], key);
                    const condition = ascending ? valGap > tempVal : valGap < tempVal;

                    if (condition) {
                        arr[j] = arr[j - gap];
                        logs.push({
                            step: ++count,
                            description: `Moving ${valGap} to index ${j}`,
                            highlightIndices: [j, j - gap],
                            swapIndices: [j, j - gap],
                            dataSnapshot: [...arr]
                        });
                    } else {
                        break;
                    }
                }
                arr[j] = temp;
            }
        }
        return { sortedData: arr, logs };
    }

    // Merge Sort
    static mergeSort<T>(data: T[], key: string, ascending: boolean = true): SortResult<T> {
        // Merge sort is recursive, capturing logs is trickier. 
        // Use an internal helper with global log reference for this call.
        const arr = [...data];
        const logs: AlgorithmLog[] = [];
        let count = 0;

        const merge = (left: number, mid: number, right: number) => {
            const n1 = mid - left + 1;
            const n2 = right - mid;

            let L = new Array(n1);
            let R = new Array(n2);

            for (let i = 0; i < n1; i++) L[i] = arr[left + i];
            for (let j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

            let i = 0, j = 0, k = left;

            while (i < n1 && j < n2) {
                const valA = getValue(L[i], key);
                const valB = getValue(R[j], key);
                const condition = ascending ? valA <= valB : valA >= valB;

                logs.push({
                    step: ++count,
                    description: `Comparing L[${i}](${valA}) and R[${j}](${valB})`,
                    highlightIndices: [left + i, mid + 1 + j],
                    dataSnapshot: [...arr]
                });

                if (condition) {
                    arr[k] = L[i];
                    i++;
                } else {
                    arr[k] = R[j];
                    j++;
                }
                k++;
            }

            while (i < n1) {
                arr[k] = L[i];
                i++;
                k++;
            }
            while (j < n2) {
                arr[k] = R[j];
                j++;
                k++;
            }
            logs.push({
                step: ++count,
                description: `Merged range [${left}, ${right}]`,
                highlightIndices: [left, right], // Approximate range
                dataSnapshot: [...arr]
            });
        };

        const sort = (l: number, r: number) => {
            if (l < r) {
                const m = l + Math.floor((r - l) / 2);
                sort(l, m);
                sort(m + 1, r);
                merge(l, m, r);
            }
        };

        sort(0, arr.length - 1);
        return { sortedData: arr, logs };
    }
}
