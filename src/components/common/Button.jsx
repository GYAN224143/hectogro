import { Link } from "react-router-dom";

const variants = {
  primary:
    "bg-[var(--brand-orange)] text-white shadow-md hover:bg-[var(--brand-teal)] hover:shadow-lg",
  secondary:
    "border border-[var(--brand-teal)] bg-white text-[var(--brand-teal)] hover:border-[var(--brand-orange)] hover:text-[var(--brand-orange)]",
};

function Button({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-orange)] ${variants[variant] || variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;