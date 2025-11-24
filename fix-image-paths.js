const fs = require('fs');
const path = require('path');

// List of HTML files to update
const htmlFiles = [
    'index.html',
    'product.html',
    'cart.html',
    'wishlist.html',
    'contact.html'
];

function updateImagePaths(filePath) {
    console.log(`\nProcessing ${filePath}...`);
    
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let changes = 0;
        
        // Replace images/photo- with just photo-
        const beforePattern = /src="images\/(photo-[^"]+)"/g;
        const afterPattern = /src="([^"]+)"/g;
        
        // First, count matches
        const matches = content.match(beforePattern);
        if (matches) {
            changes = matches.length;
        }
        
        // Replace
        content = content.replace(/src="images\/(photo-[^"]+)"/g, 'src="$1"');
        
        if (changes > 0) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✓ Updated ${changes} image paths in ${filePath}`);
        } else {
            console.log(`  No changes needed in ${filePath}`);
        }
        
        return changes;
    } catch (error) {
        console.error(`✗ Error processing ${filePath}:`, error.message);
        return 0;
    }
}

// Process all files
console.log('🔄 Fixing image paths...\n');

let totalChanges = 0;
htmlFiles.forEach(file => {
    if (fs.existsSync(file)) {
        totalChanges += updateImagePaths(file);
    } else {
        console.log(`⚠ File not found: ${file}`);
    }
});

console.log(`\n✅ Done! Fixed ${totalChanges} image paths in total.\n`);




