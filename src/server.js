import express from "express";
import fs from "fs";
import formidable from "formidable";
import { parse } from "csv-parse/sync";
import {
  addMatrix,
  multiplyMatrix,
  invertMatrix,
  flattedMatrix
} from "../src/matrix.js";

const app = express();
const PORT = 8080;

app.post("/echo", (req, res) => {
  const form = formidable({ multiples: false });
  form.parse(req, (err, fields, files) => {
    if (err) {
      res.status(400).send(`Error parsing form: ${err.message}`);
      return;
    }
    const file = files.file?.[0];
    if (!file || !file.filepath) {
      return res.status(400).send(`CSV file is required in field "file".`);
    }
    try {
      const csvData = fs.readFileSync(file.filepath, "utf8");
      const records = parse(csvData, {
        skip_empty_lines: true,
        relaxColumnCount: true
      });

      if (!Array.isArray(records) || records.length === 0) {
        return res.status(400).send("CSV has no rows after parsing.");
      }
      // validate if it is 2X2 matrix

      if (!Array.isArray(records[0])) {
        return res.status(400).send("CSV must be a 2D matrix (rows of columns).");
      }
      const numRows = records.length;
      const numCols = records[0].length;
      if (numRows != numCols) {
        res
          .status(400)
          .send(`Invalid matrix dimensions: it should be square matrix`);
      }

      // sum matrix

      const sum = addMatrix(records);

      // multiply matrix
      const multiply = multiplyMatrix(records);

      // inverted matrix

      let inverted = invertMatrix(records);
      inverted = inverted.map((row) => row.join(",")).join("\n") + "\n";

      // flatted matrix
      const flatted = flattedMatrix(records);
      const echoed = records.map((row) => row.join(",")).join("\n") + "\n";

      const responseText =
      `Echo:\n${echoed}\n` +
      `Sum of Matrix: ${sum}\n` +
      `Multiply of Matrix: ${multiply}\n` +
      `Inverted Matrix:\n${inverted}\n` +
      `Flatted Matrix: ${flatted}\n`;

      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      return res.send(responseText);
    } catch (e) {
      res.status(500).send(`Error reading uploaded file: ${e.message}`);
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/echo`);
  console.log(
    `Use: curl -F 'file=@./matrix.csv' "http://localhost:${PORT}/echo"`
  );
});
