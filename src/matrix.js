export function addMatrix(records) {
  try {
    let sum = 0;
    if (!Array.isArray(records)) {
      throw new Error("Matrix must be an array of rows");
    }

    if (records.length == 0) {
      return "invalid";
    }
    for (let i = 0; i < records.length; i++) {
      for (let j = 0; j < records[i].length; j++) {
        const value = records[i][j];

        if (typeof value === "string" && value.trim() === "") {
          throw new Error(`Invalid value at [${i}][${j}]: blank or whitespace`);
        }

        const num = Number(value);

        // Should accept only integer otherwise thrown an error
        if (!Number.isInteger(num)) {
          throw new Error(`Invalid value at [${i}][${j}]:${value}`);
        }
        sum += num;
      }
    }
    return sum;
  } catch (error) {
    throw error;
  }
}

export function multiplyMatrix(records) {
  try {
    // checking if its an Array
    if (!Array.isArray(records)) {
      throw new Error("Matrix must be an array of rows");
    }

    if (records.length === 0) {
      return "matrix is empty";
    }

    let multiply = 1;

    for (let i = 0; i < records.length; i++) {
      const row = records[i];
      if (!Array.isArray(row)) {
        throw new Error(`Row ${i} is not an array`);
      }

      for (let j = 0; j < row.length; j++) {
        const value = row[j];

        if (typeof value === "string" && value.trim() === "") {
          throw new Error(`Invalid value at [${i}][${j}]: blank or whitespace`);
        }

        const num = Number(value);

        if (!Number.isFinite(num)) {
          throw new Error(`Invalid value at [${i}][${j}]: ${value}`);
        }
        if (!Number.isInteger(num)) {
          throw new Error(
            `Invalid value at [${i}][${j}]: ${value} (integers only)`
          );
        }
        multiply *= num;
      }
    }
    return multiply;
  } catch (error) {
    throw error;
  }
}

export function invertMatrix(records) {
  try {
    if (!Array.isArray(records)) {
      throw new Error("Matrix must be an array of rows");
    }

    const n = records.length;
    if (n === 0) return [];

    // validate square
    for (let i = 0; i < n; i++) {
      if (!Array.isArray(records[i]) || records[i].length !== n) {
        throw new Error(
          `Matrix must be square: row ${i} has length ${records[i]?.length}, expected ${n}`
        );
      }
    }

    const newRecords = records.map((row) => row.slice());

    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const temp = newRecords[i][j];
        newRecords[i][j] = newRecords[j][i];
        newRecords[j][i] = temp;
      }
    }

    return newRecords;
  } catch (error) {
    throw error;
  }
}

export function flattedMatrix(records) {
    try {
      if (!Array.isArray(records)) {
        throw new Error("Matrix must be an array of rows");
      }
  
      if (records.length === 0) {
        return "invalid";
      }
  
      const flatValues = [];
      for (let i = 0; i < records.length; i++) {
        const row = records[i];
        if (!Array.isArray(row)) {
          throw new Error(`Row ${i} is not an array`);
        }
        for (let j = 0; j < row.length; j++) {
            flatValues.push(String(row[j]));
        }
      }
      return flatValues.join(','); 
    } catch (error) {
      throw error;
    }
  }
  
