export default function (p) {
  
  let angle;

  p.setup = () => {
    const canvas = p.createCanvas(700, 400);
    canvas.parent(p.canvasId); // This helps p5 anchor correctly
  };
  p.draw = () => {
    p.background(20, 100, 120); // Should show a solid red box
    p.fill(255);
    p.textAlign(p.CENTER);
    p.text("LOADER WORKING", p.width/2, p.height/2);
  };




}