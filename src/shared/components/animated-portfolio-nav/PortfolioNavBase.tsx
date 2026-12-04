import AnimatedPortfolioNav from './AnimatedPortfolioNav';
import PortfolioNav from './PortfolioNav';
import type { PortfolioNavProps } from './types';

export interface PortfolioNavBaseProps extends PortfolioNavProps {
  variant?: 'regular' | 'animated';
}

export default function PortfolioNavBase({ variant = 'regular', ...props }: PortfolioNavBaseProps) {
  return variant === 'animated' ? <AnimatedPortfolioNav {...props} /> : <PortfolioNav {...props} />;
}
