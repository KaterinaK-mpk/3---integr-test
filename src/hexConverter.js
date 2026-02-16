function hexToRGB(hex) {
    // Validate hex input using regex and extract RGB components
    var validHEXInput = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);

    // If the input is not valid, throw an error
    if (!validHEXInput) {
        throw new Error("Invalid hex color format");
    }

    // Convert hex components to decimal RGB values
    var rgb = {
        red: parseInt(validHEXInput[1], 16),
        green: parseInt(validHEXInput[2], 16),
        blue: parseInt(validHEXInput[3], 16),
    };

    // Return the RGB values as a string in the format "R, G, B"
    return `${rgb.red}, ${rgb.green}, ${rgb.blue}`;
}

module.exports = hexToRGB;