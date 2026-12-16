import * as React from 'react';

export interface UniconProps extends React.SVGAttributes<SVGSVGElement> {
  /** Fill colour. Default: `'currentColor'`. */
  color?: string;
  /** Width and height, in pixels. Default: `24`. */
  size?: string | number;
}

export type Unicon = React.FC<UniconProps>;
