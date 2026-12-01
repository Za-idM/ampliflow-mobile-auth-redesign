import brandSvg from './brand-svg.txt?raw';

type BrandLogoProps = {
  className?: string;
};

export default function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <span
      className={`brand-logo ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: brandSvg }}
    />
  );
}
