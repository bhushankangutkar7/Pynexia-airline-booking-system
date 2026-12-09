# Airline Booking System API

## Setup

Copy `.env.example` to `.env`, configure the database, and replace both security values with separate random values of at least 32 bytes. Install dependencies with `npm install`, then start the server with `npm run dev`.

The application creates missing Sequelize tables at startup. Before running this version against an existing database, run `npm run db:migrate` to remove the obsolete unique index on password hashes.

## Passenger flow

1. Register with `POST /api/v1/auth/register` using `firstName`, `lastName`, `age`, `email`, and `password`, or log in with `POST /api/v1/auth/login`.
2. Use the returned bearer token in the `Authorization: Bearer <token>` header for booking requests.
3. Search flights with `GET /api/v1/flights?origin=...&destination=...&departureDate=YYYY-MM-DD&passengers=1`, using the bearer token.
4. Book with `POST /api/v1/bookings` and a JSON body containing `flightId` and optional `seatCount`. Passenger identity comes from the token.
5. List bookings with `GET /api/v1/bookings`, view one with `GET /api/v1/bookings/:id`, or cancel with `PATCH /api/v1/bookings/:id/cancel`.

Booking and cancellation update aggregate seat inventory inside database transactions. Seats are counted, but individual seat numbers are not assigned.

## Flight administration

Create flights with `POST /api/v1/flights` and the `X-Admin-Key` header set to `ADMIN_API_KEY`. Flight search and read endpoints require a passenger bearer token.

Run the focused automated checks with `npm test`.
