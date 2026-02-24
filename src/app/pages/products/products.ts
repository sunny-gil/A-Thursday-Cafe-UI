import {
  Component,
  Input,
  OnInit,
  AfterViewInit,
  ChangeDetectorRef,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { productService } from '../../service/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class ProductsComponent
  implements OnInit, AfterViewInit, OnDestroy {

  @Input() limit: number | null = null;
  @Input() showCategory: boolean = true;

  categories: any[] = [];
  flatProducts: any[] = [];
  activeCategory: number | null = null;
  selectedType: string | null = null;

  private isDragging = false;
  private startX = 0;
  private scrollLeft = 0;

  private parallaxInitialized = false;

  constructor(
    private productService: productService,
    private cdr: ChangeDetectorRef
  ) {}

  /* ================= INIT ================= */

  ngOnInit(): void {
    this.loadProducts();
  }

  ngAfterViewInit(): void {
    this.initParallaxEffect();
  }

  ngOnDestroy(): void {
    this.removeParallaxEffect();
  }

  /* ================= LOAD PRODUCTS ================= */

  loadProducts() {
    this.productService.getProducts(this.selectedType)
      .subscribe(res => {

        const data = res?.data || [];

        if (!this.showCategory) {
          this.flatProducts = data.flatMap((cat: any) => cat.products);

          if (this.limit) {
            this.flatProducts = this.flatProducts.slice(0, this.limit);
          }

        } else {
          this.categories = data;

          if (this.categories.length > 0) {
            this.activeCategory = this.categories[0].category_id;
          }
        }

        this.cdr.detectChanges();

        // Reinitialize parallax after DOM update
        setTimeout(() => {
          this.initParallaxEffect();
        }, 0);

      });
  }

  changeType(type: string | null) {
    this.selectedType = type;
    this.loadProducts();
  }

  toggleCategory(id: number) {
    this.activeCategory =
      this.activeCategory === id ? null : id;
  }

  /* ================= DRAG SCROLL ================= */

  startDrag(event: MouseEvent, container: HTMLElement) {
    this.isDragging = true;
    container.classList.add('dragging');
    this.startX = event.pageX - container.offsetLeft;
    this.scrollLeft = container.scrollLeft;
  }

  stopDrag(container: HTMLElement) {
    this.isDragging = false;
    container.classList.remove('dragging');
  }

  onDrag(event: MouseEvent, container: HTMLElement) {
    if (!this.isDragging) return;

    event.preventDefault();
    const x = event.pageX - container.offsetLeft;
    const walk = (x - this.startX) * 1.5;
    container.scrollLeft = this.scrollLeft - walk;
  }

  /* ================= ULTRA PREMIUM PARALLAX ================= */

  private initParallaxEffect() {

    if (window.innerWidth <= 768) return; // mobile disable

    const cards = document.querySelectorAll('.product-card');

    cards.forEach((card: any) => {

      // Prevent duplicate listeners
      card.onmousemove = null;
      card.onmouseleave = null;

      card.onmousemove = (e: MouseEvent) => {

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;

        card.style.transform =
          `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
      };

      card.onmouseleave = () => {
        card.style.transform =
          'rotateX(0deg) rotateY(0deg) scale(1)';
      };

    });

    this.parallaxInitialized = true;
  }

  private removeParallaxEffect() {
    const cards = document.querySelectorAll('.product-card');

    cards.forEach((card: any) => {
      card.onmousemove = null;
      card.onmouseleave = null;
      card.style.transform = '';
    });
  }

}