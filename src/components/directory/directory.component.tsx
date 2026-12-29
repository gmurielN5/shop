import { useState, useEffect } from 'react';
import DirectoryItem from '../directory-item/directory-item.component';

import { collections } from '../../data/collections';

import {
  DirectoryContainer,
  DirectoryWrapper,
  SlideNav,
  SlideButton,
} from './directory.styles';

const SLIDE_DURATION = 5000;

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const Directory = () => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;

    const timeout = setTimeout(
      () => setIndex((index + 1) % collections.length),
      SLIDE_DURATION
    );

    return () => clearTimeout(timeout);
  }, [index, isPaused]);

  return (
    <DirectoryContainer
      aria-label="Collections"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <DirectoryWrapper $index={index}>
        {collections.map((collection, idx) => (
          <DirectoryItem
            key={collection.title}
            collection={collection}
            isActive={index === idx}
          />
        ))}
      </DirectoryWrapper>
      <SlideNav>
        {collections.map(({ title }, idx) => (
          <SlideButton
            key={title}
            type="button"
            $active={index === idx}
            aria-label={`Show ${title}`}
            aria-current={index === idx}
            onClick={() => setIndex(idx)}
          >
            {title}
          </SlideButton>
        ))}
      </SlideNav>
    </DirectoryContainer>
  );
};

export default Directory;
