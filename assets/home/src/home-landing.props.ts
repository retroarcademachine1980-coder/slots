import type { Direction } from '@wix/editor-react-types';

export type HomeLandingProps = {
  id: string;
  className?: string;
  direction?: Direction;
};

export const defaultProps = {} as const satisfies Omit<HomeLandingProps, 'id' | 'className'>;
