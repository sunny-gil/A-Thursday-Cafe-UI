import {
  Component,
  Input,
  OnInit,
  AfterViewInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BlogService } from '../../service/blog.service';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './blog.html',
  styleUrls: ['./blog.css'],
})
export class BlogComponent implements OnInit, AfterViewInit {

  @Input() limit: number | null = null;

  blogs: any[] = [];

  /* ====== READ BLOG MODAL ====== */
  selectedBlog: any = null;

  showAddBlogModal = false;

  title = '';
  content = '';
  image!: File;

  constructor(
    private blogService: BlogService,
    private router: Router,
    private cdr: ChangeDetectorRef   // ✅ Added
  ) {}

  ngOnInit(): void {
    this.loadBlogs();
  }

  ngAfterViewInit(): void {
    this.initScrollAnimation();
  }

  /* ================= LOAD ================= */
  loadBlogs(): void {
    this.blogService.getBlogs().subscribe(res => {
      const data = this.limit ? res.slice(0, this.limit) : res;

      this.blogs = data.map((b: any) => ({
        ...b,
        likes: b.likes || 0,
        liked: false
      }));

      this.cdr.detectChanges();   // ✅ Force UI update

      setTimeout(() => this.initScrollAnimation(), 100);
    });
  }

  /* ================= SCROLL ANIMATION ================= */
  private initScrollAnimation(): void {
    const cards = document.querySelectorAll('.blog-card');

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      },
      { threshold: 0.25 }
    );

    cards.forEach(card => observer.observe(card));
  }

  /* ================= NAV ================= */
  goToAllBlogs() {
    this.router.navigate(['/blogs']);
  }

  /* ================= MODALS ================= */
  openReadBlog(blog: any) {
    this.selectedBlog = blog;
    this.cdr.detectChanges();   // ✅ ensure modal updates
  }

  closeReadBlog() {
    this.selectedBlog = null;
  }

  openAddBlogModal() {
    this.showAddBlogModal = true;
  }

  closeAddBlogModal() {
    this.showAddBlogModal = false;
    this.resetForm();
  }

  onImage(e: any) {
    this.image = e.target.files[0];
  }

  submitBlog() {
    if (!localStorage.getItem('token')) {
      alert('Login required');
      return;
    }

    const fd = new FormData();
    fd.append('title', this.title);
    fd.append('content', this.content);
    fd.append('image', this.image);

    this.blogService.addBlog(fd).subscribe(() => {
      this.closeAddBlogModal();
      this.loadBlogs();
      this.cdr.detectChanges();   // ✅ refresh UI after add
    });
  }

  resetForm() {
    this.title = '';
    this.content = '';
    this.image = null as any;
  }

  /* ================= LIKE FUNCTION ================= */
  toggleLike(blog: any) {
    blog.liked = !blog.liked;

    if (blog.liked) {
      blog.likes = (blog.likes || 0) + 1;
    } else {
      blog.likes = blog.likes - 1;
    }

    this.cdr.detectChanges();   // ✅ instant UI update
  }
}