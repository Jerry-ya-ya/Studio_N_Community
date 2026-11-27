import { ChangeDetectorRef, Component, DestroyRef, ElementRef, HostListener, OnInit, ViewChild, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ThemeService } from '../../../core/services/theme.service';

interface SubjectConfig {
  title: string;
  url: string;
}

@Component({
  selector: 'app-math-knowledge',
  standalone: false,
  templateUrl: './math-knowledge.component.html',
  styleUrl: './math-knowledge.component.css'
})
export class MathKnowledgeComponent implements OnInit {
  @ViewChild('subjectFrame') private frame?: ElementRef<HTMLIFrameElement>;
  private readonly destroyRef = inject(DestroyRef);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private config?: SubjectConfig;
  private frameOrigin = '';
  private readonly theme = inject(ThemeService);
  private readonly http = inject(HttpClient);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly translate = inject(TranslateService);

  source?: SafeResourceUrl;
  standaloneUrl = '';
  subjectTitle = '';
  height = 900;
  failed = false;

  ngOnInit(): void {
    this.http.get<SubjectConfig>('assets/data/subject-toolbox.json')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: config => {
          this.config = config;
          this.updateSource();
        },
        error: () => {
          this.failed = true;
          this.changeDetector.markForCheck();
        }
      });
    this.translate.onLangChange.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.updateSource());
  }

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent): void {
    if (event.source !== this.frame?.nativeElement.contentWindow || event.origin !== this.frameOrigin) return;
    const data = event.data;
    if (data?.type !== 'eden:subject:resize' || data.version !== 1 ||
        !Number.isFinite(data.height) || data.height < 100 || data.height > 20000) return;
    this.height = Math.ceil(data.height);
  }

  private updateSource(): void {
    if (!this.config) return;
    try {
      const url = new URL(this.config.url, document.baseURI);
      if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Unsupported subject URL');
      url.searchParams.set('lang', this.translate.getCurrentLang() || 'zh-TW');
      url.searchParams.set('theme', ['ivory', 'mint'].includes(this.theme.activeTheme) ? 'light' : 'dark');
      url.searchParams.delete('embed');
      url.searchParams.delete('parentOrigin');
      this.standaloneUrl = url.href;
      url.searchParams.set('embed', '1');
      url.searchParams.set('parentOrigin', window.location.origin);
      this.frameOrigin = url.origin;
      this.subjectTitle = this.config.title;
      this.height = 900;
      this.source = this.sanitizer.bypassSecurityTrustResourceUrl(url.href);
    } catch {
      this.failed = true;
    }
    this.changeDetector.markForCheck();
  }
}
