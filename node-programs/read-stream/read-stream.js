// Import the 'fs' (File System) module
const fs = require('fs');

// Create a readable stream for the input file
const readStream = fs.createReadStream('sample.txt', 'utf8');

// Event: when data is available to read
readStream.on('data', (chunk) => {
  console.log('📖 Reading a chunk of data:');
  console.log(chunk);
});

// Event: when the stream ends (no more data)
readStream.on('end', () => {
  console.log('✅ Finished reading file.');
});

// Event: if any error occurs while reading
readStream.on('error', (err) => {
  console.error('❌ Error:', err);
});
