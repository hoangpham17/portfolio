const SvgIcon = ({
  src,
  ariaLabel,
  width = 24,
  height = 24,
  className = "",
}) => {
  return (
    <img
      src={src}
      alt={ariaLabel}
      width={width}
      height={height}
      className={className}
    />
  );
};

export default SvgIcon;
