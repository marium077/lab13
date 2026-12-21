
const test = require("node:test");
const assert = require("node:assert/strict");

const { validSemester } = require("./validation");

test("accepts a valid semester", () => {
    assert.equal(validSemester(4), true);
});

test("rejects invalid semester", () => {
    assert.equal(validSemester(0), false);
    assert.equal(validSemester(9), false);
});

test("rejects text and decimal values", () => {
    assert.equal(validSemester("4"), false);
    assert.equal(validSemester(2.5), false);
});
