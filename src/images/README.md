# Retro CG Image Assets

## Images to Generate

Use AI image generation tools (DALL-E, Midjourney, Stable Diffusion, etc.) with these prompts:

### 1. Hero Image (hero-bg.jpg)
**Dimensions:** 1920x1080
**Prompt:** "Early 2000s low-poly 3D render, retro computer graphics, chunky geometric thick thighs, Y2K aesthetic, neon colors, metallic textures, blocky CGI style, nostalgic 2000s 3D art, dramatic lighting"

### 2. Supporting Image 1 (support-1.jpg)
**Dimensions:** 1024x1024
**Prompt:** "Retro CG 3D render early 2000s style, geometric shapes representing strength and stability, low-poly thick thighs, neon grid background, Y2K computer graphics, chunky polygons, PS1 era graphics quality"

### 3. Supporting Image 2 (support-2.jpg)
**Dimensions:** 1024x1024
**Prompt:** "Y2K retro CGI illustration, early 2000s 3D software aesthetic, thick thighs rendered in low-poly geometric style, metallic textures, bright neon colors, computer graphics from 2002, chunky bold shapes"

### 4. Supporting Image 3 (support-3.jpg)
**Dimensions:** 1024x1024
**Prompt:** "Nostalgic early 2000s 3D render, blocky low-polygon thick thighs, retro computer graphics style, Y2K aesthetic with chrome and neon, primitive 3D modeling look, Windows XP era CGI"

## Optimization Steps

After generating images:

1. Save original high-quality JPGs with the filenames above
2. Create WebP versions for modern browsers:
   ```bash
   cwebp -q 85 hero-bg.jpg -o hero-bg.webp
   cwebp -q 85 support-1.jpg -o support-1.webp
   cwebp -q 85 support-2.jpg -o support-2.webp
   cwebp -q 85 support-3.jpg -o support-3.webp
   ```
3. Place all files in this directory (`src/images/`)

## Temporary Placeholders

Until images are generated, the site uses CSS gradients as placeholders.

