package com.flamapp.imageprocessor;

public class NativeImageProcessor {
    static {
        System.loadLibrary("flamapp_native");
    }

    /**
     * Process frame with edge detection using JNI
     * @param srcAddr Memory address of source Mat
     * @param dstAddr Memory address of destination Mat
     * @return 0 on success, -1 on error
     */
    public native int processFrame(long srcAddr, long dstAddr);

    /**
     * Apply blur effect using JNI
     * @param srcAddr Memory address of source Mat
     * @param dstAddr Memory address of destination Mat
     * @return 0 on success, -1 on error
     */
    public native int applyBlur(long srcAddr, long dstAddr);
}
