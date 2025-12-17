import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserRepository {
  constructor(private readonly repo: PrismaService) {}

  create(data: CreateUserDto) {
    return this.repo.user.create({ data });
  }

  findAll() {
    return this.repo.user.findMany();
  }

  findOne(id: number) {
    return this.repo.user.findFirst({ where: { id } });
  }

  update(id: number, data: UpdateUserDto) {
    return this.repo.user.update({ where: { id }, data });
  }

  remove(id: number) {
    return this.repo.user.delete({ where: { id } });
  }
}
