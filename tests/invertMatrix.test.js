import test from "node:test";
import assert from "node:assert/strict";
import { invertMatrix } from "../src/matrix.js"; // adjust path if needed

const clone = (m) => m.map((r) => r.slice());

test("invertMatrix", async (t) => {
  await t.test("Invert Matrix test cases", async (t) => {
    await t.test("2x2 transpose (non-mutating)", () => {
      const input = [
        [1, 2],
        [3, 4],
      ];
      const original = clone(input);
      const expected = [
        [1, 3],
        [2, 4],
      ];

      const output = invertMatrix(input);
      assert.deepStrictEqual(output, expected, "should transpose 2x2");
      assert.deepStrictEqual(
        input,
        original,
        "should not mutate original (non-mutating version)"
      );
    });

    await t.test("3x3 transpose (non-mutating)", () => {
      const input = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ];
      const original = clone(input);
      const expected = [
        [1, 4, 7],
        [2, 5, 8],
        [3, 6, 9],
      ];

      const out = invertMatrix(input);
      assert.deepStrictEqual(out, expected, "should transpose 3x3");
      assert.deepStrictEqual(
        input,
        original,
        "should not mutate original (non-mutating version)"
      );
    });
  });

  await t.test("validation", async (t) => {
    await t.test("empty matrix → []", () => {
      const out = invertMatrix([]);
      assert.deepStrictEqual(out, [], "transpose([]) should return []");
    });

    await t.test("non-square matrix should throw", () => {
      const notSquare = [
        [1, 2, 3],
        [4, 5, 6],
      ];
      assert.throws(() => invertMatrix(notSquare), /square|dimension|shape/i);
    });

    await t.test("jagged rows (ragged matrix) should throw", () => {
      const ragged = [
        [1, 2],
        [3],
      ];
      assert.throws(() => invertMatrix(ragged), /square|dimension|shape|row/i);
    });
  });
});
