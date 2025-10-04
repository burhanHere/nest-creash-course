import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { User } from '../entity/user.entity';

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 0, name: 'Burhan' },
    { id: 1, name: 'Burhan' },
    { id: 2, name: 'Burhan2' },
  ];

  public getUsers(name?: string): User[] {
    if (name) {
      return [...this.users.filter((user) => user.name === name)];
    }
    return [...this.users];
  }

  public getUserById(id: string): User {
    const requiredUser =
      this.users.find((user) => user?.id === Number(id)) || ({} as User);
    if (requiredUser === undefined || requiredUser.id === undefined) {
      throw new NotFoundException(`User with id:${id} not found!`);
    }
    return requiredUser;
  }

  public createUser(createUserDto: CreateUserDto): User {
    const newUser = { id: Date.now(), ...createUserDto };
    this.users.push(newUser);

    return newUser;
  }

  public updateUser(id: string, updateUserDto: UpdateUserDto): User {
    this.users = this.users.map((user) => {
      if (user.id === Number(id)) {
        return { ...user, ...updateUserDto };
      }
      return user;
    });

    return this.getUserById(id);
  }
}
