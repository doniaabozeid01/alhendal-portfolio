import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CompanyProfileComponent } from './pages/company-profile/company-profile.component';
import { NavbarComponent } from './pages/navbar/navbar.component';
import { HeroComponent } from './pages/hero/hero.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StoryComponent } from './pages/story/story.component';
import { SectorsComponent } from './pages/sectors/sectors.component';
import { FooterComponent } from './pages/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    CompanyProfileComponent,
    NavbarComponent,
    HeroComponent,
    StoryComponent,
    SectorsComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    CarouselModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
