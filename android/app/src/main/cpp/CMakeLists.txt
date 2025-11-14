cmake_minimum_required(VERSION 3.22.1)
project(flamapp_native)

# Set C++ standard
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Add OpenCV
find_package(OpenCV REQUIRED COMPONENTS core imgproc)

# Add native library
add_library(flamapp_native SHARED
    flamapp_native.cpp
)

# Include directories
target_include_directories(flamapp_native PRIVATE
    ${OPENCV_INCLUDE_DIRS}
)

# Link libraries
target_link_libraries(flamapp_native
    ${OPENCV_LIBS}
    log
    android
)
