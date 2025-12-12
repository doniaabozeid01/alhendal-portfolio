import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent {
  isArabic = false;
  isMenuOpen = false;

  switchLang(lang: 'ar' | 'en') {
    this.isArabic = lang === 'ar';
    document.documentElement.dir = this.isArabic ? 'rtl' : 'ltr';
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      this.isMenuOpen = false;
    }
  }

  // اختيارية: تقفلي المنيو لو المستخدم عمل scroll
  @HostListener('window:scroll')
  onScroll() {
    this.isMenuOpen = false;
  }



}
