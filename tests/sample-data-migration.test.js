import assert from 'node:assert/strict';
import test from 'node:test';
import bcrypt from 'bcrypt';
import Sequelize from 'sequelize';
import seedMigration from '../migrations/20261209162031-add-users-and-flights.cjs';

test('sample migration creates usable accounts, future flights and linked bookings, and rolls them back', async () => {
  const tables = {
    Users: [],
    Flights: [],
    Bookings: [],
  };
  const nextId = { value: 1 };
  const queryInterface = {
    sequelize: {
      transaction: (callback) => callback({}),
      query: async (sql, { replacements }) => {
        const table = sql.includes('FROM Users') ? 'Users' : 'Flights';
        const column = table === 'Users' ? 'email' : 'flight_number';
        return tables[table]
          .filter((record) => replacements.values.includes(record[column]))
          .map((record) => ({ id: record.id, lookup_value: record[column] }));
      },
    },
    bulkInsert: async (table, records) => {
      tables[table].push(...records.map((record) => ({ ...record, id: nextId.value++ })));
    },
    bulkDelete: async (table, where) => {
      if (where[Sequelize.Op.or]) {
        const conditions = where[Sequelize.Op.or];
        tables[table] = tables[table].filter((record) =>
          !conditions.some((condition) =>
            Object.entries(condition).every(([key, value]) => record[key] === value)
          )
        );
        return;
      }

      tables[table] = tables[table].filter((record) =>
        !Object.entries(where).every(([key, values]) =>
          Array.isArray(values) ? values.includes(record[key]) : record[key] === values
        )
      );
    },
  };

  await seedMigration.up(queryInterface, Sequelize);

  assert.equal(tables.Users.length, 3);
  assert.equal(tables.Flights.length, 2);
  assert.equal(tables.Bookings.length, 3);

  const admin = tables.Users.find((user) => user.role === 'ADMIN');
  assert.equal(admin.is_active, 'ACTIVE');
  assert.equal(await bcrypt.compare('AdminDemo#2026', admin.password), true);

  const futureFlights = tables.Flights.filter((flight) => flight.departure > new Date());
  assert.equal(futureFlights.length, 2);
  assert.equal(
    tables.Flights.reduce((sum, flight) => sum + flight.total_seats - flight.available_seats, 0),
    tables.Bookings.reduce((sum, booking) => sum + booking.seat_count, 0)
  );
  assert.ok(tables.Bookings.every((booking) =>
    tables.Users.some((user) => user.id === booking.user_id) &&
    tables.Flights.some((flight) => flight.id === booking.flight_id)
  ));

  await seedMigration.down(queryInterface, Sequelize);

  assert.deepEqual(tables, { Users: [], Flights: [], Bookings: [] });
});
