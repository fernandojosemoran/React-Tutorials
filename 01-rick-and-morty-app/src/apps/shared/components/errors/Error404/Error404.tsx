import './Error404.css';

import { useNavigate } from 'react-router';
import { useEffect, useRef } from 'react';
import { rootRoute } from '../../../../../routes';
import scrolling from '../../../helpers/scrolling';

const primaryColor: string = '#2f3640';
const secondaryColor: string = '#f5f6fa';

function Error404(): React.ReactElement {
  const navigate = useNavigate();

  const visorCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cordCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const axisY1 = useRef<number>(100);
  const axisY2 = useRef<number>(100);
  const axisY3 = useRef<number>(100);

  const axisY1Forward = useRef<boolean>(true);
  const axisY2Forward = useRef<boolean>(false);
  const axisY3Forward = useRef<boolean>(true);

  function drawVisor(): void {
    const ctx = visorCanvasRef.current?.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(5, 45);
    ctx.bezierCurveTo(15, 64, 45, 64, 55, 45);

    ctx.lineTo(55, 20);
    ctx.bezierCurveTo(55, 15, 50, 10, 45, 10);

    ctx.lineTo(15, 10);
    ctx.bezierCurveTo(15, 10, 5, 10, 5, 20);
    ctx.lineTo(5, 45);

    ctx.fillStyle = primaryColor;
    ctx.strokeStyle = secondaryColor;
    ctx.fill();
    ctx.stroke();
  }

  const startAnimation = (): void => {
    const ctx = cordCanvasRef.current?.getContext('2d');

    if (!ctx) return;

    drawVisor();

    const animate = (): void => {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, innerWidth, innerHeight);

      ctx.beginPath();
      ctx.moveTo(130, 170);
      ctx.bezierCurveTo(
        250,
        axisY1.current,
        345,
        axisY2.current,
        400,
        axisY3.current
      );

      ctx.strokeStyle = 'white';
      ctx.lineWidth = 8;
      ctx.stroke();

      if (axisY1.current === 100) axisY1Forward.current = true;
      if (axisY1.current === 300) axisY1Forward.current = false;

      if (axisY2.current === 100) axisY2Forward.current = true;
      if (axisY2.current === 310) axisY2Forward.current = false;

      if (axisY3.current === 100) axisY3Forward.current = true;
      if (axisY3.current === 317) axisY3Forward.current = false;

      axisY1.current += axisY1Forward.current ? 1 : -1;
      axisY2.current += axisY2Forward.current ? 1 : -1;
      axisY3.current += axisY3Forward.current ? 1 : -1;
    };

    animate();
  };

  useEffect(() => {
    scrolling({ status: 'disable' });
    return (): void => scrolling({ status: 'enable' });
  }, []);

  useEffect(startAnimation, []);

  return (
    <div className="error-404__container">
      <div className="moon"></div>
      <div className="moon__crater moon__crater1"></div>
      <div className="moon__crater moon__crater2"></div>
      <div className="moon__crater moon__crater3"></div>

      <div className="star star1"></div>
      <div className="star star2"></div>
      <div className="star star3"></div>
      <div className="star star4"></div>
      <div className="star star5"></div>

      <div className="error">
        <div className="error__title">404</div>

        <div className="error__subtitle">Hmmm...</div>

        <div className="error__description">
          It looks like one of the developers fell asleep
        </div>

        <button className="error__button error__button--active">LOGIN</button>

        <button
          className="error__button"
          onClick={() => navigate(rootRoute.path!)}
        >
          Home
        </button>
      </div>

      <div className="astronaut">
        <div className="astronaut__backpack"></div>
        <div className="astronaut__body"></div>
        <div className="astronaut__body__chest"></div>
        <div className="astronaut__arm-left1"></div>
        <div className="astronaut__arm-left2"></div>
        <div className="astronaut__arm-right1"></div>
        <div className="astronaut__arm-right2"></div>
        <div className="astronaut__arm-thumb-left"></div>
        <div className="astronaut__arm-thumb-right"></div>
        <div className="astronaut__leg-left"></div>
        <div className="astronaut__leg-right"></div>
        <div className="astronaut__foot-left"></div>
        <div className="astronaut__foot-right"></div>
        <div className="astronaut__wrist-left"></div>
        <div className="astronaut__wrist-right"></div>

        <div className="astronaut__cord">
          <canvas ref={cordCanvasRef} height="500px" width="500px"></canvas>
        </div>

        <div className="astronaut__head">
          <canvas ref={visorCanvasRef} width="60px" height="60px"></canvas>
          <div className="astronaut__head-visor-flare1"></div>
          <div className="astronaut__head-visor-flare2"></div>
        </div>
      </div>
    </div>
  );
}

export default Error404;
