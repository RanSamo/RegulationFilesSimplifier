const fs = require('fs');
const mammoth = require('mammoth');

// Path to the Hebrew Word document
const docxPath = 'data/raw/18-07-2022_4.2A.docx';

// Helper function to extract size requirements from text
function extractSizeRequirements(text) {
    // Example: Look for lines mentioning size, area, or square meters
    const sizeRegex = /(\d+(\.\d+)?)\s*(מ"ר|מטר|מטרים|ס\"מ|סנטימטר|סנטימטרים|סמ"ר)/g;
    const lines = text.split('\n');
    const requirements = [];

    lines.forEach(line => {
        if (
            /גודל|שטח|מינימום|לפחות|חובה|דרוש/.test(line) && 
            sizeRegex.test(line)
        ) {
            requirements.push(line.trim());
        }
    });

    return requirements;
}

// Main extraction logic
(async () => {
    try {
        const { value: text } = await mammoth.extractRawText({ path: docxPath });
        const sizeRequirements = extractSizeRequirements(text);

        // Output the extracted requirements
        console.log('Restaurant Size Requirements (Hebrew):');
        sizeRequirements.forEach((req, idx) => {
            console.log(`${idx + 1}. ${req}`);
        });

        // Optionally, save to a JSON file
        fs.writeFileSync(
            'data/processed/restaurant_size_requirements.json',
            JSON.stringify(sizeRequirements, null, 2),
            'utf8'
        );
        console.log('Extracted requirements saved to data/processed/restaurant_size_requirements.json');
    } catch (err) {
        console.error('Error processing document:', err);
    }
})();
