import { Controller, Get, Post, Put, Delete, Patch, Param, Body } from '@nestjs/common';
import { NoteService } from './service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Controller('notes')
export class NoteController {
  constructor(private readonly noteService: NoteService) {}

  @Get()
  getAllActive() {
    return this.noteService.findAll();
  }

  @Post()
  create(@Body() noteData: CreateNoteDto) {
    return this.noteService.create(noteData);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() noteData: UpdateNoteDto) {
    return this.noteService.update(id, noteData);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.noteService.delete(id);
  }

  @Patch(':id')
  toggleArchive(@Param('id') id: number) {
    return this.noteService.toggleArchive(id);
  }
}
