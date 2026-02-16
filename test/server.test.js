const request = require("supertest");
const expect = require("chai").expect;

process.env.NODE_ENV = "test"; // ensure server exports app
const app = require("../src/server");

/**
 * Integration tests for the Hex-To-RGB API.
 * Uses Supertest for HTTP requests and Chai for assertions.
 */
describe("Hex-To-RGB API", () => {
	/**
	 * Test the root route.
	 * Expects a 200 status and "Hello" response text.
	 */
	it("responds to the root route", async () => {
		const res = await request(app).get("/");
		expect(res.status).to.equal(200);
		expect(res.text).to.equal("Hello");
	});

	/**
	 * Test the /convertHex route with query parameters.
	 * Expects HTTP status 200.
	 */
	it("returns status 200 for /convertHex", async () => {
		const res = await request(app).get("/convertHex?hex=%23FF0000");
		expect(res.status).to.equal(200);
	});

	/**
	 * Test the /convertHex route for correct RGB conversion.
	 * Expects the converted RGB value in response text.
	 */
	it("returns converted RGB value", async () => {
		const res = await request(app).get("/convertHex?hex=%23FF0000");
		expect(res.text).to.equal("255, 0, 0");
	});
	
	/**
	 * Test the /convertHex route with invalid hex input.
	 * Expects an error message in response text.
	 */
	it("returns error for invalid hex input", async () => {
		const res = await request(app).get("/convertHex?hex=invalid");
		expect(res.text).to.equal("Invalid hex color format");
	});
});


