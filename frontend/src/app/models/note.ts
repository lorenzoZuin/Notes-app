import { NoteState } from '../notes/note-state';
import { Category } from './category';

export class Note {
  id?: number;
  title: string;
  content: string;
  archived: boolean = false;
  categories?: Category[];
  state?: NoteState;

  constructor(title: string, content: string, archived?: boolean, categories?: Category[], id?: number) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.archived = archived ?? false;
    this.categories = categories || [];
    this.state = NoteState.View;
  }
}