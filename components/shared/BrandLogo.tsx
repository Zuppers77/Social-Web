import Image from 'next/image';

interface BrandLogoProps {
  className?: string;
  imageSize?: number;
  textClassName?: string;
  showText?: boolean;
}

export default function BrandLogo({
  className = 'flex items-center justify-center gap-3',
  imageSize = 32,
  textClassName = 'text-display-xs font-bold',
  showText = true,
}: BrandLogoProps) {
  return (
    <div className={className}>
      <Image src="/assets/brand-logo.svg" alt="Sociality" width={imageSize} height={imageSize} />
      {showText && <span className={textClassName}>Sociality</span>}
    </div>
  );
}
