import type { LogoProps } from '.';
import { classNames } from '../utils/classNames';
import PreviewLink from '../common/PreviewLink';
import logo from './logo.svg';

export default function Logo({
  className,
  size = 52,
  hasLabel,
  inert = false,
  src = logo,
}: LogoProps) {
  return (
    <PreviewLink to="/" preview={inert} className={classNames(className, 'flex-center  gap-3')}>
      <img src={src} height={size} width={size} alt="blk labs main logo" />
      {hasLabel && <span className="text-white">BLK Labs</span>}
    </PreviewLink>
  );
}
