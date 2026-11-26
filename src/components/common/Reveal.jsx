import { motion, useReducedMotion } from "motion/react";

const easing = [0.22, 1, 0.36, 1];

function Reveal({
  as = "div",
  animateOnLoad = false,
  delay = 0,
  duration = 0.65,
  y = 18,
  viewportAmount = 0.15,
  className,
  children,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();
  const MotionElement = motion[as];
  const initial = shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y };
  const visible = { opacity: 1, y: 0 };

  return (
    <MotionElement
      initial={initial}
      animate={animateOnLoad ? visible : undefined}
      whileInView={!animateOnLoad ? visible : undefined}
      viewport={{ once: true, amount: viewportAmount, margin: "0px 0px -48px 0px" }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: easing,
      }}
      className={className}
      {...props}
    >
      {children}
    </MotionElement>
  );
}

export default Reveal;
