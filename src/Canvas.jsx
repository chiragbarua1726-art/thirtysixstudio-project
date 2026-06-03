import React, { useState, useRef, useEffect } from 'react';
import canvasimages from './canvasimages';
import { useGSAP } from '@gsap/react';
import gsap from "gsap";

function Canvas({ details }) {
    const { startIndex, numImages, duration, size, top, left, zIndex } = details;
    const [index, setIndex] = useState(startIndex);
    const canvasRef = useRef(null);
    const indexRef = useRef(index);

  
    useEffect(() => {
        indexRef.current = index;
    }, [index]);

    useGSAP(() => {
        
        const animated = { value: startIndex };
        const tween = gsap.to(animated, {
            value: startIndex + numImages - 1,
            duration: duration,
            repeat: -1,
            ease: "linear",
            onUpdate: () => {
               
                const val = Math.round(animated.value);
                if (val !== indexRef.current) {
                    setIndex(val);
                }
            }
        });
        return () => {
            tween.kill();
        };
    }, [startIndex, numImages, duration]);

    useGSAP(() => {

        if (canvasRef.current) {
            gsap.fromTo(
                canvasRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 1, ease: "power2.inOut" }
            );
        }
    }, []);

    useEffect(() => {
        const scale = window.devicePixelRatio || 1;
        const canvas = canvasRef.current;
        if (canvas && canvasimages[index]) {
            const ctx = canvas.getContext('2d');
            const img = new window.Image();
            img.onload = function () {
                canvas.width = canvas.offsetWidth * scale;
                canvas.height = canvas.offsetHeight * scale;
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                ctx.scale(scale, scale);
                ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
                ctx.drawImage(img, 0, 0, canvas.offsetWidth, canvas.offsetHeight);
            };
            img.src = canvasimages[index];
        }
    }, [index, size]);

    return (
        <canvas
            data-scroll
            data-scroll-speed={((top - 50) / 15).toFixed(1)}
            ref={canvasRef}
            className="absolute will-change-transform"
            style={{
                width: `${size * 1.5}px`,
                height: `${size * 1.5}px`,
                top: `${top}%`,
                left: `${left}%`,
                zIndex: zIndex,
            }}
            id="canvas"
        ></canvas>
    );
}

export default Canvas;