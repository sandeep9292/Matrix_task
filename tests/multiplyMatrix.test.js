// tests/multiplyMatrix.test.js
import test from "node:test";
import assert from "node:assert/strict";
import { multiplyMatrix } from "../src/matrix.js"; // adjust path

test("multiplyMatrix", async (t) => {
  await t.test("multiplyMatrix test cases", async (t) => {
    await t.test("2x2 integers", () => {
      assert.equal(multiplyMatrix([[1, 2], [3, 4]]), 24);
    });

    await t.test("accepts integer-like strings", () => {
      assert.equal(multiplyMatrix([["1", "2"], ["3", "4"]]), 24);
    });


    await t.test("handles negatives", () => {
      assert.equal(multiplyMatrix([[-1, 2], [3, -4]]), 24);
    });
  });

  await t.test("invalids", async (t) => {
    await t.test('empty matrix', () => {
      assert.equal(multiplyMatrix([]), "matrix is empty");
    });

    await t.test("non-array input throws", () => {
      assert.throws(() => multiplyMatrix("not-an-array"), /array of rows/i);
    });

    await t.test("row not an array throws", () => {
      assert.throws(() => multiplyMatrix([1, 2, 3]), /Row 0 is not an array/i);
    });

    await t.test("decimal number throws", () => {
      assert.throws(() => multiplyMatrix([[1.5, 2], [3, 4]]), /integers only|Invalid/i);
    });

    await t.test("decimal string throws", () => {
      assert.throws(() => multiplyMatrix([["1.5", "2"], ["3", "4"]]), /integers only|Invalid/i);
    });

    await t.test("blank/whitespace string throws", () => {
      assert.throws(() => multiplyMatrix([["", "  "], ["3", "4"]]), /blank|whitespace/i);
    });

    await t.test("non-numeric string throws", () => {
      assert.throws(() => multiplyMatrix([[1, "a"], [2, 3]]), /Invalid value/i);
    });

    await t.test("Infinity/NaN throws", () => {
      assert.throws(() => multiplyMatrix([[Infinity, 2]]), /Invalid value/i);
      assert.throws(() => multiplyMatrix([[NaN, 2]]), /Invalid value/i);
    });
  });
});
