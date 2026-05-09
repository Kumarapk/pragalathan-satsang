import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  features = [
    { icon: 'fas fa-music', title: 'Audio', desc: 'Listen to Thiruvasagam, Thiruppugazh, Tevaram and devotional bhajans', route: '/audio', color: '#FF6B00' },
    { icon: 'fas fa-video', title: 'Video', desc: 'Watch discourses, guided meditations, and puja demonstrations', route: '/video', color: '#9B59B6' },
    { icon: 'fas fa-book-open', title: 'Documents', desc: 'Read scriptures, study notes, prayer guides, and mantra collections', route: '/documents', color: '#27AE60' },
  ];
}
