package com.flamapp.imageprocessor;

import android.graphics.Bitmap;
import android.os.Bundle;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.TextView;
import androidx.appcompat.app.AppCompatActivity;
import org.opencv.android.OpenCVLoader;
import org.opencv.core.Mat;
import org.opencv.core.Scalar;
import org.opencv.imgproc.Imgproc;

public class MainActivity extends AppCompatActivity {

    private ImageView imageView;
    private TextView statusText;
    private Button processButton;

    static {
        // Load OpenCV
        if (!OpenCVLoader.initDebugBuild()) {
            OpenCVLoader.initAsync(OpenCVLoader.OPENCV_ANDROID_LIB, null, null);
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        imageView = findViewById(R.id.imageView);
        statusText = findViewById(R.id.statusText);
        processButton = findViewById(R.id.processButton);

        processButton.setOnClickListener(v -> processImage());

        statusText.setText("Ready to process images with OpenCV and NDK");
    }

    private void processImage() {
        // Create a sample image (blue frame)
        Bitmap bitmap = Bitmap.createBitmap(640, 480, Bitmap.Config.ARGB_8888);
        Mat mat = new Mat();
        
        // Convert to OpenCV Mat
        org.opencv.android.Utils.bitmapToMat(bitmap, mat);
        
        // Apply Canny edge detection
        Mat gray = new Mat();
        Imgproc.cvtColor(mat, gray, Imgproc.COLOR_BGR2GRAY);
        
        Mat edges = new Mat();
        Imgproc.Canny(gray, edges, 100, 200);
        
        // Convert back to bitmap
        Bitmap result = Bitmap.createBitmap(edges.cols(), edges.rows(), Bitmap.Config.ARGB_8888);
        org.opencv.android.Utils.matToBitmap(edges, result);
        
        imageView.setImageBitmap(result);
        statusText.setText("Image processed successfully!");
        
        mat.release();
        gray.release();
        edges.release();
    }
}
