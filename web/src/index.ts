import { ImageProcessor } from './imageProcessor';
import { UIController } from './ui';

class Application {
  private imageProcessor: ImageProcessor;
  private uiController: UIController;

  constructor() {
    this.imageProcessor = new ImageProcessor();
    this.uiController = new UIController(this.imageProcessor);
    this.init();
  }

  private init(): void {
    console.log('Flamapp Web Application initialized');
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    document.addEventListener('DOMContentLoaded', () => {
      console.log('DOM loaded, UI ready');
    });
  }
}

// Start the application
const app = new Application();
console.log('Application started');
