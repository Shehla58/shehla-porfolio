import { Component } from '@angular/core';
import { PORTFOLIO, Skill } from '../../core/data/portfolio.data';
import { SectionHeadingComponent } from '../../shared/ui/section-heading/section-heading.component';
import { SkillBarDirective } from '../../shared/directives/skill-bar.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SectionHeadingComponent, SkillBarDirective],
  template: `
    <section id="skills" class="page-section section-alt">
      <div class="container-main">
        <app-section-heading
          eyebrow="Skills"
          title="Technologies I"
          titleAccent="work with"
          description="Frontend craft through .NET-backed APIs."
        />

        <div class="section-content">
          <div class="skills-grid">
            @for (category of categories; track category.key) {
              <div class="panel-card skill-row">
                <div class="skill-row-header">
                  <span class="skill-row-icon">{{ category.short }}</span>
                  <span class="skill-row-title">{{ category.label }}</span>
                </div>
                @for (skill of getSkills(category.key); track skill.name) {
                  <div class="skill-item">
                    <div class="skill-item-meta">
                      <span class="skill-item-name">{{ skill.name }}</span>
                      <span class="skill-item-level">{{ skill.level }}%</span>
                    </div>
                    <div class="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div class="skill-bar-fill" appSkillBar [level]="skill.level"></div>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  readonly portfolio = PORTFOLIO;
  readonly categories = [
    { key: 'frontend' as const, label: 'Frontend', short: 'FE' },
    { key: 'backend' as const, label: 'Backend & APIs', short: 'BE' },
    { key: 'tools' as const, label: 'Tools & Design', short: 'TD' },
  ];

  getSkills(category: Skill['category']): Skill[] {
    return this.portfolio.skills.filter((s) => s.category === category);
  }
}
