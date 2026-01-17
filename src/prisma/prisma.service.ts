import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { ConfigService } from '@nestjs/config';
import {PrismaMariaDb} from "@prisma/adapter-mariadb"

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {


constructor(private config : ConfigService){
   const adapter = new  PrismaMariaDb({
    user : config.get("DATABASE_USER"),
    host : config.get("DATABASE_HOST"),
    port : config.get("DATABASE_PORT"),
    database : config.get("DATA,BASE_NAME"),
    password : config.get("DATABASE_PASSWORD"),
    connectionLimit : 5
   })


    super({
     adapter
    })
}

  async onModuleInit() {
       await this.$connect()
       console.log(` Database connected successfully`)
  }
  async onModuleDestroy() {
       await this.$connect()
       console.log(`Database disconnected`)
  }

}
