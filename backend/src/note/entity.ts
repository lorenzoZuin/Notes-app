import { Category } from 'src/category/entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';

@Entity()
export class Note {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column("text")
  content: string;

  @Column({ default: false })
  archived: boolean;

  @ManyToMany(() => Category, { cascade: true })
  @JoinTable()
  categories: Category[];
}

