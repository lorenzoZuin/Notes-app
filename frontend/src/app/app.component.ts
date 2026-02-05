import { Component, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Note } from './models/note';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NotesComponent } from './notes/note.component';
import { ButtonModule } from 'primeng/button';
import { NoteState } from './notes/note-state';
import { NoteService } from './note.service';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectButtonModule } from 'primeng/selectbutton';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule, NotesComponent, ButtonModule, MultiSelectModule, SelectButtonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent  implements OnInit {
  @ViewChild(NotesComponent) newNote!: NotesComponent;
  @ViewChildren(NotesComponent) notes!: QueryList<NotesComponent>;
  
  constructor(private noteService: NoteService) {}

  ngOnInit() {
    this.getNotes();
    this.getCategories();
  }

  title = 'Notes App';

  allNotes: Note[] = [];
  notesShown: Note[] = [];
  notesArchived: Note[] = [];
  noteCreated: Note | null = null;
  creatingNote: boolean = false;
  hoveredNoteIndex: number | null = null;

  //archived notes
  hoveredArchivedNoteIndex: number | null = null;
  showArchived: boolean = false;
  showArchiveOptions: any[] = [{ label: 'Show', value: true },{ label: 'Hide', value: false }];

  //fileters
  categories: string[] = [];
  selectedCategories: string[] = [];

  // Fetches all notes from the service and updates the lists for shown and archived notes
  getNotes() {
    this.noteService.getNotes().subscribe(notes => {
      notes.forEach(note => note.state = NoteState.View);
      this.allNotes = notes;
      this.notesShown = notes.filter(note => !note.archived);
      this.notesShown.sort((a, b) => a.id! - b.id!);
      this.notesArchived = notes.filter(note => note.archived);
      this.notesArchived.sort((a, b) => a.id! - b.id!);
      this.getCategories();
    });
  }

  // Extracts unique categories from all notes and resets selected categories
  getCategories() {
    this.categories = [];
    this.allNotes.forEach(note => {
      note.categories?.forEach(category => {
        if (!this.categories.includes(category.name)) {
          this.categories.push(category.name);
        }
      });
    });
    this.selectedCategories = [];
  }

  // Prepares the UI to show the new note creation form
  showNewNote() {
    this.noteCreated = new Note("", "");
    this.creatingNote = true;
  }

  // Hides the new note creation form
  hideNewNote() {
    this.noteCreated = null;
    this.creatingNote = false;
  }

  // Saves a new note using the note service and refreshes the notes list
  saveNewNote() {
    const newNote = this.newNote.getNewNote();
    this.noteService.createNote(newNote).subscribe(() => {
      this.getNotes();
    });
    this.hideNewNote();
  }

  // Switches a note to editing mode and triggers the edit method on the note component
  editNote() {
    this.notesShown[this.hoveredNoteIndex!].state = NoteState.Editing;
    const noteArray = this.notes.toArray();
    const targetCard = noteArray[this.hoveredNoteIndex!];
    targetCard.editNote();
  }

  // Saves changes to an edited note and refreshes the notes list
  saveEditedNote() {
    const noteToUpdate = this.notesShown[this.hoveredNoteIndex!];
    noteToUpdate.state = NoteState.View;
    this.noteService.editNote(noteToUpdate).subscribe(() => {
      this.getNotes();
    });
  }

  // Archives a note and refreshes the notes list
  archiveNote() {
    const noteToArchive = this.notesShown[this.hoveredNoteIndex!]
    this.noteService.archiveNote(noteToArchive.id!).subscribe(() => {
      this.getNotes();
    });
  }

  // Unarchives a note and refreshes the notes list
  unarchiveNote() {
    const noteToDesarchive = this.notesArchived[this.hoveredArchivedNoteIndex!];
    this.noteService.unarchiveNote(noteToDesarchive.id!).subscribe(() => {
      this.getNotes();
    });
  }

  // Deletes a note and refreshes the notes list
  deleteNote() {
    const noteDelete = this.notesShown[this.hoveredNoteIndex!];
    this.noteService.deleteNote(noteDelete.id!).subscribe(() => {
      this.getNotes();
    });
  }

  // Filters notes based on selected categories and updates the shown notes list
  filterNotes() {
    this.notesShown = this.allNotes.filter(note => {
      if (this.selectedCategories.length === 0) {
        return true;
      }
      return note.categories?.some(category => this.selectedCategories.includes(category.name) && !note.archived);
    });
  }
}