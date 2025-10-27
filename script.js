// Snortel my pink monster

// Animation variables
let eyeOpen = 0;
let angle = 0;
let earAngle = 0;

function setup() {
  createCanvas(400, 600);
  rectMode(CENTER);
  noStroke();
}

function draw() {
  // Light pink background
  background(255, 230, 240); 

  // Animation
  angle += 0.05;
  eyeOpen = abs(sin(angle)); 
  earAngle = sin(angle * 1.5) * 0.3; 

  // Background decorations bubbles
  fill(255, 200, 220, 150); 
  ellipse(50, 400, 30, 30);
  ellipse(350, 420, 25, 25);
  ellipse(200, 350, 20, 20);
  ellipse(120, 300, 35, 35);
  ellipse(280, 300, 30, 30);
  ellipse(180, 500, 20, 20);
  ellipse(300, 480, 25, 25);
  ellipse(80, 520, 15, 15);

  // Ground at the bottom
  fill(255, 150, 180);
  rect(width / 2, height - 25, width, 50); 

  // Monster 
  push();
  translate(width / 2, height / 2 + 70);

  // Head 
  fill(255, 180, 200);
  rect(0, -100, 220, 220, 40);

  // Animated ear
  stroke(180, 80, 120);
  strokeWeight(4);

  // Left antenna
  push();
  translate(-75, -210); 
  rotate(-earAngle);
  line(0, 0, -30, -60);
  fill(255, 130, 170);
  ellipse(-30, -60, 25, 25);
  pop();

  // Right antenna
  push();
  translate(75, -210); 
  rotate(earAngle);
  line(0, 0, 30, -60);
  ellipse(30, -60, 25, 25);
  pop();

  noStroke();

  // Eyes 
  fill(255);
  ellipse(-55, -130, 50, 50);
  ellipse(55, -130, 50, 50);

  // Eyes blinking
  fill(120, 40, 80);
  ellipse(-55, -130, 25, 25 * eyeOpen);
  ellipse(55, -130, 25, 25 * eyeOpen);

  // Mouth
  push();
  rotate(radians(0)); 
  fill(255, 100, 150);
  rect(0, -40, 100, 40, 10); 
  pop();

  // Teeth inside mouth
  fill(255);
  rect(-25, -40, 8, 20);
  rect(0, -40, 8, 20);
  rect(25, -40, 8, 20);

  // Body
  fill(255, 160, 190);
  rect(0, 60, 160, 100, 20);

  pop(); // restore transformations
}