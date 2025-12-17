import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    try {
      return this.$connect();
    } catch (error) {
      console.error('Prisma failed to connect', error);
    }
  }

  async onModuleDestroy() {
    try {
      return this.$disconnect();
    } catch (error) {
      console.error('Prisma failed to disconnect', error);
    }
  }
}
