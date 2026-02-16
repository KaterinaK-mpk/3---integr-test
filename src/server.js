const express = require("express");
const hexToRGB = require("./hexConverter");
const app = express();
const port = 3000;

// Root route for basic connectivity test
app.get("/", (req, res) => res.send("Hello"));

// Route to convert hex color to RGB format
app.get("/convertHex", (req, res) => {
	// Example: http://localhost:3000/convertHex?hex=%23FF0000
	const hex = req.query.hex;

	// Try to convert the hex color to RGB and send the result
	try {
		res.send(String(hexToRGB(hex)));
	} catch (error) { // If conversion fails, send a 400 status with the error message
		res.status(400).send(error.message);
	}
});

// Start the server only if not in test environment
if (process.env.NODE_ENV !== "test") {
	app.listen(port, () => console.log(`Server: localhost:${port}`));
};

module.exports = app;

