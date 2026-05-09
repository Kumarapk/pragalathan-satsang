import { Component, OnInit } from '@angular/core';
import { MediaService, Document } from '../services/media.service';

@Component({
  standalone: false,
  selector: 'app-documents',
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.css']
})
export class DocumentsComponent implements OnInit {
  documents: Document[] = [];
  filteredDocuments: Document[] = [];
  categories: string[] = [];
  selectedCategory = 'All';
  searchQuery = '';

  constructor(private media: MediaService) {}

  ngOnInit() {
    this.documents = this.media.getDocuments();
    this.categories = this.media.getDocumentCategories();
    this.filteredDocuments = this.documents;
  }

  filterByCategory(cat: string) {
    this.selectedCategory = cat;
    this.applyFilter();
  }

  applyFilter() {
    this.filteredDocuments = this.documents.filter(d => {
      const matchCat = this.selectedCategory === 'All' || d.category === this.selectedCategory;
      const matchSearch = d.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                          d.description.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }

  onSearch() {
    this.applyFilter();
  }

  download(doc: Document) {
    if (doc.src) {
      const a = document.createElement('a');
      a.href = doc.src;
      a.download = doc.title + '.pdf';
      a.click();
    }
  }

  view(doc: Document) {
    if (doc.src) {
      window.open(doc.src, '_blank');
    }
  }
}
