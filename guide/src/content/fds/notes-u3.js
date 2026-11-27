// Fundamentals of Data Science, Unit III: NumPy and pandas.
// Detailed exam notes written from the FDS Unit-3 notes and slides (S. Durga Devi), with the
// Class Test I/II questions answered where they belong and class-test-style practice questions per topic.
export default {
  'fds.u3.numpy-arrays': {
    oneLine: 'NumPy is Python’s numerical library; its ndarray is a fast, fixed-type, multidimensional array created with array(), arange(), zeros(), ones(), full(), eye() and random(), and every array has a dtype.',
    blocks: [
      { def: "NumPy", text: "**NumPy (Numerical Python)** is a Python library for scientific computing. Its main data structure is the **multidimensional array, ndarray**, which stores elements of **one common data type** and performs fast (vectorised) operations on large numerical datasets." },
      { h: 'Why NumPy is used' },
      { ul: ['**Data preparation**: data is collected, cleaned, manipulated and transformed before ML — NumPy arrays hold it efficiently.', '**Arrays**: creation, indexing, manipulation and vectorised computation without Python loops.', '**Matrices**: linear algebra on multidimensional data.', '**Statistics**: mean, standard deviation, variance.', '**Foundation of the ecosystem**: pandas, SciPy, scikit-learn and TensorFlow are built on NumPy (NumPy itself is not an ML library).'] },
      { compare: [
        { title: 'Python list', items: ['Can mix types', 'Slow loops for maths', 'More memory', 'No element-wise + or *'] },
        { title: 'NumPy array', items: ['One dtype for all elements', 'Fast vectorised operations (C code)', 'Compact memory', 'a + b adds element-wise'] },
      ] },
      { h: 'Creating arrays' },
      { code: `import numpy as np
a = np.array([2, 4, 6, 8, 10])        # [ 2  4  6  8 10]
np.arange(1, 20, 2)                    # [ 1  3  5 ... 19]  arange(start, stop, step), stop excluded
np.arange(1, 11)                       # [ 1  2 ... 10]
np.zeros((3, 3))                       # 3x3 of 0.0
np.ones((2, 2))                        # 2x2 of 1.0
np.full((2, 2), 4)                     # 2x2 filled with 4
np.eye(4)                              # 4x4 identity matrix
np.random.random((3, 3))               # 3x3 random floats in [0, 1)
print(a.shape, a.ndim, a.size)         # (5,) 1 5` },
      { table: { head: ['Attribute', 'Meaning'], rows: [['shape', 'Size of each dimension, e.g. (3, 4)'], ['ndim', 'Number of axes (dimensions)'], ['size', 'Total number of elements'], ['dtype', 'Data type of the elements'], ['itemsize', 'Bytes per element']] } },
      { h: 'NumPy numerical data types' },
      'A **dtype** specifies the kind of value, its precision, range and memory per element. All elements of an array share the same dtype.',
      { table: { head: ['dtype', 'Size', 'Range / meaning'], rows: [['bool', '1 byte', 'True / False'], ['int8', '1 byte', '−128 to 127'], ['int16', '2 bytes', '−32,768 to 32,767'], ['int32', '4 bytes', '−2³¹ to 2³¹ − 1'], ['int64', '8 bytes', '−2⁶³ to 2⁶³ − 1'], ['uint8', '1 byte', '0 to 255'], ['float16 / 32 / 64', '2 / 4 / 8 bytes', 'Half / single / double precision'], ['complex64 / 128', '8 / 16 bytes', 'Real + imaginary parts']] } },
      { table: { head: ['Character code', 'Type'], rows: [['i', 'Signed integer'], ['u', 'Unsigned integer'], ['f', 'Single float'], ['d', 'Double float'], ['?', 'Boolean'], ['D', 'Complex double'], ['S / U', 'Byte string / Unicode'], ['V', 'Void']] } },
      { code: `a = np.array([2, 4, 6, 8, 10], dtype=np.int64)
print(a.dtype, a.dtype.itemsize, a.nbytes)   # int64 8 40
np.float64(21)     # 21.0
np.int8(21.8)      # 21
np.bool_(0)        # False
np.arange(1, 11, dtype='f')    # float32 1.0 ... 10.0` },
      { exam: 'Define NumPy and ndarray, give 4–5 uses, compare list vs array, write creation code (array, arange, zeros, ones, full, eye, random) and the dtype table with itemsize.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. Write NumPy code to create a 3×3 identity matrix, a 2×4 array of 7s and the even numbers from 2 to 20, and print their shapes. (2M)** `np.eye(3)`, `np.full((2, 4), 7)`, `np.arange(2, 21, 2)`; shapes (3, 3), (2, 4), (10,).' },
    ],
    terms: [['ndarray', 'NumPy’s n-dimensional array of one dtype.'], ['dtype', 'Data type of array elements.'], ['Vectorisation', 'Operating on whole arrays without explicit loops.']],
    exam: 'Define NumPy/ndarray, list uses, creation functions and the numerical data types.',
    revise: ['ndarray: one dtype, fast, multidimensional', 'array, arange, zeros, ones, full, eye, random', 'int8…int64, float16…64, bool, complex'],
  },

  'fds.u3.shapes': {
    oneLine: 'Shape manipulation rearranges array elements: reshape() changes dimensions, flatten() and ravel() make 1-D arrays (copy vs view), transpose() swaps axes, resize() changes the size in place.',
    blocks: [
      { def: "Manipulating array shapes", text: "Changing the **arrangement or dimensions** of the elements of an array without changing the data. All methods keep the number of elements, except **resize()**, which can change it." },
      { table: { head: ['Method', 'What it does'], rows: [
        ['**reshape(r, c)**', 'Returns a new shape; r × c must equal the original size'],
        ['**flatten()**', 'n-D → 1-D, always a **copy** (changes do not affect the original)'],
        ['**ravel()**', 'n-D → 1-D, returns a **view** when possible (faster, less memory)'],
        ['**transpose() / .T**', 'Swaps axes: rows become columns'],
        ['**resize(r, c)**', 'Changes the original array’s size **in place**; fills new cells with 0 or truncates'],
      ] } },
      { code: `import numpy as np
a = np.arange(12)
print(a.reshape(4, 3))      # [[0 1 2] [3 4 5] [6 7 8] [9 10 11]]
print(a.reshape(3, 4))      # [[0 1 2 3] [4 5 6 7] [8 9 10 11]]

b = np.arange(1, 10).reshape(3, 3)
print(b.flatten())          # [1 2 3 4 5 6 7 8 9]  (copy)
print(b.ravel())            # [1 2 3 4 5 6 7 8 9]  (view)
print(b.transpose())        # [[1 4 7] [2 5 8] [3 6 9]]

c = np.array([1, 2, 3, 4]); c.resize(2, 3)
print(c)                    # [[1 2 3] [4 0 0]]   enlarged with zeros
d = np.array([1, 2, 3, 4, 5, 6]); d.resize(2, 2)
print(d)                    # [[1 2] [3 4]]       truncated` },
      { compare: [
        { title: 'flatten()', items: ['Always returns a copy', 'Changing it does not change the original', 'Uses extra memory'] },
        { title: 'ravel()', items: ['Returns a view when possible', 'Changing it can change the original', 'Faster, no extra memory'] },
      ] },
      { compare: [
        { title: 'reshape()', items: ['Rearranges; total elements must stay the same', 'Returns a new array (often a view)', 'reshape(3, 5) on 12 elements → error'] },
        { title: 'resize()', items: ['Changes the number of elements', 'Modifies the original array in place', 'Pads with zeros or truncates'] },
      ] },
      { tip: 'reshape(-1, 3) lets NumPy compute the missing dimension: 12 elements → (4, 3).' },
      { exam: 'Explain the five methods in a table, write code with output for each, and compare flatten vs ravel and reshape vs resize.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. Given a = np.arange(1, 7), write statements to get [[1 2 3] [4 5 6]], its transpose, and a 1-D copy of the transpose. (2M)** `m = a.reshape(2, 3)`, `t = m.T` → [[1 4] [2 5] [3 6]], `t.flatten()` → [1 4 2 5 3 6].' },
    ],
    terms: [['reshape', 'New shape, same elements.'], ['ravel', 'Flatten returning a view.'], ['resize', 'Change size in place.']],
    exam: 'reshape, flatten, ravel, transpose and resize with code and output; flatten vs ravel.',
    revise: ['reshape keeps size; resize changes it', 'flatten = copy; ravel = view', '.T swaps rows and columns'],
  },

  'fds.u3.stacking-splitting': {
    oneLine: 'Stacking joins arrays: hstack (side by side, columns), vstack (one below another, rows), dstack (depth), column_stack, row_stack. Partitioning splits them: hsplit, vsplit, dsplit, split.',
    blocks: [
      { def: "Stacking", text: "**Joining two or more NumPy arrays to create a new array**, to combine data from different sources for processing together. Arrays can be stacked horizontally, vertically, depth-wise, as columns or as rows." },
      { table: { head: ['Function', 'Direction', 'Condition', 'Two (2, 3) arrays →'], rows: [
        ['**np.hstack((a, b))** / concatenate(axis=1)', 'Side by side; adds columns', 'Same number of rows', '(2, 6)'],
        ['**np.vstack((a, b))** / concatenate(axis=0)', 'One below another; adds rows', 'Same number of columns', '(4, 3)'],
        ['**np.dstack((a, b))**', 'Along a third (depth) axis', 'Same shape', '(2, 3, 2)'],
        ['**np.column_stack((x, y))**', '1-D arrays become columns', 'Same length', '—'],
        ['**np.row_stack((x, y))**', '1-D arrays become rows (alias of vstack)', 'Same length', '—'],
      ] } },
      { code: `import numpy as np
a = np.arange(1, 10).reshape(3, 3)
b = 2 * a
np.hstack((a, b))   # [[ 1  2  3  2  4  6] [ 4  5  6  8 10 12] [ 7  8  9 14 16 18]]
np.vstack((a, b))   # [[1 2 3] [4 5 6] [7 8 9] [2 4 6] [8 10 12] [14 16 18]]
np.concatenate((a, b), axis=1)   # same as hstack

p = np.array([[1, 2], [3, 4]]); q = np.array([[5, 6], [7, 8]])
np.dstack((p, q))   # [[[1 5] [2 6]] [[3 7] [4 8]]]  shape (2, 2, 2)

x = np.array([1, 2, 3]); y = np.array([4, 5, 6])
np.column_stack((x, y))   # [[1 4] [2 5] [3 6]]
np.vstack((x, y))         # [[1 2 3] [4 5 6]]` },
      { def: "Partitioning (splitting)", text: "**Dividing one array into several smaller sub-arrays** — the opposite of stacking." },
      { table: { head: ['Function', 'Splits by', 'Same as'], rows: [['**np.hsplit(a, N)**', 'Columns into N equal parts', 'split(a, N, axis=1)'], ['**np.vsplit(a, N)**', 'Rows into N equal parts', 'split(a, N, axis=0)'], ['**np.dsplit(a, N)**', 'Depth (3-D arrays)', 'split(a, N, axis=2)'], ['**np.split(a, N, axis=k)**', 'Any axis', '—']] } },
      { code: `a = np.arange(1, 10).reshape(3, 3)
np.hsplit(a, 3)     # [array([[1],[4],[7]]), array([[2],[5],[8]]), array([[3],[6],[9]])]
np.vsplit(a, 3)     # [array([[1,2,3]]), array([[4,5,6]]), array([[7,8,9]])]
np.split(a, 3, axis=1)   # same as hsplit` },
      { warn: 'Equal splitting fails if the dimension is not divisible by N (a 3×3 array cannot be hsplit into 2). Use np.array_split for unequal parts.' },
      { exam: 'Define stacking and splitting, list the five stacking functions and four splitting functions with direction and condition, and show code with output for hstack, vstack, dstack, hsplit, vsplit.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. Marks of Section A (shape 30×5) and Section B (shape 25×5) are in two arrays. Combine them into one array and then split the combined array into a theory part (first 3 columns) and a lab part (last 2 columns). (3M)** `allm = np.vstack((A, B))` → shape (55, 5) (same number of columns). `theory, lab = np.hsplit(allm, [3])` → shapes (55, 3) and (55, 2).' },
    ],
    terms: [['hstack', 'Join side by side.'], ['vstack', 'Join one below another.'], ['dstack', 'Join along depth.']],
    exam: 'Stacking (h, v, d, column, row) and splitting (h, v, d, split) with conditions and code.',
    revise: ['hstack: same rows → more columns', 'vstack: same columns → more rows', 'hsplit by columns, vsplit by rows'],
  },

  'fds.u3.dtype-views': {
    oneLine: 'astype() converts an array to another dtype and tolist() to a Python list. A view (view(), slicing) shares data with the original; a copy (copy()) has its own data; plain assignment just creates another name.',
    blocks: [
      { h: 'Changing the data type' },
      { def: "astype()", text: "**new_array = old_array.astype(new_dtype)** converts every element to another data type. The original is unchanged unless reassigned. Float → int **truncates** (3.9 → 3)." },
      { code: `import numpy as np
a = np.arange(1, 10, dtype=np.int64).reshape(3, 3)
print(a.dtype)              # int64
a = a.astype(float)
print(a.dtype)              # float64
print(a)                    # [[1. 2. 3.] [4. 5. 6.] [7. 8. 9.]]
np.array([3.9, -2.7]).astype(int)   # [ 3 -2]
b = np.arange(1, 10)
print(b.tolist())           # [1, 2, 3, 4, 5, 6, 7, 8, 9]  (a Python list)` },
      { h: 'Views and copies' },
      { def: "View", text: "A **new array object that shares the same data** (memory) as the original. Created by **a.view()** or basic slicing. Changing the view **changes the original**." },
      { def: "Copy", text: "A **new array with its own separate copy of the data**, created by **a.copy()**. Changes do **not** affect the original." },
      { table: { head: ['Feature', 'View', 'Copy'], rows: [['Memory', 'Shares the original data', 'Separate memory'], ['Effect of changes', 'Reflected in the original', 'Original unaffected'], ['Speed / space', 'Faster, no extra space', 'Slower, extra space'], ['Created by', 'view(), slicing, ravel()', 'copy(), flatten(), fancy/Boolean indexing']] } },
      { code: `a = np.array([10, 20, 30, 40, 50])
v = a.view(); v[0] = 100
print(a)            # [100  20  30  40  50]   original changed

a = np.array([10, 20, 30])
c = a.copy(); c[0] = 100
print(a, c)         # [10 20 30] [100 20 30] original unchanged

a = np.arange(1, 5).reshape(2, 2)
ref = a             # assignment: same object (no new array)
print(id(a) == id(ref))          # True
v = a.view(); print(np.shares_memory(a, v))   # True` },
      { warn: 'Assignment (b = a) does not create a view or a copy — both names refer to the same object.' },
      { exam: 'Explain astype() and tolist() with code; define view and copy, give the comparison table and the code showing that changing a view changes the original but changing a copy does not.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. What is printed? a = np.array([1, 2, 3]); b = a[0:2]; b[0] = 9; c = a.copy(); c[1] = 7; print(a) (2M)** b is a slice (view), so a becomes [9 2 3]; c is a copy, so a stays [9 2 3]. Output: **[9 2 3]**.' },
    ],
    terms: [['astype', 'Convert array dtype.'], ['View', 'Shares data with the original.'], ['Copy', 'Independent data.']],
    exam: 'astype and tolist; views vs copies with code and table.',
    revise: ['astype(float); float → int truncates', 'View shares memory, copy does not', 'Slicing = view; copy() = copy'],
  },

  'fds.u3.slicing-indexing': {
    oneLine: 'Slicing a[start:stop:step] selects ranges (stop excluded, negatives count from the end) and returns a view; Boolean indexing a[a > 30] filters by a condition; fancy indexing a[[1, 3]] selects by a list of indices.',
    blocks: [
      { def: "Slicing", text: "Selecting a **portion of an array using a range of indices**: **a[start:stop:step]**. Start is included, **stop is excluded**, step is the increment. Negative indices count from the end (−1 = last). Basic slicing returns a **view**." },
      { img: 'fds-indexing' },
      { code: `import numpy as np
a = np.arange(10)          # [0 1 2 3 4 5 6 7 8 9]
a[3:6]                     # [3 4 5]
a[3:]                      # [3 4 5 6 7 8 9]
a[-3:]                     # [7 8 9]
a[2:7:2]                   # [2 4 6]
a[::-1]                    # [9 8 ... 0]  reversed` },
      { h: '2-D slicing' },
      'Syntax **a[row_start:row_stop, col_start:col_stop]**; the two ranges apply independently.',
      { code: `a = np.array([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]])
a[0:2, 1:3]     # [[2 3] [6 7]]
a[1]            # second row  [5 6 7 8]
a[:, 2]         # third column [3 7 11]` },
      { h: 'Boolean indexing' },
      { def: "Boolean indexing", text: "Selecting elements that **satisfy a condition**. The condition creates a **mask** of True/False; only elements where the mask is True are returned (as a copy)." },
      { code: `a = np.arange(21, 41, 2)    # [21 23 25 27 29 31 33 35 37 39]
mask = a > 30               # [False ... True True True True True]
a[a > 30]                   # [31 33 35 37 39]
a[(a > 25) & (a < 35)]      # [27 29 31 33]   use & and |, not and/or` },
      { h: 'Fancy indexing' },
      { def: "Fancy indexing", text: "Selecting elements or rows by passing **an array/list of integer indices**. Supports non-contiguous, reordered or repeated positions; returns a copy." },
      { code: `a = np.arange(1, 21).reshape(5, 4)
a[[1, 2]]       # rows 1 and 2: [[5 6 7 8] [9 10 11 12]]
a[[2, 3]]       # [[9 10 11 12] [13 14 15 16]]
a[[0, 2], [1, 3]]   # elements (0,1) and (2,3): [2 12]` },
      { table: { head: ['', 'Basic slicing', 'Boolean indexing', 'Fancy indexing'], rows: [['Uses', 'Range of positions', 'True/False mask', 'List of integer indices'], ['Returns', 'View', 'Copy', 'Copy'], ['Example', 'a[2:5]', 'a[a > 30]', 'a[[1, 3]]']] } },
      { h: 'Class Test I, question 7(b)' },
      'Question: Given A = np.array([[10, 20, 30], [40, 50, 60], [70, 80, 90]]), write NumPy statements to obtain the second row, the third column, the sub-array [[50, 60], [80, 90]], and all elements greater than 50. (3M)',
      { code: `import numpy as np
A = np.array([[10, 20, 30],
              [40, 50, 60],
              [70, 80, 90]])
print(A[1])          # second row          -> [40 50 60]
print(A[:, 2])       # third column        -> [30 60 90]
print(A[1:, 1:])     # sub-array           -> [[50 60] [80 90]]
print(A[A > 50])     # elements > 50       -> [60 70 80 90]` },
      'Explanation: indices start at 0, so the second row is index 1 and the third column is index 2; `A[1:, 1:]` takes rows 1–2 and columns 1–2; `A > 50` creates a Boolean mask and `A[mask]` returns the matching elements as a 1-D array.',
      { exam: 'Give the slicing syntax with start/stop/step rules, 1-D and 2-D examples, then Boolean and fancy indexing with code, and the comparison table.' },
    ],
    terms: [['Slice', 'a[start:stop:step]; stop excluded.'], ['Mask', 'Boolean array used to filter.'], ['Fancy indexing', 'Selecting by a list of indices.']],
    exam: 'Explain slicing, Boolean and fancy indexing with code; solve the 3×3 array question.',
    revise: ['a[1] row, a[:, 2] column, a[1:, 1:] sub-array', 'a[a > 50] Boolean', 'a[[1, 3]] fancy', 'Slicing = view, others = copy'],
  },

  'fds.u3.broadcasting': {
    oneLine: 'Broadcasting lets NumPy do element-wise arithmetic on arrays of different but compatible shapes (a scalar or smaller array is stretched), so code is vectorised without loops.',
    blocks: [
      { def: "Broadcasting", text: "The ability of NumPy to perform **element-wise arithmetic on arrays of different shapes**, provided the shapes are **compatible**. The smaller array (or scalar) is conceptually **stretched** to match the larger one, without copying data. It enables **vectorisation** — arithmetic without explicit Python loops." },
      { img: 'fds-broadcast' },
      { h: 'Broadcasting rules' },
      { steps: ['Compare shapes from the **rightmost** dimension; missing leading dimensions are treated as 1.', 'Two dimensions are compatible if they are **equal** or **one of them is 1**.', 'The result takes the larger size in each dimension; otherwise NumPy raises a **ValueError**.'] },
      { table: { head: ['Shapes', 'Result'], rows: [['(2, 3) and scalar', '(2, 3) — scalar applied to every element'], ['(2, 3) and (3,)', '(2, 3) — vector added to each row'], ['(2, 1) and (1, 3)', '(2, 3) — both expand'], ['(3,) and (3,)', '(3,) — equal shapes, element-wise'], ['(2, 3) and (2,)', '**Error** — last dimensions 3 and 2']] } },
      { code: `import numpy as np
a = np.arange(1, 5).reshape(2, 2)   # [[1 2] [3 4]]
b = np.arange(5, 9).reshape(2, 2)   # [[5 6] [7 8]]
a + b                 # [[ 6  8] [10 12]]
a * b                 # [[ 5 12] [21 32]]   element-wise, not matrix product
a + 5                 # [[6 7] [8 9]]       scalar broadcast
a * 5                 # [[ 5 10] [15 20]]
a + np.array([10, 20])   # [[11 22] [13 24]]  row vector added to each row
a @ b                 # matrix multiplication [[19 22] [43 50]]` },
      { h: 'Class Test I, question 3' },
      'Question: For A = np.array([10, 20, 30]) and B = np.array([1, 2, 3]), determine the output of A + B and state the NumPy concept involved. (2M)',
      { code: `A = np.array([10, 20, 30])
B = np.array([1, 2, 3])
print(A + B)     # [11 22 33]` },
      '**Output: [11 22 33]**. Concept: **vectorised element-wise arithmetic (broadcasting)** — NumPy adds corresponding elements (10 + 1, 20 + 2, 30 + 3) in one operation without a loop; here both shapes are (3,), so they are compatible directly. If B were a scalar (A + 1), it would be broadcast to every element.',
      { exam: 'Define broadcasting, state the three rules, give the compatibility table and code for scalar, equal-shape and vector broadcasting; mention that a * b is element-wise and a @ b is matrix multiplication.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. marks is a (4, 3) array (4 students × 3 subjects) and max_marks = np.array([100, 50, 25]). Write one statement to convert all marks to percentages and explain the concept. (2M)** `pct = marks / max_marks * 100`. The (3,) array is broadcast across all 4 rows, so each column is divided by its maximum without a loop.' },
    ],
    terms: [['Broadcasting', 'Element-wise operations on compatible different shapes.'], ['Vectorisation', 'Whole-array operations without loops.']],
    exam: 'Define broadcasting, its rules and examples; answer A + B = [11 22 33].',
    revise: ['Compare from the right: equal or 1', 'Scalar, row vector, column vector broadcast', 'a * b element-wise; a @ b matrix'],
  },

  'fds.u3.dataframes': {
    oneLine: 'pandas is Python’s data-analysis library; a DataFrame is a 2-D labelled table (row index + named columns, columns of different types) created from a dict of lists, a list of dicts, a list of tuples or a CSV file.',
    blocks: [
      { def: "pandas", text: "A Python library for **data analysis and manipulation**. It works with spreadsheet, CSV and database data; supports numbers, strings, dates and time series; and provides two main structures: **Series** (1-D) and **DataFrame** (2-D). It handles missing values, grouping, merging and statistics (mean, max, min)." },
      { def: "DataFrame", text: "A **two-dimensional, labelled, tabular data structure** with a **row index** and **named columns**, where different columns can have **different data types** (like a spreadsheet or SQL table)." },
      { h: 'Ways to create a DataFrame' },
      { code: `import pandas as pd
empty = pd.DataFrame()                        # 1. empty DataFrame

data = {"Name": ["Vijay", "Sundar", "Satyam", "Indira"],     # 2. dict of lists
        "Age":  [23, 45, 46, 52]}
df = pd.DataFrame(data)
print(df.head())                              # first 5 rows

rows = [{"Name": "Vijay", "Age": 23},          # 3. list of dicts (each dict = row)
        {"Name": "Sundar", "Age": 25}]
df2 = pd.DataFrame(rows, columns=["Name", "Age"])

tup = [("Vijay", 23), ("Sundar", 35)]          # 4. list of tuples
df3 = pd.DataFrame(tup, columns=["Name", "Age"])

df4 = pd.read_csv("WHO_first9cols.csv")        # 5. from a CSV file` },
      { table: { head: ['Index', 'Name', 'Age'], rows: [['0', 'Vijay', '23'], ['1', 'Sundar', '45'], ['2', 'Satyam', '46'], ['3', 'Indira', '52']] } },
      { h: 'Inspecting a DataFrame' },
      { table: { head: ['Command', 'Gives'], rows: [['df.head(n) / df.tail(n)', 'First / last n rows'], ['df.shape', '(rows, columns), e.g. (202, 9)'], ['df.columns', 'Column names'], ['df.dtypes', 'Data type of each column'], ['df.info()', 'Non-null counts and types'], ['df["Age"]', 'One column as a Series'], ['df[["Name", "Age"]]', 'Several columns as a DataFrame'], ['df.loc[0] / df.iloc[0]', 'Row by label / by position']] } },
      { exam: 'Define pandas and DataFrame, list its features, write code for at least three creation methods with the output table, and the inspection commands.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. Write pandas code to create a DataFrame of three products with price and stock, and display products costing more than 500. (3M)** `df = pd.DataFrame({"Product": ["Pen", "Bag", "Shoe"], "Price": [20, 800, 1500], "Stock": [100, 15, 8]})` then `print(df[df["Price"] > 500])` → Bag and Shoe rows.' },
    ],
    terms: [['DataFrame', '2-D labelled table.'], ['Index', 'Row labels of a Series/DataFrame.']],
    exam: 'Define DataFrame and create it from a dict, list of dicts, list of tuples and CSV.',
    revise: ['Series 1-D, DataFrame 2-D', 'pd.DataFrame(dict) / list of dicts / tuples', 'head, shape, columns, dtypes, info'],
  },

  'fds.u3.series': {
    oneLine: 'A pandas Series is a one-dimensional labelled array (index + values), created from a dict, a NumPy array, a list or a scalar; each DataFrame column is a Series.',
    blocks: [
      { def: "Series", text: "A **one-dimensional labelled array** — like a single spreadsheet column — consisting of **index labels and values**. It can hold numbers, strings, dates or objects. Every column of a DataFrame is a Series." },
      { code: `import pandas as pd, numpy as np
s1 = pd.Series({0: "Ajay", 1: "Jay", 2: "Vijay"})    # from dict: keys -> index
s2 = pd.Series(np.array([51, 65, 48, 59, 68]))      # from array: index 0..4
s3 = pd.Series(10, index=[0, 1, 2, 3, 4, 5])        # scalar repeated
s4 = pd.Series([1, 2, 3], index=["a", "b", "c"])    # list with custom labels
print(s4["b"], s4.values, s4.index)` },
      { table: { head: ['Input', 'Index', 'Values'], rows: [['dict', 'Dictionary keys', 'Dictionary values'], ['array / list', '0, 1, 2 … (unless index given)', 'The elements'], ['scalar + index', 'Given index', 'Same value repeated']] } },
      { h: 'Reading a CSV and getting a Series' },
      { code: `df = pd.read_csv("WHO_first9cols.csv")
print(df.shape)                # (202, 9)
country = df["Country"]
print(type(country))           # <class 'pandas.core.series.Series'>` },
      { table: { head: ['Feature', 'Series', 'DataFrame'], rows: [['Dimension', '1-D', '2-D'], ['Labels', 'Index only', 'Row index and column names'], ['Data', 'One labelled sequence', 'Several columns, possibly different dtypes'], ['Selection', 'df["Country"]', 'df[["Country"]]']] } },
      { h: 'Creating a Series and a DataFrame (Class Test II, question 1)' },
      'Question: Write Python code to create a pandas Series object and a DataFrame. (2M)',
      { code: `import pandas as pd

# Series: marks of 4 students with names as index
marks = pd.Series([85, 92, 78, 88], index=["Ravi", "Priya", "Rahul", "Anu"])
print(marks)
# Ravi     85
# Priya    92
# Rahul    78
# Anu      88
# dtype: int64

# DataFrame: student details from a dictionary of lists
df = pd.DataFrame({"Name": ["Ravi", "Priya", "Rahul"],
                   "Branch": ["CSE", "IT", "CSE"],
                   "Marks": [85, 92, 78]})
print(df)
#     Name Branch  Marks
# 0   Ravi    CSE     85
# 1  Priya     IT     92
# 2  Rahul    CSE     78` },
      { exam: 'Define Series, show creation from dict, array, scalar and list with the resulting index, then compare Series with DataFrame. For a 2-mark "write code" question, give one Series and one DataFrame example with the printed output.' },
    ],
    terms: [['Series', '1-D labelled array.'], ['Index', 'Labels of the values.']],
    exam: 'Define Series, create it in different ways, and compare with DataFrame.',
    revise: ['pd.Series(data, index=…)', 'dict keys → index; scalar repeats', 'df["col"] is a Series'],
  },

  'fds.u3.quandl': {
    oneLine: 'Quandl is a platform of financial, economic and alternative datasets; the data is loaded into pandas (read_csv) and queried by selecting columns and filtering rows with conditions.',
    blocks: [
      { def: "Quandl", text: "A **data platform that provides financial, economic and commercial (alternative) datasets** — stock prices, interest rates, commodities, sunspot counts — for analysis. Data can be downloaded as CSV or accessed through its API and loaded into pandas." },
      { h: 'Steps to read and query Quandl data' },
      { steps: ['Obtain the dataset (download the CSV, or call the API with the dataset code and an API key).', 'Load it into a DataFrame with **pd.read_csv()**.', 'Inspect the first records with **head()**, check **shape** and **dtypes**.', '**Query**: select columns, or filter rows with Boolean conditions.'] },
      { code: `import pandas as pd
sunspots = pd.read_csv("daily_sunspots_time_series_1850-01_2026-04.csv")
print(sunspots.head())                         # date, year, month, day, counts, std, ...

cols = sunspots[["date", "year", "counts"]]    # select columns
print(cols.head())

y1850 = sunspots[sunspots["year"] == 1850]     # rows for one year
print(y1850.head())

high = sunspots[sunspots["counts"] > 200]      # rows where counts > 200
print(high.head())                             # counts 253, 217, 203, 270, 247

both = sunspots[(sunspots.year == 1850) & (sunspots.counts > 200)]   # combine with &` },
      { table: { head: ['date', 'year', 'counts'], rows: [['1850-01-01', '1850', '253'], ['1850-01-02', '1850', '162'], ['1850-01-03', '1850', '217'], ['1850-01-04', '1850', '99'], ['1850-01-05', '1850', '108']] } },
      { note: 'With the quandl package: `import quandl; df = quandl.get("DATASET/CODE", api_key="...")` returns a DataFrame directly (supporting point; the lecture uses a downloaded CSV).' },
      { tip: 'Selecting columns keeps all rows; a row condition keeps only matching rows with their original index.' },
      { exam: 'Define Quandl, give the four steps, and write code to load the CSV, select columns, and filter rows by one and by two conditions.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. A stock-price CSV has columns Date, Open, Close, Volume. Write pandas code to show only Date and Close, and the days when Volume exceeded 1 million. (3M)** `df = pd.read_csv("stock.csv")`; `df[["Date", "Close"]]`; `df[df["Volume"] > 1_000_000]`.' },
    ],
    terms: [['Quandl', 'Platform for financial and economic datasets.'], ['Query', 'Selecting columns or filtering rows.']],
    exam: 'Explain Quandl and write pandas code to read and query its data.',
    revise: ['read_csv → head → select columns → filter rows', 'df[df.col > value]', 'Combine conditions with &, |'],
  },

  'fds.u3.describe': {
    oneLine: 'describe() gives count, mean, std, min, quartiles and max of numeric columns; count, sum, mean, median, mode, min, max, std, var, quantile, skew and kurt summarise a DataFrame column-wise, skipping missing values.',
    blocks: [
      { def: "Describing a DataFrame", text: "Using pandas’ **built-in descriptive-statistics methods** to summarise central tendency, spread, shape and number of valid values of each column. They work **column-wise** and **skip missing values (NaN)**." },
      { table: { head: ['Method', 'Meaning'], rows: [['**describe()**', 'count, mean, std, min, 25 %, 50 %, 75 %, max of numeric columns'], ['count()', 'Non-null values per column'], ['sum()', 'Total'], ['mean() / median()', 'Average / middle value'], ['mode()', 'Most frequent value(s)'], ['min() / max()', 'Smallest / largest'], ['std() / var()', 'Sample standard deviation / variance (n − 1)'], ['quantile(q)', 'Value at quantile q, e.g. 0.25'], ['skew() / kurt()', 'Skewness / excess kurtosis']] } },
      { code: `import pandas as pd
df = pd.read_csv("WHO_first9cols.csv")
print(df.describe())
print(df.count())                       # compare with 202 to find missing values
print(df.median(numeric_only=True))     # CountryID 101.5, literacy 86.5, ...
print(df.std(numeric_only=True))` },
      { h: 'Small worked example' },
      { code: `import numpy as np
s = pd.Series([2, 4, 4, 6, np.nan])
s.count(), s.sum(), s.mean(), s.median()   # 4  16.0  4.0  4.0
s.mode().tolist(), s.min(), s.max()        # [4.0]  2.0  6.0
s.var(), s.std()                           # 2.667  1.633` },
      'Variance = Σ(x − x̄)²/(n − 1) = (4 + 0 + 0 + 4)/3 = 8/3 = 2.667; the NaN is excluded (count = 4).',
      { table: { head: ['Statistic', 'Communication score', 'Quantitative score'], rows: [['count', '5', '5'], ['mean', '37.2', '40.2'], ['std', '8.32', '5.85'], ['min', '23', '32'], ['25 %', '39', '38'], ['50 %', '39', '41'], ['75 %', '40', '42'], ['max', '45', '48']] } },
      { exam: 'Define describing a DataFrame, give the methods table, show describe() output for a small dataset, and explain each row (count, mean, std, min, quartiles, max).' },
      { h: 'Class-test-style practice' },
      { example: '**Q. df.describe() on salary shows count 95 while the file has 100 rows, mean 52,000 and 50 % = 45,000. What do you conclude? (2M)** Five salaries are missing (count excludes NaN). Mean > median → salary is right-skewed (a few high salaries).' },
    ],
    terms: [['describe()', 'Summary statistics of numeric columns.'], ['numeric_only', 'Ignore text columns in statistics.']],
    exam: 'List pandas descriptive methods and interpret describe() output.',
    revise: ['describe: count, mean, std, min, 25/50/75 %, max', 'NaN skipped', 'std/var use n − 1'],
  },

  'fds.u3.group-join': {
    oneLine: 'groupby() follows split–apply–combine to summarise each group (mean salary per department); pd.merge() joins DataFrames on a common key with inner, outer, left or right joins.',
    blocks: [
      { def: "Grouping", text: "An aggregation operation that **organises rows with the same key value into groups and computes a summary for each group**. It follows **split–apply–combine**." },
      { img: 'fds-groupby' },
      { steps: ['**Split** the rows into groups by a key (e.g. Continent, Department).', '**Apply** an aggregation to each group: mean(), sum(), count(), min(), max().', '**Combine** the results into a Series/DataFrame indexed by the group key.'] },
      { code: `import pandas as pd
df = pd.read_csv("WHO_first9cols.csv")
means = df.groupby("Continent").mean(numeric_only=True)
print(means["Adult literacy rate (%)"])   # 1: 76.90, 2: 97.91, 3: 61.69, ...
df.groupby("Continent")["Population (in thousands) total"].sum()
df.groupby("Dept").agg({"Salary": ["mean", "max"], "Emp id": "count"})` },
      { def: "Joining (merging)", text: "**Combining records from two DataFrames based on a common key**, like SQL joins: **pd.merge(left, right, on=key, how=type)**." },
      { table: { head: ['how', 'Keeps', 'Keys in example'], rows: [['**inner**', 'Only keys present in both (intersection)', '5, 9'], ['**outer**', 'All keys from both (union); NaN where missing', '3, 5, 7, 9'], ['**left**', 'All keys of the left table', '5, 3, 9'], ['**right**', 'All keys of the right table', '5, 9, 7']] } },
      { code: `dest = pd.DataFrame({"EmpNr": [5, 3, 9], "Dest": ["The Hague", "Amsterdam", "Rotterdam"]})
tips = pd.DataFrame({"EmpNr": [5, 9, 7], "Amount": [10, 5, 2.5]})
pd.merge(dest, tips, on="EmpNr", how="inner")   # EmpNr 5, 9
pd.merge(dest, tips, on="EmpNr", how="outer")   # 3 (Amount NaN), 5, 7 (Dest NaN), 9` },
      { img: 'fds-inner' },
      { img: 'fds-outer' },
      { h: 'Class Test II, question 4(a): DataFrames A (Dept, Emp id, Salary) and B (Emp id, Name, Experience)' },
      'Question: Write pandas code (i) to group the data by Department and calculate the average salary, (ii) to join the two DataFrames using the common column Emp id, (iii) to identify the missing values and replace them with the mean of the same column. (3M)',
      { table: { head: ['Dept', 'Emp id', 'Salary', '', 'Emp id', 'Name', 'Experience'], rows: [['Accounts', '1', '30000', '', '1', 'Surya', '2'], ['Sales', '2', '40000', '', '2', 'Arha', '3'], ['Accounts', '3', '35000', '', '3', 'Syam', 'NaN'], ['Sales', '4', '45000', '', '4', 'Radha', '3'], ['HR', '5', '46000', '', '5', 'John', '4']] } },
      { code: `import pandas as pd
import numpy as np
A = pd.DataFrame({"Dept": ["Accounts", "Sales", "Accounts", "Sales", "HR"],
                  "Emp id": [1, 2, 3, 4, 5],
                  "Salary": [30000, 40000, 35000, 45000, 46000]})
B = pd.DataFrame({"Emp id": [1, 2, 3, 4, 5],
                  "Name": ["Surya", "Arha", "Syam", "Radha", "John"],
                  "Experience": [2, 3, np.nan, 3, 4]})

# (i) average salary per department
print(A.groupby("Dept")["Salary"].mean())
# Accounts    32500.0
# HR          46000.0
# Sales       42500.0

# (ii) join on the common column
merged = pd.merge(A, B, on="Emp id", how="inner")
print(merged)

# (iii) find and fill missing values with the column mean
print(merged.isnull().sum())                 # Experience: 1
merged["Experience"] = merged["Experience"].fillna(merged["Experience"].mean())
print(merged)                                # Syam's Experience = (2+3+3+4)/4 = 3.0` },
      'Results: (i) Accounts = (30000 + 35000)/2 = **32,500**, HR = **46,000**, Sales = (40000 + 45000)/2 = **42,500**. (ii) The merged table has Dept, Emp id, Salary, Name, Experience for all 5 employees. (iii) The only missing value is Syam’s Experience; the mean of the other values is 12/4 = **3**, so it is filled with 3.0.',
      { exam: 'Explain split–apply–combine with groupby code and output, then pd.merge with the four join types (table of kept keys) and code; for a scenario, write the code and show the computed output.' },
    ],
    terms: [['Split–apply–combine', 'Group, aggregate each group, combine results.'], ['Inner join', 'Keys in both tables.'], ['Outer join', 'Keys in either table.']],
    exam: 'groupby (split–apply–combine) and merge (inner, outer, left, right) with code; solve the DataFrame A/B question.',
    revise: ['df.groupby("Dept")["Salary"].mean()', 'pd.merge(A, B, on="Emp id", how="inner")', 'fillna(col.mean())'],
  },

  'fds.u3.missing-pandas': {
    oneLine: 'Missing values appear as NaN; detect them with isnull().sum() or info(), remove them with dropna(), or replace them with fillna() using a constant, the mean or the median.',
    blocks: [
      { def: "Missing values", text: "Absent or unavailable observations, shown as **NaN (Not a Number)** in pandas. Real-world data is incomplete or noisy, so missing values must be **detected and then removed or replaced** before analysis." },
      { h: '1. Detecting missing values' },
      { code: `import pandas as pd
df = pd.read_csv("WHO_first9cols.csv")
print(df.isnull().sum())        # missing count per column
print(pd.isnull(df).sum())      # same
df.info()                       # non-null count per column` },
      { table: { head: ['Column', 'Non-null', 'Missing'], rows: [['Country / CountryID / Continent', '202', '0'], ['Adolescent fertility rate', '177', '25'], ['Adult literacy rate', '131', '71'], ['GNI per capita', '178', '24'], ['Population', '189', '13']] } },
      { h: '2. Dropping missing values' },
      { code: `df.dropna(inplace=True)       # remove rows with any NaN
print(df.shape)               # (118, 9)
df.dropna(subset=["Adult literacy rate (%)"])   # only check one column
df.dropna(axis=1)             # drop columns instead of rows` },
      'Use when only a few rows are missing; otherwise many records are lost (202 → 118 here) and results can become biased.',
      { h: '3. Filling missing values' },
      { code: `df = pd.read_csv("WHO_first9cols.csv")
df.fillna(0, inplace=True)                 # constant (202 non-null everywhere)
c = "Adult literacy rate (%)"
df[c] = df[c].fillna(df[c].mean())         # mean
df[c] = df[c].fillna(df[c].median())       # median (better with outliers)
df["Continent"] = df["Continent"].fillna(df["Continent"].mode()[0])   # mode for categories` },
      { compare: [
        { title: 'dropna()', items: ['Removes rows/columns', 'Reduces data size', 'Good when few values missing', 'May introduce bias'] },
        { title: 'fillna()', items: ['Keeps all rows', 'Replaces NaN with a value', 'Mean/median for numbers, mode for categories', 'Estimated values may hide variation'] },
      ] },
      { exam: 'Define missing values, show detection (isnull().sum(), info()), dropping (dropna with inplace, subset, axis) and filling (fillna with 0, mean, median, mode) with code, then compare dropna and fillna.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. A marks DataFrame has NaN in Maths for 3 of 60 students and NaN in Gender for 2 students. Write code to handle both and justify. (3M)** `df["Maths"] = df["Maths"].fillna(df["Maths"].median())` (numeric; median is robust to outliers); `df["Gender"] = df["Gender"].fillna(df["Gender"].mode()[0])` (categorical → mode). Rows are kept because only a few values are missing.' },
    ],
    terms: [['NaN', 'Not a Number — missing value marker.'], ['dropna', 'Remove missing values.'], ['fillna', 'Replace missing values.']],
    exam: 'Detect, drop and fill missing values in pandas with code.',
    revise: ['isnull().sum(), info()', 'dropna(inplace=True)', 'fillna(0 / mean / median / mode)'],
  },

  'fds.u3.pivot': {
    oneLine: 'A pivot table summarises data by grouping on row and column categories and aggregating a value: pd.pivot_table(data, values, index, columns, aggfunc).',
    blocks: [
      { def: "Pivot table", text: "A **summary table that groups data by one or more categories and aggregates a numeric value** into a new arrangement of rows and columns (like an Excel pivot table)." },
      { table: { head: ['Parameter', 'Purpose'], rows: [['data', 'Source DataFrame'], ['values', 'Column to aggregate'], ['index', 'Column(s) forming the rows'], ['columns', 'Column(s) forming the columns'], ['aggfunc', '"mean" (default), "sum", "count", "max", …'], ['fill_value', 'Value to show instead of NaN']] } },
      { h: 'Example: average marks by department and gender' },
      { code: `import pandas as pd
df = pd.DataFrame({"Student": ["A", "B", "C", "D", "E", "F"],
                   "Department": ["CSE", "CSE", "ECE", "ECE", "CSE", "ECE"],
                   "Gender": ["Male", "Female", "Male", "Female", "Female", "Male"],
                   "Marks": [80, 90, 75, 85, 95, 70]})
pivot = pd.pivot_table(df, values="Marks", index="Department",
                       columns="Gender", aggfunc="mean")
print(pivot)` },
      { img: 'fds-pivot' },
      { steps: ['Group by each (Department, Gender) pair.', 'Aggregate: CSE female = (90 + 95)/2 = 92.5; CSE male = 80; ECE female = 85; ECE male = (75 + 70)/2 = 72.5.', 'Show Department as rows and Gender as columns.'] },
      { h: 'Example: purchase.csv' },
      { code: `purchase = pd.read_csv("purchase.csv")     # Weather, Food, Price, Number
pd.pivot_table(purchase, values="Number", index=["Weather"],
               columns=["Food"], aggfunc="sum")
# Food     chocolate  icecream  soup
# cold          NaN      16.0   16.0
# hot           8.0       8.0    8.0` },
      'NaN appears because cold-chocolate has no records; `fill_value=0` displays 0 instead.',
      { h: 'Class Test II, question 4(b): average salary per department (DataFrame A)' },
      'Question: Write pandas code to create a pivot table that displays the average salary of employees in each department (use DataFrame A). (4M)',
      { code: `import pandas as pd
A = pd.DataFrame({"Dept": ["Accounts", "Sales", "Accounts", "Sales", "HR"],
                  "Emp id": [1, 2, 3, 4, 5],
                  "Salary": [30000, 40000, 35000, 45000, 46000]})

pivot = pd.pivot_table(A, values="Salary", index="Dept", aggfunc="mean")
print(pivot)
#            Salary
# Dept
# Accounts  32500.0
# HR        46000.0
# Sales     42500.0` },
      'Working: values = Salary (what to average), index = Dept (one row per department), aggfunc = "mean". Accounts = (30000 + 35000)/2 = 32,500; HR = 46,000; Sales = (40000 + 45000)/2 = 42,500. Adding `aggfunc=["mean", "count"]` would also show how many employees are in each department.',
      { compare: [
        { title: 'groupby()', items: ['Groups by keys and aggregates', 'Result is a long Series/DataFrame', 'df.groupby("Dept")["Salary"].mean()'] },
        { title: 'pivot_table()', items: ['Groups by row and column keys', 'Result is a 2-D cross table', 'Handles two categories at once (Dept × Gender)'] },
      ] },
      { exam: 'Define a pivot table, list the parameters, write the department × gender code and show the computed table, then answer any scenario with values/index/columns/aggfunc clearly labelled.' },
    ],
    terms: [['Pivot table', 'Cross-tab summary of a value by categories.'], ['aggfunc', 'Aggregation function used.']],
    exam: 'pd.pivot_table with parameters and worked output; compare with groupby.',
    revise: ['pivot_table(df, values, index, columns, aggfunc)', 'Dept × Gender example: 92.5, 80, 85, 72.5', 'Average salary: 32,500 / 46,000 / 42,500'],
  },

  'fds.u3.dates': {
    oneLine: 'pandas handles dates with datetime objects: date_range() generates sequences, to_datetime() converts strings, and the .dt accessor extracts parts and supports date arithmetic and filtering.',
    blocks: [
      { def: "Dealing with dates", text: "pandas represents dates and times as **datetime64** values and **DatetimeIndex**, which allows creating date sequences, converting text to dates, extracting year/month/day, computing differences and filtering by date — the basis of **time-series analysis**." },
      { h: '1. Generating dates with date_range()' },
      { code: `import pandas as pd
dates = pd.date_range("2000-01-01", periods=45, freq="D")   # daily
print(dates[0], dates[-1])    # 2000-01-01  2000-02-14  (31 + 14 = 45 dates)
pd.date_range("2026-01-01", periods=12, freq="MS")           # month starts` },
      { table: { head: ['freq', 'Meaning'], rows: [['D', 'Daily'], ['W', 'Weekly'], ['M / ME', 'Month end'], ['MS', 'Month start'], ['H', 'Hourly'], ['Y', 'Yearly']] } },
      { h: '2. Converting strings with to_datetime()' },
      { code: `df = pd.DataFrame({"Name": ["A", "B", "C"],
                   "Date": ["2026-01-10", "2026-02-15", "2026-03-20"]})
df["Date"] = pd.to_datetime(df["Date"])          # object -> datetime64[ns]
pd.to_datetime(["20260101", "20260102"], format="%Y%m%d")
pd.to_datetime("10/03/2026", dayfirst=True)      # 10 March 2026` },
      'Format codes: %Y four-digit year, %m month, %d day, %H hour, %M minute.',
      { h: '3. Using dates' },
      { code: `df["Year"] = df["Date"].dt.year
df["Month"] = df["Date"].dt.month
df["Weekday"] = df["Date"].dt.day_name()
df["Days_since"] = (pd.Timestamp("2026-04-01") - df["Date"]).dt.days
df[df["Date"] >= "2026-02-01"]                    # filter by date
df.set_index("Date").resample("M").sum()          # monthly totals (time series)` },
      { exam: 'Explain why date handling matters, then date_range (start, periods, freq), to_datetime (with format), the .dt accessor and date filtering, each with code and output.' },
      { h: 'Class-test-style practice' },
      { example: '**Q. A sales CSV stores Date as text "DD-MM-YYYY". Write code to convert it, add a Month column and find total sales per month. (3M)** `df["Date"] = pd.to_datetime(df["Date"], format="%d-%m-%Y")`; `df["Month"] = df["Date"].dt.month`; `df.groupby("Month")["Sales"].sum()`.' },
    ],
    terms: [['DatetimeIndex', 'Index of datetime values.'], ['to_datetime', 'Convert text to datetime.'], ['.dt accessor', 'Extract parts of datetime columns.']],
    exam: 'date_range, to_datetime, the .dt accessor and filtering by dates with code.',
    revise: ['date_range(start, periods, freq)', 'to_datetime(col, format="%Y-%m-%d")', '.dt.year / .dt.month / .dt.day_name()'],
  },
}
