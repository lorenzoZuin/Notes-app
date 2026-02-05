import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Note } from './models/note';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NoteService {
  // Base URL for the notes API
  private apiUrl = 'http://localhost:3000/notes';

  // Inject HttpClient for making HTTP requests
  constructor(private http: HttpClient) {}

  // Create a new note
  createNote(note: Note): Observable<Note> {
    return this.http.post<Note>(this.apiUrl, note);
  }

  // Get all notes
  getNotes(): Observable<Note[]> {
    return this.http.get<Note[]>(this.apiUrl);
  }

  // Edit an existing note
  editNote(note: Note): Observable<Note> {
    return this.http.put<Note>(`${this.apiUrl}/${note.id}`, note);
  }

  // Delete a note by its ID
  deleteNote(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Archive a note by setting its 'archived' property to true
  archiveNote(id: number): Observable<Note> {
    return this.http.patch<Note>(`${this.apiUrl}/${id}`, { archived: true });
  }

  // Unarchive a note by setting its 'archived' property to false
  unarchiveNote(id: number): Observable<Note> {
    return this.http.patch<Note>(`${this.apiUrl}/${id}`, { archived: false });
  }
}
