export class ImageProcessor {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;

  constructor() {
    this.setupCanvas();
  }

  private setupCanvas(): void {
    const existingCanvas = document.getElementById('canvas') as HTMLCanvasElement;
    if (existingCanvas) {
      this.canvas = existingCanvas;
      this.ctx = this.canvas.getContext('2d');
      console.log('Canvas initialized');
    }
  }

  public processImage(imageData: ImageData): ImageData {
    console.log('Processing image...');
    return this.applyCanny(imageData);
  }

  private applyCanny(imageData: ImageData): ImageData {
    const data = imageData.data;
    const processed = new Uint8ClampedArray(data.length);

    // Simple edge detection (Sobel-like operation)
    const width = imageData.width;
    const height = imageData.height;

    for (let i = 0; i < data.length; i += 4) {
      const pixelIndex = i / 4;
      const x = pixelIndex % width;
      const y = Math.floor(pixelIndex / width);

      // Skip borders
      if (x === 0 || x === width - 1 || y === 0 || y === height - 1) {
        processed[i] = 0;
        processed[i + 1] = 0;
        processed[i + 2] = 0;
        processed[i + 3] = 255;
        continue;
      }

      // Sobel operator
      const gx = this.sobelX(data, x, y, width);
      const gy = this.sobelY(data, x, y, width);
      const magnitude = Math.sqrt(gx * gx + gy * gy);

      const edgeValue = magnitude > 100 ? 255 : 0;
      processed[i] = edgeValue;
      processed[i + 1] = edgeValue;
      processed[i + 2] = edgeValue;
      processed[i + 3] = 255;
    }

    return new ImageData(processed, width, height);
  }

  private sobelX(data: Uint8ClampedArray, x: number, y: number, width: number): number {
    const getPixel = (px: number, py: number) => {
      const idx = (py * width + px) * 4;
      return (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
    };

    const kernel = [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ];

    let sum = 0;
    for (let ky = 0; ky < 3; ky++) {
      for (let kx = 0; kx < 3; kx++) {
        sum += kernel[ky][kx] * getPixel(x - 1 + kx, y - 1 + ky);
      }
    }
    return sum;
  }

  private sobelY(data: Uint8ClampedArray, x: number, y: number, width: number): number {
    const getPixel = (px: number, py: number) => {
      const idx = (py * width + px) * 4;
      return (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
    };

    const kernel = [
      [-1, -2, -1],
      [0, 0, 0],
      [1, 2, 1],
    ];

    let sum = 0;
    for (let ky = 0; ky < 3; ky++) {
      for (let kx = 0; kx < 3; kx++) {
        sum += kernel[ky][kx] * getPixel(x - 1 + kx, y - 1 + ky);
      }
    }
    return sum;
  }

  public applyBlur(imageData: ImageData): ImageData {
    console.log('Applying blur filter...');
    const data = imageData.data;
    const processed = new Uint8ClampedArray(data.length);
    const width = imageData.width;
    const height = imageData.height;

    // Simple box blur
    const kernel = 5;
    const half = Math.floor(kernel / 2);

    for (let i = 0; i < data.length; i += 4) {
      const pixelIndex = i / 4;
      const x = pixelIndex % width;
      const y = Math.floor(pixelIndex / width);

      let r = 0, g = 0, b = 0, count = 0;

      for (let ky = -half; ky <= half; ky++) {
        for (let kx = -half; kx <= half; kx++) {
          const nx = x + kx;
          const ny = y + ky;

          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            const idx = (ny * width + nx) * 4;
            r += data[idx];
            g += data[idx + 1];
            b += data[idx + 2];
            count++;
          }
        }
      }

      processed[i] = r / count;
      processed[i + 1] = g / count;
      processed[i + 2] = b / count;
      processed[i + 3] = 255;
    }

    return new ImageData(processed, width, height);
  }

  public getCanvas(): HTMLCanvasElement | null {
    return this.canvas;
  }

  public getContext(): CanvasRenderingContext2D | null {
    return this.ctx;
  }
}
