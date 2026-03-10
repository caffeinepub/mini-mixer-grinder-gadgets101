# Mini Mixer Grinder - Gadgets101

## Current State
Landing page exists with AI-generated product images and price set to ₹499 (with ₹999 MRP).

## Requested Changes (Diff)

### Add
- 5 real uploaded product photos replacing AI-generated images

### Modify
- Main product price: ₹499 → ₹699
- MRP (crossed out): ₹999 → ₹1,299 (adjusted to maintain reasonable discount)
- Savings badge: ₹500 → ₹600
- All price references throughout the page (hero, specs CTA, final CTA banner)
- Gallery images: replace all 4 AI-generated images with 5 real uploaded photos
  - Main: All_Product_3-3.jpg (navy blue with spices, hero shot)
  - Thumb 1: All_Product_2-2.jpg (hands holding grinder, lifestyle)
  - Thumb 2: All_Product_5-4.jpg (two grinders side by side)
  - Thumb 3: All_Product_1-9.jpg (black grinder with coffee beans)
  - Thumb 4 (extra): All_Product_6-6.jpg (white grinder with coffee)

### Remove
- AI-generated image references

## Implementation Plan
1. Update GALLERY_IMAGES array with real uploaded photo paths
2. Update all price references from ₹499 to ₹699
3. Update MRP and savings amounts accordingly
