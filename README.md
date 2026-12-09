# Airline Booking System API

## Setup

1. Copy `.env.example` to `.env` and set your MySQL connection values and a random `JWT_SECRET`.
2. The application also requires `ENV`, `JWT_EXPIRES_IN`, and `SALT_ROUNDS`. Add these to `.env` if they are not present; for example:

   ```env
   ENV=development
   JWT_EXPIRES_IN=1h
   SALT_ROUNDS=12
   ```

3. Install packages and apply the schema and sample-data migrations:

   ```powershell
   npm install
   npx sequelize-cli db:migrate
   npm run dev
   ```

The CLI loads `config/config.js`. The migrations create the tables and then add sample users, future flights, and bookings. **Do not run the sample-data migration in production:** it creates demo accounts with known passwords.

The API listens on `PORT` (the `.env.example` default is `3000`). All responses use a JSON envelope with `status`, `success`, `message`, and `data`.

## Roles and sample accounts

Seeded demo accounts:

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@airline.test` | `AdminDemo@2026` |
| Passenger | `alice@airline.test` | `AliceDemo@2026` |
| Passenger | `bob@airline.test` | `BobDemo@2026` |
| Passenger | `clara@airline.test` | `ClaraDemo@2026` |
| Passenger | `ethan@airline.test` | `EthanDemo@2026` |

Use the admin token only for creating flights. Passengers need a bearer token for flight search/details and booking endpoints.

## Endpoints

| Method | Path | Access |
| --- | --- | --- |
| GET | `/health` | Public |
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/flights` | Passenger |
| GET | `/api/v1/flights/:id` | Passenger |
| POST | `/api/v1/flights` | Admin |
| POST | `/api/v1/bookings` | Passenger |
| GET | `/api/v1/bookings` | Passenger |
| GET | `/api/v1/bookings/:id` | Passenger (owner only) |
| PATCH | `/api/v1/bookings/:id/cancel` | Passenger (owner only) |

## Postman cURL requests

Import each command separately in Postman using **Import → Raw text**. These examples use the default port `3000`; change the URL if your `PORT` differs. Create Postman environment variables named `passengerToken`, `adminToken`, `flightId`, and `bookingId` as you progress. Demo credentials are for local testing only.

### Health check

```bash
curl --location 'http://localhost:3000/health'
```

### Register a passenger

Change the email if you run this more than once. Registration requires a unique email.

```bash
curl --location 'http://localhost:3000/api/v1/auth/register' \
  --header 'Content-Type: application/json' \
  --data-raw '{
    "firstName": "Api",
    "lastName": "Tester",
    "age": 30,
    "email": "postman.user@example.test",
    "password": "ApiTest@2026"
  }'
```

### Log in as a passenger

Copy `data.token` from the response into the `passengerToken` environment variable. The seeded Alice account can also be used.

```bash
curl --location 'http://localhost:3000/api/v1/auth/login' \
  --header 'Content-Type: application/json' \
  --data-raw '{
    "email": "alice@airline.test",
    "password": "AliceDemo@2026"
  }'
```

### Log in as admin

Copy `data.token` from the response into `adminToken`.

```bash
curl --location 'http://localhost:3000/api/v1/auth/login' \
  --header 'Content-Type: application/json' \
  --data-raw '{
    "email": "admin@airline.test",
    "password": "AdminDemo@2026"
  }'
```

### Create a flight (admin)

Departure must be in the future and arrival must be later than departure. Use a unique flight number if repeating this request. Copy `data.id` into `flightId`.

```bash
curl --location 'http://localhost:3000/api/v1/flights' \
  --header 'Authorization: Bearer {{adminToken}}' \
  --header 'Content-Type: application/json' \
  --data-raw '{
    "flightNumber": "POSTMAN1001",
    "origin": "Seattle",
    "destination": "Portland",
    "departure": "2027-01-20T12:00:00.000Z",
    "arrival": "2027-01-20T14:00:00.000Z",
    "totalSeats": 10,
    "fare": 99.50
  }'
```

### Search flights (passenger)

Update the departure date to match the flight you created and ensure it is still in the future.

```bash
curl --location 'http://localhost:3000/api/v1/flights?origin=Seattle&destination=Portland&departureDate=2027-01-20&passengers=2' \
  --header 'Authorization: Bearer {{passengerToken}}'
```

### Get a flight (passenger)

```bash
curl --location 'http://localhost:3000/api/v1/flights/{{flightId}}' \
  --header 'Authorization: Bearer {{passengerToken}}'
```

### Create a booking (passenger)

Passenger identity comes from the token; do not send `userId`.

```bash
curl --location 'http://localhost:3000/api/v1/bookings' \
  --header 'Authorization: Bearer {{passengerToken}}' \
  --header 'Content-Type: application/json' \
  --data-raw '{
    "flightId": {{flightId}},
    "seatCount": 2
  }'
```

Copy `data.id` from the response into `bookingId`.

### List bookings (passenger)

