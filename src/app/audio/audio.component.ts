import { Component, OnInit, OnDestroy } from '@angular/core';
import { MediaService, AudioTrack } from '../services/media.service';

@Component({
  standalone: false,
  selector: 'app-audio',
  templateUrl: './audio.component.html',
  styleUrls: ['./audio.component.css']
})
export class AudioComponent implements OnInit, OnDestroy {
  tracks: AudioTrack[] = [];
  filteredTracks: AudioTrack[] = [];
  categories: string[] = [];
  selectedCategory = 'All';
  currentTrack: AudioTrack | null = null;
  isPlaying = false;
  searchQuery = '';
  private audio = new Audio();

  constructor(private media: MediaService) {}

  ngOnInit() {
    this.tracks = this.media.getAudioTracks();
    this.categories = this.media.getAudioCategories();
    this.filteredTracks = this.tracks;

    this.audio.addEventListener('ended', () => { this.isPlaying = false; this.playNext(); });
  }

  filterByCategory(cat: string) {
    this.selectedCategory = cat;
    this.applyFilter();
  }

  applyFilter() {
    this.filteredTracks = this.tracks.filter(t => {
      const matchCat = this.selectedCategory === 'All' || t.category === this.selectedCategory;
      const matchSearch = t.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                          t.artist.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }

  onSearch() {
    this.applyFilter();
  }

  play(track: AudioTrack) {
    if (this.currentTrack?.id === track.id) {
      this.togglePlayPause();
      return;
    }
    this.currentTrack = track;
    this.audio.src = track.src;
    if (track.src) {
      this.audio.play();
      this.isPlaying = true;
    } else {
      this.isPlaying = false;
    }
  }

  togglePlayPause() {
    if (!this.currentTrack) return;
    if (this.currentTrack.src) {
      if (this.isPlaying) { this.audio.pause(); } else { this.audio.play(); }
    }
    this.isPlaying = !this.isPlaying;
  }

  playNext() {
    if (!this.currentTrack) return;
    const idx = this.filteredTracks.findIndex(t => t.id === this.currentTrack!.id);
    if (idx < this.filteredTracks.length - 1) this.play(this.filteredTracks[idx + 1]);
  }

  playPrev() {
    if (!this.currentTrack) return;
    const idx = this.filteredTracks.findIndex(t => t.id === this.currentTrack!.id);
    if (idx > 0) this.play(this.filteredTracks[idx - 1]);
  }

  isCurrentTrack(track: AudioTrack): boolean {
    return this.currentTrack?.id === track.id;
  }

  ngOnDestroy() {
    this.audio.pause();
    this.audio.src = '';
  }
}
