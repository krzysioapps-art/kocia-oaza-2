"use client";

import { forwardRef } from "react";
import "@/app/style/ui/slider.css";

type SliderProps = {
  children: React.ReactNode;
  id?: string;
  label?: string;
};

const Slider = forwardRef<HTMLDivElement, SliderProps>(
  ({ children, id, label }, ref) => {
    return (
      <div className="slider">
        <div
          className="slider__track"
          id={id}
          ref={ref}
          role={label ? "region" : undefined}
          aria-label={label}
          tabIndex={label ? 0 : undefined}
        >
          {children}
        </div>
      </div>
    );
  }
);

Slider.displayName = "Slider";

export default Slider;
