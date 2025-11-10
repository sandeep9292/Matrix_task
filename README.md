# Matrix Operations – Node.js Implementation

This project is a Node.js–based implementation of matrix operations such as **addition**, **multiplication**, **inversion (transpose)**, and **flattening**, designed as a lightweight alternative to a Go solution.

---

## 🧩 Project Overview

The program accepts an input CSV file (`matrix.csv`) representing a **square matrix** —  
that is, a matrix where the **number of rows equals the number of columns**.

Each value in the CSV must be an **integer**, and there should be **no header row**.

### Example (Valid 2×2 Matrix)
```csv
1,2
3,4
```

---

## ⚙️ Environment

| Tool | Version |
|------|----------|
| Node.js | v24.5.0 |
| npm | 11.5.1 |

---

## 📁 Project Structure

```
src/
 ├── service.js     # Starts the HTTP server and handles /echo route
 └── matrix.js      # Core logic for matrix operations

tests/
 ├── addMatrix.test.js
 ├── multiplyMatrix.test.js
 ├── invertMatrix.test.js
 └── flattedMatrix.test.js
```

---

## 🚀 Running the Project

### 1. Install Dependencies
```bash
npm install
```
This installs all required packages and creates the `node_modules` folder.

### 2. Run the Test Suite
```bash
npm test
```
This executes all unit tests located in the `/tests` directory.

---

## 📤 Running the Server & Sending Input

Start the server (it runs on **port 8080**):
```bash
node start
```

Then, send a CSV file using `curl`:
```bash
curl -F 'file=@./matrix.csv' "http://localhost:8080/echo"
```

This endpoint performs:
1. **Validation** – Ensures it’s a square integer matrix.
2. **Summation** – Adds all integers.
3. **Multiplication** – Multiplies all integers.
4. **Inversion** – Transposes the matrix.
5. **Flattening** – Converts matrix to a single comma-separated string.
6. **Echo** – Returns the original matrix (and logs all computed results).

---

## 🧪 Test Output

All test cases are included for:
- `addMatrix`
- `multiplyMatrix`
- `invertMatrix`
- `flattedMatrix`

Sample output and test report images are attached for reference.

---

## 📝 Notes
- Implemented in **Node.js** (JavaScript framework).
- Rewritten from an original Go solution.
- Uses native **Node 18+ built-in test runner** (`node:test`).

---

### 🧠 Example Successful Run

```bash
curl -F 'file=@./matrix.csv' "http://localhost:8080/echo"
```

**Example Output:**
```
Echo:
1,2
3,4

Sum of Matrix: 10
Multiply of Matrix: 24
Inverted Matrix:
1,3
2,4

Flatted Matrix: 1,2,3,4
```

---

