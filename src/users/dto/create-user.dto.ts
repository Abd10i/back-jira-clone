export class CreateUserDto {
  readonly fullName: string;
  readonly email: string;
  readonly password: string;
  readonly role?: string;
  readonly avatar?: string;
}
