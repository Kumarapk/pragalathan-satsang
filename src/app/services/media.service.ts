import { Injectable } from '@angular/core';

export interface AudioTrack {
  id: number;
  title: string;
  artist: string;
  category: string;
  duration: string;
  src: string;
  description?: string;
}

export interface VideoItem {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: string;
  thumbnail: string;
  src: string;
}

export interface Document {
  id: number;
  title: string;
  description: string;
  category: string;
  pages: number;
  language: string;
  src: string;
  icon: string;
}

@Injectable({ providedIn: 'root' })
export class MediaService {

  getAudioTracks(): AudioTrack[] {
    return [
      { id: 1, title: 'Thiruvasagam - Sivapuranam', artist: 'Bombay Saradha', category: 'Thiruvasagam', duration: '12:34', src: '', description: 'The sacred opening verse of Thiruvasagam by Manickavasagar' },
      { id: 2, title: 'Thiruvasagam - Kiruthi', artist: 'T.M. Sounderarajan', category: 'Thiruvasagam', duration: '08:15', src: '', description: 'Devotional hymn praising Lord Shiva' },
      { id: 3, title: 'Thiruppugazh - Murugan Stuti', artist: 'T.L. Maharajan', category: 'Thiruppugazh', duration: '06:48', src: '', description: 'Hymns praising Lord Murugan by Arunagirinathar' },
      { id: 4, title: 'Thiruppugazh - Velan Vetri', artist: 'Bombay Saradha', category: 'Thiruppugazh', duration: '07:22', src: '', description: 'Victory hymn to Vel-wielding Murugan' },
      { id: 5, title: 'Tevaram - Appar Pathigam', artist: 'Sirkazhi Govindarajan', category: 'Tevaram', duration: '10:05', src: '', description: 'Sacred Tevaram by Thirunavukkarasar (Appar)' },
      { id: 6, title: 'Tevaram - Sundarar Pathigam', artist: 'D.K. Jayaraman', category: 'Tevaram', duration: '09:18', src: '', description: 'Sacred Tevaram by Sundaramurthi Nayanar' },
      { id: 7, title: 'Arunachala Shiva', artist: 'Ramana Ashram', category: 'Bhajan', duration: '11:30', src: '', description: 'Devotional hymn to Arunachala Shiva' },
      { id: 8, title: 'Om Namah Shivaya', artist: 'Various', category: 'Bhajan', duration: '15:00', src: '', description: 'The Panchakshara mantra chanted continuously' },
    ];
  }

  getVideos(): VideoItem[] {
    return [
      { id: 1, title: 'Pragalatha Satsang - Introduction', description: 'An introduction to the Pragalathan Satsang and its spiritual teachings', category: 'Satsang', duration: '45:00', thumbnail: '', src: '' },
      { id: 2, title: 'Thiruvasagam Discourse - Part 1', description: 'In-depth explanation of Sivapuranam by a learned scholar', category: 'Discourse', duration: '1:02:30', thumbnail: '', src: '' },
      { id: 3, title: 'Thiruppugazh Explanation', description: 'Understanding the mystical verses of Arunagirinathar', category: 'Discourse', duration: '55:15', thumbnail: '', src: '' },
      { id: 4, title: 'Meditation Session - Guided', description: 'Guided meditation with chanting for inner peace', category: 'Meditation', duration: '30:00', thumbnail: '', src: '' },
      { id: 5, title: 'Siva Puja - Traditional Method', description: 'Step-by-step traditional Shiva worship guide', category: 'Puja', duration: '28:45', thumbnail: '', src: '' },
      { id: 6, title: 'Advaita Vedanta - Basics', description: 'Introduction to the non-dual philosophy of Advaita', category: 'Philosophy', duration: '1:10:00', thumbnail: '', src: '' },
    ];
  }

  getDocuments(): Document[] {
    return [
      { id: 1, title: 'Thiruvasagam', description: 'Complete text of the sacred Tamil Shaivite scripture by Manickavasagar', category: 'Scripture', pages: 312, language: 'Tamil', src: '', icon: 'fas fa-scroll' },
      { id: 2, title: 'Thiruppugazh - Selected Verses', description: 'Selected devotional hymns of Arunagirinathar with meaning', category: 'Scripture', pages: 180, language: 'Tamil & English', src: '', icon: 'fas fa-scroll' },
      { id: 3, title: 'Tevaram - 7th Thirumurai', description: 'Sacred Tevaram hymns from the 7th Thirumurai', category: 'Scripture', pages: 248, language: 'Tamil', src: '', icon: 'fas fa-scroll' },
      { id: 4, title: 'Shiva Purana - Summary', description: 'A concise summary of the Shiva Purana in Tamil', category: 'Purana', pages: 96, language: 'Tamil', src: '', icon: 'fas fa-book' },
      { id: 5, title: 'Introduction to Shaiva Siddhanta', description: 'Study material on the Shaiva Siddhanta philosophical tradition', category: 'Philosophy', pages: 64, language: 'Tamil & English', src: '', icon: 'fas fa-graduation-cap' },
      { id: 6, title: 'Daily Prayer Guide', description: 'Morning and evening prayer routines with mantras and stotras', category: 'Prayer', pages: 32, language: 'Tamil & Sanskrit', src: '', icon: 'fas fa-hands-praying' },
      { id: 7, title: 'Satsang Notes - Volume 1', description: 'Compiled notes from Pragalathan Satsang sessions', category: 'Satsang Notes', pages: 88, language: 'Tamil', src: '', icon: 'fas fa-file-lines' },
      { id: 8, title: 'Mantra Collection', description: 'Collection of Shiva and Murugan mantras with pronunciation guide', category: 'Mantra', pages: 44, language: 'Sanskrit & Tamil', src: '', icon: 'fas fa-om' },
    ];
  }

  getAudioCategories(): string[] {
    return ['All', ...new Set(this.getAudioTracks().map(t => t.category))];
  }

  getVideoCategories(): string[] {
    return ['All', ...new Set(this.getVideos().map(v => v.category))];
  }

  getDocumentCategories(): string[] {
    return ['All', ...new Set(this.getDocuments().map(d => d.category))];
  }
}
