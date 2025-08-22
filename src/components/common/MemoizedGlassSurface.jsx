import React, { memo } from 'react';
import GlassSurface from '../../Animations/GlassSurface/GlassSurface';

const MemoizedGlassSurface = memo(GlassSurface, (prevProps, nextProps) => {
  return (
    prevProps.children === nextProps.children &&
    prevProps.className === nextProps.className &&
    prevProps.width === nextProps.width &&
    prevProps.height === nextProps.height &&
    prevProps.borderRadius === nextProps.borderRadius &&
    prevProps.opacity === nextProps.opacity &&
    prevProps.blur === nextProps.blur &&
    prevProps.brightness === nextProps.brightness &&
    prevProps.backgroundOpacity === nextProps.backgroundOpacity &&
    prevProps.saturation === nextProps.saturation &&
    prevProps.borderWidth === nextProps.borderWidth &&
    prevProps.style === nextProps.style
  );
});

MemoizedGlassSurface.displayName = 'MemoizedGlassSurface';

export default MemoizedGlassSurface;
