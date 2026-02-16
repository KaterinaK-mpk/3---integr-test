const chai = require("chai");
const should = chai.should();
const hexToRGB  = require("../src/hexConverter");

/**
 * Unit tests for hexConverter.js.
 * Uses Chai for assertions.
 */
describe("hexConverter.js (should skeleton)", () => {
    // Before starting tests, log a message
    before(() => {
        console.log("Starting tests");
    });

    // After all tests are done, log a completion message
    after(() => {
        console.log("Tests completed");
    });
    
    // Test suite for the hexToRGB function
    describe("hexToRGB()", () => {
        // Test case for valid hex input
        it("should convert a valid hex color to RGB", () => {
            hexToRGB("#FF0000").should.deep.equal("255, 0, 0");
        });

        // Test case for invalid hex input
        it("should throw an error if hex is not valid", () => {
            (() => hexToRGB("invalid")).should.throw("Invalid hex color format");
        });
    })
})
