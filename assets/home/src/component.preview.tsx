// Editor preview entry point for the Spin Raiders front page component.
import React from 'react';
import type { ComponentProps, FC } from 'react';
import {
  withDefaults,
  withFallbackPlaceholder,
} from '@wix/react-component-utils';
import Component from './home-landing';
import { defaultProps } from './home-landing.props';

const HomeLandingPreview: FC<ComponentProps<typeof Component>> = (props) => {
  return <Component {...props} />;
};

const HomeLandingPreviewWithFallback = withFallbackPlaceholder(HomeLandingPreview, {
  requiredDataFields: [],
  rootClassName: 'home-landing',
});

export default withDefaults(
  HomeLandingPreviewWithFallback,
  defaultProps
);
