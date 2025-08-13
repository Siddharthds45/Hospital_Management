import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
// ==== ENTITIES ====
import { User } from './entities/user.entity';
import { Doctor } from './entities/doctor.entity';
import { Patient } from './entities/patient.entity';
import { Appointment } from './entities/appointment.entity';

// ==== CONTROLLERS ====
import { AuthController } from './auth/auth.controller';
import { DoctorController } from './doctor/doctor.controller';
import { PatientController } from './patient/patient.controller';
import { AppointmentController } from './appointment/appointment.controller';
import { QueueController } from './queue/queue.controller';

// ==== SERVICES ====
import { AuthService } from './auth/auth.service';
import { DoctorService } from './doctor/doctor.service';
import { PatientService } from './patient/patient.service';
import { AppointmentService } from './appointment/appointment.service';
import { QueueService } from './queue/queue.service';

// ==== AUTH ====
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './auth/jwt.strategy';

@Module({
  imports: [
    // TypeORM MySQL connection
    ConfigModule.forRoot({
      isGlobal: true, // makes ConfigService available everywhere without import
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [User, Doctor, Patient, Appointment],
        synchronize: true,
      }),
    }),
    // Make repositories available to services
    TypeOrmModule.forFeature([User, Doctor, Patient, Appointment]),

    // JWT Module
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: configService.get<string>('JWT_EXPIRES_IN') },
      }),
    }),
  ],

  controllers: [
    AuthController,
    DoctorController,
    PatientController,
    AppointmentController,
    QueueController,
  ],

  providers: [
    AuthService,
    DoctorService,
    PatientService,
    AppointmentService,
    QueueService,
    JwtStrategy,
  ],
})
export class AppModule {}
