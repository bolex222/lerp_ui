// import globalTicker from "./ticker";


// let rValue = 0.5;
// const rRangeElem = document.querySelector("#r_range") as HTMLInputElement;
// const rValueElem = document.querySelector("#r_value") as HTMLInputElement;

// const screen = {
//   width: innerWidth,
//   height: innerHeight,
//   dpr: devicePixelRatio,
// };

// const superLerp = (a: number, b: number, r: number, delta: number) =>
//   (a - b) * Math.pow(r, delta * 10) + b;

// /////////// BALLS /////////////

// const ballContainer = document.querySelector(
//   "#balls_container",
// ) as HTMLDivElement;

// const mouseBall = document.querySelector("#mouse_ball") as HTMLDivElement;
// const lerpBall = document.querySelector("#lerp_ball") as HTMLDivElement;

// let ballsContainerBounding = ballContainer.getBoundingClientRect();

// let previousMouseX = ballsContainerBounding.width / 2;
// let previousMouseY = ballsContainerBounding.height / 2;

// let mouseX = previousMouseX;
// let mouseY = previousMouseY;

// rRangeElem.value = rValue.toString();
// rValueElem.value = rValue.toString();

// let rChangeSubscribers: Array<() => void> = [];

// const handleRRangeChange = (e: Event) => {
//   const target = e.target as HTMLInputElement;
//   if (target.value) {
//     const value = parseFloat(target.value);
//     rValue = value;
//     rValueElem.value = target.value;
//   }
//   for (const handler of rChangeSubscribers) {
//     handler();
//   }
// };

// const handleRValueChange = (e: Event) => {
//   const target = e.target as HTMLInputElement;
//   if (target.value) {
//     const value = parseFloat(target.value);
//     rValue = value;
//     rRangeElem.value = target.value;
//   }
//   for (const handler of rChangeSubscribers) {
//     handler();
//   }
// };

// const handleMouseMove = (e: MouseEvent) => {
//   mouseX = e.clientX - ballsContainerBounding.left;
//   mouseY = e.clientY - ballsContainerBounding.top;
// };

// const ballTick = (delta: number) => {
//   mouseBall.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0px)`;

//   const lerpX = superLerp(previousMouseX, mouseX, rValue, delta / 1000);
//   const lerpY = superLerp(previousMouseY, mouseY, rValue, delta / 1000);

//   lerpBall.style.transform = `translate3d(${lerpX}px, ${lerpY}px, 0px)`;
//   previousMouseX = lerpX;
//   previousMouseY = lerpY;
// };

// const ballResize = () => {
//   ballsContainerBounding = ballContainer.getBoundingClientRect();
// };

// ////////////// GRPAH

// const graphCanvas = document.querySelector(
//   ".graph-canvas",
// ) as HTMLCanvasElement;
// const ctx = graphCanvas.getContext("2d");
// if (!ctx) throw new Error("no 2d context");
// let canvasBounding = graphCanvas.getBoundingClientRect();

// let offset = 50;

// const graphResize = () => {
//   canvasBounding = graphCanvas.getBoundingClientRect();
//   graphCanvas.width = canvasBounding.width * screen.dpr;
//   graphCanvas.height = canvasBounding.height * screen.dpr;
//   ctx.scale(screen.dpr, screen.dpr);
// };

// const lerpCurveBuilder =
//   (a: number, b: number, r: number, t: number) => (x: number) => {
//     return (a - b) * Math.pow(r, x * t) + b;
//   };

// const drawCurve = () => {
//   const drawingRect = {
//     width: canvasBounding.width - offset,
//     height: canvasBounding.height - offset,
//   };

//   const lerpCurve = lerpCurveBuilder(1, 0, rValue, 10);

//   ctx.clearRect(0, 0, canvasBounding.width, canvasBounding.height);
//   ctx.lineWidth = 1;

//   ctx.strokeStyle = "#F7F7F7";
//   ctx.beginPath();
//   ctx.moveTo(offset, 0);
//   ctx.lineTo(offset, canvasBounding.height);
//   ctx.moveTo(0, canvasBounding.height - offset);
//   ctx.lineTo(canvasBounding.width, canvasBounding.height - offset);
//   ctx.stroke();

//   ctx.lineWidth = 3;
//   ctx.strokeStyle = "#EF233C";
//   ctx.beginPath();
//   ctx.moveTo(0 + offset, 0);

//   for (let x = 1; x <= drawingRect.width; x++) {
//     const y = lerpCurve(x / drawingRect.width);
//     ctx.lineTo(x + offset, (1 - y) * drawingRect.height);
//   }
//   ctx.stroke();
// };

// const handleRCange = () => {
//   drawCurve();
// };

// rChangeSubscribers.push(handleRCange);

// graphResize();
// drawCurve();

// const handleResize = () => {
//   screen.width = innerWidth;
//   screen.height = innerHeight;
//   screen.dpr = devicePixelRatio;
//   ballResize();
//   graphResize();
// };

// const tick = (_: number, delta: number) => {
//   ballTick(delta);
// };

// globalTicker.subscribe(tick);
// rRangeElem.addEventListener("input", handleRRangeChange);
// rValueElem.addEventListener("change", handleRValueChange);
// ballContainer.addEventListener("mousemove", handleMouseMove);
// window.addEventListener("resize", handleResize);
