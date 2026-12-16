import React from 'react';
import { Container } from './Container';

interface SectionProps {
  children: React.ReactNode;
  surface?: 'canvas' | 'white';
  bordered?: boolean;
  className?: string;
  id?: string;
}

/**
 * Transparent vertical rhythm wrapper keeping the page background continuous across all sections.
 */
export const Section: React.FC<SectionProps> = ({
  children,
  className = '',
  id,
}) => {
  return (
    <section id={id} className={`py-10 sm:py-12 lg:py-14 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
};
