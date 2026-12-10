import React, {useRef} from 'react';

export default function MotionSurface({children, className=''}) {
 const surface = useRef(null);
 function move(event) {
   if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
   const bounds = surface.current.getBoundingClientRect();
   const x = (event.clientX - bounds.left) / bounds.width - .5;
   const y = (event.clientY - bounds.top) / bounds.height - .5;
   const style = surface.current.style;
   style.setProperty('--tilt-x', (-y * 9).toFixed(2) + 'deg');
   style.setProperty('--tilt-y', (x * 11).toFixed(2) + 'deg');
 }
 function reset() {
   surface.current.style.removeProperty('--tilt-x');
   surface.current.style.removeProperty('--tilt-y');
 }
 return <div ref={surface} className={'motionSurface '+className} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
   <div className="motionPlane">{children}</div>
 </div>;
}
