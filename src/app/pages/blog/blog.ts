import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BlogService } from '../../service/blog.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './blog.html',
  styleUrls: ['./blog.css'],
})
export class BlogComponent implements OnInit {
  /* ====== INPUT ====== */
  @Input() limit: number | null = null; // Dashboard: 3 | Blog page: null

  /* ====== DATA ====== */
  blogs: any[] = [];
  baseUrl = `${environment.Image_URL}`;

  /* ====== READ BLOG MODAL ====== */
  selectedBlog: any = null;
  blogContent: string = '';

  /* ====== ADD BLOG MODAL ====== */
  showAddBlogModal = false;

  title = '';
  content = '';
  image!: File;

  /* ====== WORD COUNTER ====== */
  maxWords = 300;
  wordCount = 0;

  constructor(
    private blogService: BlogService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadBlogs();
  }

  /* ================= LOAD BLOGS ================= */
  loadBlogs(): void {
    this.blogService.getBlogs().subscribe({
      next: (res: any[]) => {
        this.blogs = this.limit ? res.slice(0, this.limit) : res;
      },
      error: (err: any) => {
        console.error('Error loading blogs', err);
      },
    });
  }

  /* ================= NAVIGATION ================= */
  goToAllBlogs(): void {
    this.router.navigate(['/blog']);
  }

  /* ================= READ BLOG ================= */
  openReadBlog(blog: any): void {
    this.selectedBlog = blog;
  }

  closeReadBlog(): void {
    this.selectedBlog = null;
  }

  /* ================= ADD BLOG ================= */
  openAddBlogModal(): void {
    this.showAddBlogModal = true;
  }

  closeAddBlogModal(): void {
    this.showAddBlogModal = false;
    this.resetForm();
  }

  onImage(event: any) {
    const file = event.target.files?.[0];

    if (!file) {
      alert('❌ No file selected');
      return;
    }

    // Optional validation
    if (!file.type.startsWith('image/')) {
      alert('❌ Please select a valid image file');
      return;
    }

    this.image = file;
  }

  onContentChange(): void {
    if (!this.content) {
      this.wordCount = 0;
      return;
    }

    let words = this.content.trim().split(/\s+/);

    if (words.length > this.maxWords) {
      words = words.slice(0, this.maxWords);
      this.content = words.join(' ');
    }

    this.wordCount = words.length;
  }

  isSubmitDisabled(): boolean {
    return (
      !this.title.trim() || !this.content.trim() || !this.image || this.wordCount > this.maxWords
    );
  }

  submitBlog(): void {
    // 🔐 LOGIN CHECK
    const token = localStorage.getItem('token');
    if (!token) {
      alert('⚠️ Please login to add a blog');
      this.showAddBlogModal = false;
      this.router.navigate(['/login']);
      return;
    }

    // 🔴 Validation
    if (!this.title?.trim()) {
      alert('❌ Blog title is required');
      return;
    }

    if (!this.content?.trim()) {
      alert('❌ Blog content is required');
      return;
    }

    const formData = new FormData();
    formData.append('title', this.title.trim());
    formData.append('content', this.content.trim());

    if (this.image instanceof File) {
      formData.append('image', this.image);
    }

    this.blogService.addBlog(formData).subscribe({
      next: () => {
        alert('✅ Blog added successfully!');
        this.showAddBlogModal = false;
        this.resetForm();
        this.loadBlogs();
      },
      error: (err) => {
        alert('❌ Failed to add blog');
        console.error(err);
      },
    });
  }

  /* ================= HELPERS ================= */
  resetForm(): void {
    this.title = '';
    this.content = '';
    this.wordCount = 0;
    this.image = null as any;
  }
}
