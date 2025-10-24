import React from "react";
import { SVGProps } from "react";

interface Props extends SVGProps<SVGSVGElement> {
  src: string;
  ariaLabel: string;
}

function SvgIcon(props: Props) {
  const {
    id = "id",
    src,
    ariaLabel,
    className = "h-full w-full",
    viewBox,
    width = 16,
    height = width,
  } = props;

  return (
    <svg
      width={width}
      height={height}
      viewBox={viewBox}
      className={`pointer-events-none duration-300 ${className}`}
      aria-label={ariaLabel}
    >
      <use href={`${src}#${id}`} width={width} height={height} />
    </svg>
  );
}

export default SvgIcon;
