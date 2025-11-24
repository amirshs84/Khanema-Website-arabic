const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

// Create images directory if it doesn't exist
const imagesDir = path.join(__dirname, 'images');
if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
}

// List of all Unsplash images used in the project
// Using working Unsplash photo IDs
const images = [
    // Main slider
    { url: 'https://images.unsplash.com/photo-1520095972714-909e91b038e5?w=500&q=80', name: 'slider-wallet.jpg' },
    
    // Product cards in hero
    { url: 'https://images.unsplash.com/photo-1631889992175-bce5b777c3cc?w=500&q=80', name: 'hero-bedroom.jpg' },
    { url: 'https://images.unsplash.com/photo-1495277493816-4c359911b7f1?w=500&q=80', name: 'hero-clock.jpg' },
    
    // Modern art section
    { url: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&q=80', name: 'art-abstract.jpg' },
    { url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80', name: 'art-nature.jpg' },
    { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80', name: 'art-three-piece.jpg' },
    { url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&q=80', name: 'art-face.jpg' },
    { url: 'https://images.unsplash.com/photo-1518365050014-70c723b9140f?w=400&q=80', name: 'art-geometric.jpg' },
    { url: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=400&q=80', name: 'art-bw.jpg' },
    { url: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=400&q=80', name: 'art-colorful.jpg' },
    { url: 'https://images.unsplash.com/photo-1580015915215-2750de47ea0a?w=400&q=80', name: 'art-minimal.jpg' },
    { url: 'https://images.unsplash.com/photo-1579546929662-711aa81148cf?w=400&q=80', name: 'art-abstract2.jpg' },
    
    // Special section
    { url: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&q=80', name: 'tv-stand.jpg' },
    { url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400&q=80', name: 'coffee-bar.jpg' },
    { url: 'https://images.unsplash.com/photo-1501441858156-e505fb04bfbc?w=400&q=80', name: 'wall-clock.jpg' },
    { url: 'https://images.unsplash.com/photo-1556228578-608375ad57bb?w=400&q=80', name: 'bedroom-set.jpg' },
    { url: 'https://images.unsplash.com/photo-1495277493816-4c359911b7f1?w=400&q=80', name: 'moon-clock.jpg' },
    { url: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400&q=80', name: 'dining-table.jpg' },
    { url: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80', name: 'locker.jpg' },
    { url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&q=80', name: 'bed-traditional.jpg' },
    
    // Dining section
    { url: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400&q=80', name: 'dining-dtb43.jpg' },
    { url: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&q=80', name: 'dining-dtkh36.jpg' },
    { url: 'https://images.unsplash.com/photo-1568303571534-78a30278c6c8?w=400&q=80', name: 'dining-dtkh35.jpg' },
    { url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&q=80', name: 'dining-round.jpg' },
    { url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400&q=80', name: 'dining-dtb53.jpg' },
    { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80', name: 'dining-set-a12.jpg' },
    { url: 'https://images.unsplash.com/photo-1522276498395-f4f68f7f8454?w=400&q=80', name: 'dining-wooden.jpg' },
    { url: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80', name: 'dining-luxury.jpg' },
    
    // Bedroom section
    { url: 'https://images.unsplash.com/photo-1631889992175-bce5b777c3cc?w=400&q=80', name: 'bed-trk252.jpg' },
    { url: 'https://images.unsplash.com/photo-1556228578-608375ad57bb?w=400&q=80', name: 'bed-modern.jpg' },
    { url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&q=80', name: 'bed-trk243.jpg' },
    { url: 'https://images.unsplash.com/photo-1578905843201-6caf40e98bfd?w=400&q=80', name: 'bed-trk290.jpg' },
    { url: 'https://images.unsplash.com/photo-1617529037374-4b22d52280a1?w=400&q=80', name: 'bed-kids.jpg' },
    { url: 'https://images.unsplash.com/photo-1631639654308-c54054b8c1ad?w=400&q=80', name: 'bedroom-luxury.jpg' },
    { url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&q=80', name: 'bed-single.jpg' },
    
    // Chandelier section
    { url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80', name: 'chandelier-alize.jpg' },
    { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', name: 'chandelier-three.jpg' },
    { url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80', name: 'chandelier-lf60.jpg' },
    { url: 'https://images.unsplash.com/photo-1491442015042-1be51bbc0c2e?w=400&q=80', name: 'chandelier-sw6.jpg' },
    { url: 'https://images.unsplash.com/photo-1568227439665-c97e50bb9a52?w=400&q=80', name: 'chandelier-nakhl.jpg' },
    { url: 'https://images.unsplash.com/photo-1524578271613-d550eacf6096?w=400&q=80', name: 'chandelier-n6604.jpg' },
    { url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80', name: 'chandelier-7701.jpg' },
    { url: 'https://images.unsplash.com/photo-1596996040390-aa1892cac5bc?w=400&q=80', name: 'chandelier-d7701b.jpg' },
    
    // Sofa bed section
    { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80', name: 'sofa-b2.jpg' },
    { url: 'https://images.unsplash.com/photo-1631889992175-bce5b777c3cc?w=400&q=80', name: 'sofa-c3.jpg' },
    { url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&q=80', name: 'sofa-e5.jpg' },
    { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80', name: 'sofa-h8.jpg' },
    
    // Shoe rack section
    { url: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80', name: 'shoe-rack-wooden.jpg' },
    { url: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=400&q=80', name: 'shoe-rack-metal.jpg' },
    
    // Bookshelf section
    { url: 'https://images.unsplash.com/photo-1600431521340-491eca880813?w=400&q=80', name: 'bookshelf-modern.jpg' },
    { url: 'https://images.unsplash.com/photo-1616399667002-87530838d928?w=400&q=80', name: 'bookshelf-wall.jpg' },
    { url: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80', name: 'bookshelf-classic.jpg' },
    { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', name: 'bookshelf-standing.jpg' },
];

// Function to download a single image
function downloadImage(imageUrl, filename) {
    return new Promise((resolve, reject) => {
        const filePath = path.join(imagesDir, filename);
        
        // Check if file already exists
        if (fs.existsSync(filePath)) {
            console.log(`✓ Already exists: ${filename}`);
            resolve();
            return;
        }
        
        const parsedUrl = new URL(imageUrl);
        const protocol = parsedUrl.protocol === 'https:' ? https : http;
        
        console.log(`⬇ Downloading: ${filename}...`);
        
        protocol.get(imageUrl, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
                // Handle redirect
                downloadImage(response.headers.location, filename)
                    .then(resolve)
                    .catch(reject);
                return;
            }
            
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to download ${filename}: ${response.statusCode}`));
                return;
            }
            
            const fileStream = fs.createWriteStream(filePath);
            response.pipe(fileStream);
            
            fileStream.on('finish', () => {
                fileStream.close();
                console.log(`✓ Downloaded: ${filename}`);
                resolve();
            });
            
            fileStream.on('error', (err) => {
                fs.unlink(filePath, () => {}); // Delete partial file
                reject(err);
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
}

// Download all images with delay to avoid rate limiting
async function downloadAllImages() {
    console.log(`\n🚀 Starting download of ${images.length} images...\n`);
    
    let successful = 0;
    let failed = 0;
    
    for (const image of images) {
        try {
            await downloadImage(image.url, image.name);
            successful++;
            // Add small delay between downloads
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (error) {
            console.error(`✗ Error downloading ${image.name}:`, error.message);
            failed++;
        }
    }
    
    console.log(`\n📊 Download Summary:`);
    console.log(`   ✓ Successful: ${successful}`);
    console.log(`   ✗ Failed: ${failed}`);
    console.log(`   📁 Images saved to: ${imagesDir}\n`);
    
    if (successful > 0) {
        console.log('✅ Image download complete! You can now use the local images.\n');
    }
}

// Run the download
downloadAllImages().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
});

