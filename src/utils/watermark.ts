import { WatermarkPreset } from '../types';

/**
 * Composites a custom watermark onto an image using HTML5 Canvas.
 * Returns a Data URL string of the watermarked image.
 */
export async function applyWatermarkToImage(
  imageSrc: string | File,
  preset: WatermarkPreset,
  registryNumber?: string
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';

    const render = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width || 1200;
      canvas.height = img.height || 800;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        resolve(typeof imageSrc === 'string' ? imageSrc : URL.createObjectURL(imageSrc));
        return;
      }

      // Draw original base image
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Prepare text to render
      let watermarkText = preset.text || 'SIGIL PROTECTED COPYRIGHT';
      if (preset.includeRegistryNumber && registryNumber) {
        watermarkText += ` • ${registryNumber}`;
      }

      ctx.save();
      ctx.globalAlpha = preset.opacity || 0.4;
      ctx.fillStyle = preset.color || '#FFFFFF';
      
      // Calculate font size relative to image width
      const baseFontSize = Math.max(16, Math.round((canvas.width / 1200) * (preset.fontSize || 28)));
      ctx.font = `600 ${baseFontSize}px "Plus Jakarta Sans", sans-serif, system-ui`;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;

      const textMetrics = ctx.measureText(watermarkText);
      const textWidth = textMetrics.width;
      const textHeight = baseFontSize;

      if (preset.tilePattern) {
        // Repeated tiled watermark across whole image
        const stepX = textWidth + 120;
        const stepY = textHeight + 100;
        ctx.rotate((-25 * Math.PI) / 180);
        
        for (let y = -canvas.height; y < canvas.height * 2; y += stepY) {
          for (let x = -canvas.width; x < canvas.width * 2; x += stepX) {
            ctx.fillText(watermarkText, x, y);
          }
        }
      } else {
        // Single position watermark
        let x = 40;
        let y = canvas.height - 40;

        switch (preset.position) {
          case 'center':
            x = (canvas.width - textWidth) / 2;
            y = (canvas.height + textHeight) / 2;
            break;
          case 'bottom-right':
            x = canvas.width - textWidth - 50;
            y = canvas.height - 50;
            break;
          case 'bottom-left':
            x = 50;
            y = canvas.height - 50;
            break;
          case 'top-right':
            x = canvas.width - textWidth - 50;
            y = 50 + textHeight;
            break;
        }

        // Optional semi-transparent dark banner background for legibility
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fillRect(x - 16, y - textHeight - 10, textWidth + 32, textHeight + 20);

        ctx.fillStyle = preset.color || '#FFFFFF';
        ctx.fillText(watermarkText, x, y);
      }

      ctx.restore();

      resolve(canvas.toDataURL('image/jpeg', 0.92));
    };

    if (imageSrc instanceof File) {
      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(imageSrc);
    } else {
      img.src = imageSrc;
    }

    img.onload = render;
    img.onerror = () => {
      resolve(typeof imageSrc === 'string' ? imageSrc : '');
    };
  });
}
