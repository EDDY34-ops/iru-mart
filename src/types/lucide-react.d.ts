declare module 'lucide-react' {
  import { FC, SVGProps } from 'react';
  
  interface IconProps extends SVGProps<SVGSVGElement> {
    size?: string | number;
    strokeWidth?: string | number;
  }
  
  export const X: FC<IconProps>;
  export const ShoppingCart: FC<IconProps>;
  export const Star: FC<IconProps>;
  export const Heart: FC<IconProps>;
}