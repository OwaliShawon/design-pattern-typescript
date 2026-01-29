// Proxy Pattern: Image Loader with Caching
// Provides a surrogate or placeholder for another object

interface Image {
  display(): void;
}

// Real Subject - Heavy resource
class RealImage implements Image {
  private filename: string;

  constructor(filename: string) {
    this.filename = filename;
    this.loadFromDisk();
  }

  private loadFromDisk(): void {
    console.log(`💿 Loading image from disk: ${this.filename}`);
    // Simulate heavy operation
  }

  display(): void {
    console.log(`🖼️ Displaying image: ${this.filename}`);
  }
}

// Proxy - Controls access to RealImage
class ImageProxy implements Image {
  private realImage: RealImage | null = null;
  private filename: string;
  private static cache: Map<string, RealImage> = new Map();

  constructor(filename: string) {
    this.filename = filename;
  }

  display(): void {
    // Check cache first
    if (ImageProxy.cache.has(this.filename)) {
      console.log(`⚡ Loading image from cache: ${this.filename}`);
      this.realImage = ImageProxy.cache.get(this.filename)!;
    } else {
      // Lazy loading - only create RealImage when needed
      if (!this.realImage) {
        this.realImage = new RealImage(this.filename);
        ImageProxy.cache.set(this.filename, this.realImage);
      }
    }

    this.realImage.display();
  }
}

// Usage
export function runProxyExample() {
  console.log('=== Proxy Pattern: Image Loader with Caching ===\n');

  const image1 = new ImageProxy('photo1.jpg');
  const image2 = new ImageProxy('photo2.jpg');
  const image3 = new ImageProxy('photo1.jpg'); // Same as image1

  console.log('First display of photo1.jpg:');
  image1.display();

  console.log('\nFirst display of photo2.jpg:');
  image2.display();

  console.log('\nSecond display of photo1.jpg (from cache):');
  image3.display();

  console.log('\nThird display of photo1.jpg (from cache):');
  image1.display();

  console.log('\n');
}
