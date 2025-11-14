import { ImageProcessor } from './imageProcessor';

export class UIController {
  private imageProcessor: ImageProcessor;
  private fileInput: HTMLInputElement | null = null;
  private processBtn: HTMLButtonElement | null = null;
  private blurBtn: HTMLButtonElement | null = null;
  private resetBtn: HTMLButtonElement | null = null;

  constructor(processor: ImageProcessor) {
    this.imageProcessor = processor;
    this.initializeUI();
  }

  private initializeUI(): void {
    this.fileInput = document.getElementById('fileInput') as HTMLInputElement;
    this.processBtn = document.getElementById('processBtn') as HTMLButtonElement;
    this.blurBtn = document.getElementById('blurBtn') as HTMLButtonElement;
    this.resetBtn = document.getElementById('resetBtn') as HTMLButtonElement;

    if (this.fileInput) {
      this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
    }

    if (this.processBtn) {
      this.processBtn.addEventListener('click', () => this.applyEdgeDetection());
    }

    if (this.blurBtn) {
      this.blurBtn.addEventListener('click', () => this.applyBlur());
    }

    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', () => this.resetImage());
    }

    console.log('UI initialized');
  }

  private handleFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        this.displayImage(img);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  private displayImage(img: HTMLImageElement): void {
    const canvas = this.imageProcessor.getCanvas();
    const ctx = this.imageProcessor.getContext();

    if (canvas && ctx) {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      console.log('Image displayed on canvas');
    }
  }

  private applyEdgeDetection(): void {
    const canvas = this.imageProcessor.getCanvas();
    const ctx = this.imageProcessor.getContext();

    if (canvas && ctx) {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const processed = this.imageProcessor.processImage(imageData);
      ctx.putImageData(processed, 0, 0);
      console.log('Edge detection applied');
    }
  }

  private applyBlur(): void {
    const canvas = this.imageProcessor.getCanvas();
    const ctx = this.imageProcessor.getContext();

    if (canvas && ctx) {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const processed = this.imageProcessor.applyBlur(imageData);
      ctx.putImageData(processed, 0, 0);
      console.log('Blur applied');
    }
  }

  private resetImage(): void {
    const canvas = this.imageProcessor.getCanvas();
    const ctx = this.imageProcessor.getContext();

    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (this.fileInput) {
        this.fileInput.value = '';
      }
      console.log('Canvas reset');
    }
  }
}
