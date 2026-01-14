import { MigrationInterface, QueryRunner } from "typeorm";
import * as bcrypt from 'bcrypt';

export class MigrationTest1768312411555 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {

        const passwordHash = await bcrypt.hash('aaBB33##', 10);

        await queryRunner.query(
            `
            INSERT INTO "USERS" ("name", "email", "password", "address", "phone", "country", "city", "isAdmin")
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            `,
            [
                'TestingUserMigration',
                'testingusermigration@gmail.com',
                passwordHash,
                'Calle Testing',
                1112222,
                'Testing country',
                'Testing City',
                true,
            ],
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `DELETE FROM "USERS" WHERE "email" = $1`,
            ['testingusermigration@gmail.com']
        )
    }

}
