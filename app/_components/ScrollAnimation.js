"use client";
import React, { useEffect, useRef, useState } from "react";

// Reusable scroll animation component
const ScrollAnimation = ({ 
  children, 
  delay = 0, 
  duration = 700, 
  threshold = 0.1,
  rootMargin = "0px 0px -50px 0px",
  animation = "slideUp" 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold,
      rootMargin
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      });
    }, observerOptions);

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [delay, threshold, rootMargin]);

  const getAnimationClasses = () => {
    const baseClasses = `transition-all duration-${duration} ease-out`;
    
    switch (animation) {
      case "slideUp":
        return `${baseClasses} ${
          isVisible 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 translate-y-10"
        }`;
      case "slideDown":
        return `${baseClasses} ${
          isVisible 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 -translate-y-10"
        }`;
      case "slideLeft":
        return `${baseClasses} ${
          isVisible 
            ? "opacity-100 translate-x-0" 
            : "opacity-0 translate-x-10"
        }`;
      case "slideRight":
        return `${baseClasses} ${
          isVisible 
            ? "opacity-100 translate-x-0" 
            : "opacity-0 -translate-x-10"
        }`;
      case "fadeIn":
        return `${baseClasses} ${
          isVisible 
            ? "opacity-100" 
            : "opacity-0"
        }`;
      case "scale":
        return `${baseClasses} ${
          isVisible 
            ? "opacity-100 scale-100" 
            : "opacity-0 scale-95"
        }`;
      default:
        return `${baseClasses} ${
          isVisible 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 translate-y-10"
        }`;
    }
  };

  return (
    <div ref={elementRef} className={getAnimationClasses()}>
      {children}
    </div>
  );
};

export default ScrollAnimation;
