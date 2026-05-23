import { Project } from '../data/portfolio.data';

export type ProjectStackIcon =
  | 'angular'
  | 'react'
  | 'dotnet'
  | 'typescript'
  | 'javascript'
  | 'tailwind'
  | 'api'
  | 'code';

export function projectStackIcon(project: Project): ProjectStackIcon {
  const tags = project.tags.join(' ').toLowerCase();

  if (tags.includes('angular')) return 'angular';
  if (tags.includes('react')) return 'react';
  if (tags.includes('.net') || tags.includes('c#')) return 'dotnet';
  if (tags.includes('typescript')) return 'typescript';
  if (tags.includes('tailwind')) return 'tailwind';
  if (tags.includes('javascript')) return 'javascript';
  if (tags.includes('rest') || tags.includes('api')) return 'api';

  return 'code';
}
