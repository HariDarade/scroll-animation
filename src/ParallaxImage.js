// src/ParallaxImage.js
import React, { useState, useEffect } from 'react';
import './ParallaxImage.css'; // Import the stylesheet for this component

const ParallaxImage = ({ src, speed, style }) => {
    // 1. State to store the window's scroll position
    const [offsetY, setOffsetY] = useState(0);

    // 2. Function to update the state on scroll
    const handleScroll = () => {
        setOffsetY(window.scrollY);
    };

    // 3. Effect to add and remove the scroll event listener
    useEffect(() => {
        // Add listener when component mounts
        window.addEventListener('scroll', handleScroll);

        // Remove listener when component unmounts to prevent memory leaks
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []); // Empty array means this effect runs only once

    // 4. Render the component
    return (
        <div
            className="parallax-image-container"
            style={{
                ...style, // Apply positioning styles passed via props
                // The transform property creates the parallax animation
                transform: `translateY(${offsetY * speed}px)`,
            }}
        >
            <img src={src} alt="Parallax background" />
        </div>
    );
};

export default ParallaxImage;