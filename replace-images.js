const fs = require('fs');
const path = require('path');

// List of available local images
const availableImages = [
    'photo-1493663284031-b7e3aefcae8e.jpg',
    'photo-1505693314120-0d443867891c.jpg',
    'photo-1505693416388-ac5ce068fe85.jpg',
    'photo-1513506003901-1e6a229e2d15.jpg',
    'photo-1513519245088-0e12902e5a38.jpg',
    'photo-1519710164239-da123dc03ef4.jpg',
    'photo-1522771739844-6a9f6d5f14af.jpg',
    'photo-1534889156217-d643df14f14a.jpg',
    'photo-1536924940846-227afb31e2a5.jpg',
    'photo-1540574163026-643ea20ade25.jpg',
    'photo-1541961017774-22349e4a1262.jpg',
    'photo-1547826039-bfc35e0f1ea8.jpg',
    'photo-1549490349-8643362247b5.jpg',
    'photo-1550254478-ead40cc54513.jpg',
    'photo-1551298370-9d3d53740c72.jpg',
    'photo-1554995207-c18c203602cb.jpg',
    'photo-1555041469-a586c61ea9bc.jpg',
    'photo-1556020685-ae41abfc9365.jpg',
    'photo-1560448205-4d9b3e6bb6db.jpg',
    'photo-1561214115-f2f134cc4912.jpg',
    'photo-1563861826100-9cb868fdbe1c.jpg',
    'photo-1567016432779-094069958ea5.jpg',
    'photo-1567538096630-e0c55bd6374c.jpg',
    'photo-1578301978693-85fa9c0320b9.jpg',
    'photo-1581539250439-c96689b516dd.jpg',
    'photo-1586023492125-27b2c045efd7.jpg',
    'photo-1588046130717-0eb0c9a3ba15.jpg',
    'photo-1589939705384-5185137a7f0f.jpg',
    'photo-1594620302200-9a762244a156.jpg',
    'photo-1595428774223-ef52624120d2.jpg',
    'photo-1598928506311-c55ded91a20c.jpg',
    'photo-1603380353725-f8a4d39cc41e.jpg',
    'photo-1611269154421-4e27233ac5c7.jpg',
    'photo-1615066390971-03e4e1c36ddf.jpg',
    'photo-1617806118233-18e1de247200.jpg',
    'photo-1618220179428-22790b461013.jpg',
    'photo-1634128221889-82ed6efebfc3.jpg'
];

// Files to process
const filesToProcess = [
    'index.html',
    'product.html',
    'cart.html',
    'wishlist.html',
    'contact.html'
];

let imageCounter = 0;

function getNextLocalImage() {
    const image = availableImages[imageCounter % availableImages.length];
    imageCounter++;
    return `images/${image}`;
}

function replaceImageUrls(content, filePath) {
    // Replace all Unsplash URLs with local images
    const unsplashPattern = /https:\/\/(images|source)\.unsplash\.com\/[^\s'"]+/gi;
    
    return content.replace(unsplashPattern, () => {
        return getNextLocalImage();
    });
}

function processFile(filePath) {
    console.log(`Processing ${filePath}...`);
    
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const newContent = replaceImageUrls(content, filePath);
        
        // Only write if content changed
        if (content !== newContent) {
            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`✓ Updated ${filePath}`);
        } else {
            console.log(`  No changes needed in ${filePath}`);
        }
    } catch (error) {
        console.error(`✗ Error processing ${filePath}:`, error.message);
    }
}

// Process all files
console.log('\n🔄 Starting image URL replacement...\n');

filesToProcess.forEach(file => {
    if (fs.existsSync(file)) {
        processFile(file);
    } else {
        console.log(`⚠ File not found: ${file}`);
    }
});

console.log('\n✅ Done! All Unsplash URLs replaced with local images.\n');




