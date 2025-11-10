import test from "node:test";
import assert from "node:assert/strict";
import { flattedMatrix } from "../src/matrix.js";

test("flattedMatrix", async (t) => {
  await t.test("flattedMatrix test cases", async (t) => {
    await t.test("2x2 numbers", () => {
      const input = [
        [1, 2],
        [3, 4],
      ];
      assert.equal(flattedMatrix(input), "1,2,3,4");
    });

    await t.test("single row", () => {
      const input = [[1, 2, 3]];
      assert.equal(flattedMatrix(input), "1,2,3");
    });

    await t.test("strings preserved", () => {
      const input = [
        ["a", "b"],
        ["c", "d"],
      ];
      assert.equal(flattedMatrix(input), "a,b,c,d");
    });
  });

  await t.test("invalids", async (t) => {
    await t.test('empty matrix → "invalid"', () => {
      assert.equal(flattedMatrix([]), "invalid");
    });

    await t.test("non-array input throws", () => {
      assert.throws(() => flattedMatrix("not-an-array"), /array of rows/i);
    });

    await t.test("row not an array throws", () => {
      assert.throws(() => flattedMatrix([1, 2, 3]), /Row 0 is not an array/i);
    });

    await t.test("values are stringified", () => {
      const input = [[{ x: 1 }, true]];
      assert.equal(flattedMatrix(input), "[object Object],true");
    });
  });
});
