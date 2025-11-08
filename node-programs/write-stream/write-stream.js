// Import 'fs' module
const fs = require('fs');

// Create a writable stream
const writer = fs.createWriteStream('output.txt');

// Write some data into the file
writer.write('Hello Pranav!\n');
writer.write('This is a test file created using Node.js write streams.\n');
writer.write('Streams are used to handle data efficiently.\n');

// End the stream
writer.end();

// Event listeners
writer.on('finish', () => {
    console.log('✅ Data written successfully to output.txt');
});

writer.on('error', (err) => {
    console.log('❌ Error:', err);
});
