import { Component, input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `@switch (name()) {
    @case ('github') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" [attr.class]="className()">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    }
    @case ('linkedin') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" [attr.class]="className()">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    }
    @case ('mail') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [attr.class]="className()">
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    }
    @case ('whatsapp') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" [attr.class]="className()">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
      </svg>
    }
    @case ('arrow-down') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [attr.class]="className()">
        <path d="M12 5v14M19 12l-7 7-7-7"/>
      </svg>
    }
    @case ('map-pin') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [attr.class]="className()">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    }
    @case ('briefcase') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [attr.class]="className()">
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        <rect width="20" height="14" x="2" y="6" rx="2"/>
      </svg>
    }
    @case ('code') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [attr.class]="className()">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    }
    @case ('angular') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" [attr.class]="className()">
        <path d="M12 2.5 3.5 6.5l1.2 10.2L12 22l7.3-5.3 1.2-10.2L12 2.5zm0 2.4 5.1 1.8-.9 7.5L12 17.8l-4.2-3.6-.9-7.5L12 4.9zM12 8.8l2.8 5.5H9.2L12 8.8z"/>
      </svg>
    }
    @case ('react') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" [attr.class]="className()">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/>
        <ellipse cx="12" cy="12" rx="10" ry="3.8"/>
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)"/>
      </svg>
    }
    @case ('dotnet') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" [attr.class]="className()">
        <path d="M4 4h16v16H4V4zm2 2v12h2.2l5.2-4.8V18h2V6h-2.2L8 10.8V6H6zm4.2 0h1.6v3.4L14.6 6h-1.6v4.2L10 6H8.2v12h1.6v-4l2.2 4h1.6v-4.2l2.2 4.2h1.6V6h-1.6l-2.2-4.2V6z"/>
      </svg>
    }
    @case ('typescript') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" [attr.class]="className()">
        <rect x="2" y="2" width="20" height="20" rx="3" opacity="0.2"/>
        <path d="M13.5 10.2c.8-.9 2.1-1.4 3.4-1.3 2.2 0 3.6 1.2 3.6 3.2 0 2.4-1.4 3.2-4.2 4.1-1.8.6-2.1 1-2.1 2v.8H9.8v-.9c0-1.8.6-2.7 3.2-3.5 1.6-.5 2-.9 2-1.7 0-.8-.6-1.3-1.6-1.3-1 0-1.7.5-1.9 1.4H9.2c.2-2.2 1.9-3.8 4.3-3.8zm-4 7.5h5.2v2.3H9.5v-2.3z"/>
      </svg>
    }
    @case ('javascript') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" [attr.class]="className()">
        <rect x="2" y="2" width="20" height="20" rx="3" opacity="0.2"/>
        <path d="M14.2 16.8c-.6 1-1.7 1.6-3 1.6-2.2 0-3.5-1.3-3.5-3.6h2.2c0 1 .5 1.5 1.3 1.5.7 0 1.2-.4 1.2-1 0-.7-.5-1-1.8-1.4-2.1-.6-3-1.4-3-3 0-1.7 1.3-2.9 3.2-2.9 1.9 0 3.1 1 3.4 2.7h-2.2c-.2-.8-.8-1.2-1.5-1.2-.7 0-1.1.4-1.1.9 0 .6.4.9 1.6 1.3 2.4.7 3.2 1.6 3.2 3.2 0 1.9-1.4 3.2-3.7 3.2z"/>
      </svg>
    }
    @case ('tailwind') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" [attr.class]="className()">
        <path d="M12 8.5c-3.5 0-5.7 1.7-6.6 5.1 1.2-1.6 2.6-2.2 4.2-1.9.9.2 1.6.7 2.3 1.3 1.3 1.1 2.8 1.9 4.6 1.9 3.5 0 5.7-1.7 6.6-5.1-1.2 1.6-2.6 2.2-4.2 1.9-.9-.2-1.6-.7-2.3-1.3-1.3-1.1-2.8-1.9-4.6-1.9zm-6.6 7.1c1.2-1.6 2.6-2.2 4.2-1.9.9.2 1.6.7 2.3 1.3 1.3 1.1 2.8 1.9 4.6 1.9 3.5 0 5.7-1.7 6.6-5.1-1.2 1.6-2.6 2.2-4.2 1.9-.9-.2-1.6-.7-2.3-1.3-1.3-1.1-2.8-1.9-4.6-1.9-3.5 0-5.7 1.7-6.6 5.1z"/>
      </svg>
    }
    @case ('api') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [attr.class]="className()">
        <path d="M4 7h16M4 12h10M4 17h16"/>
        <circle cx="18" cy="12" r="2" fill="currentColor" stroke="none"/>
      </svg>
    }
    @case ('external') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [attr.class]="className()">
        <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      </svg>
    }
    @case ('menu') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [attr.class]="className()">
        <line x1="4" x2="20" y1="12" y2="12"/>
        <line x1="4" x2="20" y1="6" y2="6"/>
        <line x1="4" x2="20" y1="18" y2="18"/>
      </svg>
    }
    @case ('x') {
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [attr.class]="className()">
        <path d="M18 6 6 18M6 6l12 12"/>
      </svg>
    }
  }`,
})
export class IconComponent {
  name = input.required<
    | 'github'
    | 'linkedin'
    | 'mail'
    | 'whatsapp'
    | 'arrow-down'
    | 'map-pin'
    | 'briefcase'
    | 'code'
    | 'angular'
    | 'react'
    | 'dotnet'
    | 'typescript'
    | 'javascript'
    | 'tailwind'
    | 'api'
    | 'external'
    | 'menu'
    | 'x'
  >();
  className = input('h-5 w-5');
}
