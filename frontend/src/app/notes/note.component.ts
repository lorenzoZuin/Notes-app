import { Component, input, OnInit, output } from '@angular/core';
import { Note } from '../models/note';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NoteState } from './note-state';
import { ButtonModule } from 'primeng/button';
import { TextareaModule } from 'primeng/textarea';
import { ChipModule } from 'primeng/chip';
import { Category } from '../models/category';

@Component({
  selector: 'app-note-card',
  imports: [CommonModule, FormsModule, ButtonModule, TextareaModule, ChipModule],
  templateUrl: './note.component.html',
  styleUrl: './note.component.scss'
})
export class NotesComponent implements OnInit {
  

  noteInput = input<Note>();
  new = input<boolean>(false);
  noteCreated = output<Note>();
  
  note: Note = new Note('', '', false, []);
  state: NoteState = NoteState.View;

  newCategory: string = '';
  category?: Category;

  ngOnInit() {
    this.note = this.noteInput() || new Note('', '', false, []);
    if (this.new()) {
      this.state = NoteState.New;
    }
  }
  
  // Method to handle the state of a note for editing
  editNote() {
    this.state = NoteState.Editing;
  }

  // return the note
  getNewNote(): Note {
    return this.note;
  }

  // Method to add a category to the note
  addCategory() {
    const category = new Category(this.newCategory);
    if (!this.note.categories?.some(cat => cat.name.toLowerCase() === this.newCategory.trim().toLowerCase())) {
      this.note.categories?.push(category);
    }
    this.newCategory = '';
  }

  // Method to remove a category from the note
  categoryRemoved(category: Category) {
    this.note.categories = this.note.categories?.filter(cat => cat.name !== category.name);
  }
}
