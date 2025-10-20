let angle  = 0;
let angle2 = 0;

function randomNumber(min, max) {
  return Math.random() * (max - min) + min;
}
function setup()
{
  createCanvas(1920, 1280);
  angleMode(DEGREES);
}

function draw()
{

  push();
  background(200);

  fill('blue');
  noStroke();
  translate(width/2, height/2);
  rotate(angle);

  for (let i = 0; i < 10; i ++)
  {
    ellipse(20, 40, 20, 80);
    rotate(36);
  }

  fill('lightgray');
  noStroke();
  ellipse(0,0, 50, 50);

  pop();

  angle = angle + 1;

  push();

  noStroke();
  fill('cyan');

  translate(width/2, height/2);
  rotate(angle2);

  for (let i = 0; i < 10; i ++)
  {
    ellipse(20, 30, 10, 80);
    rotate(36);
  }

  pop();

  angle2 = angle2 + 1;


}
