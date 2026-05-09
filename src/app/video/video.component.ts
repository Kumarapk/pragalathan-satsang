import { Component, OnInit } from '@angular/core';
import { MediaService, VideoItem } from '../services/media.service';

@Component({
  standalone: false,
  selector: 'app-video',
  templateUrl: './video.component.html',
  styleUrls: ['./video.component.css']
})
export class VideoComponent implements OnInit {
  videos: VideoItem[] = [];
  filteredVideos: VideoItem[] = [];
  categories: string[] = [];
  selectedCategory = 'All';
  selectedVideo: VideoItem | null = null;
  searchQuery = '';

  constructor(private media: MediaService) {}

  ngOnInit() {
    this.videos = this.media.getVideos();
    this.categories = this.media.getVideoCategories();
    this.filteredVideos = this.videos;
  }

  filterByCategory(cat: string) {
    this.selectedCategory = cat;
    this.applyFilter();
  }

  applyFilter() {
    this.filteredVideos = this.videos.filter(v => {
      const matchCat = this.selectedCategory === 'All' || v.category === this.selectedCategory;
      const matchSearch = v.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                          v.description.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }

  onSearch() {
    this.applyFilter();
  }

  selectVideo(video: VideoItem) {
    this.selectedVideo = video;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  closePlayer() {
    this.selectedVideo = null;
  }
}