```bash
curl --location 'http://localhost:3000/api/v1/bookings' \
  --header 'Authorization: Bearer {{passengerToken}}'
```

### Get a booking (passenger, owner only)

```bash
curl --location 'http://localhost:3000/api/v1/bookings/{{bookingId}}' \
  --header 'Authorization: Bearer {{passengerToken}}'
```

### Cancel a booking (passenger, owner only)

```bash
curl --location --request PATCH 'http://localhost:3000/api/v1/bookings/{{bookingId}}/cancel' \
  --header 'Authorization: Bearer {{passengerToken}}'
```

## PowerShell `curl.exe` examples

Set the base URL to match `PORT`:

```powershell
$baseUrl = "http://localhost:3000"
```

### Health check

```powershell
curl.exe -sS "$baseUrl/health"
```

### Register and log in a passenger

Registration requires `firstName`, `lastName`, `age`, `email`, and `password`. Passwords must contain lowercase and uppercase letters, a number, and one of `@$!%*?&`.

```powershell
$email = "api.$([guid]::NewGuid().ToString('N'))@example.test"
$registerBody = @{
  firstName = "Api"
  lastName = "Tester"
  age = 30
  email = $email
  password = "ApiTest@2026"
} | ConvertTo-Json -Compress

$registration = curl.exe -sS -X POST "$baseUrl/api/v1/auth/register" `
  -H "Content-Type: application/json" `
  --data-raw $registerBody | ConvertFrom-Json

$loginBody = @{
  email = $email
  password = "ApiTest@2026"
} | ConvertTo-Json -Compress

$login = curl.exe -sS -X POST "$baseUrl/api/v1/auth/login" `
  -H "Content-Type: application/json" `
  --data-raw $loginBody | ConvertFrom-Json

$passengerToken = $login.data.token
```

### Log in as admin

```powershell
$adminBody = @{
  email = "admin@airline.test"
  password = "AdminDemo@2026"
} | ConvertTo-Json -Compress

$adminLogin = curl.exe -sS -X POST "$baseUrl/api/v1/auth/login" `
  -H "Content-Type: application/json" `
  --data-raw $adminBody | ConvertFrom-Json

$adminToken = $adminLogin.data.token
```

### Create a flight (admin)

Departure must be in the future; arrival must be later than departure. `availableSeats` is optional and defaults to `totalSeats`.

```powershell
$departure = (Get-Date).ToUniversalTime().AddDays(30)
$arrival = $departure.AddHours(2)
$flightNumber = "DOC$(Get-Date -Format 'yyyyMMddHHmmss')"
$flightBody = @{
  flightNumber = $flightNumber
  origin = "Seattle"
  destination = "Portland"
  departure = $departure.ToString("o")
  arrival = $arrival.ToString("o")
  totalSeats = 10
  fare = 99.50
} | ConvertTo-Json -Compress

$createdFlight = curl.exe -sS -X POST "$baseUrl/api/v1/flights" `
  -H "Authorization: Bearer $adminToken" `
  -H "Content-Type: application/json" `
  --data-raw $flightBody | ConvertFrom-Json

$flightId = $createdFlight.data.id
```

### Search and get a flight (passenger)

Supported filters are `origin`, `destination`, `departureDate` (`YYYY-MM-DD`), and `passengers`.

```powershell
$departureDay = $departure.ToString("yyyy-MM-dd")
$search = curl.exe -sS -G "$baseUrl/api/v1/flights" `
  -H "Authorization: Bearer $passengerToken" `
  --data-urlencode "origin=Seattle" `
  --data-urlencode "destination=Portland" `
  --data-urlencode "departureDate=$departureDay" `
  --data-urlencode "passengers=2" | ConvertFrom-Json

curl.exe -sS "$baseUrl/api/v1/flights/$flightId" `
  -H "Authorization: Bearer $passengerToken"
```

### Create, list, get, and cancel bookings (passenger)

Passenger identity comes from the token; do not send `userId`. `seatCount` defaults to 1.

```powershell
$bookingBody = @{
  flightId = $flightId
  seatCount = 2
} | ConvertTo-Json -Compress

$booking = curl.exe -sS -X POST "$baseUrl/api/v1/bookings" `
  -H "Authorization: Bearer $passengerToken" `
  -H "Content-Type: application/json" `
  --data-raw $bookingBody | ConvertFrom-Json

$bookingId = $booking.data.id

curl.exe -sS "$baseUrl/api/v1/bookings" `
  -H "Authorization: Bearer $passengerToken"

curl.exe -sS "$baseUrl/api/v1/bookings/$bookingId" `
  -H "Authorization: Bearer $passengerToken"

curl.exe -sS -X PATCH "$baseUrl/api/v1/bookings/$bookingId/cancel" `
  -H "Authorization: Bearer $passengerToken"
```

Booking reserves a seat count, not individual seat numbers. Booking and cancellation update aggregate flight inventory within MySQL transactions using row locks, preventing concurrent bookings from exceeding available capacity. A booking can only be cancelled once and before departure.

Run automated tests with:

```powershell
npm test
```
