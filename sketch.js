let stars = [];
let colors = ['#379EC5', '#E63253', '#FED501', 'black'];
let shapes;



function setup() {
  createCanvas(400, 400);
  noStroke();
 

let shapes = [star5, star6, star7, star8];
let rows = 4;
let rowH = height / rows;

  for (let y = rowH / 2; y < height; y += rowH) {
    for (let x = 0; x <= width + 100; x += 100) {
      stars.push({
        x,
        y,
        shape: random(shapes),
        col: random(colors),
        speed:4
       
      });
    }
  }  
}

function draw() {
  background(240,255,240);
  //background(245,255,250);LightBlueishTint
  fill(219,255,219);
  square(10,10,380,20);

  for (let star of stars) {
    star.x -= star.speed;
    if (star.x < -100) star.x = width + 100;

    push();
    translate(star.x, star.y);
    fill(star.col);
    star.shape();
    pop();
  }


}

function star5() {
push();
rotate(frameCount / 200.0);
beginShape()
vertex(0,-32)
vertex(7,-7)
vertex(33,-7)
vertex(12,7)
vertex(20,32)
vertex(0,16)
vertex(-20,32)
vertex(-12,7)
vertex(-33,-7)
vertex(-7,-7)
endShape(CLOSE);
pop();
}

 function star6() {
push();
rotate(frameCount / -200.0);
beginShape()
vertex(-0.6,-35)
vertex(-11,-18)
vertex(-30,-17)
vertex(-21,0.3)
vertex(-30,18)
vertex(-10,18)
vertex(0.6,35)
vertex(11,18)
vertex(30,17)
vertex(21,-0.3)
vertex(30,-18)
vertex(10,-18)
endShape(CLOSE);
pop();
}


function star7() {
push();
rotate(frameCount / 200.0);
beginShape()
vertex(-0.5,-35)
vertex(-11,-21)
vertex(-29,-20)
vertex(-25,-3)
vertex(-35,10)
vertex(-20,18)
vertex(-15,35)
vertex(0.2,27)
vertex(16,34)
vertex(20,17)
vertex(35,9)
vertex(25,-4)
vertex(28,-21)
vertex(10,-21)
endShape(CLOSE);
pop();
}

function star8() {
push();
rotate(frameCount / -200.0);
beginShape()
vertex(-0.5,-38)
vertex(10,-27)
vertex(26,-27)
vertex(27,-11)
vertex(38,-0.5)
vertex(27,10)
vertex(27,26)
vertex(11,27)
vertex(0.5,38)
vertex(-10,27)
vertex(-26,27)
vertex(-27,11)
vertex(-38,0.5)
vertex(-27,-10)
vertex(-27,-26)
vertex(-11,-27)
endShape(CLOSE);
pop();
}