import test from "node:test";
import assert from "node:assert/strict";
import { addMatrix } from "../src/matrix.js";

test("addMatrix", async (t) => {
  await t.test("Add Matrix test cases", async (t) => {
    await t.test("2x2 integer matrix", () => {
      const input = [
        [1, 2],
        [3, 4]
      ];
      assert.equal(addMatrix(input), 10);
    });

    await t.test("3x3 integer matrix", () => {
      const input = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
      ];
      assert.equal(addMatrix(input), 45);
    });

    await t.test("matrix with string integers", () => {
      const input = [
        ["1", "2"],
        ["3", "4"]
      ];
      assert.equal(addMatrix(input), 10);
    });

    await t.test('matrix with "7.0" string integers', () => {
      const input = [
        ["1.0", "2.0"],
        ["3", "4.0"]
      ];
      assert.equal(addMatrix(input), 10);
    });

    await t.test("matrix with negatives", () => {
      const input = [
        [-1, -2],
        [3, 4]
      ];
      assert.equal(addMatrix(input), 4);
    });

    await t.test("empty matrix returns 'invalid'", () => {
      assert.equal(addMatrix([]), "invalid");
    });
  });

  await t.test("invalids", async (t) => {
    // Decimals must be rejected
    await t.test("matrix with decimals should throw", () => {
      const input = [
        ["1.5", "2.5"],
        ["3.5", "4.5"]
      ];
      assert.throws(() => addMatrix(input), /decimal|integer|Invalid/i);
    });

    // Non-numeric must be rejected
    await t.test("matrix with non-numeric values should throw", () => {
      const input = [
        [1, "a"],
        [2, 3]
      ];
      assert.throws(() => addMatrix(input), /Invalid|integer/i);
    });

    // reject empty/whitespace strings
    await t.test("matrix with blank/whitespace strings should throw", () => {
      const input = [
        ["", "  "],
        ["3", "4"]
      ];
      assert.throws(() => addMatrix(input), /Invalid|integer/i);
    });
  });
});
