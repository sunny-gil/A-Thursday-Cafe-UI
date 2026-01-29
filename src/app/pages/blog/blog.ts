import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { BlogService } from '../../service/blog.service';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './blog.html',
  styleUrls: ['./blog.css']
})
export class BlogComponent implements OnInit {
  

  // ===== UI STATES =====
  showBlogModal = false;
  showLoginModal = false;

  // ===== FORM DATA =====
  title = '';
  content = '';
  image!: File;
  wordCount = 0;
  imageError = '';

  // ===== BLOG LIST (STATIC / API READY) =====
  blogs: any[] = [];

  constructor(private blogService: BlogService) {}

  ngOnInit() {
    this.loadBlogs(); // later API se approved blogs
  }

  // =============================
  // OPEN BLOG MODAL (LOGIN CHECK)
  // =============================
  openBlogModal() {
    if (!localStorage.getItem('token')) {
      this.showLoginModal = true;
      return;
    }
    this.showBlogModal = true;
  }

  closeBlogModal() {
    this.showBlogModal = false;
    this.title = '';
    this.content = '';
    this.wordCount = 0;
    this.imageError = '';
  }

  // =============================
  // IMAGE VALIDATION
  // =============================
  onImage(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      this.imageError = 'Only JPG, PNG, WEBP images allowed';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      this.imageError = 'Image must be under 2MB';
      return;
    }

    this.imageError = '';
    this.image = file;
  }

  // =============================
  // WORD COUNT (MAX 300)
  // =============================
  countWords() {
    this.wordCount = this.content.trim()
      ? this.content.trim().split(/\s+/).length
      : 0;

    if (this.wordCount > 300) {
      this.content = this.content
        .trim()
        .split(/\s+/)
        .slice(0, 300)
        .join(' ');
      this.wordCount = 300;
    }
  }

  // =============================
  // SUBMIT BLOG
  // =============================
  submitBlog() {
    if (!this.title || !this.content || !this.image) return;

    const fd = new FormData();
    fd.append('title', this.title);
    fd.append('content', this.content);
    fd.append('image', this.image);

    // close modal immediately
    this.closeBlogModal();

    this.blogService.addBlog(fd).subscribe({
      next: () => this.loadBlogs(),
      error: (err) => console.error(err)
    });
  }

  // =============================
  // LOAD BLOGS (PUBLIC)
  // =============================
 
  loadBlogs() {
    this.blogService.getBlogs().subscribe({
      next: (res) => {
        this.blogs = res;
      },
      error: (err) => console.error(err)
    });
  }

  // =============================
  // LOGIN MODAL
  // =============================
  goToLogin() {
    this.showLoginModal = false;
    window.location.href = '/login';
  }

  closeLoginModal() {
    this.showLoginModal = false;
  }
}
