import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

  constructor(
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {

    this.titleService.setTitle(
      'Google SEO Project using Angular'
    );

    this.metaService.addTags([
      {
        name: 'description',
        content:
          'SEO project built with Angular following Google SEO guidelines including meta tags, sitemap, robots.txt and Core Web Vitals'
      },
      {
        name: 'keywords',
        content:
          'google seo project, angular seo, seo using google tools'
      },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: 'Your Name' }
    ]);
  }
}
