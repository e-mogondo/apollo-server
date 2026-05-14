import { Field, ID, InputType, ObjectType } from '@nestjs/graphql';
import type { CreateBookInput } from './data';

@ObjectType('Book')
export class BookModel {
  @Field(() => ID)
  id!: string;

  @Field()
  title!: string;

  @Field()
  author!: string;
}

@InputType('CreateBookInput')
export class CreateBookInputModel implements CreateBookInput {
  @Field()
  title!: string;

  @Field()
  author!: string;
}