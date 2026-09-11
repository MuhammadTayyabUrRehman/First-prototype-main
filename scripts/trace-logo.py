"""Trace the supplied two-color logo contours; emit SVG for review, never overwrite the source."""
import cv2
import numpy as np

image = cv2.imread('public/media/logo/logo.png')
hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
masks = [
    ('#e7e5de', cv2.inRange(hsv, np.array([0, 0, 155]), np.array([179, 65, 255]))),
    ('#df5b23', cv2.inRange(hsv, np.array([4, 130, 115]), np.array([24, 255, 255]))),
]
height, width = image.shape[:2]
parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title"><title id="title">NEPTABOLT Technologies</title>']
for color, mask in masks:
    contours, _ = cv2.findContours(mask, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    paths = []
    for contour in contours:
        if cv2.contourArea(contour) < 7:
            continue
        points = cv2.approxPolyDP(contour, .65, True).reshape(-1, 2)
        paths.append('M' + ' L'.join(f'{x},{y}' for x, y in points) + 'Z')
    parts.append(f'<path fill="{color}" fill-rule="evenodd" d="{" ".join(paths)}"/>')
parts.append('</svg>')
print('\n'.join(parts))
