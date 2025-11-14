#include <jni.h>
#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <android/log.h>

#define TAG "FLAMAPP_NATIVE"
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, TAG, __VA_ARGS__)
#define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, TAG, __VA_ARGS__)

using namespace cv;

extern "C" {

JNIEXPORT jint JNICALL
Java_com_flamapp_imageprocessor_NativeImageProcessor_processFrame(
        JNIEnv *env,
        jobject obj,
        jlong srcAddr,
        jlong dstAddr) {
    
    LOGI("Processing frame with JNI");
    
    Mat *src = (Mat *) srcAddr;
    Mat *dst = (Mat *) dstAddr;
    
    if (src == nullptr || dst == nullptr) {
        LOGE("Invalid mat pointers");
        return -1;
    }
    
    try {
        // Convert to grayscale
        Mat gray;
        cvtColor(*src, gray, COLOR_BGR2GRAY);
        
        // Apply Canny edge detection
        Canny(gray, *dst, 100, 200);
        
        LOGI("Frame processed successfully");
        return 0;
    } catch (Exception &e) {
        LOGE("Exception in processFrame: %s", e.what());
        return -1;
    }
}

JNIEXPORT jint JNICALL
Java_com_flamapp_imageprocessor_NativeImageProcessor_applyBlur(
        JNIEnv *env,
        jobject obj,
        jlong srcAddr,
        jlong dstAddr) {
    
    LOGI("Applying blur effect");
    
    Mat *src = (Mat *) srcAddr;
    Mat *dst = (Mat *) dstAddr;
    
    if (src == nullptr || dst == nullptr) {
        LOGE("Invalid mat pointers");
        return -1;
    }
    
    try {
        blur(*src, *dst, Size(15, 15));
        LOGI("Blur applied successfully");
        return 0;
    } catch (Exception &e) {
        LOGE("Exception in applyBlur: %s", e.what());
        return -1;
    }
}

} // extern "C"
