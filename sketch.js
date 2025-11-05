//variables
let x,y,d;
let offSet = 0;
let numCircles = 10;
let spacing;
let offSetAmount;
let lineSize;
let colorPalette = ['#EDC937','#5358AD','#373FED','#988b56','#50516E','#4A4840','#798BC5','#699ad6','#67cbac','#bd5494'];

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(600, 600);

x = width/2;
y = height/2;

d = width;
spacing = d/numCircles;
offSetAmount = spacing;

}

function draw() {

d = width;
offSet = 0;
spacing = d/numCircles;
offSetAmount = spacing;

for (i=0; i < numCircles; i++)
{
  fill(colorPalette[i]);
  ellipse(x + offSet, y, d);
  d = d - spacing;

  offSet += offSetAmount;

  if(offSet > spacing || offSet < - spacing)
  {
    offSetAmount = offSetAmount * -1;
  }

}


}
