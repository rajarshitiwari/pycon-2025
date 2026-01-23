export default function (p) {
  p.setup = () => {
    const canvas = p.createCanvas(710, 400);
    canvas.parent(p.canvasId); // This helps p5 anchor correctly
    p.pixelDensity(1);
    p.background(0);

    let w = 4;
    let h = (w * p.height) / p.width;
    let xMin = -w / 2;
    let yMin = -h / 2;

    p.loadPixels();
    let maxIterations = 100;
    let dx = w / p.width;
    let dy = h / p.height;

    let y = yMin;
    for (let j = 0; j < p.height; j++) {
      let x = xMin;
      for (let i = 0; i < p.width; i++) {
        let a = x;
        let b = y;
        let iterations = 0;
        while (iterations < maxIterations) {
          let aSquared = a * a;
          let bSquared = b * b;
          if (aSquared + bSquared > 16) break;
          let twoAB = 2.0 * a * b;
          a = aSquared - bSquared + x;
          b = twoAB + y;
          iterations++;
        }

        let index = (i + j * p.width) * 4;
        let normalized = p.map(iterations, 0, maxIterations, 0, 1);
        let lerpAmount = p.sqrt(normalized);
        
        let startColor = p.color(47, 68, 159);
        let endColor = p.color(255, 255, 128);
        let pixelColor = iterations < maxIterations 
          ? p.lerpColor(startColor, endColor, lerpAmount) 
          : p.color(0);

        p.pixels[index] = pixelColor.levels[0];
        p.pixels[index + 1] = pixelColor.levels[1];
        p.pixels[index + 2] = pixelColor.levels[2];
        p.pixels[index + 3] = 255;
        x += dx;
      }
      y += dy;
    }
    p.updatePixels();
    p.noLoop(); // Important: Stops the CPU from burning once rendered
  };
}