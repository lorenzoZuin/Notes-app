import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from './entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NoteService {
  constructor(
    @InjectRepository(Note)
    private readonly noteRepo: Repository<Note>
  ) {}

  async findAll(): Promise<Note[]> {
    return this.noteRepo.find({
      relations: ['categories'],
    });
  }

  async create(noteData: CreateNoteDto): Promise<Note> {
    const note = this.noteRepo.create(noteData);
    return this.noteRepo.save(note);
  }

  async update(id: number, noteData: UpdateNoteDto): Promise<Note> {
    const note = await this.noteRepo.findOneBy({ id });
    if (!note) throw new NotFoundException('Nota no encontrada');
    Object.assign(note, noteData);
    return this.noteRepo.save(note);
  }

  async delete(id: number): Promise<void> {
    const result = await this.noteRepo.delete(id);
    if (result.affected === 0) throw new NotFoundException('Nota no encontrada');
  }

  async toggleArchive(id: number): Promise<Note> {
    const note = await this.noteRepo.findOneBy({ id });
    if (!note) throw new NotFoundException('Nota no encontrada');
    note.archived = !note.archived;
    return this.noteRepo.save(note);
  }
}
