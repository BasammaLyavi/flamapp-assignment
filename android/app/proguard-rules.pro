# Add project specific ProGuard rules here.

-keep public class java.lang.* { *; }
-keep public interface java.lang.* { *; }

# OpenCV
-keep class org.opencv.** { *; }
-keepclasseswithmembernames class org.opencv.** { native <methods>; }
