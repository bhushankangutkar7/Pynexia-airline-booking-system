'use strict';

const DEMO_USERS = [
  {
    firstName: 'Bhushan',
    lastName: 'Kangutkar',
    age: 35,
    email: 'admin@airline.test',
    password: 'AdminDemo@2026',
    role: 'ADMIN',
  },
  {
    firstName: 'Alice',
    lastName: 'Passenger',
    age: 28,
    email: 'alice@airline.test',
    password: 'AliceDemo@2026',
    role: 'USER',
  },
  {
    firstName: 'Bob',
    lastName: 'Passenger',
    age: 32,
    email: 'bob@airline.test',
    password: 'BobDemo@2026',
    role: 'USER',
  },
  {
    firstName: 'Clara',
    lastName: 'Morris',
    age: 24,
    email: 'clara@airline.test',
    password: 'ClaraDemo@2026',
    role: 'USER',
  },
  {
    firstName: 'Ethan',
    lastName: 'Taylor',
    age: 41,
    email: 'ethan@airline.test',
    password: 'EthanDemo@2026',
    role: 'USER',
  },
];

const DEMO_FLIGHTS = [
  {
    flightNumber: 'DEMO101',
    origin: 'San Francisco',
    destination: 'Los Angeles',
    daysFromNow: 14,
    totalSeats: 50,
    availableSeats: 47,
    fare: 159.99,
  },
  {
    flightNumber: 'DEMO202',
    origin: 'New York',
    destination: 'Chicago',
    daysFromNow: 21,
    totalSeats: 40,
    availableSeats: 39,
    fare: 219.5,
  },
  {
    flightNumber: 'DEMO303',
    origin: 'Seattle',
    destination: 'Portland',
    daysFromNow: 28,
    totalSeats: 35,
    availableSeats: 32,
    fare: 89.5,
  },
  {
    flightNumber: 'DEMO404',
    origin: 'Boston',
    destination: 'Washington',
    daysFromNow: 35,
    totalSeats: 45,
    availableSeats: 44,
    fare: 134.75,
  },
];

const DEMO_BOOKINGS = [
  { email: 'alice@airline.test', flightNumber: 'DEMO101', seatCount: 2 },
  { email: 'bob@airline.test', flightNumber: 'DEMO101', seatCount: 1 },
  { email: 'bob@airline.test', flightNumber: 'DEMO202', seatCount: 1 },
  { email: 'clara@airline.test', flightNumber: 'DEMO303', seatCount: 2 },
  { email: 'ethan@airline.test', flightNumber: 'DEMO303', seatCount: 1 },
  { email: 'ethan@airline.test', flightNumber: 'DEMO404', seatCount: 1 },
];

const departureDate = (daysFromNow) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysFromNow);
  date.setUTCHours(12, 0, 0, 0);
  return date;
};

const selectIds = (queryInterface, Sequelize, table, column, values, transaction) =>
  queryInterface.sequelize.query(
    `SELECT id, ${column} AS lookup_value FROM ${table} WHERE ${column} IN (:values)`,
    {
      replacements: { values },
      type: Sequelize.QueryTypes.SELECT,
      transaction,
    }
  );

module.exports = {
  async up(queryInterface, Sequelize) {
    const { hashPassword } = await import('../src/utils/Bcrypt.js');

    await queryInterface.sequelize.transaction(async (transaction) => {
      const now = new Date();
      const hashedUsers = await Promise.all(DEMO_USERS.map(async (user) => ({
        first_name: user.firstName,
        last_name: user.lastName,
        age: user.age,
        email: user.email,
        password: await hashPassword(user.password),
        role: user.role,
        status: 'ACTIVE',
        created_at: now,
        updated_at: now,
        deleted_at: null,
      })));

      await queryInterface.bulkInsert('Users', hashedUsers, { transaction });

      const flights = DEMO_FLIGHTS.map((flight) => {
        const departure = departureDate(flight.daysFromNow);
        const arrival = new Date(departure.getTime() + 2 * 60 * 60 * 1000);
        return {
          flight_number: flight.flightNumber,
          origin: flight.origin,
          destination: flight.destination,
          departure,
          arrival,
          total_seats: flight.totalSeats,
          available_seats: flight.availableSeats,
          fare: flight.fare,
          created_at: now,
          updated_at: now,
          deleted_at: null,
        };
      });

      await queryInterface.bulkInsert('Flights', flights, { transaction });

      const users = await selectIds(
        queryInterface,
        Sequelize,
        'Users',
        'email',
        DEMO_USERS.map(({ email }) => email),
        transaction
      );
      const seededFlights = await selectIds(
        queryInterface,
        Sequelize,
        'Flights',
        'flight_number',
        DEMO_FLIGHTS.map(({ flightNumber }) => flightNumber),
        transaction
      );
      const userIds = new Map(users.map(({ id, lookup_value }) => [lookup_value, id]));
      const flightIds = new Map(seededFlights.map(({ id, lookup_value }) => [lookup_value, id]));

      const bookings = DEMO_BOOKINGS.map((booking) => ({
        user_id: userIds.get(booking.email),
        flight_id: flightIds.get(booking.flightNumber),
        seat_count: booking.seatCount,
        status: 'Active',
        created_at: now,
        updated_at: now,
        deleted_at: null,
      }));

      await queryInterface.bulkInsert('Bookings', bookings, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      const users = await selectIds(
        queryInterface,
        Sequelize,
        'Users',
        'email',
        DEMO_USERS.map(({ email }) => email),
        transaction
      );
      const seededFlights = await selectIds(
        queryInterface,
        Sequelize,
        'Flights',
        'flight_number',
        DEMO_FLIGHTS.map(({ flightNumber }) => flightNumber),
        transaction
      );
      const userIds = new Map(users.map(({ id, lookup_value }) => [lookup_value, id]));
      const flightIds = new Map(seededFlights.map(({ id, lookup_value }) => [lookup_value, id]));

      const seededBookingConditions = DEMO_BOOKINGS.map((booking) => ({
        user_id: userIds.get(booking.email),
        flight_id: flightIds.get(booking.flightNumber),
        seat_count: booking.seatCount,
        status: 'Active',
      }));

      await queryInterface.bulkDelete(
        'Bookings',
        { [Sequelize.Op.or]: seededBookingConditions },
        { transaction }
      );
      await queryInterface.bulkDelete(
        'Flights',
        { flight_number: DEMO_FLIGHTS.map(({ flightNumber }) => flightNumber) },
        { transaction }
      );
      await queryInterface.bulkDelete(
        'Users',
        { email: DEMO_USERS.map(({ email }) => email) },
        { transaction }
      );
    });
  },
};
