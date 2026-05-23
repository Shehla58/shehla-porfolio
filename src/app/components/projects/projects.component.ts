import { Component } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { projectStackIcon } from '../../core/utils/project-stack-icon';
import { StaggerRevealDirective } from '../../shared/directives/stagger-reveal.directive';
import { SectionHeadingComponent } from '../../shared/ui/section-heading/section-heading.component';
import { IconComponent } from '../../shared/icons/social-icons.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [SectionHeadingComponent, IconComponent, StaggerRevealDirective],
  template: `
    <section id="projects" class="page-section section-alt">
      <div class="container-main">
        <app-section-heading
          eyebrow="Projects"
          title="Selected"
          titleAccent="work"
          description="Job Seeker, Jeddah Harmain, React & Angular builds."
        />

        <div class="section-content">
          <div class="projects-grid" appStaggerReveal [stagger]="95" [startDelay]="60">
            @for (project of portfolio.projects; track project.title) {
              <a
                class="project-card-link group"
                data-stagger
                [href]="project.repoUrl ?? portfolio.githubProfile"
                [attr.target]="project.repoUrl ? '_blank' : null"
                [attr.rel]="project.repoUrl ? 'noopener noreferrer' : null"
              >
                <div class="project-card-top"></div>
                <div class="project-card-body">
                  <div class="project-card-head">
                    <span
                      class="project-card-icon"
                      [class.project-card-icon--angular]="stackIcon(project) === 'angular'"
                      [class.project-card-icon--react]="stackIcon(project) === 'react'"
                      [class.project-card-icon--dotnet]="stackIcon(project) === 'dotnet'"
                      aria-hidden="true"
                    >
                      <app-icon [name]="stackIcon(project)" className="h-6 w-6" />
                    </span>
                    <div class="min-w-0 flex-1">
                      <h3 class="project-card-title">{{ project.title }}</h3>
                    </div>
                    @if (project.repoUrl) {
                      <app-icon
                        name="external"
                        className="h-4 w-4 text-muted-foreground shrink-0 opacity-50 group-hover:opacity-100 group-hover:text-primary"
                      />
                    }
                  </div>
                  <p class="project-card-desc">{{ project.description }}</p>
                  <div class="project-card-tags">
                    @for (tag of project.tags.slice(0, 3); track tag) {
                      <span class="project-tag">{{ tag }}</span>
                    }
                  </div>
                </div>
              </a>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  readonly portfolio = PORTFOLIO;
  readonly stackIcon = projectStackIcon;
}
