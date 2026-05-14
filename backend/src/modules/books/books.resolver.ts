import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { BooksService } from './books.service';
import { BookModel, CreateBookInputModel } from './books.types';

@Resolver(() => BookModel)
export class BooksResolver {
  constructor(private readonly booksService: BooksService) {}

  @Query(() => [BookModel], { name: 'books' })
  books() {
    return this.booksService.listBooks();
  }

  @Query(() => BookModel, { name: 'book', nullable: true })
  book(@Args('id', { type: () => ID }) id: string) {
    return this.booksService.getBookById(id);
  }

  @Mutation(() => BookModel, { name: 'createBook' })
  createBook(@Args('input') input: CreateBookInputModel) {
    return this.booksService.createBook(input);
  }
}